"""
Seed script to load incidents from CSV into the database.

Usage:
    python seed_data.py
"""
import csv
from datetime import datetime
from app.database import SessionLocal, engine
from app.models import Incident, Base


def seed_incidents():
    """Load incidents from CSV file into database"""

    # Create tables if they don't exist
    Base.metadata.create_all(bind=engine)

    # Create database session
    db = SessionLocal()

    try:
        # Clear existing data
        print("🗑️  Clearing existing incidents...")
        db.query(Incident).delete()
        db.commit()

        # Read CSV and insert incidents
        print("📂 Reading incidents.csv...")
        csv_path = "../incidents.csv"

        with open(csv_path, 'r') as file:
            csv_reader = csv.DictReader(file)
            incidents = []

            for row in csv_reader:
                incident = Incident(
                    id=row['id'],
                    timestamp=datetime.fromisoformat(row['timestamp']),
                    type=row['type'],
                    severity=row['severity'],
                    response_time_seconds=int(row['response_time_seconds']),
                    call_answer_time_seconds=int(row['call_answer_time_seconds']),
                    ai_summary=row['ai_summary']
                )
                incidents.append(incident)

            # Bulk insert for better performance
            print(f"💾 Inserting {len(incidents)} incidents...")
            db.bulk_save_objects(incidents)
            db.commit()

            print(f"✅ Successfully seeded {len(incidents)} incidents!")

    except Exception as e:
        print(f"❌ Error seeding data: {e}")
        db.rollback()
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed_incidents()
