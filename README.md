# Library API

A REST API for managing a library's book catalog.

## Setup

1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file with the required environment variables.
4. Start the server with `npm start` or `npm run dev` for development.

## Endpoints

- `/api/books` - CRUD operations for books (admin only).
- `/api/books?author=...&genre=...&page=...&per_page=...` - Filter and paginate books.