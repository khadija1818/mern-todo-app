
# Full-Stack To-Do List App (React + Redux Toolkit + Node.js + Express + MongoDB)

A full-stack To-Do list web application built with React, Vite, Redux Toolkit, Tailwind CSS, Node.js, Express, and MongoDB. It includes user authentication (Sign Up, Login, Logout) with JWT and user-isolated CRUD operations persisted in MongoDB.

## 🎯 Features

- User Sign Up, Login, and Logout with JWT authentication and `bcryptjs` password hashing
- Password show/hide toggle icon on the authentication form
- Protected routes and user-specific todos (each user only sees and manages their own tasks)
- Add new todos, inline edit (`Save` / `Cancel`), delete single todo, and `Clear All` (with confirmation prompt)
- Persistent database storage in MongoDB across page refreshes
- Input validation (prevents empty todos) and responsive Tailwind CSS dark UI

## 🧩 Tech Stack

- **Frontend:** React, Vite, Redux Toolkit (`@reduxjs/toolkit`, `react-redux`), Axios, Tailwind CSS, ESLint
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `dotenv`, `cors`

## 📁 Project Structure

```text
rtk-todolist1/
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Todo.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── todoRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── vite-project/
    └── src/
        ├── app/
        │   └── store.js
        ├── components/
        │   ├── AuthForm.jsx
        │   ├── AddTodo.jsx
        │   └── Todos.jsx
        ├── features/
        │   ├── authSlice.js
        │   └── todoSlice.js
        ├── services/
        │   └── api.js
        ├── App.jsx
        └── main.jsx

```

## ▶️ Setup & Run

### 1. Backend Setup

```bash
cd backend
npm install

```

Create a `.env` file inside `backend/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

```

Start the backend server:

```bash
npm run dev

```

Backend server runs on `http://localhost:5000`.

### 2. Frontend Setup

```bash
cd vite-project
npm install
npm run dev

```

Open the app in your browser at `http://localhost:5173`.

## 🛠️ Build, Preview & Lint

```bash
npm run build
npm run preview
npm run lint

```

## 🔥 Redux Store & Slices

* **Store (`src/app/store.js`):** Combines `auth` and `todos` reducers using `configureStore`.
* **Auth Slice (`src/features/authSlice.js`):** Handles `loginUser`, `registerUser`, `logout`, and `clearAuthError` with `token` and `user` persisted in `localStorage`.
* **Todo Slice (`src/features/todoSlice.js`):** Manages `items`, `loading`, and `error` with async thunks (`fetchTodos`, `addTodo`, `updateTodo`, `removeTodo`, `clearAllTodos`) and `resetTodos`.

