# 🌍 Travella

**Travella** is a full-featured travel booking web application built with **Django**, **Django Channels**, and **Daphne**. It provides an end-to-end platform for travelers to discover tour packages, explore itineraries, book trips, upload payment slips, leave reviews, and chat with support in real time—paired with a dedicated management dashboard for administrators and moderators.

---

## ✨ Key Features

- **Tour Discovery & Packages** — Browse curated travel packages by category, view detailed multi-day itineraries, photo galleries, and customer reviews.
- **Booking & Reservations** — End-to-end trip booking workflow with reservation tracking, payment request/slip submission, and refund handling.
- **Real-Time Support Chat** — Live WebSocket-powered customer support chat built with Django Channels and Daphne (`ws/chat/<customer_id>/`).
- **Customer Portal** — Manage profiles, view booking history, receive notifications, and customize account settings.
- **Admin & Moderator Dashboard** — Role-based access (`admin` and `mod`) for managing packages, categories, bookings, payments, staff, analytics charts, and access logs.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Backend** | Python, Django 6.1, Django Channels 4.3 |
| **ASGI Server** | Daphne 4.2 (HTTP & WebSocket) |
| **Frontend** | HTML, CSS, JavaScript (Django Templates) |
| **Database** | SQLite (`db.sqlite3`) |
| **Media & Imaging** | Pillow |

---

## 📁 Project Structure

```text
travella/
├── README.md
└── webapp/
    ├── manage.py
    ├── requirements.txt
    ├── db.sqlite3
    ├── media/                  # Uploaded itineraries, slips, profile photos
    ├── webapp/                 # Django project config (settings, urls, asgi, wsgi)
    └── travella/               # Main application
        ├── controllers/        # View controllers
        ├── domains/            # Domain models (accounts, tours, bookings, chat, etc.)
        ├── dtos/               # Data transfer objects
        ├── fixtures/           # Seed & fixture JSON files (e.g. load_accounts.json)
        ├── middlewares/        # Custom auth middleware
        ├── routes/             # URL routing per role/module
        ├── services/           # Business logic layer
        ├── static/             # CSS, JS, and static images
        ├── templates/          # HTML templates (public, customer, admin, auth, support)
        ├── consumers.py        # WebSocket consumers for real-time chat
        └── routing.py          # WebSocket URL patterns
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yewontaung/travella.git
cd travella/webapp
```

### 2. Create & Activate a Virtual Environment

**Windows (Command Prompt / PowerShell):**
```cmd
python -m venv .venv
.venv\Scripts\activate
```

**macOS / Linux:**
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Apply Migrations & Load Initial Accounts

```bash
python manage.py migrate
python manage.py loaddata load_accounts.json
```

> [!NOTE]
> `load_accounts.json` seeds the default `admin@gmail.com` (admin/superuser) and `mod@gmail.com` (moderator/staff) accounts from `travella/fixtures/load_accounts.json`.

### 5. Run the Application

Start the ASGI server with Daphne (supports both HTTP and WebSockets):

```bash
daphne -p 8000 webapp.asgi:application
```

For same networks

```bash
daphne -b 0.0.0.0 -p 8000 webapp.asgi:application
```

Once running, open your browser and visit `http://127.0.0.1:8000/public/` (or `http://127.0.0.1:8000/auth/sign-in/`).
