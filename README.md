# AI Code Review Assistant

An AI-powered web application that analyzes Python source code using static analysis tools and AI to generate detailed code review reports.

---

## Project Overview

The AI Code Review Assistant helps developers improve their Python code by automatically analyzing uploaded files for:

- Code quality
- Security vulnerabilities
- Code complexity
- AI-powered suggestions
- PDF report generation

---

## Features

- User Registration & Login (JWT Authentication)
- Project Management
- Python File Upload
- AI Code Review
- Pylint Analysis
- Bandit Security Scan
- Radon Complexity Analysis
- Dashboard with Statistics
- Recent Reviews
- PDF Report Download
- Responsive React Frontend

---

## Technology Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- React Hot Toast
- Framer Motion

### Backend

- Flask
- SQLAlchemy
- Flask-JWT-Extended
- Flask-Bcrypt
- Flask-CORS

### Database

- PostgreSQL

### Code Analysis Tools

- Pylint
- Bandit
- Radon
- OpenAI API (or Ollama if configured)

### Report Generation

- ReportLab

---

## Project Structure

```
AI-Code-Review-Assistant/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── reports/
│   ├── app.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── layouts/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
│
├── API_DOCUMENTATION.md
├── README.md
└── .gitignore
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/pranavbhatkoppa07-cyber/AI-Code-Review-Assistant.git
```

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

python app.py
```

Backend runs at

```
http://127.0.0.1:5000
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

## Application Workflow

1. Register/Login
2. Create Project
3. Upload Python File
4. Run AI Review
5. View Analysis
6. Download PDF Report

---

## API Endpoints

### Authentication

- POST `/api/auth/register`
- POST `/api/auth/login`

### Projects

- GET `/api/projects`
- POST `/api/projects`
- DELETE `/api/projects/<id>`

### Files

- POST `/api/files/upload/<project_id>`
- GET `/api/files/project/<project_id>`

### Review

- GET `/api/review/full/<file_id>`
- GET `/api/review/pdf/<review_id>`

### Dashboard

- GET `/api/dashboard/stats`
- GET `/api/dashboard/recent`

---

## Screenshots

### Login

(Add Screenshot)

### Dashboard

(Add Screenshot)

### Projects

(Add Screenshot)

### Upload

(Add Screenshot)

### Review

(Add Screenshot)

### PDF Report

(Add Screenshot)

---

## Future Enhancements

- Multi-language Code Review
- Docker Support
- Cloud Deployment
- Email PDF Reports
- Team Collaboration
- Review History
- Charts & Analytics
- CI/CD Integration

---

## Author

**Pranav Bhat**

GitHub:
https://github.com/pranavbhatkoppa07-cyber

---

## License

This project is created for educational and internship purposes.