# Notes App - Backend

This directory contains the **RESTful API** server built with **NestJS**, designed to be scalable, maintainable, and strictly typed.

It serves as the data layer for the Notes Application, handling business logic, data persistence, and input validation.

## Tech Stack

* **Framework:** [NestJS](https://nestjs.com/)
  * Chosen for its opinionated, modular architecture that enforces separation of concerns and Dependency Injection (DI).
* **Language:** TypeScript.
* **Database:** SQLite.
  * Selected for ease of setup (zero-configuration) and portability for this coding challenge.
* **ORM:** [TypeORM](https://typeorm.io/).
  * Implements the Data Mapper / Active Record pattern.
  * Configured with `synchronize: true` for rapid development.
* **Validation:** `class-validator` & `class-transformer`.
  * Used for DTO (Data Transfer Object) validation and transformation of incoming payloads.
* **Documentation:** Swagger (OpenAPI).

## Architecture & Design Patterns

The application follows a **Layered Architecture** to ensure clean separation of concerns:

1. **Controllers (`*.controller.ts`):**
   * Handle incoming HTTP requests.
   * Validate input data using DTOs (`@Body()`, `@Query()`).
   * **No business logic** resides here.
2. **Services (`*.service.ts`):**
   * Contain the core business logic.
   * Orchestrate data flow between Controllers and Repositories.
3. **Repositories / Entities (`*.entity.ts`):**
   * Define the database schema using TypeORM decorators.
   * Manage direct database interactions.

### Key Implementation Details

* **Strict Validation:** A global `ValidationPipe` is configured with `whitelist: true` and `forbidNonWhitelisted: true`. This ensures the API automatically rejects any property not defined in the DTOs, preventing mass-assignment vulnerabilities.
* **Data Integrity:** The relationship between Categories and Notes is configured with `ON DELETE CASCADE`. If a Category is deleted, the relationship is removed from the intersection table automatically, but the Note remains safe.
* **Query Transformation:** Custom `@Transform` decorators handle query parameters to ensure single values (like `?categoryIds=abc`) are correctly treated as arrays before validation.

## Setup & Running

1. **Install Dependencies:**

   ```bash
   npm install
   ```
2. **Start Development Server:**

   ```bash
   npm run start:dev
   ```

   *The server will start on port **3001**.*
   *The SQLite database file will be automatically created at `database/note_db.sqlite`.*

## API Documentation

A fully interactive Swagger UI is available to explore and test the endpoints.

* **URL:** `http://localhost:3001/api/docs`

### Core Endpoints

* **Notes:**
  * `GET /api/notes`: Fetch notes (filterable by `archived` and `categoryIds`).
  * `POST /api/notes`: Create a new note.
  * `PATCH /api/notes/:id/archive`: Archive a note.
* **Categories:**
  * `GET /api/categories`: Fetch all categories.
  * `DELETE /api/categories/:id`: Delete a category (Safe delete).

## Environment

* **Port:** 3001
* **Global Prefix:** `/api`
* **Database:** Local SQLite file.

