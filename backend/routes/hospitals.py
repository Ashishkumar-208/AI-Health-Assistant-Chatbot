from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from database.db import get_db
from database.models import Hospital
from database.schemas import HospitalResponse, TokenData
from services.auth_service import get_current_user

router = APIRouter(prefix="/api/hospitals", tags=["hospitals"])


@router.get("", response_model=List[HospitalResponse])
async def get_hospitals(
    city: Optional[str] = Query(None),
    specialization: Optional[str] = Query(None),
    emergency_only: Optional[bool] = Query(None),
    current_user: TokenData = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    query = db.query(Hospital)
    if city:
        query = query.filter(Hospital.city.ilike(f"%{city}%"))
    if specialization:
        query = query.filter(Hospital.specializations.ilike(f"%{specialization}%"))
    if emergency_only:
        query = query.filter(Hospital.emergency_available == True)
    return [HospitalResponse.model_validate(h) for h in query.all()]


@router.get("/cities")
async def get_cities(
    current_user: TokenData = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = db.query(Hospital.city).distinct().all()
    return {"cities": [r[0] for r in rows]}


@router.get("/{hospital_id}", response_model=HospitalResponse)
async def get_hospital(
    hospital_id: int,
    current_user: TokenData = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    from fastapi import HTTPException
    h = db.query(Hospital).filter(Hospital.id == hospital_id).first()
    if not h:
        raise HTTPException(status_code=404, detail="Hospital not found")
    return HospitalResponse.model_validate(h)
