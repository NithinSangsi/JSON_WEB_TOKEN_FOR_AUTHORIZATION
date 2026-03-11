<p align="center">
  <img src="https://github.com/NithinSangsi/JSON_WEB_TOKEN_FOR_AUTHORIZATION/blob/eef3cf390e8d72ba4c259e641481b18866b37382/image.png" alt="MUI Logo" width="250" height="250"/>
</p>

<h1 align="center">
   What is JWT (JSON WEB TOKEN)
</h1>

# 🔐 JWT Authentication API (Node.js + Express)

**A JSON Web Token (JWT) is an open, industry-standard (RFC 7519) compact method for securely transmitting information between parties as a JSON object. 
It is primarily used for stateless authentication and authorization in web applications and APIs, allowing servers to verify user identity without maintaining session state.
JWTs are self-contained, compact, and URL-safe, making them ideal for HTTP headers or HTML environments.**

**They consist of three base64url-encoded parts separated by periods ( . ):**

**Header.Payload.Signature**

- **Header:** Specifies the token type (JWT) and the signing algorithm (e.g., HMAC SHA256 or RSA).

- **Payload:** Contains the "claims," which are statements about an entity (typically user data) and           additional metadata like expiration time.

- **Signature:** A cryptographic signature created by signing the encoded header and payload with a secret     or public/private key pair, ensuring data integrity.

## 📌 Project Overview

This project demonstrates **JWT (JSON Web Token) based authentication and role-based authorization** using **Node.js and Express.js**.

The API allows users to **log in and receive a JWT token**, which is then used to access protected routes.
Some routes are accessible by **any user**, while others are restricted based on **user roles** (for example, faculty-only routes).

The requests and responses of the API were tested using **Thunder Client extension in VS Code**.

---

# 🚀 Technologies Used

* **Node.js**
* **Express.js**
* **JWT (jsonwebtoken)**
* **dotenv**
* **body-parser**
* **cors**
* **Thunder Client (VSCode extension for API testing)**

---

# 📂 Project Folder Structure

```
JWT/
│
├── node_modules/
├── .env
├── .gitignore
├── index.js
├── package.json
└── package-lock.json
```

---

# ⚙️ Installation Guide

## 1️⃣ Install Node.js

Download Node.js from:

```
https://nodejs.org
```

---

## 2️⃣ Initialize the Project

```
npm init -y
```

---

## 3️⃣ Install Required Dependencies

```
npm install express body-parser jsonwebtoken cors dotenv nodemon
```

---

# 🔑 Environment Variables

Create a `.env` file in the root directory.

```
JWT_SECRET=your_secret_key_here
PORT=3000
```

The **JWT_SECRET** is used to sign and verify authentication tokens.

---

# ▶️ Running the Server

Start the server using:

```
nodemon index.js
```

Server will run on:

```
http://localhost:3000
```

---

# 🔐 Authentication Flow

1. User sends **username and password** to the login route.
2. Server validates the credentials.
3. If valid, a **JWT token is generated**.
4. The client sends the token in the **Authorization header**.
5. Middleware verifies the token before allowing access to protected routes.

Authorization Header Format:

```
Authorization: Bearer <JWT_TOKEN>
```

---

# 🌐 API Routes

## Default Route

```
GET /
```

Response:

```
Hi, this is the default route
```

---

## Login Route

```
POST /login
```

Body:

```
{
 "username":"Nithin",
 "password":"aber@123"
}
```

Response:

```
{
 "message":"User sucessfully logedIN",
 "token":"JWT_TOKEN"
}
```

---

## Public Route

```
GET /anyone-can-access
```

Response:

```
Welcome! anyone can access this route
```

---

## Protected Route (Faculty Only)

```
GET /students-attendance
```

Header:

```
Authorization: Bearer <JWT_TOKEN>
```

Response:

```
{
 "data":{
   "Nithin":"75%",
   "harsha":"85%"
 },
 "message":"Only Faculty Can acccess this data"
}
```

Only users with **faculty role** can access this route.

---

# 🧩 Middleware Used

### Faculty Authentication Middleware

The middleware:

* Extracts the **JWT token** from the Authorization header
* Verifies the token
* Checks whether the user role is **faculty**
* Allows access only if the role is valid

---

# 🧪 API Testing

All API requests were tested using **Thunder Client** inside **Visual Studio Code**.

Thunder Client allows:

* Sending **GET / POST requests**
* Adding **Authorization headers**
* Testing API responses easily

---

# 📌 Learning Concepts

This project demonstrates:

* JWT authentication
* Token generation
* Token verification
* Role-based access control
* Express middleware
* Environment variables using dotenv
* API testing using Thunder Client

---

# ⭐ Note

This project is created for **learning JWT authentication and role-based authorization in Node.js using Express**.
