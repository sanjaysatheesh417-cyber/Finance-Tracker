from decimal import Decimal

def make_budget(client):
    category_response = client.post(
        "/categories", json={"name": "food"}
    )
    assert category_response.status_code == 201
    category_id = category_response.json()["id"]

    response = client.post(
        "/budgets",
        json={
            "category_id": category_id,
            "year": 2026,
            "month": 11,
            "amount": "10000.00"
        }
    )
    assert response.status_code == 201
    return response.json()

def test_update_budget_amount(client):
    budget = make_budget(client)
    response = client.patch(
        f"/budgets/{budget['id']}", json={"amount": "12500.00"}
    )
    assert response.status_code == 200
    updated = response.json()
    assert Decimal(str(updated["amount"])) == Decimal("12500.00")
    assert updated["category_id"] == budget["category_id"]

def test_update_missing_budget_returns_404(client):
    response = client.patch(
        "/budgets/999999",
        json={"amount": "5000.00"}
    )
    assert response.status_code == 404

def test_user_cannot_access_another_users_budget(client):
    category_response = client.post(
        "/categories",
        json={"name":"user-a-budget-category"}
    )
    assert category_response.status_code == 201
    category_id = category_response.json()["id"]

    budget_response = client.post(
        "/budgets",
        json={
            "category_id": category_id,
            "year": 2026,
            "month": 11,
            "amount": "1000.00"
        }
    )
    assert budget_response.status_code == 201
    budget_id = budget_response.json()["id"]

    credentials = {
        "username": "userb",
        "password": "UserBPassword123!"
    }

    registration = client.post("/Auth/register", json=credentials)
    assert registration.status_code == 201

    login = client.post("/Auth/login", json=credentials)
    assert login.status_code == 200
    user_b_headers = {
        "Authorization": f"Bearer {login.json()['access_token']}"
    }

    listed = client.get(
        "/budgets",
        params={"year":2026, "month": 11},
        headers=user_b_headers
    )
    assert listed.status_code == 200
    assert all(item["id"] != budget_id for item in listed.json())

    updated = client.patch(
        f"/budgets/{budget_id}",
        json={"amount": "2000.00"},
        headers = user_b_headers
    )
    assert updated.status_code == 404