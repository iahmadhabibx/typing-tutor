from __future__ import annotations

from datetime import date, datetime, timedelta, timezone

from sqlalchemy.orm import Session

from app.models import User, UserAchievement, UserStreak

ACHIEVEMENTS = {
    "first_lesson": {"xp": 50, "title": "First Steps"},
    "accuracy_95": {"xp": 75, "title": "Sharp Shooter"},
    "accuracy_100": {"xp": 120, "title": "Perfect Precision"},
    "wpm_40": {"xp": 80, "title": "Getting Speedy"},
    "wpm_60": {"xp": 120, "title": "Swift Fingers"},
    "wpm_80": {"xp": 180, "title": "Typing Ace"},
    "streak_3": {"xp": 60, "title": "Habit Forming"},
    "streak_7": {"xp": 140, "title": "Week Warrior"},
    "streak_30": {"xp": 400, "title": "Dedicated Typist"},
    "level_1_complete": {"xp": 100, "title": "Home Row Hero"},
    "level_3_complete": {"xp": 200, "title": "Three Rows Strong"},
    "level_8_complete": {"xp": 500, "title": "Touch Typing Graduate"},
    "practice_60min": {"xp": 100, "title": "Hour of Power"},
}


def ensure_streak(db: Session, user: User) -> UserStreak:
    if user.streak is None:
        streak = UserStreak(user_id=user.id)
        db.add(streak)
        db.flush()
        user.streak = streak
    return user.streak


def update_streak_on_practice(db: Session, user: User, practice_day: date | None = None) -> UserStreak:
    streak = ensure_streak(db, user)
    today = practice_day or datetime.now(timezone.utc).date()
    if streak.last_practice_date == today:
        return streak
    if streak.last_practice_date == today - timedelta(days=1):
        streak.current_streak += 1
    else:
        streak.current_streak = 1
    streak.longest_streak = max(streak.longest_streak, streak.current_streak)
    streak.last_practice_date = today
    return streak


def award_achievement(db: Session, user: User, achievement_id: str) -> UserAchievement | None:
    if achievement_id not in ACHIEVEMENTS:
        return None
    existing = (
        db.query(UserAchievement)
        .filter(UserAchievement.user_id == user.id, UserAchievement.achievement_id == achievement_id)
        .first()
    )
    if existing:
        return None
    row = UserAchievement(user_id=user.id, achievement_id=achievement_id)
    db.add(row)
    streak = ensure_streak(db, user)
    streak.xp_total += ACHIEVEMENTS[achievement_id]["xp"]
    db.flush()
    return row


def evaluate_attempt_achievements(
    db: Session,
    user: User,
    *,
    accuracy: float,
    wpm: float,
    mastered: bool,
    lesson_id: str,
) -> list[str]:
    earned: list[str] = []
    candidates: list[str] = []
    if mastered:
        candidates.append("first_lesson")
    if accuracy >= 95:
        candidates.append("accuracy_95")
    if accuracy >= 100:
        candidates.append("accuracy_100")
    if wpm >= 40:
        candidates.append("wpm_40")
    if wpm >= 60:
        candidates.append("wpm_60")
    if wpm >= 80:
        candidates.append("wpm_80")

    streak = ensure_streak(db, user)
    if streak.current_streak >= 3:
        candidates.append("streak_3")
    if streak.current_streak >= 7:
        candidates.append("streak_7")
    if streak.current_streak >= 30:
        candidates.append("streak_30")

    if lesson_id.startswith("l1-") and mastered:
        candidates.append("level_1_complete")
    if lesson_id.startswith("l3-") and mastered:
        candidates.append("level_3_complete")
    if lesson_id.startswith("l8-") and mastered:
        candidates.append("level_8_complete")

    for aid in candidates:
        if award_achievement(db, user, aid):
            earned.append(aid)
    return earned


def xp_for_attempt(*, accuracy: float, wpm: float, mastered: bool) -> int:
    base = 10 + int(accuracy / 10) + min(int(wpm / 5), 20)
    if mastered:
        base += 25
    return base
