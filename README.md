# Authentication API Documentation

This is a RESTful API for user authentication with features including signup, login, password reset, and user profile management.

## Base URL
```
http://localhost:3000/api/auth
```
## Postman link:
```
https://app.getpostman.com/join-team?invite_code=3ba8338d146bbfde286e9be12f7bc29669b170c78676c1db123795c619fa3fd2&target_code=e63e2d2ba6159d7dc5f2e1946e9be1cf
```
## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## API Endpoints

### 1. Sign Up
Create a new user account.

- **URL**: `/signup`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Body**:
```json
{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "password": "yourpassword"
}
```
- **Success Response (201)**:
```json
{
    "success": true,
    "message": "User registered successfully",
    "data": {
        "user": {
            "id": "user_id",
            "firstName": "John",
            "lastName": "Doe",
            "email": "john.doe@example.com"
        },
        "token": "jwt_token"
    }
}
```

### 2. Login
Authenticate a user and receive a JWT token.

- **URL**: `/login`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Body**:
```json
{
    "email": "john.doe@example.com",
    "password": "yourpassword"
}
```
- **Success Response (200)**:
```json
{
    "success": true,
    "message": "Login successful",
    "data": {
        "user": {
            "id": "user_id",
            "firstName": "John",
            "lastName": "Doe",
            "email": "john.doe@example.com"
        },
        "token": "jwt_token"
    }
}
```

### 3. Get User Profile
Retrieve the authenticated user's profile information.

- **URL**: `/me`
- **Method**: `GET`
- **Authentication**: Required
- **Success Response (200)**:
```json
{
    "success": true,
    "data": {
        "user": {
            "id": "user_id",
            "firstName": "John",
            "lastName": "Doe",
            "email": "john.doe@example.com"
        }
    }
}
```

### 4. Forgot Password
Request a password reset link.

- **URL**: `/forgot-password`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Body**:
```json
{
    "email": "john.doe@example.com"
}
```
- **Success Response (200)**:
```json
{
    "success": true,
    "message": "Password reset link sent to your email"
}
```

### 5. Reset Password
Reset password using the token received in email.

- **URL**: `/reset-password`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Body**:
```json
{
    "token": "reset_token",
    "newPassword": "newpassword",
    "confirmPassword": "newpassword"
}
```
- **Success Response (200)**:
```json
{
    "success": true,
    "message": "Password reset successfully"
}
```

### 6. Verify Reset Token
Verify if a password reset token is valid.

- **URL**: `/verify-reset-token/:token`
- **Method**: `GET`
- **Success Response (200)**:
```json
{
    "success": true,
    "message": "Valid reset token"
}
```

## Error Responses

All endpoints can return the following error responses:

### 400 Bad Request
```json
{
    "success": false,
    "message": "Error description"
}
```

### 401 Unauthorized
```json
{
    "success": false,
    "message": "Access denied. No token provided."
}
```

### 500 Server Error
```json
{
    "success": false,
    "message": "Error description",
    "error": "Detailed error message"
}
```

## Environment Variables

The following environment variables need to be set:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
FRONTEND_URL=http://localhost:3000
```

## Running the Application

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
node server.js
```

The server will start on the port specified in your environment variables (default: 3000).