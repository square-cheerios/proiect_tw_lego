# AI Log — Stage 11: Authentication with JWT

## Objective

Implement user registration, authentication and authorization using JWT, ensuring that every BrickStore user can access and manage only their own LEGO inventory.

## AI assistance

ChatGPT was used to assist with:

- Understanding the Stage 11 requirements.
- Installing and configuring bcryptjs and jsonwebtoken.
- Configuring JWT environment variables.
- Updating the MariaDB schema with two demonstration users.
- Implementing registration, login and current-user endpoints.
- Implementing JWT authentication middleware.
- Updating CRUD queries to enforce user ownership.
- Implementing AuthContext and ProtectedRoute.
- Creating Login and Register pages.
- Updating the API request module to include JWT tokens.
- Implementing session persistence and logout.
- Updating the application header.
- Preserving the existing BrickStore design and dark mode.
- Preparing PowerShell-compatible security tests.
- Preparing project documentation.

## Implementation decisions

The original twelve LEGO sets were preserved and distributed equally between two demonstration accounts.

Passwords are hashed using bcrypt before being stored in MariaDB.

JWT tokens expire after two hours. The signing secret is stored in the backend environment file and is excluded from Git.

All inventory operations obtain the user ID exclusively from the verified JWT.

The authentication API preserves the required request fields: nume, email and parola. The frontend interface remains in English.

The authentication token is stored in localStorage, following the laboratory requirements.

## Problems encountered and solutions

### Missing JWT secret

The backend initially refused to start and displayed:

JWT_SECRET must contain at least 32 characters.

The issue was resolved by generating a random 96-character hexadecimal secret and adding it to backend/.env.

This also confirmed that the startup security validation works correctly.

### Frontend integration

The existing React application was extended with authentication without replacing the inventory components or product detail pages.

The original CSS Modules, pastel design, animated LEGO bricks, dark mode and image gallery were preserved.

## Verification

The student tested:

- Successful user registration and login.
- Incorrect passwords and unknown email addresses.
- Missing and invalid JWT tokens.
- Separate inventories for two demonstration users.
- Unauthorized GET, PATCH and DELETE requests.
- Password hashes stored in MariaDB.
- Session persistence after page refresh.
- Logout functionality.
- Existing CRUD operations.
- ESLint and production build.
- Exclusion of environment files from Git.

## Final result

BrickStore supports user accounts, secure password hashing, JWT authentication and user-specific inventories.

The backend enforces ownership independently of the frontend, preventing