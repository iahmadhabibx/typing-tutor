def test_health(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_register_login_and_me(client):
    reg = client.post(
        "/api/auth/register",
        json={"email": "learner@example.com", "password": "password123", "display_name": "Learner"},
    )
    assert reg.status_code == 200
    tokens = reg.json()
    assert "access_token" in tokens

    me = client.get("/api/auth/me", headers={"Authorization": f"Bearer {tokens['access_token']}"})
    assert me.status_code == 200
    assert me.json()["email"] == "learner@example.com"

    login = client.post(
        "/api/auth/login",
        json={"email": "learner@example.com", "password": "password123"},
    )
    assert login.status_code == 200


def test_attempt_unlocks_next_lesson(client):
    reg = client.post(
        "/api/auth/register",
        json={"email": "prog@example.com", "password": "password123", "display_name": "Prog"},
    )
    token = reg.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    progress = client.get("/api/progress", headers=headers).json()
    first = next(p for p in progress["lessons"] if p["lesson_id"] == "l1-intro")
    assert first["status"] == "available"

    attempt = client.post(
        "/api/attempts",
        headers=headers,
        json={
            "exercise_id": "ex1",
            "lesson_id": "l1-intro",
            "wpm": 12,
            "gross_wpm": 12,
            "accuracy": 98,
            "correct_chars": 40,
            "incorrect_chars": 1,
            "duration_ms": 30000,
            "key_events_summary": [
                {"key": "a", "hits": 10, "misses": 1, "avg_latency_ms": 120, "finger": "left-pinky"}
            ],
            "mastered": True,
        },
    )
    assert attempt.status_code == 200
    body = attempt.json()
    assert body["xp_earned"] > 0

    progress2 = client.get("/api/progress", headers=headers).json()
    intro = next(p for p in progress2["lessons"] if p["lesson_id"] == "l1-intro")
    keyboard = next(p for p in progress2["lessons"] if p["lesson_id"] == "l1-keyboard")
    assert intro["status"] == "completed"
    assert keyboard["status"] == "available"


def test_invalid_login(client):
    res = client.post(
        "/api/auth/login",
        json={"email": "missing@example.com", "password": "password123"},
    )
    assert res.status_code == 401
