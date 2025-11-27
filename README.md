# Backend Developer Intern Assignment

Hi, this is my submission for the Backend Developer Internship assignment. I've built a full-stack Task Management application with a focus on a secure and scalable backend.

## Project Overview

I used **Node.js** and **Express** for the backend because of their non-blocking architecture, which is great for I/O-heavy operations like handling API requests. For the database, I chose **MongoDB** (with Mongoose) as it allows for flexible schema design and quick iteration.

The frontend is built with **React** (using Vite) to provide a smooth, responsive user interface for testing the APIs.

### Key Features
- **Authentication**: Users can register and login. Passwords are hashed using `bcryptjs`, and sessions are managed via **JWT**.
- **Role-Based Access**: I implemented middleware to differentiate between regular users and admins.
- **CRUD Operations**: Users can Create, Read, Update, and Delete their own tasks.
- **Security**: Added input validation and centralized error handling.
- **Documentation**: API endpoints are documented using Swagger UI.

## How to Run Locally

### Prerequisites
- Node.js installed
- MongoDB running locally

### Steps

1.  **Setup Backend**
    ```bash
    cd backend
    npm install
    
    # Create a .env file with:
    # PORT=5000
    # MONGO_URI=mongodb://localhost:27017/task_manager_db
    # JWT_SECRET=mysecretkey
    
    npm run dev
    ```

2.  **Setup Frontend**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

3.  **Open App**
    - Frontend: `http://localhost:5173`
    - API Docs: `http://localhost:5000/api-docs`

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| POST | `/api/v1/auth/register` | Sign up a new user |
| POST | `/api/v1/auth/login` | Log in and get token |
| GET | `/api/v1/tasks` | Get all tasks |
| POST | `/api/v1/tasks` | Create a task |
| PUT | `/api/v1/tasks/:id` | Update a task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |

## Scalability Thoughts

If I were to scale this application for thousands of users, here's what I would do next:

1.  **Caching**: I'd implement **Redis** to cache frequently accessed data (like the task list). This would reduce the load on MongoDB significantly.
2.  **Microservices**: Right now, everything is in one Express app. In the future, I could split the Authentication logic into its own service so it can scale independently from the Task management logic.
3.  **Load Balancing**: Using Nginx or a cloud load balancer to distribute traffic across multiple instances of the backend.

Thanks for reviewing my code!
