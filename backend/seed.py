import requests
import random
import uuid
from datetime import datetime, timedelta

BASE_URL = "http://localhost:8023"


def seed():
    res = requests.post(f"{BASE_URL}/auth/register", json={"email": "demo@example.com", "password": "demo1234"})
    if res.status_code not in (200, 201, 400):
        print("Register failed:", res.text)
        return

    login_res = requests.post(
        f"{BASE_URL}/auth/login",
        data={"username": "demo@example.com", "password": "demo1234"},
        headers={"Content-Type": "application/x-www-form-urlencoded"},
    )
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    paths = [
        ["/home", "/category", "/product", "/cart", "/checkout", "/purchase"],
        ["/home", "/search", "/product", "/cart", "/purchase"],
        ["/home", "/product", "/cart", "/checkout"],
        ["/home", "/category", "/product", "/cart"],
        ["/home", "/search", "/product", "/purchase"],
        ["/home", "/category"],
        ["/home", "/product"],
    ]

    now = datetime(2024, 6, 1)
    for i in range(60):
        session_id = str(uuid.uuid4())
        path = random.choice(paths)
        t = now + timedelta(days=random.randint(0, 30))
        for page in path:
            if page == "/purchase":
                event_type = "purchase"
            elif page == "/checkout":
                event_type = "checkout"
            elif page == "/cart":
                event_type = "add_to_cart"
            elif page == "/product":
                event_type = "product_view"
            elif page == "/search":
                event_type = "search"
            else:
                event_type = "page_view"
            requests.post(
                f"{BASE_URL}/events/",
                json={
                    "session_id": session_id,
                    "event_type": event_type,
                    "page": page,
                    "timestamp": t.isoformat(),
                },
                headers=headers,
            )
            t += timedelta(seconds=random.randint(30, 300))

    print("Seeded 60 sessions with demo@example.com / demo1234")


if __name__ == "__main__":
    seed()
