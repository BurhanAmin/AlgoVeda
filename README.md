# AyuraCare - Ayurvedic Wellness Platform

A comprehensive Ayurvedic health platform built with React, TypeScript, and modern web technologies.

## About

AyuraCare is a personalized Ayurvedic wellness platform that connects patients with doctors for holistic health management. The platform includes features for daily health logging, remedy management, doctor consultations, and comprehensive health tracking.

## Features

- **Patient Dashboard**: Daily health logging, remedy tracking, consent management
- **Doctor Portal**: Patient log review, remedy creation, AI-assisted suggestions
- **Admin Panel**: User management, audit logs, system monitoring
- **Verification System**: Doctor license verification and credential management
- **Real-time Notifications**: Health reminders and status updates

## Getting Started

**Prerequisites**

- Node.js (version 18 or higher)
- npm or yarn

**Installation**

1. Clone the repository:
```bash
git clone <repository-url>
cd AlgoVeda
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:8080`.

**Available Scripts**

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run build:dev` - Build the application in development mode
- `npm run lint` - Run ESLint to check for code quality issues
- `npm run preview` - Preview the production build locally

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── DailyLogForm.tsx
│   ├── RemedyCards.tsx
│   ├── DoctorDashboard.tsx
│   └── ...
├── services/           # Mock API services
│   └── mockApi.js
├── mocks/              # Mock data and types
│   ├── data.js
│   └── types.ts
├── contexts/           # React context providers
│   └── AppContext.tsx
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── assets/             # Static assets
```

## Technologies Used

- **React 18** - Frontend framework
- **TypeScript** - Type safety and better development experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icons
- **React Router** - Client-side routing
- **React Hook Form** - Form handling
- **Zod** - Schema validation
- **Sonner** - Toast notifications

## Mock Backend

The application uses a comprehensive mock API service that simulates real backend functionality:

- **User Management**: Signup, login, verification
- **Daily Logs**: Patient health logging and doctor review
- **Remedy Management**: Creation, consent, feedback workflow
- **Audit Logging**: Complete activity tracking
- **Status Lifecycle**: Proper remedy status transitions

## Workflow

The platform follows a strict workflow:

1. **Patient** submits daily health logs
2. **Doctor** reviews logs and creates remedies
3. **Patient** gives consent for remedy activation
4. **Patient** provides feedback on remedy effectiveness
5. **System** logs all activities for audit purposes

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.