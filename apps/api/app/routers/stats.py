from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.deps import get_current_user
from app.models import User
from app.schemas import DashboardOut, StatsOut, StreakOut, AchievementOut, UserOut, ProgressSummary
from app.models import UserAchievement
from app.services.achievements import ensure_streak
from app.services.progress import ensure_progress_rows, recommended_lesson
from app.services.stats import get_stats
from app.models import LessonProgress
from app.schemas import LessonProgressOut

router = APIRouter(tags=["stats"])


@router.get("/stats", response_model=StatsOut)
def stats(user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> StatsOut:
    return get_stats(db, user)


@router.get("/dashboard", response_model=DashboardOut)
def dashboard(user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> DashboardOut:
    ensure_progress_rows(db, user)
    streak = ensure_streak(db, user)
    db.commit()
    lessons = db.query(LessonProgress).filter(LessonProgress.user_id == user.id).all()
    rec = recommended_lesson(db, user)
    current = next((p.lesson_id for p in lessons if p.status == "available"), rec)
    achievements = (
        db.query(UserAchievement)
        .filter(UserAchievement.user_id == user.id)
        .order_by(UserAchievement.earned_at.desc())
        .limit(8)
        .all()
    )
    return DashboardOut(
        user=UserOut.model_validate(user),
        streak=StreakOut.model_validate(streak),
        progress=ProgressSummary(
            lessons=[LessonProgressOut.model_validate(p) for p in lessons],
            current_lesson_id=current,
            recommended_lesson_id=rec,
        ),
        stats=get_stats(db, user),
        recent_achievements=[AchievementOut.model_validate(a) for a in achievements],
    )


@router.get("/achievements", response_model=list[AchievementOut])
def achievements(user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> list[UserAchievement]:
    return (
        db.query(UserAchievement)
        .filter(UserAchievement.user_id == user.id)
        .order_by(UserAchievement.earned_at.desc())
        .all()
    )


@router.get("/streak", response_model=StreakOut)
def streak(user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> StreakOut:
    s = ensure_streak(db, user)
    db.commit()
    return StreakOut.model_validate(s)
