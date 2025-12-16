# BMW Electric Car Data Dashboard

A full-stack web application for browsing, searching, and filtering electric car data. Built as part of the BMW IT Internship aptitude test.

## Overview

This application provides an interactive data grid interface to explore electric vehicle specifications and details. Users can search, filter, and view comprehensive information about various electric car models.

## Tech Stack

### Frontend (Client)
- **Next.js 14** - React framework with server-side rendering
- **TypeScript** - Type-safe development
- **AG Grid** - Advanced data grid for displaying car data
- **Material-UI** - UI component library
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls

### Backend (Server)
- **Node.js & Express** - RESTful API server
- **MongoDB & Mongoose** - NoSQL database for storing car data
- **Winston** - Logging utility
- **fast-csv** - CSV parsing for data import

## Project Structure

```
├── client/                 # Next.js frontend application
│   ├── src/
│   │   ├── app/           # Next.js app directory
│   │   ├── components/    # React components (Header, DataGrid, etc.)
│   │   ├── lib/           # API client functions
│   │   ├── types/         # TypeScript type definitions
│   │   └── utils/         # Utility functions
│   └── public/            # Static assets
│
└── server/                # Express backend API
    ├── src/
    │   ├── database/      # MongoDB connection
    │   ├── models/        # Mongoose schemas
    │   ├── routes/        # API routes
    │   ├── services/      # Business logic
    │   ├── scripts/       # Data loading scripts
    │   └── utils/         # Helper functions
    └── data/              # CSV data files (not included in repo)
```

## Features

- 📊 Interactive data grid with sorting and filtering
- 🔍 Real-time search functionality
- 🎯 Advanced filtering by multiple parameters
- 📱 Responsive design for all devices
- 🚗 Detailed view for individual car specifications
- ⚡ Fast data loading and caching

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd BMW_Aptitude_Test
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Set up environment variables**

   Create a `.env` file in the `server` directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/bmw_electric_cars
   PORT=5000
   ```

5. **Load data into database** (requires CSV data file)
   ```bash
   cd server
   npm run load-csv
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```
   Server runs on `http://localhost:5000`

2. **Start the frontend (in a new terminal)**
   ```bash
   cd client
   npm run dev
   ```
   Client runs on `http://localhost:3000`

3. **Access the application**
   
   Open your browser and navigate to `http://localhost:3000`

## API Endpoints

- `GET /api/electric-cars` - Fetch all electric cars
- `GET /api/electric-cars/:id` - Fetch a specific car by ID
- `GET /api/electric-cars/search?q=...` - Search cars by query
- `POST /api/electric-cars/filter` - Filter cars by multiple criteria

## Development

### Available Scripts

**Client:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

**Server:**
- `npm run dev` - Start with nodemon (auto-reload)
- `npm run start` - Start production server
- `npm run load-csv` - Import CSV data to MongoDB

## Notes

- The CSV data file is excluded from the repository as per BMW confidentiality requirements
- Make sure MongoDB is running before starting the server
- Both client and server must be running for full functionality

## Author

Developed for BMW IT Internship Position - Aptitude Test

## License

This project is private and developed for assessment purposes only.
