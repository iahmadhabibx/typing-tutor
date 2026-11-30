from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import get_current_user
from app.models import LessonProgress, User
from app.schemas import GuestMergeRequest, LessonProgressOut, ProgressSummary
from app.services.achievements import evaluate_attempt_achievements, update_streak_on_practice, xp_for_attempt
from app.services.progress import apply_attempt_progress, ensure_progress_rows, recommended_lesson
from app.services.stats import upsert_key_stats
from app.models import ExerciseAttempt

router = APIRouter(prefix="/progress", tags=["progress"])


@router.get("", response_model=ProgressSummary)
def get_progress(user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> ProgressSummary:
    ensure_progress_rows(db, user)
    db.commit()
    lessons = (
        db.query(LessonProgress)
        .filter(LessonProgress.user_id == user.id)
        .order_by(LessonProgress.lesson_id)
        .all()
    )
    rec = recommended_lesson(db, user)
    current = next((p.lesson_id for p in lessons if p.status == "available"), rec)
    return ProgressSummary(
        lessons=[LessonProgressOut.model_validate(p) for p in lessons],
        current_lesson_id=current,
        recommended_lesson_id=rec,
    )


@router.post("/merge")
def merge_guest_progress(
    body: GuestMergeRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> ProgressSummary:
    ensure_progress_rows(db, user)
    for lp in body.lesson_progress:
        row = (
            db.query(LessonProgress)
            .filter(LessonProgress.user_id == user.id, LessonProgress.lesson_id == lp.lesson_id)
            .first()
        )
        if row is None:
            continue
        row.best_accuracy = max(row.best_accuracy, lp.best_accuracy)
        row.best_wpm = max(row.best_wpm, lp.best_wpm)
        row.attempts = max(row.attempts, lp.attempts)
        if lp.status == "completed" and row.status != "completed":
            apply_attempt_progress(
                db,
                user,
                lesson_id=lp.lesson_id,
                accuracy=lp.best_accuracy,
                wpm=lp.best_wpm,
                mastered=True,
            )

    for attempt in body.attempts:
        db.add(
            ExerciseAttempt(
                user_id=user.id,
                exercise_id=attempt.exercise_id,
                lesson_id=attempt.lesson_id,
                wpm=attempt.wpm,
                gross_wpm=attempt.gross_wpm,
                accuracy=attempt.accuracy,
                correct_chars=attempt.correct_chars,
                incorrect_chars=attempt.incorrect_chars,
                duration_ms=attempt.duration_ms,
                key_events_summary=[s.model_dump() for s in attempt.key_events_summary],
            )
        )
        apply_attempt_progress(
            db,
            user,
            lesson_id=attempt.lesson_id,
            accuracy=attempt.accuracy,
            wpm=attempt.wpm,
            mastered=attempt.mastered,
        )
        upsert_key_stats(db, user, [s.model_dump() for s in attempt.key_events_summary])
        update_streak_on_practice(db, user)
        xp = xp_for_attempt(accuracy=attempt.accuracy, wpm=attempt.wpm, mastered=attempt.mastered)
        if user.streak:
            user.streak.xp_total += xp
        evaluate_attempt_achievements(
            db,
            user,
            accuracy=attempt.accuracy,
            wpm=attempt.wpm,
            mastered=attempt.mastered,
            lesson_id=attempt.lesson_id,
        )

    db.commit()
    return get_progress(user, db)
