# YousefElbasuony_NodeTask

A simple Node.js, Express, MongoDB (Mongoose), and EJS application to store and display user names.

## Features

- Submit a user name through a web form (`POST /add-name`).
- Save submitted names in MongoDB using a Mongoose schema and model.
- Retrieve and display all saved names on the home page (`GET /`) using EJS.

## Project Structure

```text
YousefElbasuony_NodeTask/
├── Model/
│   └── Users.js        # Mongoose schema & model for User
├── views/
│   └── index.ejs       # EJS template for the UI
├── screenshots/
│   └── preview.png     # Application screenshot
├── app.js              # Express server & MongoDB connection
└── package.json        # Project dependencies
```

## Prerequisites

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/) running locally on `mongodb://localhost:27017/Users`

## Installation & Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   node app.js
   ```

3. Open in your browser:
   ```text
   http://localhost:3000
   ```

## Preview

![Store & Display User Names Preview](./screenshots/preview.png)
