# 📝 todo-app-auth

A full‑stack TODO application with authentication, built using **Next.js**, **Express**, **Prisma**, and **MySQL**.

---

## 📚 Table of Contents

- [Features](#features)  
- [Tech Stack](#tech-stack)  
- [Folder Structure](#folder-structure)  
- [Getting Started](#getting-started)  
  - [Prerequisites](#prerequisites)  
  - [Setup](#setup)  
  - [Environment Variables](#environment-variables)  
  - [Database Setup & Migrations](#database-setup--migrations)  
  - [Running the App](#running-the-app)  
- [API Endpoints](#api-endpoints)  
- [Authentication Flow](#authentication-flow)  
- [Model Schema](#model-schema)  
- [Potential Improvements](#potential-improvements)  
- [License](#license)

---

## ✅ Features

- 🔐 User registration and login (JWT or session-based)
- 📋 CRUD for todos (Create, Read, Update, Delete)
- 🛡️ Protected API routes
- ⚡ Next.js frontend + Express backend
- 🧩 Prisma ORM with MySQL database

---

## 🛠 Tech Stack

| Layer         | Technology                    |
|--------------|-------------------------------|
| Frontend      | Next.js                       |
| Backend       | Express.js                    |
| ORM / DB      | Prisma + MySQL                |
| Authentication| JWT / Session / bcrypt        |
| Config        | dotenv / Environment Variables|

---

## 🗂 Folder Structure

todo-app-auth/
├── backend/
│ ├── prisma/
│ │ └── schema.prisma
│ └── src/
│ ├── controllers/
│ ├── middlewares/
│ ├── routes/
│ ├── utils/
│ └── app.ts
├── frontend/
│ ├── pages/
│ ├── components/
│ ├── styles/
│ └── utils/
├── .env.example
└── README.md

## 🚀 Getting Started

### ✅ Prerequisites

- Node.js (v14 or higher)
- MySQL or MariaDB
- npm or yarn

### 🔧 Setup

Clone the repo and navigate to the root folder:

```bash
git clone https://github.com/yassinebmd/todo-app-auth.git
cd todo-app-auth

🔐 Environment Variables

# Backend
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE_NAME"
JWT_SECRET="your_jwt_secret"

🧱 Database Setup & Migrations

Navigate to the backend folder:

cd backend
npx prisma migrate dev --name init
npx prisma generate

🏃 Running the App

Start backend and frontend in separate terminals.

Backend (Express):
cd backend
npm install
npm run dev

Frontend (Next.js):
cd frontend
npm install
npm run dev

🔒 Authentication Flow

User registers with email and password

Password is hashed (e.g. with bcrypt)

Server issues JWT or sets secure session

Token/session is stored client-side

Protected API calls include the token

Middleware verifies auth before route access
