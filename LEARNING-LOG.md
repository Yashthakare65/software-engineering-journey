## 2026-12-14 — Cartify Backend Development

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Initialized the backend using npm.
2. Installed the required backend packages.
3. Created backend folders: config, controller, middleware, model, routes and utils.
4. Installed MongoDB Community Server and MongoDB Shell.
5. Created `config/db.js` for MongoDB connection using Mongoose.
6. Created `index.js` and configured the Express server.
7. Created authentication routes for registration, login and logout.
8. Created the User model with name, email, password and role fields.
9. Started writing the user registration controller.
10. Implemented password hashing using bcryptjs.
11. Created a JWT token generation function.
12. Created an email utility using Nodemailer.

### Concepts Learned

- MongoDB Server, MongoDB Shell and MongoDB Atlas.
- Mongoose connection.
- Express server and routing.
- Mongoose schema and model.
- Async/await and try/catch.
- Password hashing with bcryptjs.
- JWT token generation and its purpose.
- How the frontend stores and sends JWT tokens.
- Nodemailer and sending emails.
- HTTP response using `res.status().json()`.

### Pending Work

- Continue implementing and testing user registration.
- Continue backend authentication development.

---

## 2026-12-15 — Cartify Backend Development and API Testing

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Configured Express middleware in `index.js`:
   - `cors()` for cross-origin requests.
   - `express.json()` for parsing JSON request bodies.
   - `express.urlencoded({ extended: true })` for parsing URL-encoded form data.

2. Implemented and tested user registration through Postman by registering multiple users.

3. Implemented and tested user login through Postman using email and password.

4. Implemented and tested the user listing API:
   - Manually changed a user's role to `admin` in MongoDB for testing.
   - Tested the admin-protected user listing route through Postman.

5. Created authentication middleware to verify JWT tokens.

6. Created admin authorization middleware to restrict admin-only routes.

7. Created Cloudinary configuration file.

8. Resolved a MongoDB Atlas DNS resolution issue:
   - Investigated Node.js DNS SRV resolution failure.
   - Tested DNS resolution using Google Public DNS.
   - Added DNS resolver configuration in `index.js`.
   - Successfully connected to MongoDB Atlas.

### Concepts Learned

- Express middleware and request processing order.
- CORS and cross-origin communication.
- JSON and URL-encoded request body parsing.
- Testing APIs using Postman.
- POST and GET HTTP methods.
- Registration and login API workflows.
- Password comparison using bcryptjs.
- JWT verification and authentication.
- Authentication versus authorization.
- Admin role-based access control.
- MongoDB user roles and manual role updates.
- DNS SRV resolution and MongoDB Atlas connectivity.

### Pending Work

- Complete email credentials configuration and test email delivery.
- Complete Cloudinary credentials configuration and image upload testing.
- Test additional authentication and authorization scenarios.
- Continue backend development.
