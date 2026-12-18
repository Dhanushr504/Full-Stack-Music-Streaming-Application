# Full-Stack Music Streaming Application

A full-stack music streaming web application built with React, Node.js, Express, PostgreSQL, and Prisma ORM.

## Tech Stack
- **Frontend:** React.js, React Router, Context API (`PlayerContext`), CSS
- **Backend:** Node.js, Express.js, JWT Authentication (`authMiddleware`)
- **Database & ORM:** PostgreSQL, Prisma ORM

## Key Features
- **Global Music Player:** Persistent audio player (`GlobalMusicPlayer`) supporting continuous playback across routes.
- **Authentication & Authorization:** Secure user registration and login with JWT-based route protection.
- **Playlists & Favorites:** Create custom playlists, add/remove tracks, and manage favorite songs.
- **Music Discovery:** Browse and stream tracks organized by songs, albums, and artists via RESTful APIs.

## Project Structure
- `/client` – React frontend application
- `/server` – Express REST API, controllers, routes, and Prisma schema

## Local Setup
1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd Spotify-clone
   ```
2. **Backend Setup:**
   ```bash
   cd server
   npm install
   cp .env.example .env
   # Update DATABASE_URL in .env with your PostgreSQL credentials
   npx prisma migrate dev
   npm start
   ```
3. **Frontend Setup:**
   ```bash
   cd ../client
   npm install
   npm start
   ```
