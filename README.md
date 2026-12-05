# Qurovo Technical Assignment

A Next.js application built for the Qurovo technical assignment. It recreates the provided authentication UI and implements user registration, login, logout, and account deletion with local JSON-based data storage.

## Features

- Registration and login pages with a responsive two-panel authentication layout
- Form validation on both client and server
- User registration, login, logout, and account deletion
- Protected dashboard showing the signed-in user's profile details
- JWT-based authentication (access token + refresh token cookie)
- Automatic session restoration on page reload
- Password hashing with bcrypt before storage
- User data persisted in a local JSON file (`data/users.json`)

## Technology Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4, tw-animate-css
- **UI components:** Radix UI, shadcn/ui, lucide-react, class-variance-authority
- **Authentication:** jsonwebtoken, bcryptjs
- **Notifications:** sonner
- **Tooling:** ESLint

## Prerequisites

- Node.js 20 or later
- npm (included with Node.js)

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/ArpanBhowmick/Qurovo-task.git
   ```

2. Navigate into the project directory:

   ```bash
   cd Qurovo-task
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure environment variables:

   Create a `.env` file in the project root by copying the example file:

   ```bash
   cp .env.example .env
   ```

   Generate secure JWT secrets. Run the following command twice to generate two separate values (one for each secret):

   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

   Open the `.env` file and replace the placeholder values with the generated secrets:

   ```env
   ACCESS_SECRET=your_generated_access_secret
   REFRESH_SECRET=your_generated_refresh_secret
   ```

   - `ACCESS_SECRET` is used to sign and verify short-lived access tokens.
   - `REFRESH_SECRET` is used to sign and verify refresh tokens.

5. Confirm the local data file exists at `data/users.json` and contains a JSON array (the repository includes this file with sample data):

   ```json
   []
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open the application in your browser:

   [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Description | Example |
| --- | --- | --- |
| `ACCESS_SECRET` | Secret key used to sign and verify access tokens (15-minute expiry) | `your_generated_access_secret` |
| `REFRESH_SECRET` | Secret key used to sign and verify refresh tokens (7-day expiry) | `your_generated_refresh_secret` |

These variables are defined in the project root `.env` file (created from `.env.example`). Do not commit real secret values.

## Project Structure

```text
Qurovo-task/
├── data/
│   └── users.json                        # Local JSON user storage
├── public/                               # Static assets
├── src/
│   ├── app/
│   │   ├── (protected)/
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx              # Protected dashboard page
│   │   │   └── layout.tsx                # Server-side protected route guard
│   │   ├── api/
│   │   │   └── auth/
│   │   │       ├── delete-account/
│   │   │       │   └── route.ts          # Delete account API
│   │   │       ├── login/
│   │   │       │   └── route.ts          # Login API
│   │   │       ├── logout/
│   │   │       │   └── route.ts          # Logout API
│   │   │       ├── refresh/
│   │   │       │   └── route.ts          # Token refresh API
│   │   │       └── register/
│   │   │           └── route.ts          # Registration API
│   │   ├── login/
│   │   │   └── page.tsx                  # Login page
│   │   ├── register/
│   │   │   └── page.tsx                  # Registration page
│   │   ├── globals.css                   # Global styles
│   │   ├── layout.tsx                    # Root layout
│   │   └── page.tsx                      # Home page (redirects to /login)
│   ├── components/
│   │   ├── auth/
│   │   │   ├── auth-layout.tsx           # Shared authentication page layout
│   │   │   └── auth-tabs.tsx             # Login/Register tab navigation
│   │   └── ui/                           # Reusable UI components
│   ├── context/
│   │   └── AuthContext.tsx               # Client-side auth state and session restore
│   ├── lib/
│   │   ├── token.ts                      # JWT generation and verification helpers
│   │   └── utils.ts                      # Utility helpers
│   ├── services/
│   │   └── user.service.ts               # JSON file read/write user operations
│   └── types/
│       └── user.ts                       # User type definition
├── .env.example                          # Environment variable template
├── .gitignore
├── components.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Authentication

- **Registration:** The registration form submits name, email, and password to `POST /api/auth/register`. The API validates the input, normalizes the email, checks for an existing account, hashes the password with `bcryptjs`, creates a user record, and returns an access token along with a refresh token cookie.
- **Login:** The login form submits credentials to `POST /api/auth/login`. The API verifies the email and password against the stored hash, then returns an access token and sets a refresh token cookie.
- **Session handling:** The refresh token is stored in an `httpOnly` cookie. On load, the client auth context calls `POST /api/auth/refresh` to restore the session. The protected dashboard layout also verifies the refresh token on the server and redirects unauthenticated users to `/login`.
- **Logout:** `POST /api/auth/logout` clears the refresh token cookie and the client resets the auth state.
- **Account deletion:** The dashboard sends a `DELETE /api/auth/delete-account` request with a bearer access token. The API verifies the token, removes the user from `data/users.json`, and clears the refresh token cookie.

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register a new user and start an authenticated session |
| `POST` | `/api/auth/login` | Authenticate an existing user and start a session |
| `POST` | `/api/auth/logout` | Clear the refresh token cookie and log out |
| `POST` | `/api/auth/refresh` | Verify the refresh token and issue a new access token |
| `DELETE` | `/api/auth/delete-account` | Verify the access token and permanently delete the user account |

## Data Storage

- User records are stored locally in `data/users.json` as a JSON array.
- The user service (`src/services/user.service.ts`) reads and writes this file using Node.js file system APIs.
- Each stored user record contains an `id`, `name`, `email`, `passwordHash`, and `createdAt` timestamp.
- Passwords are hashed with `bcryptjs` before being saved; plain-text passwords are not stored.
- Because data is written to the local JSON file, user records remain available after the application is restarted.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server after a build |
| `npm run lint` | Runs ESLint |
