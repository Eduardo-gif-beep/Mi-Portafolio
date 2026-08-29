from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, EmailStr, Field
from fastapi.middleware.cors import CORSMiddleware

from services.email import send_contact_email

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ContactMessage(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    message: str = Field(min_length=10, max_length=2000)


@app.get("/")
def root():
    return {"message": "Portfolio API is running"}


@app.post("/contact")
def send_contact_message(data: ContactMessage):
    try:
        send_contact_email(
            name=data.name,
            sender_email=data.email,
            message=data.message,
        )

        return {
            "message": "Message sent successfully"
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to send message",
        )