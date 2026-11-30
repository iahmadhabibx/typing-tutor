from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import get_current_user
from app.models import User, UserPreferences
from app.schemas import PreferencesOut, PreferencesUpdate

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/preferences", response_model=PreferencesOut)
def get_preferences(user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> UserPreferences:
    if user.preferences is None:
        prefs = UserPreferences(user_id=user.id)
        db.add(prefs)
        db.commit()
        db.refresh(prefs)
        return prefs
    return user.preferences


@router.patch("/preferences", response_model=PreferencesOut)
def update_preferences(
    body: PreferencesUpdate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> UserPreferences:
    prefs = user.preferences
    if prefs is None:
        prefs = UserPreferences(user_id=user.id)
        db.add(prefs)
        db.flush()
    data = body.model_dump(exclude_unset=True)
    for key, value in data.items():
        setattr(prefs, key, value)
    db.commit()
    db.refresh(prefs)
    return prefs
