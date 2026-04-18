# 📝 Todo Application
 
A simple RESTful Todo Application built using **Node.js, Express, and SQLite**.  
This project demonstrates CRUD operations along with filtering and search functionality.
 
---
 
## 🌐 Live Demo
 
https://todo-application-8t2c.onrender.com
 
## 📂 GitHub Repository
 
https://github.com/Ganeshbhargav/Todo-Application
 
---
 
## 🚀 Features
 
- ➕ Add new todos
- 📋 View all todos
- 🔍 Filter todos by status and priority
- 🔎 Search todos using keywords
- ✏️ Update todo details
- ❌ Delete todos
---
 
## 🛠️ Tech Stack
 
- **Backend:** Node.js, Express.js
- **Database:** SQLite
- **Deployment:** Render
---
 
## 📂 Project Structure
 
```
Todo-Application/
│── app.js
│── app.http
│── package.json
│── package-lock.json
│── todoApplication.db
│── .gitignore
```
 
---
 
## ⚙️ Installation & Setup
 
### 1. Clone the repository
 
```bash
git clone https://github.com/Ganeshbhargav/Todo-Application.git
cd Todo-Application
```
 
### 2. Install dependencies
 
```bash
npm install
```
 
### 3. Run the server
 
```bash
node app.js
```
 
### 4. Open in browser
 
```
http://localhost:3000/
```
 
---
 
## 🗄️ Database Schema
 
### Table: `todo`
 
| Column   | Type    |
| -------- | ------- |
| id       | INTEGER |
| todo     | TEXT    |
| priority | TEXT    |
| status   | TEXT    |
 
---
 
## 📡 API Endpoints
 
### 1. Get Todos
 
**GET** `/todos/`
 
#### Query Parameters:
 
- `status`
- `priority`
- `search_q`
#### Examples:
 
```
/todos/?status=TO%20DO
/todos/?priority=HIGH
/todos/?priority=HIGH&status=IN%20PROGRESS
/todos/?search_q=Play
```
 
---
 
### 2. Get Todo by ID
 
**GET** `/todos/:todoId/`
 
#### Response:
 
```json
{
  "id": 2,
  "todo": "Learn JavaScript",
  "priority": "HIGH",
  "status": "DONE"
}
```
 
---
 
### 3. Create Todo
 
**POST** `/todos/`
 
#### Request:
 
```json
{
  "id": 10,
  "todo": "Finalize event theme",
  "priority": "LOW",
  "status": "TO DO"
}
```
 
#### Response:
 
```
Todo Successfully Added
```
 
---
 
### 4. Update Todo
 
**PUT** `/todos/:todoId/`
 
#### Examples:
 
Update Status:
 
```json
{ "status": "DONE" }
```
 
Update Priority:
 
```json
{ "priority": "HIGH" }
```
 
Update Todo:
 
```json
{ "todo": "Some task" }
```
 
#### Responses:
 
- Status Updated
- Priority Updated
- Todo Updated
---
 
### 5. Delete Todo
 
**DELETE** `/todos/:todoId/`
 
#### Response:
 
```
Todo Deleted
```
 
---
 
## ⚠️ Important Notes
 
- Replace spaces in URLs with `%20`
- Allowed values:
  - **Priority:** `HIGH`, `MEDIUM`, `LOW`
  - **Status:** `TO DO`, `IN PROGRESS`, `DONE`
---
 
## 🎯 Learning Outcomes
 
- REST API development
- CRUD operations
- Query filtering
- SQLite database usage
- Backend development with Node.js
---
 
## 👨‍💻 Author
 
**Ganesh Bhargav Arani**  
GitHub: [https://github.com/Ganeshbhargav](https://github.com/Ganeshbhargav)
