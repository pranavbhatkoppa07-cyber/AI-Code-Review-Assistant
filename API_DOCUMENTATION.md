# AI Code Review Assistant API Documentation

## Base URL

```
http://127.0.0.1:5000/api
```

---

# Authentication APIs

## Register User

POST

```
/auth/register
```

Request Body

```json
{
  "username": "pranav",
  "email": "pranav@example.com",
  "password": "123456"
}
```

Response

```json
{
  "message": "User registered successfully"
}
```

---

## Login

POST

```
/auth/login
```

Request

```json
{
  "email": "pranav@example.com",
  "password": "123456"
}
```

Response

```json
{
  "token": "JWT_TOKEN"
}
```

---

# Project APIs

## Create Project

POST

```
/projects
```

Headers

```
Authorization: Bearer JWT_TOKEN
```

Body

```json
{
  "project_name": "AI Project"
}
```

---

## Get Projects

GET

```
/projects
```

Headers

```
Authorization: Bearer JWT_TOKEN
```

---

## Delete Project

DELETE

```
/projects/<project_id>
```

---

# File APIs

## Upload Python File

POST

```
/files/upload/<project_id>
```

Headers

```
Authorization: Bearer JWT_TOKEN
```

Form Data

```
file = sample.py
```

---

## Get Uploaded Files

GET

```
/files/project/<project_id>
```

---

# Review APIs

## Generate Full Review

GET

```
/review/full/<file_id>
```

Returns

- AI Review
- Pylint Report
- Bandit Report
- Radon Report
- Overall Score

---

## Download PDF Report

GET

```
/review/pdf/<review_id>
```

Downloads

```
AI_Code_Review_Report.pdf
```

---

# Dashboard APIs

## Dashboard Statistics

GET

```
/dashboard/stats
```

Returns

```json
{
  "total_users": 2,
  "total_projects": 3,
  "total_files": 3,
  "total_reviews": 89,
  "average_score": 7.58
}
```

---

## Recent Reviews

GET

```
/dashboard/recent
```

Returns

```json
[
  {
    "id": 1,
    "filename": "sample.py",
    "score": 8,
    "created_at": "2026-07-16"
  }
]
```

---

# Technologies Used

- Flask
- PostgreSQL
- SQLAlchemy
- JWT Authentication
- React
- Tailwind CSS
- Axios
- Ollama AI
- Pylint
- Bandit
- Radon
- ReportLab

---

# Authentication

All protected routes require

```
Authorization: Bearer JWT_TOKEN
```
