"""
Seed script — runs once on startup if tables are empty.
Inserts sample hospitals and doctors.
"""
from database.db import SessionLocal
from database.models import Hospital, Doctor


HOSPITALS = [
    {
        "name": "Apollo Hospitals",
        "city": "Delhi",
        "address": "Sarita Vihar, Mathura Road, New Delhi - 110076",
        "phone": "+91-11-2692-5858",
        "email": "info@apollodelhi.com",
        "specializations": "Cardiology,Neurology,Oncology,Orthopedics,Pediatrics",
        "emergency_available": True,
        "beds": 710,
        "rating": 4.8,
        "type": "Private",
        "established": 1996,
        "image_color": "#3b82f6",
    },
    {
        "name": "AIIMS Delhi",
        "city": "Delhi",
        "address": "Sri Aurobindo Marg, Ansari Nagar, New Delhi - 110029",
        "phone": "+91-11-2659-3308",
        "email": "director@aiims.edu",
        "specializations": "All Specializations,Research,Surgery,Medicine,Pediatrics",
        "emergency_available": True,
        "beds": 2478,
        "rating": 4.9,
        "type": "Government",
        "established": 1956,
        "image_color": "#10b981",
    },
    {
        "name": "Fortis Hospital",
        "city": "Mumbai",
        "address": "Mulund Goregaon Link Road, Mumbai - 400078",
        "phone": "+91-22-6767-8888",
        "email": "care@fortismumbai.com",
        "specializations": "Cardiology,Transplant,Oncology,Neurology,Orthopedics",
        "emergency_available": True,
        "beds": 315,
        "rating": 4.6,
        "type": "Private",
        "established": 2000,
        "image_color": "#ec4899",
    },
    {
        "name": "Lilavati Hospital",
        "city": "Mumbai",
        "address": "A-791, Bandra Reclamation, Bandra West, Mumbai - 400050",
        "phone": "+91-22-2675-1000",
        "email": "info@lilavatihospital.com",
        "specializations": "Cardiology,Gynecology,Orthopedics,Dermatology,Neurology",
        "emergency_available": True,
        "beds": 323,
        "rating": 4.7,
        "type": "Trust",
        "established": 1978,
        "image_color": "#8b5cf6",
    },
    {
        "name": "Manipal Hospital",
        "city": "Bangalore",
        "address": "98, HAL Airport Road, Bengaluru - 560017",
        "phone": "+91-80-2502-4444",
        "email": "info@manipalhospitals.com",
        "specializations": "Oncology,Cardiology,Neurosurgery,Transplant,Pediatrics",
        "emergency_available": True,
        "beds": 600,
        "rating": 4.7,
        "type": "Private",
        "established": 1991,
        "image_color": "#f59e0b",
    },
    {
        "name": "Narayana Health",
        "city": "Bangalore",
        "address": "258/A, Bommasandra, Anekal Taluk, Bengaluru - 560099",
        "phone": "+91-80-7122-2222",
        "email": "care@narayanahealth.org",
        "specializations": "Cardiac Surgery,Pediatric Cardiology,Orthopedics,Oncology",
        "emergency_available": True,
        "beds": 1000,
        "rating": 4.8,
        "type": "Private",
        "established": 2000,
        "image_color": "#ef4444",
    },
    {
        "name": "PGIMER",
        "city": "Chandigarh",
        "address": "Sector 12, Chandigarh - 160012",
        "phone": "+91-172-274-6018",
        "email": "pgimer@nic.in",
        "specializations": "Medicine,Surgery,Neurology,Cardiology,Pediatrics",
        "emergency_available": True,
        "beds": 1744,
        "rating": 4.8,
        "type": "Government",
        "established": 1962,
        "image_color": "#06b6d4",
    },
    {
        "name": "Ruby Hall Clinic",
        "city": "Pune",
        "address": "40, Sassoon Road, Pune - 411001",
        "phone": "+91-20-6645-5000",
        "email": "info@rubyhall.com",
        "specializations": "Cardiology,Neurology,Orthopedics,Gynecology,Oncology",
        "emergency_available": True,
        "beds": 500,
        "rating": 4.5,
        "type": "Private",
        "established": 1959,
        "image_color": "#dc2626",
    },
    {
        "name": "Care Hospital",
        "city": "Hyderabad",
        "address": "Exhibition Road, Nampally, Hyderabad - 500001",
        "phone": "+91-40-3041-4141",
        "email": "care@carehospitals.com",
        "specializations": "Cardiology,Oncology,Neurology,Transplant,Orthopedics",
        "emergency_available": True,
        "beds": 450,
        "rating": 4.6,
        "type": "Private",
        "established": 1997,
        "image_color": "#7c3aed",
    },
    {
        "name": "Christian Medical College",
        "city": "Vellore",
        "address": "Ida Scudder Road, Vellore - 632004",
        "phone": "+91-416-228-1000",
        "email": "info@cmcvellore.ac.in",
        "specializations": "All Specializations,Surgery,Neurology,Cardiology,Oncology",
        "emergency_available": True,
        "beds": 2600,
        "rating": 4.9,
        "type": "Trust",
        "established": 1900,
        "image_color": "#0891b2",
    },
]


