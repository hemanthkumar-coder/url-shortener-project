# URL Shortener

A simple URL Shortener built with Node.js, Express, and MongoDB.

## Features

- Shorten long URLs to unique, easy-to-share short links
- Redirect short URLs to the original long URLs
- Track analytics: view the number of times a short URL has been visited and timestamp history

## Project Structure

```
.
├── .env
├── .gitignore
├── index.js
├── package.json
├── config/
│   ├── dbConfig.js
│   └── envConfig.js
├── controllers/
│   └── urlControllers.js
├── model/
│   └── urlModel.js
└── routes/
    └── urlRoutes.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or above)
- [MongoDB](https://www.mongodb.com/) (local or cloud instance)

### Installation

1. **Clone the repository:**

   ```sh
   git clone https://github.com/hemanthkumar-coder/url-shortener-project.git
   cd URL-shortener
   ```

2. **Install dependencies:**

   ```sh
   npm install
   ```

3. **Configure environment variables:**

   Create a `.env` file in the root directory:

   ```
   PORT="Port number of your choice generally 3000 for nodejs"
   DB_URL="your local mongodb server url"
   ```

4. **Start MongoDB** (if running locally):

   ```sh
   mongod
   ```

5. **Run the server:**

   ```sh
   node index.js
   ```

   The server will start at [http://localhost:3000/](http://localhost:3000/).

## API Endpoints

### 1. Shorten a URL

- **POST** `/url/shorten`
- **Body:**
  ```json
  { "url": "https://example.com" }
  ```
- **Response:**
  ```json
  { "success": true, "message": "Short Url Created", "shortUrl": "<shortId>" }
  ```

### 2. Redirect to Original URL

- **GET** `/url/:shortId`
- Redirects to the original URL.

### 3. Get Analytics

- **GET** `/url/analytics/:shortId`
- **Response:**
  ```json
  {
    "success": true,
    "message": "Retrieved Analytics",
    "totalClicks": 5,
    "analytics": [
      { "timestamp": 1710000000000 },
      ...
    ]
  }
  ```

## Project Files

- **index.js**: Entry point, sets up Express server and routes.
- **config/dbConfig.js**: MongoDB connection logic.
- **config/envConfig.js**: Loads environment variables.
- **controllers/urlControllers.js**: Handles URL shortening, redirection, and analytics.
- **model/urlModel.js**: Mongoose schema for URLs.
- **routes/urlRoutes.js**: Express routes for URL operations.

## License

ISC

---

**Author:** Hemanth Kumar
