"""The FastAPI app: all API routes live here"""

from typing import Annotated, Any

from fastapi import Depends, FastAPI, Request

from cafes import list_cafes

app = FastAPI(title="Cafe Diary API")


# Must be async: FastAPI runs normal functions in threads, which Workers don't have.
async def get_db(request: Request) -> Any:
    return request.scope["env"].DB


Database = Annotated[Any, Depends(get_db)]


@app.get("/api/health")
async def health_check() -> dict:
    # The deploy pipeline calls this: "ok" means the new version is alive.
    return {"status": "ok"}


@app.get("/api/cafes")
async def get_cafes(db: Database) -> list[dict]:
    return await list_cafes(db)
