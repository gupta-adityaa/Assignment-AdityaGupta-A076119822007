# 📌 Task Manager REST API

A simple REST API built using Node.js and Express to manage tasks.
This project allows users to create, update, retrieve, mark tasks as done, and delete them.

---

## 🚀 Features

* Create a new task
* Get all tasks
* Get task by ID
* Update task
* Mark task as done
* Delete task
* Filter tasks by status (bonus)
* Sort tasks by creation time (bonus)

---

## 🛠️ Tech Stack

* Node.js
* Express.js

---

## 📂 Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/gupta-adityaa/Assignment-AdityaGupta-A076119822007.git
cd Assignment-AdityaGupta-A076119822007
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Run the server

```bash
npm start
```

Server runs on:

```
http://localhost:3000
```

---

## 📌 API Endpoints

### 🔹 Create Task

**POST** `/api/tasks`

```json
{
  "title": "Learn Node",
  "description": "Practice REST API"
}
```

---

### 🔹 Get All Tasks

**GET** `/api/tasks`

Optional Query Parameters:

* `status=pending` or `done`
* `sort=createdAt`

Example:

```
/api/tasks?status=pending&sort=createdAt
```

---

### 🔹 Get Task by ID

**GET** `/api/tasks/:id`

---

### 🔹 Update Task

**PUT** `/api/tasks/:id`

```json
{
  "title": "Updated title",
  "description": "Updated description"
}
```

---

### 🔹 Mark Task as Done

**PATCH** `/api/tasks/:id/done`

---

### 🔹 Delete Task

**DELETE** `/api/tasks/:id`

---

## ⚠️ Error Handling

* **400 Bad Request** → Missing required fields
* **404 Not Found** → Task does not exist

---

## 🧠 Notes

* Data is stored in memory (no database used)
* Each task includes:

  * `id`
  * `title`
  * `description`
  * `status`
  * `createdAt`

---

## 👨‍💻 Author

Aditya Gupta
