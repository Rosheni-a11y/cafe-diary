"""Cloudflare entry point: passes every web request to the FastAPI app."""

import asgi
from workers import WorkerEntrypoint, fetch

from app import app

# Only exists on Cloudflare. Handing it over here lets tests use a pretend one.
app.state.fetch = fetch


class Default(WorkerEntrypoint):
    # Keep imports at the top: Cloudflare loads them once at deploy time.
    # Importing inside fetch goes over the free plan CPU limit.
    async def fetch(self, request):
        return await asgi.fetch(app, request.js_object, self.env)
