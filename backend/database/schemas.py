from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime


# ──────────────────────────── User Schemas ────────────────────────────

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    phone: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    phone: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


class UserUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None


class PasswordUpdate(BaseModel):
    current_password: str
    new_password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


class TokenData(BaseModel):
    user_id: int
    email: str


# ──────────────────────────── Chat Schemas ────────────────────────────

class ChatCreate(BaseModel):
    title: Optional[str] = "New Chat"


class ChatResponse(BaseModel):
    id: int
    title: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class MessageCreate(BaseModel):
    content: str


class MessageResponse(BaseModel):
    id: int
    role: str
    content: str
    timestamp: datetime

    class Config:
        from_attributes = True


class ChatDetailResponse(BaseModel):
    id: int
    title: str
    created_at: datetime
    updated_at: datetime
    messages: List[MessageResponse] = []

    class Config:
        from_attributes = True


# ──────────────────────────── Appointment Schemas ────────────────────────────

class AppointmentCreate(BaseModel):
    doctor_name: str
    specialization: str
    appointment_date: str
    appointment_time: str
    reason: Optional[str] = None
    doctor_id: Optional[int] = None
    hospital_name: Optional[str] = None


class AppointmentUpdate(BaseModel):
    appointment_date: Optional[str] = None
    appointment_time: Optional[str] = None
    reason: Optional[str] = None
    status: Optional[str] = None


class AppointmentResponse(BaseModel):
    id: int
    doctor_name: str
    specialization: str
    appointment_date: str
    appointment_time: str
    reason: Optional[str] = None
    status: str
    doctor_id: Optional[int] = None
    hospital_name: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


# ──────────────────────────── Doctor Schemas ────────────────────────────

class DoctorResponse(BaseModel):
    id: int
    name: str
    specialization: str
    hospital_id: Optional[int] = None
    hospital_name: Optional[str] = None
    qualification: Optional[str] = None
    experience_years: int
    rating: float
    consultation_fee: int
    available_days: str
    available_time: str
    patients_count: int
    is_available: bool
    image_placeholder: Optional[str] = None

    class Config:
        from_attributes = True


# ──────────────────────────── Hospital Schemas ────────────────────────────

class HospitalResponse(BaseModel):
    id: int
    name: str
    city: str
    address: str
    phone: Optional[str] = None
    email: Optional[str] = None
    specializations: Optional[str] = None
    emergency_available: bool
    beds: int
    rating: float
    type: str
    established: Optional[int] = None
    image_color: str

    class Config:
        from_attributes = True
