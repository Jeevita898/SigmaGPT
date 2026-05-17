# SigmaGPT

SigmaGPT is an AI-powered chat application built using the MERN stack. It allows users to register, login, chat with an AI assistant, and manage their own chat history securely.

---

## Features

- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- User-specific chat threads
- Create new chats
- View previous chat history
- Delete chat threads
- AI-generated responses
- Responsive chat interface
- Logout functionality

---

## Tech Stack

### Frontend
- React.js
- Vite
- CSS
- Font Awesome
- React Spinners

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

---

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/SigmaGPT.git
cd SigmaGPT
```

---

### 2. Create `.env` file inside `Backend`

```env
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=your_api_key
```

---

### 3. Install backend dependencies

```bash
cd Backend
npm install
```

---

### 4. Start backend server

```bash
npm run dev
```

Backend runs on:

```txt
http://localhost:8080
```

---

### 5. Install frontend dependencies

Open another terminal:

```bash
cd Frontend
npm install
```

---

### 6. Start frontend

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

## Author

Jeevita Subray Devadig
