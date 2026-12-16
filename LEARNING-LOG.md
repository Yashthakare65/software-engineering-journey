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

9. Collected and added Cloudinary and email credentials to the `.env` file.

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

- test email delivery.
- Cloudinary image upload testing.
- Test additional authentication and authorization scenarios.
- Continue backend development.

---

## 2026-12-16 — Cartify Backend Development: Product Management and Image Upload

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Mounted additional API routers in `index.js`:
   - Product routes: `/api/products`
   - Order routes: `/api/orders`
   - Payment routes: `/api/payment`
   - Analytics routes: `/api/analytics`

2. Created `productRoutes.js` and configured routes for product operations:
   - `GET /api/products` — Retrieve all products.
   - `POST /api/products` — Create a product.
   - `GET /api/products/:id` — Retrieve a specific product.
   - `PUT /api/products/:id` — Update a product.
   - `DELETE /api/products/:id` — Delete a product.

3. Created the Product Mongoose model with fields for product name, description, price, category, stock and image URL.

4. Integrated Multer into product routes:
   - Imported Multer.
   - Configured disk storage using `multer({ dest: "uploads/" })`.
   - Used `upload.single("image")` to receive a single product image.

5. Implemented the following product controller functions:
   - `getProducts` — Retrieves all products using `Product.find({})`.
   - `getProductById` — Retrieves a product using `Product.findById()`.
   - `createProduct` — Creates a product and uploads its image to Cloudinary.
   - `updateProduct` — Updates product details and optionally uploads a replacement image.
   - `deleteProduct` — Deletes a product document from MongoDB using `product.deleteOne()`.

6. Integrated Cloudinary image uploading into product creation and updating:
   - Uploads temporary files using `cloudinary.uploader.upload(req.file.path)`.
   - Retrieves the uploaded image's `secure_url`.
   - Stores the Cloudinary image URL in the MongoDB product document.

7. Successfully tested email sending through Nodemailer using the configured credentials.

### Concepts Learned

- Express route mounting and API route organization.
- Multer and file-upload middleware.
- `multipart/form-data`.
- `upload.single("image")`.
- Difference between `req.body` and `req.file`.
- Multer disk storage and memory storage.
- Temporary file storage on the backend server.
- Cloudinary image uploading using `cloudinary.uploader.upload()`.
- Cloudinary `secure_url` and its purpose.
- Difference between storing an actual image and storing its URL.
- MongoDB product document creation, retrieval, updating and deletion.
- Difference between `Product.find({})` and `Product.findById()`.
- JavaScript logical OR (`||`) as a fallback.
- Nullish coalescing operator (`??`) and handling zero values.
- Difference between deleting a MongoDB document and deleting its Cloudinary image.
- How deployed backend servers process file uploads independently of a developer's laptop.

### Important Observations

- Multer temporarily stores uploaded images on the backend server.
- Cloudinary stores the permanent product images.
- MongoDB stores product details and the Cloudinary image URL instead of the actual image file.
- Updating a product image changes the stored URL, but the previous Cloudinary image is not automatically deleted.
- Deleting a product removes its MongoDB document but does not delete its Cloudinary image.
- Cloudinary image cleanup and other code improvements will be considered in a future development phase.

### Pending Work

### Pending Work

- Test all five product API operations through Postman.
- Test product creation with image upload.
- Test product updating with and without a replacement image.
- Test product deletion and product-not-found responses.
- Verify product records in MongoDB and uploaded images in Cloudinary.
- Test Cloudinary image uploading through the product APIs.
- Continue backend development.

### Next Session

**Product API Testing using Postman.**
