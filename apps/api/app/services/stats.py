from __future__ import annotations

from sqlalchemy.orm import Session

from app.models import ExerciseAttempt, FingerStat, KeyStat, User
from app.schemas import FingerStatOut, KeyStatOut, StatsOut, WeakKeyRecommendation


def _miss_rate(hits: int, misses: int) -> float:
    total = hits + misses
    if total == 0:
        return 0.0
    return (misses / total) * 100


def upsert_key_stats(db: Session, user: User, summaries: list[dict]) -> None:
    for item in summaries:
        key = item.get("key", "")
        if not key:
            continue
        row = db.query(KeyStat).filter(KeyStat.user_id == user.id, KeyStat.key == key).first()
        hits = int(item.get("hits", 0))
        misses = int(item.get("misses", 0))
        latency = float(item.get("avg_latency_ms", 0))
        if row is None:
            row = KeyStat(
                user_id=user.id,
                key=key,
                hits=hits,
                misses=misses,
                avg_latency_ms=latency,
            )
            db.add(row)
        else:
            total_prev = row.hits + row.misses
            total_new = hits + misses
            combined = total_prev + total_new
            if combined > 0:
                row.avg_latency_ms = ((row.avg_latency_ms * total_prev) + (latency * total_new)) / combined
            row.hits += hits
            row.misses += misses

        finger = item.get("finger")
        if finger:
            frow = (
                db.query(FingerStat)
                .filter(FingerStat.user_id == user.id, FingerStat.finger == finger)
                .first()
            )
            if frow is None:
                db.add(
                    FingerStat(
                        user_id=user.id,
                        finger=finger,
                        hits=hits,
                        misses=misses,
                        avg_latency_ms=latency,
                    )
                )
            else:
                total_prev = frow.hits + frow.misses
                total_new = hits + misses
                combined = total_prev + total_new
                if combined > 0:
                    frow.avg_latency_ms = (
                        (frow.avg_latency_ms * total_prev) + (latency * total_new)
                    ) / combined
                frow.hits += hits
                frow.misses += misses
    db.flush()


def build_recommendation(key_stats: list[KeyStat]) -> WeakKeyRecommendation | None:
    scored = []
    for k in key_stats:
        total = k.hits + k.misses
        if total < 5:
            continue
        rate = _miss_rate(k.hits, k.misses)
        score = rate + (k.avg_latency_ms / 50)
        scored.append((score, k))
    if not scored:
        return None
    scored.sort(key=lambda x: x[0], reverse=True)
    top = [k for _, k in scored[:5]]
    keys = [k.key for k in top]
    drill = " ".join((keys * 8)[:40])
    return WeakKeyRecommendation(
        keys=keys,
        fingers=[],
        reason=f"Highest error/latency keys: {', '.join(keys)}",
        suggested_drill=drill,
    )


def get_stats(db: Session, user: User) -> StatsOut:
    attempts = db.query(ExerciseAttempt).filter(ExerciseAttempt.user_id == user.id).all()
    total_attempts = len(attempts)
    total_practice_ms = sum(a.duration_ms for a in attempts)
    average_wpm = (sum(a.wpm for a in attempts) / total_attempts) if total_attempts else 0.0
    average_accuracy = (sum(a.accuracy for a in attempts) / total_attempts) if total_attempts else 0.0
    best_wpm = max((a.wpm for a in attempts), default=0.0)
    best_accuracy = max((a.accuracy for a in attempts), default=0.0)

    key_rows = db.query(KeyStat).filter(KeyStat.user_id == user.id).all()
    finger_rows = db.query(FingerStat).filter(FingerStat.user_id == user.id).all()

    key_stats = [
        KeyStatOut(
            key=k.key,
            hits=k.hits,
            misses=k.misses,
            avg_latency_ms=k.avg_latency_ms,
            miss_rate=_miss_rate(k.hits, k.misses),
        )
        for k in key_rows
    ]
    key_stats.sort(key=lambda k: k.miss_rate, reverse=True)
    weak_keys = [k for k in key_stats if (k.hits + k.misses) >= 5][:8]

    finger_stats = [
        FingerStatOut(
            finger=f.finger,
            hits=f.hits,
            misses=f.misses,
            avg_latency_ms=f.avg_latency_ms,
            miss_rate=_miss_rate(f.hits, f.misses),
        )
        for f in finger_rows
    ]

    return StatsOut(
        total_attempts=total_attempts,
        total_practice_ms=total_practice_ms,
        average_wpm=round(average_wpm, 1),
        average_accuracy=round(average_accuracy, 1),
        best_wpm=round(best_wpm, 1),
        best_accuracy=round(best_accuracy, 1),
        weak_keys=weak_keys,
        key_stats=key_stats,
        finger_stats=finger_stats,
        recommendation=build_recommendation(key_rows),
    )
