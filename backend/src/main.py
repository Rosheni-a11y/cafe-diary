"""CloudFlare entry point: passes every web request to the FastAPI app."""

from workers import WorkerEntrypoint


class Default(WorkerEntrypoint):
    async def fetch(self, request):
        # imported here, not at the top: FastAPI uses randomness while loaing
        # and CloudFare blocks randomness whhile a Worker is starting
        import asgi

        from app import app

        return await asgi.fetch(app, request.js_object, self.env)
