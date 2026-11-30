# PostOrbit – AI-Powered Social Media Management Platform

PostOrbit is a full-stack social media management platform designed to help users create, manage, schedule, and monitor their social media content from a single dashboard.

The platform aims to simplify social media management by providing post creation, social account integration, content scheduling, publishing management, notifications, and AI-powered content assistance.

## Project Overview

PostOrbit provides a centralized workspace where users can manage their social media activities without switching between multiple platforms.

Users can create posts, manage drafts, connect social media channels through Buffer, and track their publishing activities.

## Screenshots

### 1. Home Page

![PostOrbit Home Page](docs/screenshots/home-page.png)

### 2. User Login

![PostOrbit Login](docs/screenshots/login.png)

### 3. User Registration

![PostOrbit Registration](docs/screenshots/register.png)

### 4. User Dashboard

![PostOrbit Dashboard](docs/screenshots/user-dashboard.png)

### 5. Create Post

![Create Post](docs/screenshots/create-post.png)

### 6. My Posts

![My Posts](docs/screenshots/my-posts.png)

### 7. Social Accounts

![Social Accounts](docs/screenshots/social-accounts.png)

### 8. Admin Dashboard

![Admin Dashboard](docs/screenshots/admin-dashboard.png)

### 9. Content Calendar

![Content Calendar](docs/screenshots/content-calendar.png)

Note: Add the actual screenshots inside `docs/screenshots/`. The screenshot sections can be updated as the corresponding features are completed.

## Features

### User Authentication
- User registration and login.
- JWT-based authentication.
- Protected routes.
- Secure password handling.

### User Dashboard
- Centralized dashboard.
- Overview of post activities.
- Recent activity monitoring.
- Quick access to post management.

### Post Management
- Create social media posts.
- Add post captions and content.
- Save posts as drafts.
- Manage existing posts.
- Track post publishing status.

### Social Media Integration
- Buffer API integration.
- Fetch Buffer account information.
- Fetch connected Buffer organizations.
- Retrieve connected social media channels.
- Support for Instagram and Facebook channel workflows.

### Post Scheduling and Publishing
- Plan future social media posts.
- Manage scheduled content.
- Track publishing status.
- Integrate Buffer publishing functionality.

### Notifications
- Monitor post-related notifications.
- Track publishing activities.
- Display relevant updates to users.

### Admin Panel
- Manage platform users.
- Monitor platform activities.
- View overall application statistics.
- Manage administrative operations.

### Upcoming Features
- Complete Buffer OAuth integration for individual users.
- Real-time Instagram and Facebook publishing.
- Post scheduling and rescheduling.
- Content calendar with monthly and weekly views.
- AI caption and hashtag generation.
- Advanced social media analytics.
- Subscription and billing management.

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- JavaScript
- React Router
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- Axios

### Database
- MongoDB
- Mongoose

### Integrations
- Buffer GraphQL API
- Social Media APIs

## Project Architecture

```text
PostOrbit/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── Pages/
│       ├── services/
│       ├── context/
│       ├── assets/
│       └── App.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── .env
│   └── server.js
│
├── docs/
│   └── screenshots/
│
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/sanjeev-kumar80/PostOrbit.git
```

### 2. Navigate to the Project

```bash
cd PostOrbit
```

### 3. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory.

Add the required environment variables:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173

BUFFER_API_KEY=your_buffer_api_key
SOCIAL_TOKEN_ENCRYPTION_KEY=your_encryption_key
```

Add other OAuth variables if required by the enabled integrations.

Never upload your `.env` file or API credentials to GitHub.

Start the backend:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

The frontend development server uses the configured Vite API proxy to communicate with the backend.

## Environment Configuration

Configure the API proxy in the frontend environment if required:

```env
VITE_API_PROXY_TARGET=https://localhost:5001
```

Make sure the backend protocol and port match your actual server configuration.

## API Structure

The application currently organizes its backend APIs into the following modules:

| Module | Endpoint | Purpose |
|---|---|---|
| Authentication | `/api/auth` | Registration and login |
| Dashboard | `/api/dashboard` | Dashboard overview |
| Posts | `/api/posts` | Post management |
| Social Accounts | `/api/social-accounts` | Social account management |
| Buffer Account | `/api/social-accounts/buffer/account` | Buffer account information |
| Buffer Channels | `/api/social-accounts/buffer/channels/:organizationId` | Fetch Buffer channels |

## Database Models

The backend uses MongoDB and Mongoose to manage application data.

Main data models include:

- User
- Post
- SocialAccount

These models support user authentication, post management, and connected social account information.

## Security

- JWT-based authentication.
- Protected API routes.
- Password hashing.
- Environment variables for sensitive credentials.
- Encrypted social access tokens.
- User-specific data access.

## Future Scope

PostOrbit is being developed as a scalable social media management platform.

Planned improvements include:

1. Complete social media OAuth integration.
2. Automated Instagram and Facebook publishing.
3. Advanced post scheduling.
4. AI-based content generation.
5. Social media performance analytics.
6. Calendar-based content planning.
7. Subscription and billing functionality.
8. Improved administrative controls.

## Author

**Sanjeev Kumar**

GitHub: https://github.com/sanjeev-kumar80

Project: [PostOrbit](https://github.com/sanjeev-kumar80/PostOrbit)

## License

This project is developed for educational and development purposes.