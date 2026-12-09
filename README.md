# Docker To-Do App

A small To-Do application with an Express frontend and a Flask backend. Docker
Compose builds and connects both services.

## Run with Docker Compose

From the project directory, run:

```sh
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). Submit an item name and
description; the frontend server forwards it to Flask. Stop the services with
`docker compose down`.

The backend is available to other Compose services as `http://backend:8000` and
is not published directly to the host. To use another backend URL, set
`FLASK_BACKEND_URL` on the frontend service.

## Run locally

Start Flask in one terminal:

```sh
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Start Express in another terminal:

```sh
cd frontend
npm install
$env:FLASK_BACKEND_URL = "http://localhost:8000"
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

## Endpoints

- `GET /api` returns the existing backend data.
- `POST /api` adds a string value to that data.
- `POST /submittodoitem` accepts JSON with non-empty `itemName` and
  `itemDescription` strings. Successful submissions return HTTP `201` and a
  JSON response.

To-Do submissions are held in memory and are cleared when the backend restarts.
# docker-compose-todo-app
