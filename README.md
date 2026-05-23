# Week 2 - Node.js & Express API

A simple, lightweight REST API built with Node.js and Express that demonstrates essential backend functionalities, including routing, static file serving, query parameters, custom logging middleware, and structured error handling.

## Features
- **Static File Hosting**: Serves a clean and interactive English dashboard at the root URL.
- **Custom Logger Middleware**: Logs every incoming HTTP request with a timestamp, method, and target route directly to the console.
- **REST Endpoints**:
  - `GET /user/:id`: Dynamic parameter route to retrieve specific profiles.
  - `POST /user`: Accepts JSON payloads (`{ "name": "...", "email": "..." }`) with explicit validation.
- **Error Handling**: Responds with a `400 Bad Request` status and JSON payload if required fields are missing.

---

## Getting Started

Follow these steps to set up, run, and test the project locally.

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 2. Installation
Clone your repository or navigate to your project directory, then install the required dependencies:
```bash
npm install