# Social Page

A small Express + EJS practice project that renders a simple social media feed and user profile pages from local JSON data.

## Features

- View a combined social feed at `/social/feed`
- Search usernames from the feed page
- Open individual user profile pages at `/social/:user_Id`
- Render mock follower, following, likes, comments, and post image data from `users.json`
- Show a custom 404 page when a user profile does not exist

## Tech Stack

- Node.js
- Express
- EJS
- JSON-based mock data

## Project Structure

```text
Social Page/
|-- index.js
|-- package.json
|-- users.json
`-- views/
    |-- feed.ejs
    |-- insta.ejs
    `-- 404.ejs
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the project

For normal start:

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

The app runs on:

```text
http://localhost:8080
```

## Routes

- `/social/feed`  
  Shows the main feed with posts from all users.

- `/social/:user_Id`  
  Shows a specific user's profile page.

## Data Format

User data is stored in `users.json` using this shape:

```json
{
  "user_id": {
    "name": "User Name",
    "followers": 1250,
    "following": 300,
    "posts": [
      {
        "image": "https://example.com/image.jpg",
        "likes": 230,
        "comments": 12
      }
    ]
  }
}
```

## Example User URLs

- `http://localhost:8080/social/avinash_6396`
- `http://localhost:8080/social/ashu_02`
- `http://localhost:8080/social/uday_anmol`
- `http://localhost:8080/social/yadav_gunjan`

## Scripts

- `npm start` - starts the Express server
- `npm run dev` - starts the server with Nodemon
- `npm test` - placeholder test script from `package.json`

## Purpose

This project is a learning exercise for:

- Express routing
- Server-side rendering with EJS
- Passing data from backend to frontend
- Using local JSON as a mock database
- Building dynamic profile pages

## Author

Avinash Kumar Singh
