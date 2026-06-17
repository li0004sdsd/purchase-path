from __future__ import annotations
from sqlalchemy.orm import Session
from collections import Counter
from typing import Dict, List
import models
import schemas


def _get_sessions(db: Session) -> Dict[str, List[models.PathEvent]]:
    events = (
        db.query(models.PathEvent)
        .order_by(models.PathEvent.session_id, models.PathEvent.timestamp)
        .all()
    )
    sessions: Dict[str, List[models.PathEvent]] = {}
    for event in events:
        sessions.setdefault(event.session_id, []).append(event)
    return sessions


def _is_converted(events: List[models.PathEvent]) -> bool:
    return any(e.event_type == "purchase" for e in events)


def get_summary(db: Session) -> schemas.AnalysisSummary:
    sessions = _get_sessions(db)
    total = len(sessions)
    converted = [s for s in sessions.values() if _is_converted(s)]
    n_converted = len(converted)

    path_lengths = [len(s) for s in sessions.values()]
    avg_length = sum(path_lengths) / total if total else 0.0

    time_to_converts = []
    for s in converted:
        purchase_events = [e for e in s if e.event_type == "purchase"]
        if purchase_events:
            delta = (purchase_events[0].timestamp - s[0].timestamp).total_seconds()
            time_to_converts.append(delta)
    avg_time = sum(time_to_converts) / len(time_to_converts) if time_to_converts else 0.0

    return schemas.AnalysisSummary(
        total_sessions=total,
        converted_sessions=n_converted,
        conversion_rate=n_converted / total if total else 0.0,
        avg_path_length=avg_length,
        avg_time_to_convert_seconds=avg_time,
    )


def get_common_paths(db: Session, top_n: int = 10) -> List[schemas.CommonPath]:
    sessions = _get_sessions(db)
    total = len(sessions)
    path_counter: Counter = Counter()
    for events in sessions.values():
        path = tuple(e.page for e in events)
        path_counter[path] += 1

    result = []
    for path, count in path_counter.most_common(top_n):
        rate = count / total if total else 0.0
        result.append(schemas.CommonPath(path=list(path), count=count, conversion_rate=rate))
    return result


def get_dropoff(db: Session) -> List[schemas.DropoffStep]:
    sessions = _get_sessions(db)
    page_entered: Counter = Counter()
    page_exited: Counter = Counter()

    for events in sessions.values():
        pages = [e.page for e in events]
        for page in pages:
            page_entered[page] += 1
        if not _is_converted(events) and pages:
            page_exited[pages[-1]] += 1

    all_pages = set(page_entered.keys())
    result = []
    for page in all_pages:
        entered = page_entered[page]
        exited = page_exited.get(page, 0)
        rate = exited / entered if entered else 0.0
        result.append(schemas.DropoffStep(page=page, entered=entered, exited=exited, dropoff_rate=rate))
    result.sort(key=lambda x: x.dropoff_rate, reverse=True)
    return result


def get_sankey_data(db: Session) -> schemas.SankeyData:
    sessions = _get_sessions(db)
    transition_counter: Counter = Counter()

    for events in sessions.values():
        pages = [e.page for e in events]
        for i in range(len(pages) - 1):
            transition_counter[(pages[i], pages[i + 1])] += 1

    all_nodes: List[str] = []
    node_index: Dict[str, int] = {}
    for source, target in transition_counter.keys():
        if source not in node_index:
            node_index[source] = len(all_nodes)
            all_nodes.append(source)
        if target not in node_index:
            node_index[target] = len(all_nodes)
            all_nodes.append(target)

    nodes = [schemas.SankeyNode(name=n) for n in all_nodes]
    links = [
        schemas.SankeyLink(source=node_index[s], target=node_index[t], value=v)
        for (s, t), v in transition_counter.items()
    ]
    return schemas.SankeyData(nodes=nodes, links=links)
