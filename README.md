# AI Resume Analyzer & Intelligent Job Matching System

A production-quality MERN stack web application that allows recruiters and hiring managers to intelligently analyze candidate resumes against job descriptions using Google Gemini AI.

## Architecture

```mermaid
graph TB
    subgraph Frontend["React + Vite"]
        UI[React Components]
        Router[React Router]
        API[Axios Service]
    end

    subgraph Backend["Node.js + Express"]
        MW[Auth Middleware]
        Routes[API Routes]
        Controllers[Controllers]
        Services[Services]
        AIService["AI Service (@google/genai)"]
        PDFService[PDF Text Extraction]
    end

    subgraph Database["MongoDB Atlas"]
        Users[(Users)]
        Resumes[(Resumes)]
        Jobs[(Jobs)]
        Analyses[(Analyses)]
    end

    subgraph External["External API"]
        Gemini["Google Gemini 2.0 Flash"]
    end

    UI -->|REST| MW
    MW --> Routes --> Controllers --> Services
    Services --> AIService -->|Prompt + JSON Schema| Gemini
    Services --> PDFService
    Services --> Users & Resumes & Jobs & Analyses
```

## Features

- **JWT Authentication:** Secure login and registration.
- **PDF Resume Upload:** Drag-and-drop PDF upload with automatic text extraction.
- **Smart AI Parsing:** Gemini extracts structured data (skills, experience, education, projects).
- **Job Management:** Create and manage job descriptions with required experience.
- **Intelligent Matching:** Analyzes the resume against the job description.
- **Transparent Scoring:** Weighted score calculation (Skills 40%, Experience 25%, Education 10%, Projects 15%, Job Relevance 10%).
- **Actionable Insights:** View matched skills, missing skills, strengths, weaknesses, and improvement suggestions.
- **Dashboard:** Overview of recruiting activity and recent analyses.

## Technology Stack

- **Frontend:** React, Vite, React Router, Axios, Custom Vanilla CSS Design System
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **AI Integration:** `@google/genai` (Gemini API)
- **Utilities:** bcryptjs (hashing), jsonwebtoken (auth), multer (uploads), pdf-parse (text extraction)

## Environment Variables

### Backend (`server/.env`)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-resume-analyzer
JWT_SECRET=your_secret_key
GEMINI_API_KEY=your_google_gemini_api_key
CLIENT_URL=http://localhost:5173
```

### Frontend (`client/.env`)
```
VITE_API_URL=http://localhost:5000/api
```

## Installation & Setup

1. **Clone & Install Dependencies:**
   ```bash
   # Install root concurrently package
   npm install

   # Install backend dependencies
   cd server
   npm install

   # Install frontend dependencies
   cd ../client
   npm install
   ```

2. **Configure Environment Variables:**
   - Copy `.env.example` to `.env` in the `server` directory and add your MongoDB URI, JWT Secret, and Gemini API Key.
   - Note: You must get an API key from [Google AI Studio](https://aistudio.google.com/).

3. **Run the Application:**
   From the root directory, run both servers concurrently:
   ```bash
   npm run dev
   ```
   - Frontend runs on `http://localhost:5173`
   - Backend API runs on `http://localhost:5000`

## API Documentation

- **Auth:** `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- **Resumes:** `POST /api/resumes/upload`, `GET /api/resumes`, `GET /api/resumes/:id`, `DELETE /api/resumes/:id`
- **Jobs:** `POST /api/jobs`, `GET /api/jobs`, `GET /api/jobs/:id`, `DELETE /api/jobs/:id`
- **Analysis:** `POST /api/analysis`, `GET /api/analysis`, `GET /api/analysis/:id`, `DELETE /api/analysis/:id`
- **Dashboard:** `GET /api/dashboard/stats`

## Future Enhancements
- Multiple candidate ranking for a single job description.
- Semantic vector embeddings for offline, faster similarity search.
- Downloadable PDF reports of the analysis results.
