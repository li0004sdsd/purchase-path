from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime
from typing import List
from database import get_db
import models
import schemas
import auth as auth_utils

router = APIRouter(prefix="/events", tags=["events"])


@router.post("/", response_model=schemas.PathEventOut, status_code=201)
def ingest_event(
    event_in: schemas.PathEventCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_utils.get_current_user),
):
    event = models.PathEvent(
        user_id=current_user.id,
        session_id=event_in.session_id,
        event_type=event_in.event_type,
        page=event_in.page,
        product_id=event_in.product_id,
        search_query=event_in.search_query,
        timestamp=event_in.timestamp or datetime.utcnow(),
    )
    db.add(event)
    db.commit()
    db.refresh(event)
    return event


@router.get("/", response_model=List[schemas.PathEventOut])
def list_events(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth_utils.get_current_user),
):
    return (
        db.query(models.PathEvent)
        .filter(models.PathEvent.user_id == current_user.id)
        .order_by(models.PathEvent.timestamp.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )
