# Video Platform

This project is a web application that allows users to publish videos, like them, comment on them, and organize everything into different folders. It also supports user accounts, enabling users to manage their uploaded videos.

## Project Structure

```
video-platform
├── frontend
│   ├── public
│   │   ├── index.html          # Main entry point for the web application
│   │   ├── upload.html         # Interface for users to upload videos
│   │   ├── video.html          # Displays a specific video with comments and likes
│   │   ├── account.html        # User account management and video viewing
│   │   ├── css
│   │   │   └── styles.css      # Styles for the frontend application
│   │   └── js
│   │       └── main.js         # Frontend logic for video interactions
│   └── components
│       └── video-card.html     # Structure for video card component
├── backend
│   ├── package.json            # npm configuration file
│   ├── .env.example            # Example environment variables for backend
│   ├── app.js                  # Entry point for the backend application
│   ├── routes
│   │   ├── index.js            # Main routing configuration
│   │   ├── videos.js           # Routes for video operations
│   │   └── users.js            # Routes for user operations
│   ├── controllers
│   │   ├── videoController.js   # Handles video-related requests
│   │   └── userController.js    # Handles user-related requests
│   ├── models
│   │   ├── video.model.js       # Video schema for the database
│   │   └── user.model.js        # User schema for the database
│   ├── services
│   │   └── storageService.js    # Handles video storage and retrieval
│   ├── middleware
│   │   └── auth.js              # Middleware for user authentication
│   └── db
│       ├── migrations
│       │   └── 001_create_tables.sql # Migration script for database tables
│       └── seeders
│           └── seed_videos.sql  # Seed data for initial video entries
├── scripts
│   └── start.sh                 # Script to start the backend server
├── tests
│   ├── backend
│   │   └── videos.test.js       # Tests for video-related backend functionality
│   └── frontend
│       └── ui.test.js          # Tests for frontend user interface
├── .gitignore                   # Files and directories to ignore in version control
└── README.md                    # Documentation for the project
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd video-platform
   ```

2. **Install backend dependencies:**
   ```
   cd backend
   npm install
   ```

3. **Set up environment variables:**
   Copy `.env.example` to `.env` and fill in the required values.

4. **Run database migrations:**
   Execute the migration scripts to set up the database.

5. **Start the backend server:**
   ```
   npm start
   ```

6. **Open the frontend:**
   Open `frontend/public/index.html` in a web browser to access the application.

## Usage

- Users can create accounts, upload videos, and manage their profiles.
- Videos can be liked and commented on by users.
- The application organizes videos into folders for easy access.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.



3f93f9a08d77e46c4e98c052a2b687587ef0ca490482adcfb73bbc7606dd41f92434c355c472ae3a7c7a10af0110f1ea