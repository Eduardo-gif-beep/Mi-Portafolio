import os
import smtplib
from email.message import EmailMessage

from dotenv import load_dotenv

load_dotenv()


def send_contact_email(
    name: str,
    sender_email: str,
    message: str,
) -> None:
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    contact_email = os.getenv("CONTACT_EMAIL")

    if not all(
        [
            smtp_host,
            smtp_user,
            smtp_password,
            contact_email,
        ]
    ):
        raise RuntimeError("SMTP configuration is incomplete")

    email = EmailMessage()

    email["Subject"] = f"Nuevo mensaje desde tu portafolio — {name}"
    email["From"] = smtp_user
    email["To"] = contact_email
    email["Reply-To"] = sender_email

    email.set_content(
        f"""Nuevo mensaje recibido desde tu portafolio.

Nombre: {name}
Correo: {sender_email}

Mensaje:
{message}
"""
    )

    with smtplib.SMTP(smtp_host, smtp_port) as smtp:
        smtp.starttls()
        smtp.login(smtp_user, smtp_password)
        smtp.send_message(email)
