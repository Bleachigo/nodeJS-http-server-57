# Base Node.js HTTP Server

A basic HTTP server built exclusively using built-in Node.js modules (`http`, `querystring`). The project implements static routing for GET requests, POST form processing with validation, XSS protection, and a limit on the size of uploaded data.

## Installation and Setup Instructions

1. Ensure you have Node.js installed (v14+ recommended).
2. Download the project files to a local directory.
3. Start the server using the following command:
   ```bash
   node server.js
   ```
4. To run the server on a different port (e.g., 4000), use the environment variable:
   ```bash
   PORT=4000 node server.js
   ```

## Routes List and Request Examples

### GET Requests

| Route            | Description        | Expected Response                                          |
| :--------------- | :----------------- | :--------------------------------------------------------- |
| `GET /`          | Home page          | HTML with the text "Welcome to the Home Page" (Status 200) |
| `GET /about`     | About us page      | HTML with the text "Learn more about us" (Status 200)      |
| `GET /contact`   | Contact page       | HTML with the text "Get in touch" (Status 200)             |
| `GET /any-other` | Non-existent route | HTML with the text "Page Not Found" (Status 404)           |

### POST Request

- **Route**: `POST /submit`
- **Content-Type**: `application/x-www-form-urlencoded`
- **Request Body**: `name=John&email=john@example.com`

**Example of a successful response (Status 200):**

```html
<h1>Form Submitted</h1>
<p>Name: John</p>
<p>Email: john@example.com</p>
```

**Example of a validation error (Status 400 Bad Request):**
Sent if the `name` or `email` field is empty or missing.

```html
<h1>400 Bad Request</h1>
<p>Invalid form data</p>
```

## Implementation Limitations and Security

1. **Maximum POST request size**: Limited to **1 MB**. When attempting to send a larger volume of data, the connection is dropped, and the server returns a `413 Payload Too Large` status.
2. **XSS Protection**: All data received via POST forms undergoes mandatory sanitization (replacing `<`, `>`, `&`, `"`, `'` characters with their corresponding HTML entities) before rendering on the page.
3. **MIME Type Security**: All responses include the `X-Content-Type-Options: nosniff` header to prevent MIME-sniffing attacks.
4. **Content-Length**: Response headers dynamically calculate the exact size of the response body in bytes using `Buffer.from()`.
