# Movie Recommendation Web App

A full-stack web application that uses AI (Groq API with llama3-8b-instant) to recommend movies based on user preferences. The app features a React frontend and a Fastify backend with MongoDB persistence.

## Tech Stack

- **Frontend**: React (Vite) + Axios
- **Backend**: Node.js + Fastify
- **AI**: Groq API (llama3-8b-instant)
- **Database**: MongoDB (local Compass)
- **Driver**: Mongoose

## Project Structure

```
Movie_recommendation_acelucid/
├── backend/
│   ├── models/
│   │   └── MovieRequest.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB Compass running locally on default port (27017)
- Groq API key ([Get one here](https://console.groq.com/))

## Setup Instructions

### 1. MongoDB Setup

Make sure MongoDB Compass is running locally on `mongodb://127.0.0.1:27017`. The database and collection will be created automatically when you first use the app.

### 2. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file from the example:
   ```bash
   copy .env.example .env
   ```
   (On Linux/Mac: `cp .env.example .env`)

4. Edit `.env` and add your Groq API key:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/movie_recommender
   GROQ_API_KEY=your_actual_groq_api_key_here
   PORT=3001
   ```

5. Start the backend server:
   ```bash
   npm start
   ```

   The server will start on `http://localhost:3001`

### 3. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file from the example:
   ```bash
   copy .env.example .env
   ```
   (On Linux/Mac: `cp .env.example .env`)

4. The `.env` file should contain:
   ```
   VITE_BACKEND_URL=http://localhost:3001
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

   The app will open at `http://localhost:5173`

## Usage

1. Open the frontend in your browser (usually `http://localhost:5173`)
2. Enter your movie preferences in the text input (e.g., "I like action movies with superheroes")
3. Click "Get Recommendations"
4. The app will display 3-5 recommended movies based on your input
5. All requests are saved to MongoDB for persistence

## API Endpoints

### POST /api/recommend

Request body:
```json
{
  "prompt": "I like action movies with superheroes"
}
```

Response:
```json
{
  "movies": [
    "The Avengers",
    "Iron Man",
    "Captain America: The Winter Soldier",
    "Black Panther",
    "Spider-Man: No Way Home"
  ]
}
```

### GET /health

Health check endpoint that returns `{ status: "ok" }`

## MongoDB Schema

The app uses the following schema:

```javascript
MovieRequest {
  user_input: String,
  recommended_movies: [String],
  timestamp: Date (auto-generated)
}
```

## Error Handling

- Frontend displays user-friendly error messages if the API fails
- Backend returns appropriate HTTP status codes (400 for bad requests, 500 for server errors)
- All errors are logged on the backend for debugging

## Deployment

### Backend (Render/Heroku)

1. Set environment variables:
   - `MONGO_URI` (your MongoDB connection string)
   - `GROQ_API_KEY` (your Groq API key)
   - `PORT` (usually auto-set by platform)

2. Update CORS settings if needed for production domain

### Frontend (Netlify/Vercel)

1. Set environment variable:
   - `VITE_BACKEND_URL` (your backend URL)

2. Build and deploy:
   ```bash
   npm run build
   ```

## Notes

- The app uses Groq API with the `llama3-8b-instant` model (NOT OpenAI)
- MongoDB connection is established before the server starts
- Database and collection are created automatically if they don't exist
- CORS is enabled for all origins (adjust for production)

## License

ISC
# acelucid_Movie_recommendation
