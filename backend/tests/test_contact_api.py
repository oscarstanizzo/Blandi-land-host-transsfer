"""Backend API tests for Blandi Land"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')
# Fallback to reading frontend/.env
if not BASE_URL:
    with open('/app/frontend/.env') as f:
        for line in f:
            if line.startswith('REACT_APP_BACKEND_URL='):
                BASE_URL = line.split('=', 1)[1].strip().rstrip('/')


@pytest.fixture
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Health check
def test_health(api):
    r = api.get(f"{BASE_URL}/api/health", timeout=15)
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}


# Contact submission create + persistence
def test_create_contact_and_persist(api):
    unique = f"TEST_{uuid.uuid4().hex[:8]}"
    payload = {
        "name": f"{unique} Tester",
        "email": f"{unique}@example.com",
        "phone": "555-1234",
        "service": "Lawn Mowing",
        "message": "Please send me a free quote."
    }
    r = api.post(f"{BASE_URL}/api/contact", json=payload, timeout=15)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["name"] == payload["name"]
    assert data["email"] == payload["email"]
    assert data["service"] == "Lawn Mowing"
    assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
    assert "created_at" in data
    created_id = data["id"]

    # Verify persisted via GET
    r2 = api.get(f"{BASE_URL}/api/contact", timeout=15)
    assert r2.status_code == 200
    items = r2.json()
    assert isinstance(items, list)
    matched = [x for x in items if x["id"] == created_id]
    assert len(matched) == 1, f"Created contact not found via GET /api/contact"
    assert matched[0]["email"] == payload["email"]


# Validation: invalid email
def test_create_contact_invalid_email(api):
    payload = {
        "name": "Tester",
        "email": "not-an-email",
        "message": "hello"
    }
    r = api.post(f"{BASE_URL}/api/contact", json=payload, timeout=15)
    assert 400 <= r.status_code < 500, f"Expected 4xx, got {r.status_code}"


# Validation: missing required fields
def test_create_contact_missing_required(api):
    r = api.post(f"{BASE_URL}/api/contact", json={"name": "X"}, timeout=15)
    assert 400 <= r.status_code < 500


# GET /api/contact list shape + no Mongo _id leakage
def test_list_contacts_shape(api):
    r = api.get(f"{BASE_URL}/api/contact", timeout=20)
    assert r.status_code == 200
    data = r.json()
    assert isinstance(data, list)
    for d in data[:20]:
        assert "_id" not in d
        for k in ("id", "name", "email", "message", "created_at"):
            assert k in d


# Static media used by the Featured project section must be reachable
@pytest.mark.parametrize("path,ctype", [
    ("/photos/featured-project-walkthrough.mp4", "video/mp4"),
    ("/photos/featured-project-walkthrough-poster.jpg", "image/jpeg"),
    ("/photos/hero-front-yard-armour-stone-1000.jpg", "image/jpeg"),
])
def test_static_media_available(api, path, ctype):
    r = api.get(f"{BASE_URL}{path}", timeout=30)
    assert r.status_code == 200
    assert ctype in r.headers.get("content-type", "")
    assert len(r.content) > 1000
