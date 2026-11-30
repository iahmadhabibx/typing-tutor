from datetime import date, datetime
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    display_name: str = Field(min_length=1, max_length=120)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class RefreshRequest(BaseModel):
    refresh_token: str


class UserOut(BaseModel):
    id: UUID
    email: EmailStr
    display_name: str
    created_at: datetime

    model_config = {"from_attributes": True}


class PreferencesUpdate(BaseModel):
    theme: str | None = None
    show_finger_hints: bool | None = None
    allow_backspace: bool | None = None
    sound_enabled: bool | None = None
    daily_goal_minutes: int | None = Field(default=None, ge=5, le=120)


class PreferencesOut(BaseModel):
    theme: str
    show_finger_hints: bool
    allow_backspace: bool
    sound_enabled: bool
    daily_goal_minutes: int

    model_config = {"from_attributes": True}


class KeyEventSummary(BaseModel):
    key: str
    hits: int = 0
    misses: int = 0
    avg_latency_ms: float = 0.0
    finger: str | None = None


class AttemptCreate(BaseModel):
    exercise_id: str
    lesson_id: str
    wpm: float = Field(ge=0)
    gross_wpm: float = Field(ge=0, default=0)
    accuracy: float = Field(ge=0, le=100)
    correct_chars: int = Field(ge=0)
    incorrect_chars: int = Field(ge=0)
    duration_ms: int = Field(ge=0)
    key_events_summary: list[KeyEventSummary] = Field(default_factory=list)
    mastered: bool = False


class AttemptOut(BaseModel):
    id: UUID
    exercise_id: str
    lesson_id: str
    wpm: float
    gross_wpm: float
    accuracy: float
    correct_chars: int
    incorrect_chars: int
    duration_ms: int
    created_at: datetime
    xp_earned: int = 0
    achievements_earned: list[str] = Field(default_factory=list)

    model_config = {"from_attributes": True}


class LessonProgressOut(BaseModel):
    lesson_id: str
    status: str
    best_accuracy: float
    best_wpm: float
    attempts: int
    completed_at: datetime | None

    model_config = {"from_attributes": True}


class ProgressSummary(BaseModel):
    lessons: list[LessonProgressOut]
    current_lesson_id: str | None
    recommended_lesson_id: str | None


class KeyStatOut(BaseModel):
    key: str
    hits: int
    misses: int
    avg_latency_ms: float
    miss_rate: float

    model_config = {"from_attributes": True}


class FingerStatOut(BaseModel):
    finger: str
    hits: int
    misses: int
    avg_latency_ms: float
    miss_rate: float

    model_config = {"from_attributes": True}


class WeakKeyRecommendation(BaseModel):
    keys: list[str]
    fingers: list[str]
    reason: str
    suggested_drill: str


class StatsOut(BaseModel):
    total_attempts: int
    total_practice_ms: int
    average_wpm: float
    average_accuracy: float
    best_wpm: float
    best_accuracy: float
    weak_keys: list[KeyStatOut]
    key_stats: list[KeyStatOut]
    finger_stats: list[FingerStatOut]
    recommendation: WeakKeyRecommendation | None


class StreakOut(BaseModel):
    current_streak: int
    longest_streak: int
    last_practice_date: date | None
    xp_total: int

    model_config = {"from_attributes": True}


class AchievementOut(BaseModel):
    achievement_id: str
    earned_at: datetime

    model_config = {"from_attributes": True}


class DashboardOut(BaseModel):
    user: UserOut
    streak: StreakOut
    progress: ProgressSummary
    stats: StatsOut
    recent_achievements: list[AchievementOut]


class GuestMergeRequest(BaseModel):
    attempts: list[AttemptCreate] = Field(default_factory=list)
    lesson_progress: list[LessonProgressOut] = Field(default_factory=list)
