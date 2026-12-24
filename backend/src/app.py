"""The FastAPI app: all API routes live here"""

from fastapi import FastAPI

app = FastAPI(title="Cafe Diary API")


@app.get("/api/health")
async def health_check() -> dict:
    # The deploy pipeline calls this:"ok" means the new version is alive.
    return {"status": "ok"}
