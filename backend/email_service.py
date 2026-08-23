"""Quote-request notifications into the owner's Gmail inbox.

Gmail SMTP with an app password, sending from the business account to itself.
Same-account delivery is the most reliable option while the business has no
domain of its own (no SPF/DKIM to fail). Swap to a transactional provider
(Resend/Postmark) once the domain is registered and verified.

Deliberate choices:
  - blocking smtplib, called only through FastAPI BackgroundTasks, so the
    form response never waits on SMTP,
  - every exception swallowed and logged: a mail failure must never turn a
    saved lead into an error for the customer,
  - From is the authenticated business address and Reply-To is the customer,
    so hitting Reply in Gmail on a phone answers the customer directly,
  - no credentials in logs, ever.
"""

import html
import logging
import os
import smtplib
import ssl
from email.message import EmailMessage

logger = logging.getLogger(__name__)


def email_configured() -> bool:
    return bool(
        os.environ.get("GMAIL_SMTP_USER")
        and os.environ.get("GMAIL_SMTP_APP_PASSWORD")
        and os.environ.get("GMAIL_NOTIFICATION_TO")
    )


def send_contact_notification(
    *,
    name: str,
    email: str,
    phone: str,
    service: str,
    message: str,
) -> None:
    if not email_configured():
        logger.warning("Quote notification skipped: Gmail SMTP is not configured")
        return

    host = os.environ.get("GMAIL_SMTP_HOST", "smtp.gmail.com")
    port = int(os.environ.get("GMAIL_SMTP_PORT", "465"))
    username = os.environ["GMAIL_SMTP_USER"]
    app_password = os.environ["GMAIL_SMTP_APP_PASSWORD"].replace(" ", "")
    recipient = os.environ["GMAIL_NOTIFICATION_TO"]

    phone = phone or "not given"
    service = service or "not specified"

    plain = (
        "New quote request from the Blandi Land website\n\n"
        f"Name:    {name}\n"
        f"Phone:   {phone}\n"
        f"Email:   {email}\n"
        f"Service: {service}\n\n"
        "Message:\n"
        f"{message}\n\n"
        "Reply to this email and it goes straight back to the customer.\n"
    )

    def esc(value: str) -> str:
        return html.escape(value or "")

    body = esc(message).replace("\n", "<br>")
    html_body = f"""<html><body style="font-family:Arial,Helvetica,sans-serif;color:#242823">
      <p style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#476932;margin:0 0 6px">
        Blandi Land website
      </p>
      <h2 style="margin:0 0 18px;font-size:20px">New quote request</h2>
      <table cellpadding="6" cellspacing="0" style="font-size:15px;border-collapse:collapse">
        <tr><td><strong>Name</strong></td><td>{esc(name)}</td></tr>
        <tr><td><strong>Phone</strong></td><td><a href="tel:{esc(phone)}">{esc(phone)}</a></td></tr>
        <tr><td><strong>Email</strong></td><td><a href="mailto:{esc(email)}">{esc(email)}</a></td></tr>
        <tr><td><strong>Service</strong></td><td>{esc(service)}</td></tr>
      </table>
      <p style="margin:18px 0 6px"><strong>Message</strong></p>
      <p style="margin:0;line-height:1.6">{body}</p>
      <p style="margin:24px 0 0;font-size:13px;color:#63685E">
        Hit Reply and it goes straight back to the customer.
      </p>
    </body></html>"""

    msg = EmailMessage()
    msg["From"] = username
    msg["To"] = recipient
    msg["Reply-To"] = email
    msg["Subject"] = f"New quote request — {name} ({service})"
    msg.set_content(plain)
    msg.add_alternative(html_body, subtype="html")

    try:
        if port == 465:
            with smtplib.SMTP_SSL(host, port, context=ssl.create_default_context(), timeout=20) as smtp:
                smtp.login(username, app_password)
                smtp.send_message(msg)
        else:
            with smtplib.SMTP(host, port, timeout=20) as smtp:
                smtp.ehlo()
                smtp.starttls(context=ssl.create_default_context())
                smtp.ehlo()
                smtp.login(username, app_password)
                smtp.send_message(msg)
        logger.info("Quote notification sent for submission from %s", name)
    except Exception:
        logger.exception("Quote notification failed to send (the lead is still saved)")
