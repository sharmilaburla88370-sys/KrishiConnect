# KrishiConnect 🌱
A beginner-friendly agricultural marketplace college project built with React, Spring Boot, PostgreSQL and FastAPI.

## Quick start (easiest: Docker)
1. Install **Docker Desktop** and start it.
2. Download/extract this project.
3. Open a terminal in the `krishiconnect` folder.
4. Copy environment settings:
   - Windows PowerShell: `Copy-Item .env.example .env`
   - macOS/Linux: `cp .env.example .env`
5. Start everything:
   ```bash
   docker compose up --build
   ```
6. Open:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8081/api/health
   - Swagger UI: http://localhost:8080/swagger-ui/index.html
   - AI service: http://localhost:8000/docs

Stop the app with `Ctrl + C`, then run `docker compose down`.
To remove the local database volume too: `docker compose down -v` (this deletes saved local data).

## Run without Docker (optional)
Requirements: Node.js 20+, Java 17+, Maven 3.9+, Python 3.11+, PostgreSQL 16.

### 1. Database
Create a PostgreSQL database named `krishiconnect` and user/password matching `.env.example`, or set environment variables for your own values. Run `database/schema.sql` and `database/seed.sql` if setting up manually.

### 2. Backend
```bash
cd backend
mvn spring-boot:run
```
Backend uses `DATABASE_URL`, `DB_USERNAME`, `DB_PASSWORD` environment variables. Defaults are configured for local PostgreSQL.

### 3. AI service
```bash
cd ai-service
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 4. Frontend
```bash
cd frontend
npm install
npm run dev
```
The Vite app runs at http://localhost:5173.

## What is implemented
- Email/password registration and login with BCrypt password hashing (student demo; not production-grade session security).
- Four role views: Farmer, Buyer, Transporter and Admin.
- Crop listings with search and category filters.
- Create crop listing form.
- Buyer offers and farmer accept/reject actions.
- Profit calculator.
- AI selling advice via the FastAPI service (rule-based sample advisor; not a trained model).
- Market price sample data clearly labelled as demo data.
- Pre-harvest, crop rescue, shared transport, quality grading, demand insights, community and digital ledger sections.
- REST API, PostgreSQL persistence, OpenAPI/Swagger.
- Docker Compose, Jenkins pipeline starter, Kubernetes starter manifests and Prometheus config.

## College-project scope and honesty
This is a working student starter, not a production marketplace. Login/OTP, payments, actual live AGMARKNET feeds, GPS tracking, real image-based grading, production-grade JWT/RBAC, Redis/STOMP live messaging, AWS provisioning and production monitoring need credentials, infrastructure and additional implementation. Demo prices are fictional and labelled **Sample data**. Do not present them as live market prices.

## Useful API endpoints
- `POST /api/auth/register` and `POST /api/auth/login`
- `GET /api/health`
- `GET /api/listings`
- `POST /api/listings`
- `GET /api/offers`
- `POST /api/offers`
- `PATCH /api/offers/{id}/status`
- `POST /api/profit/calculate`
- `GET /api/market-prices`
- `GET /api/dashboard/summary`

## GitHub: push your project
Create a new **empty** repository on https://github.com/new. Do not add a README there (this project already has one).

In terminal, from inside the `krishiconnect` folder:
```bash
git init
git add .
git commit -m "Initial commit: KrishiConnect college project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/krishiconnect.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your GitHub username. GitHub may open a browser sign-in. Never put passwords, API keys or real secrets in Git.

For later updates:
```bash
git add .
git commit -m "Describe your changes"
git push
```

## Troubleshooting
- Docker command not found: install Docker Desktop, open it, wait until it says Engine running.
- Port already in use: stop the app using that port, or change the host-side port in `docker-compose.yml`.
- Backend cannot connect to DB: run `docker compose down` then `docker compose up --build`; check `docker compose logs backend`.
- Frontend shows no listings: check backend health at http://localhost:8080/api/health and logs with `docker compose logs -f backend`.
- Java build fails: verify Java 17 (`java -version`) and Maven (`mvn -version`).
- Python dependency error: use Python 3.11 and activate the virtual environment.

## Project structure
```text
krishiconnect/
├── frontend/       React + Vite + Tailwind
├── backend/        Java Spring Boot REST API + Maven
├── ai-service/     FastAPI crop advisor
├── database/       SQL schema and sample seed data
├── jenkins/        Jenkins pipeline
├── kubernetes/     Minikube starter manifests
├── monitoring/     Prometheus starter config
├── docker-compose.yml
└── README.md
```

## Digital transport and database-backed advisor (updated)

The Transport workspace now uses Spring Boot REST endpoints and PostgreSQL records instead of notification-only demo buttons:

- `GET /api/transport/bookings` lists saved requests.
- `POST /api/transport/bookings` creates a request with crop, quantity, pickup and delivery locations, requester and vehicle preference.
- `PATCH /api/transport/bookings/{id}` updates the delivery stage, transporter name, tracking note and optional transport cost.
- Supported stages: Requested, Confirmed, Pickup Scheduled, Picked Up, In Transit, Delivered and Cancelled.

The AI Advisor page now calls `POST /api/advisor`. It analyses matching crop listings and buyer offers stored in PostgreSQL and calculates indicative gross/net revenue using the quantity and costs entered by the user. It does not claim to provide live market prices or a guaranteed forecast.

### Important scope note
Delivery tracking in this version is a digital milestone/status workflow updated by a transporter or admin. It is **not live GPS tracking**, automatic vehicle location, payment settlement, or a third-party logistics integration. Those require external provider/API credentials and additional deployment work.

### API smoke tests
After the Docker services are running, the backend is exposed on `http://localhost:8081`:

```powershell
Invoke-RestMethod http://localhost:8081/api/health
Invoke-RestMethod http://localhost:8081/api/transport/bookings

$advisor = @{ crop = 'Paddy'; quantity = 10; productionCost = 5000; transportCost = 1000 } | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:8081/api/advisor -Method Post -ContentType 'application/json' -Body $advisor
```

Create a transport request from the Transport page in the app; it will be stored in PostgreSQL and remain after application restarts as long as the database volume is retained.
