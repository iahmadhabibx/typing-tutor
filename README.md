# FingerForge — Touch Typing Tutor

An interactive learning platform that teaches touch typing with all ten fingers. Accuracy and correct technique come before speed.

## Stack

- **Web:** Next.js 15, TypeScript, Tailwind CSS, Framer Motion, Zustand, Zod
- **API:** FastAPI, SQLAlchemy, Pydantic, JWT auth
- **Database:** PostgreSQL (Docker) or SQLite for local/dev without Docker

## Quick start

### 1. Database

**Option A — Docker Postgres**

```bash
docker compose up -d
```

Set `apps/api/.env`:

```
DATABASE_URL=postgresql+psycopg2://typing:typing@localhost:5432/typing_tutor
```

**Option B — SQLite (default in repo `.env`)**

```
DATABASE_URL=sqlite:///./typing_tutor.db
```

### 2. API

```bash
cd apps/api
python -m venv .venv
# Windows
.venv\Scripts\pip install -r requirements.txt
.venv\Scripts\uvicorn app.main:app --reload --port 8000
```

### 3. Web

```bash
cd apps/web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Area | Command | Purpose |
|------|---------|---------|
| Web | `npm run dev` | Next.js dev server |
| Web | `npm run build` | Production build |
| Web | `npm test` | Node test runner via tsx (engine, fingers, mastery) |
| API | `uvicorn app.main:app --reload` | API server |
| API | `pytest` | API tests |

## Product modules

- Landing + onboarding (optional assessment)
- Interactive QWERTY keyboard with finger coloring
- Typing engine with real keyboard input and WPM/accuracy metrics
- Curriculum Levels 1–8 with mastery-based unlocks
- Practice modes + timed typing test
- Guest IndexedDB progress with account sync
- Dashboard, weak-key recommendations, XP/streaks/achievements

## Metrics

- **Net WPM** = correct characters in place ÷ 5 ÷ minutes
- **Gross WPM** = total character attempts ÷ 5 ÷ minutes
- **Accuracy** = correct attempts ÷ (correct + incorrect attempts) × 100  
  Backspaces do not remove past incorrect attempts from the denominator.

## License

MIT
