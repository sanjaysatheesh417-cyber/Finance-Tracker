def test_register_user(client):
    response = client.post(
        "/Auth/register",
        json={
            "username": "newuser",
            "password": "NewPassword123!"
        }
    )
    assert response.status_code == 201
    assert response.json()["username"] == "newuser"
    assert "hashed_password" not in response.json()

def test_login_with_correct_password(client):
    response = client.post(
        "/Auth/login",
        json={
            "username": "testuser",
            "password": "TestPassword123!"
        }
    )

    assert response.status_code == 200
    assert response.json()["token_type"] == "bearer"
    assert response.json()["access_token"]

def test_login_with_wrong_password_returns_401(client):
    response = client.post(
        "Auth/login",
        json={
            "username": "testuser",
            "password": "WrongPassword123!"
        }
    )
    assert response.status_code == 401

def test_protected_endpoint_without_token_returns_401(client):
    client.headers.pop("Authorization", None)
    response = client.get("/FinanceTracker/transactions")
    assert response.status_code == 401