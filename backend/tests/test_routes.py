from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_generate_palette():
    response = client.post(
        "/palettes/generate",
        json={"base_color": "#3366CC", "harmony": "complementary", "count": 2},
    )
    assert response.status_code == 200
    body = response.json()
    assert len(body["colors"]) == 2


def test_get_color():
    response = client.get("/colors/%23FF0000")
    assert response.status_code == 200
    assert response.json()["hex"] == "#FF0000"


def test_shift_colors():
    response = client.post(
        "/colors/shift",
        json={"target_colors": ["#FF0000"], "palette_colors": ["#0000FF", "#00FF00"]},
    )
    assert response.status_code == 200
    body = response.json()
    assert len(body) == 1
    assert "shifted" in body[0]
