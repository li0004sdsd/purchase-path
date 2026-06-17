from __future__ import annotations
from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, List


class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    email: str
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    email: Optional[str] = None


class PathEventCreate(BaseModel):
    session_id: str
    event_type: str
    page: str
    product_id: Optional[str] = None
    search_query: Optional[str] = None
    timestamp: Optional[datetime] = None


class PathEventOut(BaseModel):
    id: int
    session_id: str
    event_type: str
    page: str
    product_id: Optional[str]
    search_query: Optional[str]
    timestamp: datetime

    class Config:
        from_attributes = True


class PathStep(BaseModel):
    page: str
    count: int


class CommonPath(BaseModel):
    path: List[str]
    count: int
    conversion_rate: float


class DropoffStep(BaseModel):
    page: str
    entered: int
    exited: int
    dropoff_rate: float


class SankeyNode(BaseModel):
    name: str


class SankeyLink(BaseModel):
    source: int
    target: int
    value: int


class SankeyData(BaseModel):
    nodes: List[SankeyNode]
    links: List[SankeyLink]


class AnalysisSummary(BaseModel):
    total_sessions: int
    converted_sessions: int
    conversion_rate: float
    avg_path_length: float
    avg_time_to_convert_seconds: float
