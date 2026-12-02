from __future__ import annotations

from datetime import datetime, timezone

from sqlalchemy.orm import Session

from app.models import LessonProgress, User

# Ordered lesson IDs — must match frontend curriculum
LESSON_ORDER: list[str] = [
    # Level 1
    "l1-intro",
    "l1-keyboard",
    "l1-posture",
    "l1-home-row",
    "l1-left-home",
    "l1-right-home",
    "l1-gh",
    "l1-home-practice",
    "l1-both-hands",
    # Level 2
    "l2-intro",
    "l2-left-upper",
    "l2-right-upper",
    "l2-home-upper",
    "l2-common-words",
    # Level 3
    "l3-intro",
    "l3-left-lower",
    "l3-right-lower",
    "l3-all-rows",
    "l3-mixed",
    # Level 4
    "l4-numbers",
    "l4-punctuation",
    "l4-capitals",
    "l4-shift",
    "l4-special",
    "l4-full",
    # Level 5
    "l5-common",
    "l5-short",
    "l5-long",
    "l5-confused",
    "l5-combos",
    "l5-patterns",
    # Level 6
    "l6-simple",
    "l6-everyday",
    "l6-longer",
    "l6-caps-punct",
    "l6-paragraphs",
    # Level 7
    "l7-speed",
    "l7-accuracy",
    "l7-consistency",
    "l7-timed",
    "l7-weak-keys",
    # Level 8
    "l8-longform",
    "l8-realworld",
    "l8-programming",
    "l8-custom",
    "l8-advanced-speed",
]


def ensure_progress_rows(db: Session, user: User) -> list[LessonProgress]:
    existing = {p.lesson_id: p for p in user.lesson_progress}
    created: list[LessonProgress] = []
    for i, lesson_id in enumerate(LESSON_ORDER):
        if lesson_id in existing:
            continue
        status = "available" if i == 0 else "locked"
        row = LessonProgress(user_id=user.id, lesson_id=lesson_id, status=status)
        db.add(row)
        created.append(row)
    if created:
        db.flush()
        db.refresh(user)
    return list(user.lesson_progress)


def next_lesson_id(lesson_id: str) -> str | None:
    try:
        idx = LESSON_ORDER.index(lesson_id)
    except ValueError:
        return None
    if idx + 1 >= len(LESSON_ORDER):
        return None
    return LESSON_ORDER[idx + 1]


def apply_attempt_progress(
    db: Session,
    user: User,
    *,
    lesson_id: str,
    accuracy: float,
    wpm: float,
    mastered: bool,
) -> LessonProgress:
    ensure_progress_rows(db, user)
    row = (
        db.query(LessonProgress)
        .filter(LessonProgress.user_id == user.id, LessonProgress.lesson_id == lesson_id)
        .first()
    )
    if row is None:
        row = LessonProgress(user_id=user.id, lesson_id=lesson_id, status="available")
        db.add(row)
        db.flush()

    row.attempts += 1
    row.best_accuracy = max(row.best_accuracy, accuracy)
    row.best_wpm = max(row.best_wpm, wpm)

    if mastered and row.status != "completed":
        row.status = "completed"
        row.completed_at = datetime.now(timezone.utc)
        nxt = next_lesson_id(lesson_id)
        if nxt:
            nxt_row = (
                db.query(LessonProgress)
                .filter(LessonProgress.user_id == user.id, LessonProgress.lesson_id == nxt)
                .first()
            )
            if nxt_row and nxt_row.status == "locked":
                nxt_row.status = "available"
    db.flush()
    return row


def recommended_lesson(db: Session, user: User) -> str | None:
    ensure_progress_rows(db, user)
    available = [
        p
        for p in user.lesson_progress
        if p.status == "available" or (p.status == "completed" and p.best_accuracy < 98)
    ]
    # Prefer first incomplete available in curriculum order
    for lesson_id in LESSON_ORDER:
        for p in user.lesson_progress:
            if p.lesson_id == lesson_id and p.status in ("available", "locked"):
                if p.status == "available":
                    return lesson_id
                break
        else:
            continue
        # locked encountered — stop
        for p in user.lesson_progress:
            if p.lesson_id == lesson_id and p.status == "locked":
                # find last available
                break
    for lesson_id in LESSON_ORDER:
        for p in user.lesson_progress:
            if p.lesson_id == lesson_id and p.status == "available":
                return lesson_id
    for lesson_id in reversed(LESSON_ORDER):
        for p in user.lesson_progress:
            if p.lesson_id == lesson_id and p.status == "completed":
                return lesson_id
    return LESSON_ORDER[0] if LESSON_ORDER else None
