FiftyFive Technologies - Full Stack Docker Project

Project Overview:
This is a full-stack web application built using:

Frontend: HTML + Nginx (Dockerized)
Backend: Node.js (Express)
Database: MySQL
Containerization: Docker & Docker Compose

->The project demonstrates how to connect frontend, backend, and database using Docker.
Tech Stack
* Node.js
* MySQL
* Docker
* Nginx

Folder Structure
FiftyFive_Technologies/
│
├── backend/
│   ├── index.js
│   ├── package.json
│   └── Dockerfile
│
├── frontend/
│   ├── index.html
│   ├── nginx.conf.template
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md

Features
* Dockerized Full Stack Application
* Backend API (`/api/health`)
* MySQL Database Integration
* Nginx Reverse Proxy
* Auto Retry DB Connection Logic

How to Run Project

Step 1: Clone Repository
git clone https://github.com/Rahulkulthia2005/FiftyFive_Technologies.git
cd FiftyFive_Technologies

Step 2: Run Docker
docker compose up --build

Step 3: Open in Browser
Frontend:http://localhost

Backend API:http://localhost/api/health

How It Works
* Nginx serves frontend
* Nginx forwards API requests to backend
* Backend connects to MySQL
* Backend retries connection until DB is ready

 Common Issues & Fixes
1.DB not ready error
* This happens because MySQL takes time to start
* Fixed using retry logic in backend

2.404 Not Found
* Check API route (`/api/health`)
* Verify nginx config

Author
Rahul Kulthia

Conclusion
This project demonstrates real-world deployment of a full-stack app using Docker and service communication.
