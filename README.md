# PopX App

A pixel-perfect, 4-screen React Single Page Application for user authentication and profile management. 

## Live Demo

- Vercel: [Add your deployed URL here]
- GitHub: [Add your repo URL here]

## Features

- Welcome Page: Landing screen with navigation options.
- Login Page: Email and password sign-in with robust validation.
- Register Page: Account creation with floating label inputs, strict form validation, and complex password requirements.
- Account Settings: Protected profile view showing saved user data and profile image upload functionality.
- Mobile-First Design: Full viewport width on mobile devices, and a centered mock-device layout on desktop screens.

## Tech Stack

- React 19 (Vite)
- React Router DOM v6
- Tailwind CSS v3
- LocalStorage API (for state persistence)

## Setup Instructions

1. Clone the repository.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Build for production: `npm run build`

## Architecture Highlights

- Context API: Global state management for authentication.
- Custom Components: Reusable and accessible UI components (FloatLabelInput, RadioGroup).
- Security: Implemented protected routes to prevent unauthenticated access to the account dashboard.
