import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from app.main import app as fastapi_app
from app.database import Base, get_db
from app.core.security import create_access_token, hash_password
import app.models

@pytest.fixture
def client():
    test_engine = create_engine("sqlite://", connect_args={"check_same_thread":False}, poolclass=StaticPool)
    TestingSessionLocal = sessionmaker(
        bind=test_engine,
        autocommit=False,
        autoflush=False
    )
    Base.metadata.create_all(bind=test_engine)
    
    def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    fastapi_app.dependency_overrides[get_db] = override_get_db

    with TestClient(fastapi_app) as test_client:
        db = TestingSessionLocal()
        user = app.models.User(username="testuser", hashed_password=hash_password("TestPassword123!"))
        db.add(user)
        db.commit()
        db.refresh(user)

        token = create_access_token(user.id)
        db.close()

        try:
            with TestClient(fastapi_app) as test_client:
                test_client.headers.update({
                    "Authorization": f"Bearer {token}"
                })
                yield test_client
        finally:
            fastapi_app.dependency_overrides.pop(get_db, None)
            Base.metadata.drop_all(bind = test_engine)
            test_engine.dispose()