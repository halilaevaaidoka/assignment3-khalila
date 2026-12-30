# Assignment 3 - API and Database Integration with PostgreSQL

## Student Information

- Full name: Khalila Aida Narzullakyzy
- Group: SE-2531
- Student ID last digit: 6
- Variant: 6
- Resource: Courses
- Related resource: Lessons

## Project Description

This project is a REST API built with Node.js, Express 5 and PostgreSQL. It manages courses and their lessons. It supports CRUD operations, filtering, validation, centralized error handling and integration with the Open Library API.

## Technologies

- Node.js
- Express 5
- PostgreSQL 17
- pg
- dotenv
- Postman
- Git

## Installation

Install dependencies:

```bash
npm install
```

Create the PostgreSQL database and run the SQL files using PowerShell:

```powershell
& "C:\Program Files\PostgreSQL\17\bin\psql.exe" -U postgres -d postgres -c "CREATE DATABASE courses_db;"
& "C:\Program Files\PostgreSQL\17\bin\psql.exe" -U postgres -d courses_db -f db/schema.sql
& "C:\Program Files\PostgreSQL\17\bin\psql.exe" -U postgres -d courses_db -f db/seed.sql
```

Alternatively, execute the SQL files using pgAdmin Query Tool.

Copy the environment configuration:

```powershell
Copy-Item .env.example .env
```

Set your local PostgreSQL password in the .env file.

Start the server:

```bash
npm start
```

Server URL: http://localhost:3000

## Database Architecture

The database contains two tables: courses and lessons.

One course can have many lessons. Each lesson belongs to one course. The relationship uses a foreign key with ON DELETE CASCADE.

![ER Diagram](docs/courses-erd.png)

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API information |
| GET | /api/courses | Get all courses |
| GET | /api/courses?level=beginner | Filter courses |
| GET | /api/courses/:id | Get course with lessons |
| POST | /api/courses | Create course |
| PUT | /api/courses/:id | Replace course |
| PATCH | /api/courses/:id | Update course |
| DELETE | /api/courses/:id | Delete course |
| GET | /api/courses/:id/lessons | List lessons |
| POST | /api/courses/:id/lessons | Create lesson |
| DELETE | /api/courses/:id/lessons/:lessonId | Delete lesson |
| GET | /api/courses/:id/reading | Get recommended books |

## External API

The project uses Open Library Subjects API:

https://openlibrary.org/subjects/<subject>.json?limit=5

The service returns up to five books with their title, authors and publication year.

- 200: Successful response
- 404: Course or books not found
- 502: External API failure
- 504: External API timeout

The timeout is five seconds.

## Changes Since Assignment 2

- JSON file storage was replaced with PostgreSQL.
- SQL queries use parameters to prevent SQL injection.
- A connection pool manages database connections.
- Lessons were added as a related resource.
- Cascade deletion was implemented using a foreign key.
- Open Library API integration was added.
- Controllers retain their main HTTP responsibilities.
- Database logic is separated into models.
- External API logic is separated into a service.

## Testing

The Postman collection contains 29 requests.

Collection Runner results:

- Passed: 89
- Failed: 0
- Errors: 0

![Postman Results](docs/postman-results.png)

## AI Usage

ChatGPT was used to assist with implementation, debugging, PostgreSQL queries, documentation, ER diagram creation and Postman tests. The application was executed and tested locally.
