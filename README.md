# Comprehensive-API-Development-and-Management
 
 
A secure, scalable, and clean **Node.js REST API** built using **MVC architecture**, **JWT-based authentication**, and **SQLite** for lightweight data persistence. Includes role-based access (admin vs. user), input validation, and reusable CRUD operations via factory functions.

---

##  Features

-  **MVC Architecture** – Clean separation of Models, Views (API-only), Controllers, and Routes  
-  **JWT Authentication** – Secure login/logout with HTTP-only cookies  
-  **Role-Based Access** – Separate flows for `admin` (auth) and regular `user` (CRUD)  
-  **Factory Pattern** – Generic CRUD controller factory for DRY, maintainable code  
-  **Input Validation** – Strict regex validation for name, email (Gmail only), and Indian phone numbers  
-  **SQLite Database** – Lightweight, file-based storage with auto-schema creation  
-  **Environment Management** – Sensitive data (e.g., JWT secret) loaded via `.env`  
-  **Error Handling** – Centralized try-catch blocks with meaningful HTTP status codes  

---

##  Tech Stack

- **Runtime**: Node.js  
- **Framework**: Express.js  
- **Database**: SQLite (via `sqlite3` + `sqlite`)  
- **Security**: `bcrypt` (password hashing), `jsonwebtoken` (JWT), `cookie-parser`  
- **Utilities**: `short-uuid` (ID generation), `dotenv` (environment variables)  
- **Architecture**: MVC + Factory Pattern  

---

##  Project Structure

```bash
project-root/
├── controllerFunctions/     # Reusable controllers (auth + user)
├── curdFactory/             # Generic CRUD factory functions
├── db/                      # Database connection setup
├── model/                   # Data models (userModel, authModel)
├── Router/                  # Route definitions (authRouter, userRouter)
├── .env.example             # Environment variable template
├── .env                     # (Not committed) Your local env file
├── index.js                 # Entry point (server setup)
└── README.md
```

---

##  Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Environment Variables
Create a `.env` file in the root directory:
```env
secret_Key=your_jwt_secret_key_here
```
>  Use a strong, random string for `secret_Key`.  
> See `.env.example` for reference.

### 4. Run the Server
```bash
npm start
```
The server will run on `http://localhost:3000`.

---

##  API Endpoints

###  Authentication (Public)
| Method | Endpoint      | Description               |
|--------|---------------|---------------------------|
| POST   | `/register`   | Register a new **admin**  |
| POST   | `/login`      | Login as admin            |
| POST   | `/logout`     | Clear auth cookie         |

###  User Management (Protected – Requires Auth Token)
| Method | Endpoint          | Description                     |
|--------|-------------------|---------------------------------|
| GET    | `/users`          | Get all regular users           |
| GET    | `/users/:userId`  | Get user by ID                  |
| POST   | `/users`          | Create a new regular user       |
| PUT    | `/users/:userId`  | Update user by ID               |
| DELETE | `/users/:userId`  | Delete user by ID               |

>  All `/users` routes require a valid JWT in the `authToken` cookie.

---

##  Validation Rules

When registering or creating users, inputs must meet:
- **Name**: 4–9 alphabetic characters only (`^[a-zA-Z]{4,9}$`)
- **Email**: Must be a Gmail address (`*@gmail.com`)
- **Phone**: 10-digit Indian number starting with 6–9 (`^[6-9]\d{9}$`)

---

##  Notes

- Only **admins** can log in. Regular users are managed via the protected `/users` endpoints.
- Passwords are **never stored in plain text**—always hashed with `bcrypt`.
- The database (`model.db`) is auto-created on first run in the project root.

---

##  Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

---
 

> Made with ❤️ using Node.js & clean code principles.  
> **Happy coding!** 💻

--- 
