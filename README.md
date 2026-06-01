# DoctorAppointmentBookingSystem_V1

A modern, responsive, and user-friendly Doctor Appointment Booking System built using **React.js (Vite)**, **React Router DOM**, and vanilla **CSS**. 

This application uses a premium blue-and-white healthcare theme and features a clean layout with interactive form validation, animated doctor lists, and booking modals.

## Project Structure
```
DoctorAppointmentBookingSystem_V1/
├── src/
│   ├── components/
│   │   └── Navbar.jsx        # Navigation header with responsive support
│   ├── pages/
│   │   ├── Home.jsx          # Hero, specialty listings, doctor cards, booking modal
│   │   ├── Login.jsx         # Custom email & password validation page
│   │   └── Signup.jsx        # Registration validation form page
│   ├── App.jsx               # Router & page configurations
│   ├── main.jsx              # Application mount file
│   └── App.css               # Central stylesheet (layout, transitions, variables)
├── package.json              # App configurations and dependencies
├── vite.config.js            # Vite bundler configurations
└── index.html                # Entry HTML template
```

## Features Included
1. **Interactive Navigation (`Navbar.jsx`)**: 
   - Active state indicators.
   - Collapsible hamburger menu on mobile views.
   - Automatic routing redirects to `/` for uncompleted pages (Doctors, Appointments, Profile).
2. **Hero Banner**: High-resolution layouts with a tagline, catchy description, and smooth-scroll navigation button.
3. **Certified Specialist Cards**: A responsive grid containing doctors' specialties, years of experience, rating badges, and active status indicators.
4. **Mock Appointment Scheduler**:
   - Clicking **"Book Now"** opens an interactive modal.
   - Date selection disables past dates dynamically.
   - Selecting a time slot and confirming displays a success notification with your appointment summary.
5. **Robust Validation Pages**:
   - **Login Form**: Inspects fields for completion, format validation, and length restrictions.
   - **Registration Form**: Inspects matching confirm passwords and other inputs before accepting mock registration.

## Running Locally

To run this project on your machine, follow these steps:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (which includes `npm`).

### 2. Installation
Open your terminal inside the project directory and run:
```bash
npm install
```

### 3. Start Development Server
Run the dev script:
```bash
npm run dev
```

The terminal will print a local URL (usually `http://localhost:5173`). Open that URL in your browser to view the application.

### 4. Build for Production
To generate a static build:
```bash
npm run build
```
The optimized files will be built into the `dist/` directory, ready to be hosted.
