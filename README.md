# HireHub – Full-Stack Job Portal

HireHub is a full-stack job portal that connects job seekers with employers. It provides a platform where users can explore job opportunities, apply for jobs, and manage recruitment activities.

## Features

### User Authentication
- User registration and login
- Secure password hashing
- JWT-based authentication
- Forgot password and password reset
- Role-based access control

### Job Seekers
- Browse available jobs
- Search for job opportunities
- Apply for jobs
- Track application status

### Employers
- Create and manage job postings
- View applications received
- Accept or reject applications
- Access an employer dashboard

### Admin
- Protected admin dashboard
- Role-based access permissions

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Nodemailer

## Project Structure

```text
HireHub/
├── backend/
├── frontend/
├── middleware/
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Talha-khan055/HireHub.git
cd HireHub
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_HOST=your_smtp_host
EMAIL_PORT=587
EMAIL_USER=your_smtp_username
EMAIL_PASS=your_smtp_password
EMAIL_FROM=your_sender_email
FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

http://localhost:5173

## Database

HireHub uses MongoDB Atlas for database storage.

## Security

- Passwords are securely hashed.
- JWT authentication protects private routes.
- Role-based authorization controls access.
- Sensitive configuration is stored in environment variables.

## Author

**Talha Khan**

GitHub: https://github.com/Talha-khan055

---

**HireHub – Connecting Talent with Opportunities.**
