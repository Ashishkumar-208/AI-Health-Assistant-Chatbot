from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from database.db import get_db
from database.models import Doctor
from database.schemas import DoctorResponse, TokenData
from services.auth_service import get_current_user

router = APIRouter(prefix="/api/doctors", tags=["doctors"])


@router.get("", response_model=List[DoctorResponse])
async def get_doctors(
    specialization: Optional[str] = Query(None),
    hospital_id: Optional[int] = Query(None),
    current_user: TokenData = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    query = db.query(Doctor).filter(Doctor.is_available == True)
    if specialization:
        query = query.filter(Doctor.specialization.ilike(f"%{specialization}%"))
    if hospital_id:
        query = query.filter(Doctor.hospital_id == hospital_id)
    return [DoctorResponse.model_validate(d) for d in query.all()]


@router.get("/specializations")
async def get_specializations(
    current_user: TokenData = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    rows = db.query(Doctor.specialization).distinct().all()
    return {"specializations": [r[0] for r in rows]}


@router.get("/{doctor_id}", response_model=DoctorResponse)
async def get_doctor(
    doctor_id: int,
    current_user: TokenData = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    from fastapi import HTTPException
    doc = db.query(Doctor).filter(Doctor.id == doctor_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return DoctorResponse.model_validate(doc)
