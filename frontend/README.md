# Blog Frontend - Angular Authentication

This is the Angular frontend for the blog application with login and registration functionality.

## Prerequisites

- Node.js (v18 or higher)
- npm (comes with Node.js)
- Backend server running on `http://localhost:8080`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:4200`

## Features

- **User Registration** - Create a new account with username, email, and password
- **User Login** - Sign in with email and password
- **JWT Authentication** - Secure token-based authentication
- **Dashboard** - Protected route showing user token after login
- **Form Validation** - Client-side validation for all inputs
- **Responsive Design** - Beautiful, modern UI with gradient styling

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── login/          # Login component
│   │   │   ├── register/       # Registration component
│   │   │   └── dashboard/      # Dashboard component
│   │   ├── models/
│   │   │   └── auth.model.ts   # Authentication models
│   │   ├── services/
│   │   │   └── auth.service.ts # Authentication service
│   │   ├── app.component.ts    # Root component
│   │   └── app.routes.ts       # Application routes
│   ├── index.html
│   ├── main.ts
│   └── styles.css              # Global styles
├── angular.json
├── package.json
└── tsconfig.json
```

## Available Routes

- `/login` - Login page (default route)
- `/register` - Registration page
- `/dashboard` - Dashboard page (requires authentication)

## API Configuration

The frontend connects to the backend API at `http://localhost:8080/api/auth`

If you need to change the API URL, edit:
- `src/app/services/auth.service.ts` - Update the `apiUrl` property

## Testing the Application

### Register a New User:
1. Navigate to `http://localhost:4200/register`
2. Fill in the form:
   - Username: testuser
   - Email: test@example.com
   - Password: password123
   - Confirm Password: password123
3. Click "Register"
4. You'll be redirected to the login page

### Login:
1. Navigate to `http://localhost:4200/login`
2. Enter your credentials:
   - Email: test@example.com
   - Password: password123
3. Click "Login"
4. You'll be redirected to the dashboard

## Technologies Used

- Angular 17 (Standalone Components)
- TypeScript
- RxJS
- Angular Router
- Angular Forms (Template-driven)
- HttpClient for API calls

## Security Features

- Password confirmation validation
- Email format validation
- Minimum password length (6 characters)
- JWT token stored in localStorage
- Protected routes (dashboard requires authentication)
- CORS configured for backend communication

## Troubleshooting

### CORS Issues
If you see CORS errors, make sure:
- Backend server is running on `http://localhost:8080`
- CORS is properly configured in the backend `SecurityConfig.java`
- The backend allows `http://localhost:4200` as an origin

### Port Already in Use
If port 4200 is already in use, you can run on a different port:
```bash
ng serve --port 4201
```

### Module Not Found Errors
If you see module errors after installation:
```bash
rm -rf node_modules package-lock.json
npm install
```

