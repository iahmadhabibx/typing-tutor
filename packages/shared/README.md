# Shared contracts

TypeScript mirrors of API shapes live in `apps/web/src/lib` (Zod schemas) and Python Pydantic models in `apps/api/app/schemas.py`.

Keep lesson IDs synchronized between:

- `apps/web/src/curriculum/data/modules.ts` (`LESSON_ORDER`)
- `apps/api/app/services/progress.py` (`LESSON_ORDER`)
