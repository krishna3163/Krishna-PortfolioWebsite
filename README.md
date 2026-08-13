<div align="center">

# 🚀 Krishna Kumar | Production Developer Portfolio & Real-Time Suite

### *Java Backend Developer | Spring Boot Microservices | AI/ML Enthusiast*

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Java](https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://www.java.com/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Socket.io](https://img.shields.io/badge/Socket.io-4.x-010101?style=for-the-badge&logo=socketdotio&logoColor=white)](https://socket.io/)
[![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

[🌐 Live Portfolio Demo](#) • [📬 Contact Krishna](mailto:kk3163019@gmail.com) • [💻 LeetCode Profile](https://leetcode.com/u/krishna0858) • [👔 LinkedIn](https://linkedin.com/in/krishna0858)

---

</div>

## 📌 Overview

Welcome to the official repository of **Krishna Kumar's Production Developer Portfolio**. This application is more than just a static portfolio website—it is a full-stack interactive ecosystem featuring a modern **React 19 + Tailwind v4** frontend, an **Interactive CLI Terminal**, a **Real-Time Support Chat with Admin Dashboard (WebSockets & Express)**, **Firebase Authentication**, **Google Gemini AI Integration**, and a **MongoDB Atlas backend**.

---

## Table of Contents
- [👤 About Me](#-about-me)
- [✨ Key Features](#-key-features)
- [🖥️ Interactive CLI Terminal](#️-interactive-cli-terminal)
- [💬 Real-Time Live Chat & Admin Dashboard](#-real-time-live-chat--admin-dashboard)
- [🚀 Flagship Projects Showcase](#-flagship-projects-showcase)
- [🛠️ Tech Stack & Dependencies](#️-tech-stack--dependencies)
- [📂 Project Folder Structure](#-project-folder-structure)
- [⚡ Quick Start & Setup Guide](#-quick-start--setup-guide)
- [📡 API & Socket Event Reference](#-api--socket-event-reference)
- [🌐 Environment Variables](#-environment-variables)
- [📜 License](#-license)

---

## 👤 About Me

- 🎓 **Education**: B.Tech in Computer Science & Engineering, Ambalika Institute of Management and Technology (AKTU Lucknow, '27).
- ⚙️ **Core Focus**: Java Backend Architecture, Spring Boot Microservices, RESTful API design, PostgreSQL DB optimization, and AI LLM integration.
- 🧩 **DSA Problem Solver**: 100+ LeetCode problems solved with optimal time & space asymptotic complexities in Java.
- 🎯 **Target Roles**: Java Backend Developer Intern, Software Engineering Intern, AI/ML Developer Intern.

---

## ✨ Key Features

### 💻 Frontend & User Experience
- **Modern Responsive Design**: Built with React 19, Vite, Tailwind CSS v4, and custom glassmorphic styling.
- **Interactive Project Modals**: Deep-dive into project architectures, key features, database schemas, and REST endpoint previews.
- **Technical Articles & Knowledge Base**: Embedded interactive reader featuring technical deep-dives on Spring Boot architecture, Spring Security JWT, Gemini AI integration, and DSA patterns.
- **Achievements & Metrics**: Highlighted quantitative engineering achievements, CGPA, and LeetCode stats.
- **Resume Download**: Instant one-click PDF resume access.

### ⚙️ Backend & Infrastructure
- **Real-Time Communication**: Socket.io WebSocket engine connecting visitors with the developer.
- **Admin Chat Dashboard**: Dedicated admin interface (`/admin`) for managing live support sessions, viewing active user queues, and messaging visitors in real time.
- **Database Persistence**: MongoDB Atlas integration via Mongoose for storing chat histories and contact submissions.
- **Nodemailer Integration**: Automated email notification system for direct visitor inquiries.

---

## 🖥️ Interactive CLI Terminal

The portfolio includes an embedded **Interactive Terminal Component** allowing visitors to explore portfolio data using developer CLI commands.

Try running these commands in the terminal:
- `help` - Display available commands
- `about` - Show developer profile and background summary
- `skills` - List categorized technical skill sets and tools
- `projects` - View flagship Spring Boot, Android, and AI projects
- `stats` - Show LeetCode, CGPA, and project stats
- `contact` - Retrieve direct contact email, phone, and social links
- `clear` - Clear terminal screen buffer

---

## 💬 Real-Time Live Chat & Admin Dashboard

| Component | Description |
| :--- | :--- |
| **Live Visitor Widget** | Floating bottom-right chat widget allowing visitors to initiate real-time conversations. |
| **Admin Dashboard** | Real-time administrative panel for monitoring active chat rooms, reading visitor messages, and replying live. |
| **WebSocket Core** | Powered by Socket.io for sub-millisecond real-time message delivery. |

---

## 🚀 Flagship Projects Showcase

### 1. 🏥 AI Healthcare & Hospital Management System
- **Stack**: Java 17, Spring Boot, Microservices, Spring Data JPA, PostgreSQL, Spring Security, Google Gemini API, Maven, Postman.
- **Description**: Modular microservices backend for hospital queue and appointment management. Features doctor discovery by specialization, location, and gender, paired with Google Gemini AI for intelligent symptom preliminary triage.
- **Architecture**: Decoupled REST controllers, JPA repository layers, and external LLM REST API client wrappers.

### 2. 📱 Focus Pet – Productivity Android App
- **Stack**: Java, Android SDK, XML UI Layouts, Notification Services, Google APIs.
- **Description**: Android application based on the Pomodoro technique to eliminate smartphone distractions during deep work sessions, featuring custom timers, acoustic notifications, and dynamic theme switching.

### 3. 🎓 Student Management System & REST API Suite
- **Stack**: Java, Spring Boot, Spring Security, Spring Data JPA, PostgreSQL, Postman.
- **Description**: Enterprise-grade REST API managing student records, course enrollments, grade distributions, and role-based authorization (Admin vs Student).

### 4. 🧩 DSA & Algorithmic Suite (100+ Solved)
- **Stack**: Java 17, Data Structures, Algorithms, LeetCode, JUnit.
- **Description**: Verified solutions covering Arrays, Linked Lists, Trees, Graphs, Dynamic Programming, and Recursion with step-by-step Big-O time and space complexity breakdowns.

---

## 🛠️ Tech Stack & Dependencies

```mermaid
graph TD
    Client[React 19 + Vite Frontend] -->|WebSocket / HTTP| Server[Node.js Express 5 Server]
    Client -->|Icons & UI| Tailwind[Tailwind CSS v4 & Lucide Icons]
    Server -->|Real-Time Engine| Socket[Socket.io Engine]
    Server -->|Data Persistence| Mongo[(MongoDB Atlas)]
    Server -->|Email Alerts| Mail[Nodemailer SMTP]
    BackendServices[Java Spring Boot Ecosystem] -->|REST APIs| PostgreSQL[(PostgreSQL DB)]
    BackendServices -->|LLM AI Consultation| Gemini[Google Gemini API]
```

### Frontend Dependencies
- **React**: `v19.2`
- **Vite**: `v8.2`
- **Tailwind CSS**: `v4.3`
- **Lucide React**: `v1.31`
- **Socket.io Client**: `v4.8`

### Backend Dependencies
- **Express**: `v5.2`
- **Socket.io**: `v4.8`
- **Mongoose**: `v9.9`
- **Bcryptjs**: `v3.0`
- **Nodemailer**: `v9.0`
- **Dotenv**: `v17.4`

---

## 📂 Project Folder Structure

```
portfolio-website/
├── public/
│   ├── KrishnaResume84.pdf       # Developer Resume PDF
│   ├── favicon.svg               # Site Favicon
│   └── icons.svg                 # SVG Asset Sprite
├── src/
│   ├── assets/                   # Images and branding assets
│   ├── components/               # React UI Components
│   │   ├── About.jsx             # Story & core engineering pillars
│   │   ├── Achievements.jsx      # Highlighted metrics & awards
│   │   ├── AdminChatDashboard.jsx# Real-time Admin Live Chat panel
│   │   ├── ArticleModal.jsx      # Detailed technical article view
│   │   ├── Articles.jsx          # Technical blogs & guides
│   │   ├── AuthModal.jsx         # Firebase / User Authentication modal
│   │   ├── Contact.jsx           # Form & direct email dispatch
│   │   ├── Education.jsx        # B.Tech degree & academic details
│   │   ├── Experience.jsx       # Professional & project experience timeline
│   │   ├── Footer.jsx            # Social links & copyright footer
│   │   ├── Hero.jsx              # High-impact landing header with stats
│   │   ├── Icons.jsx             # Reusable SVG icon mapping
│   │   ├── InteractiveTerminal.jsx # Developer CLI Terminal emulator
│   │   ├── LiveChatWidget.jsx    # Real-time user support chat widget
│   │   ├── Navbar.jsx            # Dynamic navigation bar
│   │   ├── ProjectModal.jsx      # Project detail architecture modal
│   │   ├── Projects.jsx          # Interactive portfolio project cards
│   │   └── Skills.jsx            # Categorized skills matrix with levels
│   ├── data/
│   │   └── portfolioData.js      # Structured portfolio content & schemas
│   ├── App.jsx                   # Main Application Assembly & Router
│   ├── firebase.js               # Firebase Client Initialization
│   ├── index.css                 # Core CSS & Design Tokens
│   └── main.jsx                  # React DOM Root Entry
├── .gitignore                    # Git Exclusion Rules
├── server.js                     # Express + Socket.io + MongoDB Server
├── package.json                  # Dependencies & Scripts
├── vite.config.js                # Vite Build Configuration
└── README.md                     # Documentation
```

---

## ⚡ Quick Start & Setup Guide

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher
- **MongoDB Atlas Account** (Optional for local persistent chat & contacts)

### 1. Clone Repository
```bash
git clone git@github.com:krishna3163/Krishna-PortfolioWebsite.git
cd Krishna-PortfolioWebsite
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the project root:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/portfolio
EMAIL_USER=kk3163019@gmail.com
EMAIL_PASS=your_app_password
```

### 4. Run Development Server
```bash
# Terminal 1: Run Backend Express & Socket.io Server
node server.js

# Terminal 2: Run Frontend Vite Dev Server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

---

## 📡 API & Socket Event Reference

### Express Endpoints
- `POST /api/contact` - Accepts contact submissions and sends automated email via Nodemailer.
- `GET /api/health` - Server health check.

### Socket.io Real-Time Events
- `join-chat` - Client registers active session with user metadata.
- `send-message` - Emits chat message to live support queue.
- `receive-message` - Receives response from Admin Chat Dashboard.
- `admin-join` - Authenticates admin session in chat panel.

---

## 🌐 Environment Variables

| Variable | Description | Required | Default |
| :--- | :--- | :---: | :--- |
| `PORT` | Node.js backend port | No | `5000` |
| `MONGODB_URI` | MongoDB Atlas Connection String | No | Local fallback |
| `EMAIL_USER` | Email account for sending contact alerts | No | Developer email |
| `EMAIL_PASS` | App password for Nodemailer SMTP | No | - |

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

Designed & Engineered with ❤️ by **[Krishna Kumar](https://github.com/krishna3163)**

*“Building robust, scalable backend systems for tomorrow’s intelligent web.”*

</div>
