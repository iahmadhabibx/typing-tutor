from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import get_current_user
from app.models import ExerciseAttempt, User
from app.schemas import AttemptCreate, AttemptOut
from app.services.achievements import evaluate_attempt_achievements, update_streak_on_practice, xp_for_attempt
from app.services.progress import LESSON_ORDER, apply_attempt_progress
from app.services.stats import upsert_key_stats

router = APIRouter(prefix="/attempts", tags=["attempts"])


@router.post("", response_model=AttemptOut)
def create_attempt(
    body: AttemptCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> AttemptOut:
    attempt = ExerciseAttempt(
        user_id=user.id,
        exercise_id=body.exercise_id,
        lesson_id=body.lesson_id,
        wpm=body.wpm,
        gross_wpm=body.gross_wpm,
        accuracy=body.accuracy,
        correct_chars=body.correct_chars,
        incorrect_chars=body.incorrect_chars,
        duration_ms=body.duration_ms,
        key_events_summary=[s.model_dump() for s in body.key_events_summary],
    )
    db.add(attempt)
    if body.lesson_id in LESSON_ORDER:
        apply_attempt_progress(
            db,
            user,
            lesson_id=body.lesson_id,
            accuracy=body.accuracy,
            wpm=body.wpm,
            mastered=body.mastered,
        )
    upsert_key_stats(db, user, [s.model_dump() for s in body.key_events_summary])
    update_streak_on_practice(db, user)
    xp = xp_for_attempt(accuracy=body.accuracy, wpm=body.wpm, mastered=body.mastered)
    if user.streak:
        user.streak.xp_total += xp
    earned = evaluate_attempt_achievements(
        db,
        user,
        accuracy=body.accuracy,
        wpm=body.wpm,
        mastered=body.mastered,
        lesson_id=body.lesson_id,
    )
    db.commit()
    db.refresh(attempt)
    return AttemptOut(
        id=attempt.id,
        exercise_id=attempt.exercise_id,
        lesson_id=attempt.lesson_id,
        wpm=attempt.wpm,
        gross_wpm=attempt.gross_wpm,
        accuracy=attempt.accuracy,
        correct_chars=attempt.correct_chars,
        incorrect_chars=attempt.incorrect_chars,
        duration_ms=attempt.duration_ms,
        created_at=attempt.created_at,
        xp_earned=xp,
        achievements_earned=earned,
    )
