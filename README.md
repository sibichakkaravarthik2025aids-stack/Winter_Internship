# PulseWorks AI

PulseWorks AI is a responsive, React-based workspace dashboard for task tracking. The current frontend includes a searchable task board, a personal-task view, task status controls, a live-updating local workspace banner, and a Zod-validated task creation form.

## Start the frontend

```powershell
cd Frontend
npm install
Copy-Item .env.example .env
npm run dev
```

See [Frontend/README.md](./Frontend/README.md) for environment details and validation commands. Task data is currently held in browser memory; authentication, persistence, cloud attachments, real-time collaboration, and document AI are not connected yet.

## Run with Docker

From the project root, build and start the production frontend:

```powershell
docker build -t pulseworks-ai .
docker run --rm -p 8080:80 pulseworks-ai
```

Open `http://localhost:8080`. To set frontend build-time configuration, pass `--build-arg VITE_APP_NAME="Your workspace"` or `--build-arg VITE_API_BASE_URL="http://localhost:5000"` to `docker build`. Frontend `VITE_*` values are public and must not contain secrets.
