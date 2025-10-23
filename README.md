## 🧩 Django + Next.js Template

A full-stack boilerplate for modern web apps — combining **Django REST Framework** on the backend and **Next.js (App Router)** on the frontend.
Pre-wired with virtual-environment setup, command automation via `rav`, and a clean monorepo structure for rapid bootstrapping.

---

### ⚙️ Tech Stack

| Layer               | Tech                         | Description                                                |
| ------------------- | ---------------------------- | ---------------------------------------------------------- |
| **Frontend**        | [Next.js 14 + Tailwind CSS]  | Modern React framework with TypeScript and SSR/ISR support |
| **Backend**         | [Django 5 + DRF + SimpleJWT] | REST API backend with JWT authentication and CORS          |
| **Package Manager** | [pnpm 8 +]                   | Workspace management and build orchestration               |
| **Automation**      | [rav CLI]                    | Centralized task runner for Python + frontend workflows    |
| **Database**        | PostgreSQL / SQLite          | Easily configurable via `.env`                             |
| **Environment**     | Docker / venv                | Ready for container or local development                   |

---

### 🗂️ Project Structure

```
root/
├── apps/
│   ├── api/                 # Django backend
│   │   ├── venv/            # Python virtual environment
│   │   ├── requirements.txt
│   │   └── src/             # Django project root (manage.py lives here)
│   └── web/                 # Next.js frontend
│       ├── package.json
│       └── ...
├── rav.yaml                 # Centralized CLI commands
├── docker-compose.yml       # (optional) Docker orchestration
└── package.json             # Monorepo metadata
```

---

### 🚀 Quick Start

#### 1️⃣ Clone and enter repo

```bash
git clone https://github.com/<your-org>/<repo-name>.git
cd <repo-name>
```

#### 2️⃣ Set up backend (inside `apps/api`)

```bash
python3 -m venv apps/api/venv
rav run install
rav run migrate
rav run runserver
```

Visit 👉 [http://localhost:8000](http://localhost:8000)

#### 3️⃣ Set up frontend (inside `apps/web`)

```bash
cd apps/web
bun install
bun dev
```

Visit 👉 [http://localhost:3000](http://localhost:3000)

---

### 🧠 Rav Commands

Defined in `rav.yaml` for easy stack-level execution from the project root.

| Command                   | Description                     |
| ------------------------- | ------------------------------- |
| `rav run install`         | Install Python dependencies     |
| `rav run runserver`       | Start Django development server |
| `rav run migrate`         | Apply database migrations       |
| `rav run makemigrations`  | Create new migrations           |
| `rav run createsuperuser` | Create Django admin user        |
| `rav run shell`           | Open Django interactive shell   |
| `rav run collectstatic`   | Collect static files            |
| `rav run freeze`          | Update `requirements.txt`       |
| `rav run rebuild`         | Rebuild venv and reinstall deps |

---

### 🧩 Environment Setup

Create an `.env` file in `apps/api/` with:

```env
DEBUG=True
SECRET_KEY=change-me
ALLOWED_HOSTS=*
DATABASE_URL=sqlite:///db.sqlite3
```

*(or configure PostgreSQL if desired)*

---

### 🧱 Dependencies

`requirements.txt`

```
Django==5.2.7
djangorestframework==3.15.2
django-cors-headers==4.6.0
djangorestframework-simplejwt==5.3.1
authlib==1.3.2
httpx==0.27.2
python-dotenv>=1.0.0
```

---

### 🧭 Development Philosophy

* **Monorepo-friendly:** everything bootstraps from the root.
* **Rapid iteration:** `rav` makes Django commands one-liners.
* **Extensible:** add more apps under `/apps` without changing core structure.
* **Ready for Docker:** Compose file can easily include DB and Redis services.

---

### 🪪 License

MIT © 2025 Varshil / Nicourt