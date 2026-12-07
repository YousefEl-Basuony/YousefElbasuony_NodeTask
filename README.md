# YousefElbasuony_NodeTask

A clean and lightweight **Node.js**, **Express**, **MongoDB**, and **EJS** web application for storing and displaying user names.

## Preview

![Store & Display User Names](./screenshots/preview.png)

## Features

- **Add User Names:** Submit a name through a simple HTML form (`POST /add-name`).
- **MongoDB Persistence:** Validate and store user names in MongoDB using a Mongoose schema (`Model/Users.js`).
- **Dynamic Server Rendering:** Fetch all saved names from MongoDB and render them with EJS (`GET /`).
- **Clean UI:** Minimal, responsive card layout built with EJS and CSS.

## Tech Stack

- **Runtime:** Node.js
- **Web Framework:** Express (`^5.3.0`)
- **Database & ODM:** MongoDB + Mongoose (`^9.13.2`)
- **View Engine:** EJS (`^7.0.2`)

## Project Structure

```text
YousefElbasuony_NodeTask/
├── Model/
│   └── Users.js          # Mongoose User schema & model
├── views/
│   └── index.ejs         # EJS frontend template
├── screenshots/
│   └── preview.png       # Application screenshot
├── .gitignore
├── app.js                # Express app, routes, & MongoDB connection
└── package.json          # Project metadata & dependencies
```

## Database Schema

`Model/Users.js` defines the `User` model:

| Field | Type | Constraints |
| --- | --- | --- |
| `name` | `String` | `required: true`, `trim: true` |

## Routes

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Fetches all saved users from MongoDB and renders `views/index.ejs` |
| `POST` | `/add-name` | Saves `req.body.name` to MongoDB and redirects back to `/` |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/) running locally on `mongodb://localhost:27017/Users`

### Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   node app.js
   ```

3. Open your browser and visit:
   ```text
   http://localhost:3000
   ```