DOCTORS = [
    # Cardiologists
    {
        "name": "Dr. Priya Sharma",
        "specialization": "Cardiologist",
        "hospital_name": "Apollo Hospitals",
        "qualification": "MBBS, MD (Cardiology), DM",
        "experience_years": 14,
        "rating": 4.9,
        "consultation_fee": 1200,
        "available_days": "Mon,Tue,Wed,Thu,Fri",
        "available_time": "10:00 AM - 02:00 PM",
        "patients_count": 3200,
        "image_placeholder": "#ec4899",
    },
    {
        "name": "Dr. Rajesh Kumar",
        "specialization": "Cardiologist",
        "hospital_name": "Fortis Hospital",
        "qualification": "MBBS, MD, DM (Cardiology)",
        "experience_years": 18,
        "rating": 4.8,
        "consultation_fee": 1500,
        "available_days": "Mon,Wed,Fri",
        "available_time": "09:00 AM - 01:00 PM",
        "patients_count": 4800,
        "image_placeholder": "#3b82f6",
    },
    # Neurologists
    {
        "name": "Dr. Ananya Singh",
        "specialization": "Neurologist",
        "hospital_name": "AIIMS Delhi",
        "qualification": "MBBS, MD, DM (Neurology)",
        "experience_years": 11,
        "rating": 4.9,
        "consultation_fee": 800,
        "available_days": "Tue,Thu,Sat",
        "available_time": "10:00 AM - 03:00 PM",
        "patients_count": 2700,
        "image_placeholder": "#8b5cf6",
    },
    {
        "name": "Dr. Vikram Nair",
        "specialization": "Neurologist",
        "hospital_name": "Manipal Hospital",
        "qualification": "MBBS, MD, DM (Neurology), Fellowship",
        "experience_years": 16,
        "rating": 4.7,
        "consultation_fee": 1300,
        "available_days": "Mon,Tue,Thu,Fri",
        "available_time": "11:00 AM - 04:00 PM",
        "patients_count": 3900,
        "image_placeholder": "#10b981",
    },
    # Dermatologists
    {
        "name": "Dr. Meera Joshi",
        "specialization": "Dermatologist",
        "hospital_name": "Lilavati Hospital",
        "qualification": "MBBS, MD (Dermatology)",
        "experience_years": 9,
        "rating": 4.8,
        "consultation_fee": 900,
        "available_days": "Mon,Wed,Fri,Sat",
        "available_time": "09:00 AM - 12:00 PM",
        "patients_count": 2100,
        "image_placeholder": "#f59e0b",
    },
    # Orthopedics
    {
        "name": "Dr. Suresh Patel",
        "specialization": "Orthopedic Surgeon",
        "hospital_name": "Ruby Hall Clinic",
        "qualification": "MBBS, MS (Orthopedics), DNB",
        "experience_years": 20,
        "rating": 4.9,
        "consultation_fee": 1100,
        "available_days": "Mon,Tue,Wed,Thu",
        "available_time": "08:00 AM - 12:00 PM",
        "patients_count": 5200,
        "image_placeholder": "#dc2626",
    },
    {
        "name": "Dr. Kavya Reddy",
        "specialization": "Orthopedic Surgeon",
        "hospital_name": "Care Hospital",
        "qualification": "MBBS, MS (Orthopedics), Fellowship (Sports Medicine)",
        "experience_years": 12,
        "rating": 4.7,
        "consultation_fee": 1000,
        "available_days": "Tue,Thu,Sat",
        "available_time": "10:00 AM - 02:00 PM",
        "patients_count": 2800,
        "image_placeholder": "#7c3aed",
    },
    # Pediatricians
    {
        "name": "Dr. Amit Verma",
        "specialization": "Pediatrician",
        "hospital_name": "Narayana Health",
        "qualification": "MBBS, MD (Pediatrics), Fellowship",
        "experience_years": 13,
        "rating": 4.9,
        "consultation_fee": 700,
        "available_days": "Mon,Tue,Wed,Thu,Fri,Sat",
        "available_time": "09:00 AM - 05:00 PM",
        "patients_count": 6100,
        "image_placeholder": "#0891b2",
    },
    # General Physician
    {
        "name": "Dr. Sunita Rao",
        "specialization": "General Physician",
        "hospital_name": "PGIMER",
        "qualification": "MBBS, MD (Internal Medicine)",
        "experience_years": 8,
        "rating": 4.6,
        "consultation_fee": 500,
        "available_days": "Mon,Tue,Wed,Thu,Fri",
        "available_time": "08:00 AM - 02:00 PM",
        "patients_count": 4300,
        "image_placeholder": "#ec4899",
    },
    # Gynecologist
    {
        "name": "Dr. Pooja Mehta",
        "specialization": "Gynecologist",
        "hospital_name": "Lilavati Hospital",
        "qualification": "MBBS, MD (OBG), Fellowship",
        "experience_years": 15,
        "rating": 4.8,
        "consultation_fee": 1000,
        "available_days": "Mon,Wed,Thu,Sat",
        "available_time": "10:00 AM - 02:00 PM",
        "patients_count": 3500,
        "image_placeholder": "#f59e0b",
    },
    # Psychiatrist
    {
        "name": "Dr. Arjun Menon",
        "specialization": "Psychiatrist",
        "hospital_name": "Christian Medical College",
        "qualification": "MBBS, MD (Psychiatry), DPM",
        "experience_years": 10,
        "rating": 4.7,
        "consultation_fee": 1200,
        "available_days": "Tue,Thu,Fri",
        "available_time": "11:00 AM - 03:00 PM",
        "patients_count": 1800,
        "image_placeholder": "#8b5cf6",
    },
    # Ophthalmologist
    {
        "name": "Dr. Neha Gupta",
        "specialization": "Ophthalmologist",
        "hospital_name": "Apollo Hospitals",
        "qualification": "MBBS, MS (Ophthalmology), FICO",
        "experience_years": 11,
        "rating": 4.8,
        "consultation_fee": 800,
        "available_days": "Mon,Tue,Thu,Fri",
        "available_time": "09:00 AM - 01:00 PM",
        "patients_count": 2900,
        "image_placeholder": "#10b981",
    },
    # ENT Specialist
    {
        "name": "Dr. Ravi Shankar",
        "specialization": "ENT Specialist",
        "hospital_name": "Manipal Hospital",
        "qualification": "MBBS, MS (ENT), DNB",
        "experience_years": 13,
        "rating": 4.6,
        "consultation_fee": 700,
        "available_days": "Mon,Wed,Fri,Sat",
        "available_time": "10:00 AM - 01:00 PM",
        "patients_count": 3100,
        "image_placeholder": "#3b82f6",
    },
    # Endocrinologist
    {
        "name": "Dr. Divya Krishnan",
        "specialization": "Endocrinologist",
        "hospital_name": "Fortis Hospital",
        "qualification": "MBBS, MD, DM (Endocrinology)",
        "experience_years": 12,
        "rating": 4.9,
        "consultation_fee": 1300,
        "available_days": "Tue,Wed,Thu",
        "available_time": "10:00 AM - 02:00 PM",
        "patients_count": 2200,
        "image_placeholder": "#ef4444",
    },
    # Gastroenterologist
    {
        "name": "Dr. Sanjay Bose",
        "specialization": "Gastroenterologist",
        "hospital_name": "AIIMS Delhi",
        "qualification": "MBBS, MD, DM (Gastroenterology)",
        "experience_years": 17,
        "rating": 4.8,
        "consultation_fee": 1100,
        "available_days": "Mon,Tue,Thu,Fri",
        "available_time": "09:00 AM - 01:00 PM",
        "patients_count": 3700,
        "image_placeholder": "#7c3aed",
    },
]


def seed():
    db = SessionLocal()
    try:
        # Only seed if tables are empty
        if db.query(Hospital).count() > 0:
            return

        print("🌱 Seeding hospitals and doctors...")

        # Insert hospitals
        hospital_map = {}
        for h_data in HOSPITALS:
            h = Hospital(**h_data)
            db.add(h)
            db.flush()
            hospital_map[h_data["name"]] = h.id

        # Insert doctors with hospital_id linkage
        for d_data in DOCTORS:
            hosp_name = d_data.pop("hospital_name")
            d = Doctor(
                **d_data,
                hospital_id=hospital_map.get(hosp_name),
                hospital_name=hosp_name,
                is_available=True,
            )
            db.add(d)

        db.commit()
        print(f"✅ Seeded {len(HOSPITALS)} hospitals and {len(DOCTORS)} doctors")

    except Exception as e:
        db.rollback()
        print(f"❌ Seed error: {e}")
    finally:
        db.close()


if __name__ == "__main__":
    from database.db import init_db
    init_db()
    seed()
