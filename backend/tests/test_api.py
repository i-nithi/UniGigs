import os
import sys
import unittest

os.environ["TESTING"] = "true"
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi.testclient import TestClient
from app.main import app
from app.database import Base, engine


class UniGigsAPITestCase(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        Base.metadata.drop_all(bind=engine)
        Base.metadata.create_all(bind=engine)
        cls.client = TestClient(app)

    @classmethod
    def tearDownClass(cls):
        cls.client.close()
        Base.metadata.drop_all(bind=engine)
        engine.dispose()
        if os.path.exists("./test_unigigs.db"):
            os.remove("./test_unigigs.db")

    def test_health_and_root(self):
        r1 = self.client.get("/")
        self.assertEqual(r1.status_code, 200)
        self.assertEqual(r1.json()["status"], "ok")

        r2 = self.client.get("/health")
        self.assertEqual(r2.status_code, 200)
        self.assertEqual(r2.json()["status"], "healthy")

    def test_full_gig_escrow_review_lifecycle(self):
        # 1. Signup Poster and Worker
        poster_res = self.client.post("/auth/signup", json={
            "name": "Poster Student",
            "registration_number": "124001111",
            "email": "124001111@sastra.ac.in",
            "password": "password123"
        })
        self.assertEqual(poster_res.status_code, 201, poster_res.text)
        poster_token = poster_res.json()["access_token"]
        poster_headers = {"Authorization": f"Bearer {poster_token}"}

        worker_res = self.client.post("/auth/signup", json={
            "name": "Worker Student",
            "registration_number": "124002222",
            "email": "124002222@sastra.ac.in",
            "password": "password123"
        })
        self.assertEqual(worker_res.status_code, 201, worker_res.text)
        worker_token = worker_res.json()["access_token"]
        worker_id = worker_res.json()["user"]["id"]
        worker_headers = {"Authorization": f"Bearer {worker_token}"}

        # 2. Poster creates a Gig
        gig_res = self.client.post("/gigs", headers=poster_headers, json={
            "title": "Print 30 Pages Lab Record",
            "description": "Double sided color print and deliver to Library.",
            "category": "Printing",
            "reward_amount": 250.0,
            "location": "Central Library & Reading Hall",
            "estimated_duration": "30 mins",
            "required_skills": ["Printing", "Delivery"]
        })
        self.assertEqual(gig_res.status_code, 201, gig_res.text)
        gig_id = gig_res.json()["id"]

        # 3. List gigs & filter
        list_res = self.client.get("/gigs?category=Printing")
        self.assertEqual(list_res.status_code, 200)
        self.assertGreaterEqual(list_res.json()["total"], 1)

        # 4. Worker applies
        app_res = self.client.post(f"/gigs/{gig_id}/applications", headers=worker_headers, json={
            "message": "I have a color printer in Hostel 3 and can drop it off.",
            "estimated_time": "25 mins"
        })
        self.assertEqual(app_res.status_code, 201, app_res.text)
        app_id = app_res.json()["id"]

        # 5. Poster selects worker & locks escrow
        sel_res = self.client.post(f"/applications/{app_id}/select", headers=poster_headers)
        self.assertEqual(sel_res.status_code, 200, sel_res.text)

        lock_res = self.client.post("/payment/lock", headers=poster_headers, json={"gig_id": gig_id})
        self.assertEqual(lock_res.status_code, 200, lock_res.text)
        self.assertEqual(lock_res.json()["escrow_status"], "LOCKED")

        # 6. Worker starts and submits work
        start_res = self.client.post(f"/gigs/{gig_id}/start", headers=worker_headers)
        self.assertEqual(start_res.status_code, 200, start_res.text)

        submit_res = self.client.post(f"/gigs/{gig_id}/submit", headers=worker_headers, json={
            "submission_note": "Printed and handed over at Library front desk."
        })
        self.assertEqual(submit_res.status_code, 200, submit_res.text)

        # 7. Poster completes gig (auto-releases escrow)
        comp_res = self.client.post(f"/gigs/{gig_id}/complete", headers=poster_headers)
        self.assertEqual(comp_res.status_code, 200, comp_res.text)
        self.assertEqual(comp_res.json()["gig"]["status"], "COMPLETED")

        # 8. Check worker wallet increased by 250
        w_wallet = self.client.get("/wallet", headers=worker_headers)
        self.assertEqual(w_wallet.status_code, 200)
        self.assertEqual(float(w_wallet.json()["available_balance"]), 10250.0)

        # 9. Poster leaves review
        rev_res = self.client.post("/reviews", headers=poster_headers, json={
            "gig_id": gig_id,
            "rating": 5,
            "comment": "Fast and neat printing!"
        })
        self.assertEqual(rev_res.status_code, 201, rev_res.text)

        reviews_list = self.client.get(f"/reviews/user/{worker_id}")
        self.assertEqual(reviews_list.status_code, 200)
        self.assertEqual(len(reviews_list.json()), 1)


if __name__ == "__main__":
    unittest.main()
