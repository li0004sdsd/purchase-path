from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from database import get_db
import schemas
import analysis_engine
import auth as auth_utils
import models

router = APIRouter(prefix="/analysis", tags=["analysis"])


@router.get("/summary", response_model=schemas.AnalysisSummary)
def summary(
    db: Session = Depends(get_db),
    _: models.User = Depends(auth_utils.get_current_user),
):
    return analysis_engine.get_summary(db)


@router.get("/paths", response_model=List[schemas.CommonPath])
def common_paths(
    top_n: int = 10,
    db: Session = Depends(get_db),
    _: models.User = Depends(auth_utils.get_current_user),
):
    return analysis_engine.get_common_paths(db, top_n)


@router.get("/dropoff", response_model=List[schemas.DropoffStep])
def dropoff(
    db: Session = Depends(get_db),
    _: models.User = Depends(auth_utils.get_current_user),
):
    return analysis_engine.get_dropoff(db)


@router.get("/sankey", response_model=schemas.SankeyData)
def sankey(
    db: Session = Depends(get_db),
    _: models.User = Depends(auth_utils.get_current_user),
):
    return analysis_engine.get_sankey_data(db)
