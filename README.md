# MERN Stack Starter Project 🚀

A simple **MERN stack starter project** demonstrating communication between a React frontend and an Express backend.

This project is useful for learning the basic setup of a **full-stack JavaScript application** using **MongoDB, Express, React, and Node.js**.

---

## 📌 Project Structure

```
mern-project
│
├── backend
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── frontend
    ├── src
    │   ├── App.jsx
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

---

## ⚙️ Technologies Used

* **MongoDB** – Database (to be added later)
* **Express.js** – Backend framework
* **React.js** – Frontend library
* **Node.js** – JavaScript runtime
* **Axios** – HTTP client
* **Vite** – Frontend build tool

---

## 🚀 Features

* Express backend server
* React frontend using Vite
* Axios API call from frontend to backend
* CORS enabled for cross-origin requests
* Environment variable support using dotenv

---

## 🖥️ Backend Setup

Navigate to the backend folder:

```
cd backend
```

Install dependencies:

```
npm install
```

Run the backend server:

```
npm run dev
```

The backend server runs at:

```
http://localhost:5000
```

---

## 💻 Frontend Setup

Navigate to the frontend folder:

```
cd frontend
```

Install dependencies:

```
npm install
```

Run the development server:

```
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 🔗 API Connection Example

The frontend calls the backend using Axios.

Example:

```javascript
axios.get("http://localhost:5000")
  .then(res => console.log(res.data))
```

---

## 📦 Future Improvements

* Connect MongoDB using Mongoose
* Add user authentication (JWT)
* Build CRUD APIs
* Implement protected routes
* Deploy full MERN application

---

## 👨‍💻 Author

**Himanshu Kirodiwal**

B.Tech IT – Rajasthan Technical University
Aspiring Full-Stack Developer
