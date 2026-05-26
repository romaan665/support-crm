from fastapi import FastAPI, Query
from database import engine, Base, SessionLocal
from sqlalchemy import or_
import models
import schemas
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

@app.get("/")
def home():
    return {"message": "Support CRM API Running"}


@app.get("/tickets")
def get_tickets(
    status: str = None,
    search: str = None
):

    db = SessionLocal()

    query = db.query(models.Ticket)

    if status:
        query = query.filter(models.Ticket.status == status)

    if search:
        query = query.filter(
            or_(
                models.Ticket.customer_name.contains(search),
                models.Ticket.customer_email.contains(search),
                models.Ticket.subject.contains(search),
                models.Ticket.description.contains(search)
            )
        )

    tickets = query.all()

    db.close()

    return tickets

@app.put("/tickets/{ticket_id}")
def update_ticket(ticket_id: int, updated_ticket: schemas.TicketUpdate):

    db = SessionLocal()

    ticket = db.query(models.Ticket).filter(models.Ticket.id == ticket_id).first()

    ticket.status = updated_ticket.status

    db.commit()

    db.refresh(ticket)

    db.close()

    return {
        "message": "Ticket updated successfully"
    }

@app.get("/tickets/{ticket_id}")
def get_ticket(ticket_id: int):

    db = SessionLocal()

    ticket = db.query(models.Ticket).filter(models.Ticket.id == ticket_id).first()

    db.close()

    return ticket

@app.post("/tickets")
def create_ticket(ticket: schemas.TicketCreate):

    db = SessionLocal()

    ticket_count = db.query(models.Ticket).count() + 1

    generated_ticket_id = f"TKT-{ticket_count:03}"

    new_ticket = models.Ticket(

        ticket_id=generated_ticket_id,

        customer_name=ticket.customer_name,

        customer_email=ticket.customer_email,

        subject=ticket.subject,

        description=ticket.description
    )

    db.add(new_ticket)

    db.commit()

    db.refresh(new_ticket)

    db.close()

    return {
        "message": "Ticket created successfully"
    }