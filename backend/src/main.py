"""Cloudflare entry point: passes every web request to the FastAPI app."""

import asgi
from workers import WorkerEntrypoint

from app import app


class Default(WorkerEntrypoint):
    # Keep imports at the top: Cloudflare loads them once at deploy time.
    # Importing inside fetch goes over the free plan CPU limit.
    async def fetch(self, request):
        return await asgi.fetch(app, request.js_object, self.env)
