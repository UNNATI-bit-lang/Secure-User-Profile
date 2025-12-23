# 🔐 Secure User Profile & Access Control System

## 📌 Project Overview
This project is a secure full-stack web application that allows users to **register, log in, and access their personal profile securely**. Sensitive user information is **encrypted at rest** and **decrypted only after successful authentication**, ensuring strong data privacy and security.

The system demonstrates **secure authentication**, **data encryption**, **protected API access**, and **AI-assisted development practices**, following modern full-stack development standards.

---

## 🛠 Tech Stack

### Backend
- Python **3.10+**
- FastAPI
- SQLite
- JWT (JSON Web Token) Authentication
- AES-based Encryption (Fernet)
- SQLAlchemy ORM

### Frontend
- React (Vite)
- Axios
- React Router
- Modern CSS (Glassmorphism UI)

---

## 🔐 Core Features
- User registration with **encrypted sensitive data**
- Secure login using **JWT authentication**
- Protected profile endpoint (authenticated access only)
- AES encryption for Aadhaar / ID storage
- Unit testing for security-critical components
- Clean and modern user interface

---

## 🚀 How to Run the Project

### 🔹 Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload

Backend runs at http://127.0.0.1:8000
Swagger API documentation:

http://127.0.0.1:8000/docs

🔹 Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs at:

http://localhost:5173

🧪 Unit Testing

Unit tests validate security-sensitive functionality.

Run tests using:

pytest


Test coverage includes:

Encryption and decryption logic

JWT token creation and validation

🤖 AI Usage Declaration (Mandatory)

AI tools were used to assist in:

Generating encryption and JWT utility functions

Creating unit test cases for security validation

Structuring backend architecture and project flow

All AI-generated code was manually reviewed, tested, and validated before integration to ensure correctness, security, and compliance with best practices.

AI Effectiveness Score: 8.5 / 10
AI significantly accelerated development while maintaining high code quality and security standards.

📂 Project Structure
Secure-User-Profile-System/
│
├── backend/
│   ├── main.py
│   ├── auth.py
│   ├── encryption.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── routes.py
│   ├── requirements.txt
│   ├── .env
│   ├── utils/
│   │   └── test_security.py
│   └── __init__.py
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Profile.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── README.md

🚫 Important: .gitignore

Ensure the following .gitignore exists in the root directory:

# Backend
backend/venv/
backend/.env
__pycache__/
*.pyc

# Frontend
node_modules/
dist/

# OS
.DS_Store


This prevents sensitive files and unnecessary dependencies from being pushed to GitHub.

📌 Conclusion

This project demonstrates secure full-stack development practices with a strong focus on authentication, encryption, clean architecture, and responsible AI usage. It is designed to be scalable, secure, and evaluator-friendly.

📤 GitHub Upload Commands
git init
git add .
git commit -m "Secure User Profile System with JWT & Encryption"
git branch -M main
git remote add origin <your-repo-link>
git push -u origin main

drive video link;
https://drive.google.com/file/d/1HQsMRKhZ9_noT_cBSe3OvIhLAuVHIKzD/view?usp=drivesdk
