# support-crm
# Support CRM System

A simple full-stack Support CRM application built using FastAPI, SQLite, HTML, CSS, and JavaScript.

---

# Features

* Create support tickets
* Auto-generated Ticket IDs
* Ticket timestamp generation
* View all tickets
* Search tickets
* Filter tickets by status
* Detailed ticket view
* Update ticket status
* Dark/Light mode
* Responsive and clean UI

---

# Tech Stack

## Backend

* FastAPI
* SQLAlchemy
* SQLite
* Python

## Frontend

* HTML
* CSS
* JavaScript

---

# Project Structure

```bash
support-crm/
│
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   └── support_crm.db
│
├── frontend/
│   ├── index.html
│   ├── create-ticket.html
│   ├── ticket-detail.html
│   ├── update-ticket.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

---

# API Endpoints

| Method | Endpoint      | Description          |
| ------ | ------------- | -------------------- |
| POST   | /tickets      | Create ticket        |
| GET    | /tickets      | Fetch all tickets    |
| GET    | /tickets/{id} | Fetch single ticket  |
| PUT    | /tickets/{id} | Update ticket status |

---

# Setup Instructions

## Clone Repository

```bash
git clone <your-github-repo-link>
```

---

## Backend Setup

```bash
cd backend
```

Create virtual environment:

```bash
python -m venv venv
```

Activate virtual environment:

### Windows

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install fastapi uvicorn sqlalchemy
```

Run backend server:

```bash
uvicorn main:app --reload
```

Backend runs on:

```bash
http://127.0.0.1:8000
```

---

## Frontend Setup

Open frontend files using VS Code Live Server.

Frontend pages:

* index.html
* create-ticket.html
* ticket-detail.html
* update-ticket.html

---

# Screenshots

## Dashboard Page

![Dashboard](screenshots/dashboard.png)

---

## Create Ticket Page

![Dashboard](screenshots/create.png)

---

## Ticket Details Page
![Dashboard](screenshots/details.png)

---

## Update Ticket Page

![Dashboard](screenshots/update.png)

---



# Author
Romaan Shaikh
