todo-app-auth
A full‑stack TODO application with authentication built using Next.js, Express, Prisma, and MySQL.

Table of Contents
Features
Tech Stack
Folder Structure
Getting Started
Prerequisites
Setup
Environment Variables
Database Setup & Migrations
Running the App
API Endpoints
Authentication Flow
Model Schema
Potential Improvements
License
Features
User registration and login (with JWT or session-based auth)
Create, read, update, delete (CRUD) todos for authenticated users
Secure APIs behind authentication
Next.js as frontend and Express as API backend
Prisma as ORM, MySQL as DB
Tech Stack
| Layer | Technology | |-------|-------------| | Frontend | Next.js | | Backend | Express.js | | ORM / DB | Prisma + MySQL | | Authentication | JWT / sessions / password hashing | | Environment & Config | dotenv / env vars |

Folder Structure
/backend ├─ prisma/ │ └─ schema.prisma ├─ src/ │ ├─ controllers/ │ ├─ middlewares/ │ ├─ routes/ │ ├─ utils/ │ └─ app.ts (or index.ts) /frontend ├─ pages/ ├─ components/ ├─ styles/ └─ utils/ .env.example README.md

bash Code kopieren

Getting Started
Prerequisites
Node.js (>= 14)
MySQL database (or MariaDB)
Yarn or npm
Setup
Clone the repository:

git clone https://github.com/yassinebmd/todo-app-auth.git
cd todo-app-auth
Environment Variables
Create a .env file (or .env.local) in the root or in backend, depending on your setup. Use .env.example as a reference. Typical variables:env

# For backend / Prisma
DATABASE_URL="mysql://ROOT:PASSWORD@HOST:PORT/DATABASE_NAME"

# JWT or session secret
JWT_SECRET="your_jwt_secret_here"

Database Setup & Migrations
In the backend folder:

bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
This will create the migrations and generate Prisma client.

You can also use prisma db push if you prefer not to use migrations (for dev), but migrations are recommended.

Running the App
Open two terminal windows (or use a tool like concurrently).

Backend

bash
cd backend
npm install
npm run dev
(or yarn dev)
This should start Express on a port (e.g. 4000).

Frontend

bash
cd frontend
npm install
npm run dev
This should start Next.js on port (e.g. 3000).

Make sure the frontend is configured to call the backend API (via NEXT_PUBLIC_API_BASE_URL or proxy).

API Endpoints
Here’s a sample of endpoints you might have:

Route	Method	Description	Auth required
/api/auth/register	POST	Register a new user	No
/api/auth/login	POST	Log in user, return token / session	No
/api/auth/logout	POST	Log out / clear session	Yes
/api/todos	GET	List all todos of the user	Yes
/api/todos	POST	Create a new todo	Yes
/api/todos/:id	GET	Get a specific todo	Yes
/api/todos/:id	PUT / PATCH	Update a todo	Yes
/api/todos/:id	DELETE	Delete a todo	Yes

You can adjust based on your controllers and route setup.

Authentication Flow
User registers with email & password

Password is hashed (e.g. using bcrypt)

User logs in, server verifies credentials

Server issues a JWT (or sets session cookie)

Frontend stores token (in memory, cookie, or localStorage)

Frontend includes token in Authorization header (e.g. Bearer TOKEN) for protected API calls

Backend middleware checks token / session and attaches user to req.user

APIs validate req.user before handling request

Potential Improvements
Add role-based permissions / admin

Use refresh tokens and access token expiry

Use HTTPS, cookies with httpOnly, security headers
