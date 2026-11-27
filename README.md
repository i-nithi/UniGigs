# UniGigs — Campus Student Gig Marketplace & Micro-Earnings Platform

UniGigs is a student-to-student campus gig marketplace built for **SASTRA Deemed University, Thanjavur**. Verified students can post campus tasks, browse smart-matched gigs, coordinate over in-app messaging, track work through a full gig lifecycle, and manage simulated UPI escrow payments and peer ratings.

## Key Features

- **SASTRA Student Authentication & OTP Verification**: Registration number + `@sastra.ac.in` email verification, JWT-authenticated FastAPI backend, and instant demo accounts for offline/local preview.
- **Smart Campus Gig Matching**: Scores open tasks by student skills, preferred categories, reward range, schedule, and campus location.
- **Marketplace & Rich Filtering**: Full-text search, category chips, sorting (`Best Match`, `Newest`, `Highest/Lowest Reward`, `Urgent Deadline`), location/reward/status filter modal, and gig bookmarking.
- **End-to-End Gig Lifecycle & Escrow**:
  - `Open / Available` → `Apply / Select Worker` → `Escrow Lock` → `Start Work (In Progress)` → `Submit Work Proof` → `Confirm Completion, Release Payout & Rate Worker`.
- **Payments & Escrow Ledger**: Wallet overview (Available Balance, Lifetime Earnings, Pending Escrow), simulated UPI deposit/withdrawal modal, and filterable transaction ledger.
- **In-App Messaging, Notifications & Profile**: Split-panel campus chat, real-time unread badges, notification filters, profile stats, skill tags, and dynamic 5-star review breakdown.
- **Light & Dark Theme Support**: Crafted with a cohesive 6-color palette (`#10243c`, `#853d5d`, `#aa4f67`, `#e26b6d`, `#f47a7b`, `#e9b78a`) and responsive layouts for desktop, tablet, and mobile.

## Project Structure

- [index.html](index.html) — Single-page application shell and views/modals
- [style.css](style.css) — 6-color responsive design system (Light & Midnight Navy Dark themes)
- [api.js](api.js) — Frontend REST API client (`UserAPI`, `GigAPI`, `ApplicationAPI`, `PaymentAPI`, `NotificationAPI`, `ReviewAPI`, `UploadAPI`)
- [java.js](java.js) — Frontend state manager, smart matcher, lifecycle engine, and local demo persistence
- [backend/](backend/) — FastAPI + SQLAlchemy + Alembic backend (PostgreSQL with automatic SQLite fallback)
  - [backend/app/main.py](backend/app/main.py) — FastAPI entrypoint & router registration
  - [backend/seed_db.py](backend/seed_db.py) — Idempotent SASTRA demo database seeder
  - [backend/tests/test_api.py](backend/tests/test_api.py) — End-to-end API lifecycle test suite

## Running the Project

### 1. Start the Backend API (FastAPI)

```bash
cd backend
pip install -r requirements.txt
python seed_db.py
uvicorn app.main:app --reload --port 8000
```

Interactive Swagger API documentation is available at `http://localhost:8000/docs`.

### 2. Serve the Frontend

From the repository root:

```bash
python -m http.server 5500
```

Open `http://localhost:5500` in your browser. (The frontend also works standalone with pre-seeded demo data when opened directly.)

### 3. Demo Student Credentials

- **Nithyashri R**: Registration No `124003189` (`124003189@sastra.ac.in`), Password `password123`
- **Ananya Sen**: Registration No `124003250` (`124003250@sastra.ac.in`), Password `password123`

## Running Backend Tests

```bash
cd backend
python -m unittest tests/test_api.py -v
```
