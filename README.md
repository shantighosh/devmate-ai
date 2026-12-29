# DevMate AI – AI-Powered Code Assistant

## About the Project

DevMate AI is a full-stack AI-powered coding assistant designed to help developers understand, debug, review and test their source code using Google Gemini AI.

The application provides an interactive coding environment where users can submit code and receive AI-generated explanations, debugging suggestions, code reviews and test cases.

## Features

- User Registration and Login
- AI-Based Code Explanation
- AI-Based Code Debugging
- Automated Code Review
- Automatic Test Case Generation
- AI Chatbot for Follow-up Questions
- Review History Management
- Copy AI Results
- Download AI Reports
- Support for Python, JavaScript, Java, C and C++

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- React Simple Code Editor
- Prism.js

### Backend
- Node.js
- Express.js
- REST API

### Database
- MySQL

### Artificial Intelligence
- Google Gemini API

### Security
- JWT Authentication
- Bcrypt Password Hashing
- Environment Variables

## Project Structure

```text
DevMate-AI/
│
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── routes/
│       ├── services/
│       ├── app.js
│       └── server.js
│
├── frontend/
│   └── src/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── screenshots/
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- MySQL
- Google Gemini API Key
- Git

### 1. Clone Repository

```bash
git clone https://github.com/shantighosh/devmate-ai.git
cd devmate-ai
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=devmate_ai
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
node src/server.js
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite.

## Project Status

Developed and functional; ongoing improvements.

## Future Improvements

- Improve AI response accuracy.
- Add support for more programming languages.
- Enhance application security.
- Improve performance and user experience.
- Add advanced code analysis features.

## Author

**Shanti Ghosh**

B.Tech in Computer Science and Engineering (Data Science)  
Brainware University

## License

This project is available for educational and portfolio purposes.
