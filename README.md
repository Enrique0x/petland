# 🐾 PetLand — A Q&A Forum for Pet Lovers

PetLand is a full-stack web application built with a **3-tier architecture** that lets users register, log in, and participate in a themed Q&A forum about pets. Users can browse categories (Dogs, Cats, Birds, Fish, Reptiles), ask questions, and provide answers.

## Table of Contents

- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Seed Data](#seed-data)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Deployment](#deployment)

## Tech Stack

| Layer          | Technology                              |
| -------------- | --------------------------------------- |
| **Data**       | MongoDB (Mongoose ODM)                  |
| **Application**| Node.js, Express.js, JWT, bcrypt        |
| **Presentation** | React 18, React Router v6, Axios, CSS |

## Features

- **User Registration** with client-side and server-side validation
  - Username uniqueness check
  - Password strength validation (min 8 chars + number)
  - Password confirmation match
  - Terms & Conditions agreement
  - Inline error messages that appear/disappear dynamically
- **User Login** with JWT-based authentication
  - Error message on invalid credentials
  - Token stored in localStorage
- **Dashboard** with:
  - Scrollable category sidebar
  - Questions displayed in chronological order per category
  - Expandable question cards with full details and answers
  - Ability to post new questions
  - Ability to answer existing questions
- **Logout** functionality
- **Responsive** design for mobile devices

## Project Structure

```
petland/
├── .env                    # Environment variables (not committed)
├── .env.example            # Example env file
├── .gitignore
├── package.json            # Root package.json with scripts
├── README.md
├── server/
│   ├── server.js           # Express app entry point
│   ├── seed.js             # Database seed script
│   ├── config/
│   │   └── db.js           # MongoDB connection
│   ├── middleware/
│   │   └── auth.js         # JWT authentication middleware
│   ├── models/
│   │   ├── User.js         # User schema
│   │   ├── Category.js     # Category schema
│   │   └── Question.js     # Question + Answer schemas
│   └── routes/
│       ├── auth.js         # Login & Registration routes
│       ├── categories.js   # Category routes
│       └── questions.js    # Question & Answer routes
└── client/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── App.js          # Routes & Auth guards
        ├── context/
        │   └── AuthContext.js  # Authentication state management
        ├── pages/
        │   ├── Login.js
        │   ├── Register.js
        │   └── Dashboard.js
        └── styles/
            ├── index.css   # Global styles & CSS variables
            ├── Auth.css    # Login & Register styles
            └── Dashboard.css # Dashboard styles
```



