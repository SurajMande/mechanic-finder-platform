# Mechanic Finder - Frontend

Production-grade React frontend for the On-Demand Mechanic Finder platform.

## Features

- Modern, responsive UI with Tailwind CSS
- Role-based dashboards (User & Mechanic)
- Real-time request polling
- Interactive landing page
- Authentication (Login/Signup)
- Request creation and tracking
- Booking history
- Profile management
- Live mechanic tracking with maps

## Tech Stack

- React 18
- React Router DOM
- Tailwind CSS
- Axios
- React Icons
- Google Fonts (Inter, Poppins)

## Installation

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Set up environment variables:
   - Copy `.env` file and update `REACT_APP_API_URL` with your backend URL

3. Start the development server:
\`\`\`bash
npm start
\`\`\`

The app will open at `http://localhost:3000`

## Build for Production

\`\`\`bash
npm run build
\`\`\`

This creates an optimized production build in the `build` folder.

## Project Structure

\`\`\`
src/
├── screens/          # Page components
│   ├── LandingPage.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── UserDashboard.jsx
│   ├── MechanicDashboard.jsx
│   ├── RequestPage.jsx
│   └── TrackMechanic.jsx
├── components/       # Reusable components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── RequestCard.jsx
│   ├── LiveJobCard.jsx
│   ├── BookingHistory.jsx
│   └── ProfileForm.jsx
├── utils/           # Helper functions
│   └── auth.js      # Auth utilities
├── App.js           # Main app with routing
├── config.js        # API configuration
└── index.css        # Global styles
\`\`\`

## Key Features

### User Features
- Create service requests
- Track mechanic location in real-time
- View booking history
- Manage profile and vehicle information
- Change password
- Delete account

### Mechanic Features
- View incoming job requests
- Accept/reject requests
- Manage active jobs
- Update job status
- Toggle availability
- View booking history
- Manage profile

## Environment Variables

\`\`\`
REACT_APP_API_URL=http://localhost:5000/api
\`\`\`

## Deployment

### Vercel Deployment

1. Install Vercel CLI:
\`\`\`bash
npm i -g vercel
\`\`\`

2. Deploy:
\`\`\`bash
vercel
\`\`\`

3. Add environment variable in Vercel dashboard:
   - `REACT_APP_API_URL`: Your production backend URL

## Design System

The app uses a custom automotive-themed design system:

- **Primary Color**: Orange (#FF6B35) - Action buttons, highlights
- **Secondary Color**: Blue (#4A90E2) - Secondary actions, info
- **Accent Color**: Green (#27AE60) - Success states, availability
- **Background**: Dark theme for professional look
- **Typography**: Inter (body), Poppins (headings)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
