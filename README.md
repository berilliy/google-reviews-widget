# Reviews Widget App

A Node.js + Express backend for a reviews widget application that supports user registration, Google and local authentication, business registration, and review fetching from Google Places API.

## Features

- Local user registration and login with email/password
- Google OAuth 2.0 login
- Protected business creation endpoint
- Fetches Google Places reviews and stores them in MongoDB
- Supports business review retrieval by business ID

## Tech Stack

- Node.js
- Express
- MongoDB / Mongoose
- Passport.js (Google OAuth and local strategy)
- bcryptjs for password hashing
- express-session
- dotenv
- cors

## Installation

1. Clone the repository

```bash
git clone https://github.com/your-repo/reviews-widget-app.git
cd reviews-widget-app
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file in the project root with the following values:

```env
SESSION_SECRET=your-session-secret
CLUSTER_URL=mongodb+srv://<user>:<password>@cluster.example.mongodb.net/dbname?retryWrites=true&w=majority
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_MAPS_API=your-google-maps-api-key
```

4. Start the app

```bash
npm run dev
```

The server listens on port `4444`.

## API Endpoints

### Authentication

- `POST /auth/register` - Register a new user
  - Body: `{ email, password, displayName }`
- `POST /auth/login` - Login with local credentials
  - Body: `{ email, password }`
- `GET /auth/google` - Start Google OAuth login
- `GET /auth/google/callback` - Google OAuth callback URL
- `GET /auth/logout` - Logout the current user

### Business and Reviews

- `POST /business/create` - Create a business and fetch initial Google reviews
  - Requires authentication
  - Body: `{ businessId, name, address, rating, ratingUserCount }`
- `GET /business/get/:id` - Get a business and its saved reviews by business document ID

## Notes

- `app.js` currently allows CORS from `http://127.0.0.1:5500`.
- The Google Places review fetch uses the Google Places API endpoint and requires a valid `GOOGLE_MAPS_API` key.
- Business creation stores business metadata and triggers review fetching by business ID.

## Troubleshooting

- If MongoDB connection fails, verify `CLUSTER_URL` and network access.
- If Google login fails, confirm `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and callback URL configuration.

## License

This project is provided as-is under the ISC license.
