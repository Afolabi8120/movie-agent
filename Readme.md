# Movie Information API

A Node.js Express API that provides detailed movie information using the OMDB API. This service allows you to search for movies by title and retrieve comprehensive details including cast, ratings, plot, and more.

## Features

- Movie Search: Get detailed information about any movie by title using GET or POST
- Comprehensive Data: Returns cast information, ratings, plot, box office data, and more
- RESTful API: Clean and intuitive REST endpoints
- Error Handling: Comprehensive error handling with helpful messages

## Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas (Cloud)
- **Image Processing:** Sharp/SVG generation
- **HTTP Client:** Axios
- **Security:** Helmet, CORS
- **Environment Management:** Dotenv

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- OMDB API key (free)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Afolabi8120/movie-agent.git
cd movie-agent
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:

Create a `.env` file in the root directory and add your configuration:

```env
PORT = 5000
OMDB_API_KEY=your-api-key
```

4. Run the application:

```bash
npm start
```

## Usage

### Searching for a movie using POST

Send a POST request to `localhost:5000/api/movies/search` with the JSON payload:

```json
{
  "title": "Movie Title",
  "year": "Released Year"
}
```

### Searching for a movie using GET 

Navigate to `http://localhost:5000/api/movies/search?title={movie_title}&year={release_year}` 

### API Endpoints

| Method | Endpoint           | Description                       |
|---------|---------------------|-----------------------------------|
| GET     | `/api/movies/search?title={movie_title}&year={release_year}`      | Search for a movie using query parameters.   |
| POST    | `/api/movies/search`      | Search for a movie using JSON body.          |

