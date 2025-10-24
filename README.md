# CineList 🎬

A full-stack MERN application for creating a personal movie and TV show watchlist. Users can register, log in, search for real-time movie data from the TMDB API, and manage their own private list.

This project was built as a final submission for the SST MERN course (Instructor: Mrinal Bhattacharya).

---

## 🚀 Live Demo Links

* **Live Website (Frontend):** `https://cine-list-client.vercel.app/login`
* **Live API (Backend):** `https://cinelist-api.onrender.com`

---

## ✨ Features

* **User Authentication:** Secure user registration and login using JWT (JSON Web Tokens) and password hashing with `bcrypt`.
* **Protected Routes:** Users can only view and manage their own private watchlist, linked to their User ID.
* **Live "Netflix-style" Search:** Real-time search that fetches data from the public TMDB API as the user types.
* **Full CRUD Functionality:**
    * **Create:** Add movies to your personal watchlist.
    * **Read:** View all movies on your list.
    * **Update:** Mark movies as "Watched" or "Unwatched".
    * **Delete:** Remove movies from your list.
* **Smooth UI/UX:** Built with React and animated with `framer-motion` for smooth, non-blocking notifications (`react-toastify`) and card animations.

---

## 🛠 Tech Stack

* **Frontend:** React, React Router, Framer Motion, Axios, `react-toastify`
* **Backend:** Node.js, Express, Mongoose
* **Database:** MongoDB Atlas
* **Authentication:** JSON Web Tokens (JWT), `bcryptjs`
* **Deployment:** Vercel (Frontend), Render (Backend)

---

## 📁 Project Structure

This is a monorepo containing two separate applications:

* `/client`: The React frontend application.
* `/server`: The Express & Mongoose backend API.

Each folder contains its own `package.json` and is meant to be run as a separate service.

---

## How to Run Locally

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/SiddhanthKapoor/cineList
    cd CineList-Submission
    ```

2.  **Set up the Backend (Server):**
    * Open a terminal in the `/server` directory.
    ```bash
    cd server
    npm install
    
    # Create a .env file and add:
    # MONGO_URI=your_mongo_uri
    # JWT_SECRET=your_jwt_secret
    
    npm start
    ```

3.  **Set up the Frontend (Client):**
    * Open a **new, separate terminal** in the `/client` directory.
    ```bash
    cd client
    npm install
    
    # Create a .env file and add:
    # REACT_APP_TMDB_API_KEY=your_tmdb_key
    # REACT_APP_API_URL=http://localhost:5000
    
    npm start
    ```