# 📝 NoteyApp – Dockerized Full-Stack Application

A full-stack Notes Application built using **React (Vite)**, **Node.js + Express**, and **MongoDB**, fully Dockerized using **Docker & Docker Compose** for consistent development and deployment.

---

## 🚀 Features

- 🖊️ **Create, read, update, and delete notes**
- ⚡ **Fast React frontend** with Vite
- 🔐 **Secure backend** with rate limiting
- 🗄️ **MongoDB database** with persistent storage
- 🐳 **Fully Dockerized** (Frontend + Backend + Database)
- 📦 **One-command setup** using Docker Compose

---

## 🧰 Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS / DaisyUI
- Axios

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- dotenv
- CORS
- Rate limiting

### DevOps
- Docker
- Docker Compose
- MongoDB official Docker image

---

## 📁 Project Structure

```
noteyapp/
├── backend/
│   ├── src/
│   │   ├── server.js
│   │   ├── routes/
│   │   └── config/
│   ├── Dockerfile
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── package.json
│   └── package-lock.json
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## 🐳 Why Docker?

Docker ensures:
- ✅ Same behavior across all systems
- ✅ No dependency/version conflicts
- ✅ Easy onboarding for new developers
- ✅ Production-ready deployment setup
- ✅ Run the entire app with **one command**

---

## ⚙️ Environment Variables

Create a `.env` file in the project root (**do NOT commit this file**):

```env
MONGODB_URI=mongodb://mongodb:27017/notes_db
PORT=5001
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
NODE_ENV=development
```

👉 For reference, use `.env.example`.

---

## ▶️ Running the Project (Docker)

### Prerequisites
- Docker Desktop installed

### Start the application
```bash
docker compose up -d
```

### Check running containers
```bash
docker compose ps
```

---

## 🌐 Application URLs

| Service        | URL                              |
|----------------|----------------------------------|
| Frontend       | http://localhost:5173            |
| Backend API    | http://localhost:5001            |
| MongoDB        | Internal Docker Network          |

---

## ⏹️ Stop the Application

```bash
docker compose down
```

### Stop and remove database data
```bash
docker compose down -v
```

---

## 🧠 Important Docker Concepts Used

- **Dockerfile** – Blueprint for building images
- **Image** – Packaged application
- **Container** – Running instance of an image
- **Docker Compose** – Manages multi-container apps
- **Volume** – Persistent MongoDB storage
- **Network** – Allows containers to communicate

---

## 🧪 Useful Docker Commands

```bash
docker compose up -d
docker compose down
docker compose ps
docker compose logs backend
docker ps
docker stop <container_id>
```

---

## 🌍 Running on Another Laptop (Real-World Use)

1. Install Docker Desktop
2. Clone the repository
3. Create `.env` from `.env.example`
4. Run: `docker compose up -d`

**No Node.js or MongoDB installation required.**

---

## 📌 Resume-Ready Summary

> Dockerized a full-stack MERN application using Docker Compose with isolated frontend, backend, and MongoDB services, persistent volumes, and environment-based configuration.

---

## 📜 License

This project is licensed under the **MIT License**.

---

## ✨ Author

**Amith P**  
final-year Computer Science Engineering Student  
Full-Stack Developer | Docker | MERN Stack
