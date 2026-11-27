"""
Idempotent database seed script for UniGigs SASTRA Campus Marketplace.
Populates realistic SASTRA student accounts, wallets, and campus gigs into SQLite/PostgreSQL.
"""
import os
import sys
from datetime import datetime, timedelta, timezone
from decimal import Decimal

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app.database import Base, engine, SessionLocal
from app.models.user import User
from app.models.wallet import Wallet
from app.models.gig import Gig
from app.core.security import hash_password
from app.core.enums import GigStatus


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        students_data = [
            {
                "name": "Nithyashri R",
                "registration_number": "124003189",
                "email": "124003189@sastra.ac.in",
                "department": "School of Computing, SASTRA",
                "year": "3rd Year (Junior)",
                "bio": "Undergrad student at SASTRA Deemed University, Thanjavur. Passionate about software engineering, UI design, academic help, and campus activities.",
                "skills": ["Python & C++", "Fast Delivery", "Linear Algebra", "Web Development"],
                "trust_score": 94,
                "average_rating": 4.9,
                "completed_gigs_count": 14,
                "wallet_balance": Decimal("1200.00"),
                "locked_balance": Decimal("650.00"),
            },
            {
                "name": "Ananya Sen",
                "registration_number": "124003250",
                "email": "124003250@sastra.ac.in",
                "department": "Mathematics & Computing",
                "year": "2nd Year",
                "bio": "Math enthusiast at SASTRA. Love solving calculus problems, tutoring for mid-terms, and managing event logistics.",
                "skills": ["Calculus & Algebra", "Event Management", "LaTeX Formatting"],
                "trust_score": 92,
                "average_rating": 4.9,
                "completed_gigs_count": 9,
                "wallet_balance": Decimal("850.00"),
                "locked_balance": Decimal("450.00"),
            },
            {
                "name": "Vikram Verma",
                "registration_number": "124003310",
                "email": "124003310@sastra.ac.in",
                "department": "Electrical Engineering",
                "year": "4th Year",
                "bio": "Robotics enthusiast and tech troubleshooter. Helps with hardware debugging, microcontrollers, and campus pickups.",
                "skills": ["Arduino & Hardware", "Tech Repair", "Quick Delivery"],
                "trust_score": 91,
                "average_rating": 4.8,
                "completed_gigs_count": 17,
                "wallet_balance": Decimal("400.00"),
                "locked_balance": Decimal("0.00"),
            },
            {
                "name": "Sneha Patel",
                "registration_number": "124003420",
                "email": "124003420@sastra.ac.in",
                "department": "Mechanical Engineering",
                "year": "1st Year",
                "bio": "Freshman student ready to help with library errands, printout pickups, and hostel deliveries.",
                "skills": ["Campus Errands", "Fast Runner", "Note Taking"],
                "trust_score": 90,
                "average_rating": 5.0,
                "completed_gigs_count": 5,
                "wallet_balance": Decimal("500.00"),
                "locked_balance": Decimal("0.00"),
            },
        ]

        users_by_reg = {}
        pwd_hash = hash_password("password123")
        for s in students_data:
            user = db.query(User).filter(User.email == s["email"]).first()
            if not user:
                user = User(
                    name=s["name"],
                    registration_number=s["registration_number"],
                    email=s["email"],
                    hashed_password=pwd_hash,
                    department=s["department"],
                    year=s["year"],
                    bio=s["bio"],
                    skills=s["skills"],
                    is_verified=True,
                    trust_score=s["trust_score"],
                    average_rating=s["average_rating"],
                    completed_gigs_count=s["completed_gigs_count"],
                )
                db.add(user)
                db.flush()

            wallet = db.query(Wallet).filter(Wallet.user_id == user.id).first()
            if not wallet:
                wallet = Wallet(
                    user_id=user.id,
                    available_balance=s["wallet_balance"],
                    locked_balance=s["locked_balance"],
                )
                db.add(wallet)

            users_by_reg[s["registration_number"]] = user

        db.commit()

        # Remove leftover test-only gigs if present and seed SASTRA gigs if none of the demo gigs exist
        now = datetime.now(timezone.utc)
        sample_gigs = [
            {
                "title": "Print & Spiral Bind 60-Page Machine Learning Lab Manual",
                "description": "Download PDF from Drive, print 60 double-sided pages in color, spiral bind with a clear front cover, and drop at Central Library desk.",
                "category": "Printing",
                "reward_amount": 220.0,
                "location": "Central Library & Reading Hall",
                "estimated_duration": "45 mins",
                "deadline": now + timedelta(days=1),
                "required_skills": ["Printer Access", "Fast Delivery", "Document Binding"],
                "poster_reg": "124003189",
            },
            {
                "title": "DSLR Event Photography for IEEE Student Chapter Seminar",
                "description": "Capture high-res photos during 2-hour evening seminar at Science Block A. Raw files delivered via Google Drive.",
                "category": "Events",
                "reward_amount": 850.0,
                "location": "Science Block A",
                "estimated_duration": "2.5 hours",
                "deadline": now + timedelta(days=2),
                "required_skills": ["DSLR Photography", "Event Management"],
                "poster_reg": "124003420",
            },
            {
                "title": "Debug React Native Gradle Build Error on M2 Mac",
                "description": "Getting persistent Java home path and Gradle sync failed error while running android emulator. Need experienced dev for 30-min pair debugging.",
                "category": "Technical Help",
                "reward_amount": 450.0,
                "location": "Tech Park & Computer Labs",
                "estimated_duration": "30 mins",
                "deadline": now + timedelta(days=1),
                "required_skills": ["Web Development", "Python & C++", "Tech Repair"],
                "poster_reg": "124003310",
            },
            {
                "title": "Hold Front-Row Seat at Main Auditorium for Tech Fest Keynote",
                "description": "Reach Auditorium 30 minutes early and save two seats in row B for the guest lecture.",
                "category": "Errands",
                "reward_amount": 250.0,
                "location": "Sports Complex & Gymnasium",
                "estimated_duration": "40 mins",
                "deadline": now + timedelta(days=1),
                "required_skills": ["Campus Errands", "Fast Delivery"],
                "poster_reg": "124003250",
            },
            {
                "title": "Convert Handwritten Organic Chemistry Notes into Formatted PDF",
                "description": "Scan 15 handwritten pages of reaction mechanisms and type neat notes with formulas into Word/PDF document.",
                "category": "Academic Help",
                "reward_amount": 320.0,
                "location": "Science Block A",
                "estimated_duration": "1.5 hours",
                "deadline": now + timedelta(days=2),
                "required_skills": ["LaTeX Formatting", "Fast Delivery"],
                "poster_reg": "124003250",
            },
            {
                "title": "Canteen Fresh Fruit Juice & Sandwich Delivery to CS Lab 3",
                "description": "Pick up 2 Mango Smoothies + 2 Grilled Cheese Sandwiches from Canopy Cafe and deliver to Tech Park CS Lab 3.",
                "category": "Food",
                "reward_amount": 160.0,
                "location": "Tech Park & Computer Labs",
                "estimated_duration": "20 mins",
                "deadline": now + timedelta(hours=8),
                "required_skills": ["Fast Delivery", "Campus Errands"],
                "poster_reg": "124003310",
            },
        ]

        for g in sample_gigs:
            exists = db.query(Gig).filter(Gig.title == g["title"]).first()
            if not exists:
                poster = users_by_reg[g["poster_reg"]]
                db.add(Gig(
                    title=g["title"],
                    description=g["description"],
                    category=g["category"],
                    reward_amount=g["reward_amount"],
                    location=g["location"],
                    estimated_duration=g["estimated_duration"],
                    deadline=g["deadline"],
                    required_skills=g["required_skills"],
                    status=GigStatus.OPEN,
                    poster_id=poster.id,
                ))

        db.commit()
        print("Database seeded successfully.")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
