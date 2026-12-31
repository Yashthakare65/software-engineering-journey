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

---

## 2026-12-17 — Cartify Backend Development: Product API Testing and Order Management

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Successfully tested all five Product CRUD APIs through Postman:
   - `GET /api/products` — Retrieve all products.
   - `POST /api/products` — Create a product.
   - `GET /api/products/:id` — Retrieve a product by ID.
   - `PUT /api/products/:id` — Update a product.
   - `DELETE /api/products/:id` — Delete a product.

2. Tested product image uploading through Postman:
   - Sent a product image using `multipart/form-data`.
   - Backend received the image through Multer.
   - Image was uploaded to Cloudinary.
   - Received the Cloudinary `secure_url` in the API response.
   - Opened the returned URL in a browser and verified that the image was accessible.
   - Tested updating a product with a replacement image through Postman.
   - Verified that the replacement image was successfully uploaded to Cloudinary.
   - Confirmed that the returned Cloudinary `secure_url` was accessible.

3. Created `Order.js` Mongoose model.

4. Created order routes for:
   - Creating an order.
   - Retrieving all orders (admin).
   - Retrieving the authenticated user's orders.
   - Updating order status (admin).

5. Configured authentication and admin authorization middleware in order routes.

6. Implemented the `createOrder` controller:
   - Extracts order information from `req.body`.
   - Gets the authenticated user's ID from `req.user._id`.
   - Saves the order in MongoDB.
   - Sends an order confirmation email using Nodemailer.

7. Reviewed how product IDs are included in order items:
   - Product IDs are obtained from the product data returned by the backend.
   - The frontend sends the cart items, including `productId`, quantity and price, to the order creation API.
   - The order controller receives these items through `req.body`.

### Concepts Learned

- Testing all five Product CRUD APIs through Postman.
- Sending images through Postman using `multipart/form-data`.
- How Multer receives uploaded files.
- Cloudinary image upload workflow.
- Understanding the Cloudinary `secure_url` returned by the backend.
- Verifying uploaded images through their Cloudinary URLs in a browser.
- Order model and its relationship with User and Product models.
- MongoDB ObjectId references.
- Mongoose `ref` and `.populate()`.
- How `populate()` retrieves referenced documents.
- Difference between authentication and authorization.
- How `protect` middleware identifies the logged-in user.
- How `req.user._id` identifies the authenticated user.
- How frontend cart items are passed to the backend.
- JavaScript object property shorthand.
- How order information is saved in MongoDB.
- Sending an order confirmation email using Nodemailer.
- JWT token expiration and verification.
- Access tokens and refresh tokens.

### Important Observations

- All five Product CRUD APIs were tested successfully through Postman.
- Product image uploading and replacement were tested successfully.
- Cloudinary returned accessible `secure_url` values.
- The authenticated user's ID is obtained from `req.user._id`.
- Product IDs are included in the `items` array received from the frontend.
- The order model connects the user and products through MongoDB ObjectId references.

---

## 2026-12-18 — Cartify Backend Development: Order API Testing and Razorpay Integration

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Successfully tested all four Order Management APIs through Postman:
   - `POST /api/orders/` — Create an order.
   - `GET /api/orders/` — Retrieve all orders as an admin.
   - `GET /api/orders/myorders` — Retrieve the authenticated user's orders.
   - `PUT /api/orders/:id/status` — Update order status as an admin.

2. Verified that updating order status is restricted to admin users through authentication and admin authorization middleware.

3. Successfully tested order confirmation email delivery through the order creation API.

4. Created `paymentRoutes.js` and defined two payment endpoints:
   - `POST /api/payment/order` — Handles payment order creation.
   - `POST /api/payment/verify` — Handles payment verification.

5. Implemented the Razorpay order creation controller:
   - Imported the Razorpay SDK.
   - Imported Node.js `crypto` module.
   - Configured the Razorpay instance using API credentials from environment variables.
   - Prepared payment order options with INR currency.
   - Converted the amount from rupees to paise by multiplying by 100.
   - Generated a random receipt identifier using `crypto.randomBytes()`.
   - Called `instance.orders.create(options)` to create a payment order.
   - Returned the created payment order details in the API response.

### Concepts Learned

- Testing Order Management APIs through Postman.
- Difference between user-level and admin-level order operations.
- How authentication and admin authorization protect order routes.
- Testing order confirmation email delivery through an API.
- Difference between a function and a controller function.
- Payment gateway integration concepts.
- Razorpay SDK and its purpose.
- Creating a Razorpay instance using API credentials.
- Using environment variables for payment gateway credentials.
- Understanding Razorpay payment order options.
- Why Razorpay expects payment amounts in the smallest currency unit.
- Converting rupees into paise using multiplication by 100.
- Node.js `crypto` module.
- Generating a random receipt identifier using `crypto.randomBytes()`.
- Understanding asynchronous Razorpay order creation using `await`.

### Important Observations

- All four Order Management APIs were tested successfully through Postman.
- Only an admin can update an order's status.
- Order confirmation email delivery was successfully verified.
- Razorpay order creation controller was implemented.
- Payment verification implementation and testing were continued on December 19.

---

## 2026-12-19 — Cartify Backend Progress, Analytics, Database Seeding and Frontend Setup

**Project:** Cartify — MERN E-commerce

### Work Completed

#### 1. Razorpay Payment Verification

- Implemented the `verifyPayment` controller.
- Extracted Razorpay order ID, payment ID and signature from the request body.
- Generated an HMAC SHA256 signature using the Razorpay secret key.
- Compared the generated signature with the signature received from Razorpay.
- Returned a success or failure response based on the signature comparison.

#### 2. Analytics Implementation and Testing

- Created the analytics controller and configured the admin statistics endpoint.
- Retrieved total users, orders and products using Mongoose `countDocuments()`.
- Retrieved order documents using `Order.find({})`.
- Calculated total order amount using JavaScript `reduce()`.
- Protected the analytics endpoint using authentication and admin authorization middleware.
- Successfully tested the Analytics API through Postman.

#### 3. Database Seeding

- Created `seed.js` in the backend folder.
- Executed the seed script successfully.
- Checked whether seeded users, products and orders were being retrieved correctly by sending requests to different APIs through Postman.

#### 4. Frontend Initialization

- Initialized the React frontend using Create React App.
- Removed unnecessary initial files and code from `index.html`, `index.js` and `App.js`.
- Started the frontend development server using `npm start`.
- Installed Redux Toolkit for global state management.
- Installed React Router DOM for client-side navigation.

#### Concepts Learned

**Backend and Analytics**

- Purpose of the Razorpay payment verification process.
- HMAC SHA256 signature generation.
- `crypto.createHmac()`.
- Why payment signatures are verified on the backend.
- Mongoose `countDocuments()`.
- Difference between retrieving documents and counting documents.
- JavaScript `reduce()` for calculating totals.
- How Mongoose models are used for database operations.

**Frontend**

- Purpose of Create React App.
- React frontend project structure.
- Purpose of Redux Toolkit.
- Redux store, slices, actions and reducers.
- `useSelector()` for accessing Redux state.
- `useDispatch()` for dispatching Redux actions.
- Managing shared state across React components.
- Purpose of React Router DOM.
- Client-side navigation without full-page browser refreshes.

**Project Configuration**

- Purpose of a root-level `package.json`.
- Running multiple development processes using `concurrently`.
- Managing frontend and backend through npm scripts.
- Difference between development server execution and production build.
- Purpose of the frontend production build.

### Important Observations

- Analytics API successfully tested through Postman.
- Seed script executed successfully and seeded data retrieval checked through different APIs.
- Razorpay order creation and payment verification controllers implemented; payment API testing remains pending.
- Frontend development has officially started.
- We are following monolithic deployment approach.
- Separating frontend and backend deployments is planned as a future improvement.

### Next Learning Goals

- Continue React frontend development.
- Understand the frontend component structure.
- Implement navigation using React Router.
- Understand and implement global state management using Redux Toolkit.
- Connect frontend components with backend APIs.

---

## 2026-12-20 — Cartify Frontend Development: Initial Setup and React Components

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Created additional frontend folders:
   - `admin`
   - `components`
   - `context`
   - `pages`
   - `redux`
   - `styles`

2. Configured the main application in `App.jsx`:
   - Integrated React Router using `BrowserRouter`, `Routes` and `Route`.
   - Added the Home route.
   - Integrated Navbar and Footer components.

3. Created `AuthContext.jsx`:
   - Created `AuthContext` using `createContext()`.
   - Implemented `AuthProvider`.
   - Added user state using `useState()`.
   - Implemented login and logout functions.
   - Stored and removed user information using localStorage.

4. Wrapped the main application with `AuthProvider` in the React entry file.

5. Created reusable `ProductCard.jsx`:
   - Displays product image, name and price.
   - Receives product information through props.
   - Added navigation to individual product details using React Router's `Link`.

6. Updated `Navbar.jsx`:
   - Integrated authentication context using `useContext()`.
   - Integrated Redux cart state using `useSelector()`.
   - Displayed dynamic cart item count.
   - Added conditional navigation for logged-in and logged-out users.
   - Added user name and admin navigation based on user role.
   - Implemented logout functionality with navigation to the login page.

7. Updated `Home.jsx`:
   - Implemented product and loading states using `useState()`.
   - Added product fetching using `fetch()` inside `useEffect()`.
   - Used async/await and try/catch/finally for API request handling.
   - Selected the first four products using `slice()`.
   - Rendered product cards using `map()` and the reusable ProductCard component.

### Concepts Learned

- React component organization and folder structure.
- React Router: `BrowserRouter`, `Routes`, `Route` and `Link`.
- React Context API using `createContext()` and `useContext()`.
- Context Provider and the `children` prop.
- React state management using `useState()`.
- React side effects using `useEffect()`.
- Redux state access using `useSelector()`.
- Passing data between components using props.
- Reusable React components.
- Conditional rendering using ternary operators and logical AND (`&&`).
- Client-side navigation using `useNavigate()`.
- Browser localStorage and `JSON.stringify()`.
- Fetching backend API data using `fetch()`.
- Processing API responses using `response.json()`.
- Async/await and try/catch/finally in API requests.
- JavaScript array methods: `slice()` and `map()`.
- Dynamic rendering of product information.

### Important Observations

- Authentication information is currently stored in React state and localStorage.
- The authentication context is available to components inside the AuthProvider.
- Navbar uses authentication context and Redux to display dynamic navigation information.
- The Home page is configured to request products from `/api/products` and display the first four products.
- Frontend API integration and runtime behavior still need to be verified.

### Pending Work

- Continue frontend page and component development.
- Complete and verify frontend-backend integration.
- Implement remaining authentication pages and functionality.
- Continue Cartify development and testing.

---

## 2026-12-21 — Cartify Frontend Development: Redux Toolkit and API Integration

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Implemented initial CSS styling:
   - Added basic styling for Navbar, Footer and ProductCard.
   - Defined global CSS styles.

2. Configured Redux Store in `store.js`:
   - Imported `configureStore()` from Redux Toolkit.
   - Registered the cart reducer under the `cart` key.

3. Created and configured `cartSlice.js`:
   - Defined the initial cart state.
   - Implemented `addToCart` to add or replace products.
   - Implemented `removeFromCart` to remove products using their IDs.
   - Implemented `clearCart` to empty the cart.
   - Added localStorage integration to persist cart information.

4. Connected Redux to the React application:
   - Imported `Provider` from `react-redux`.
   - Wrapped the application with Redux Provider.
   - Passed the configured store to Provider.

5. Configured frontend-backend development communication:
   - Added the backend proxy URL to the frontend `package.json`.
   - Configured backend CORS to allow requests from the frontend development origin.
   - Successfully retrieved products from the backend and displayed them on the Home page.

### Concepts Learned

**React and State Management**

- Difference between props, Context API and Redux.
- Parent-to-child data sharing and prop drilling.
- Purpose of centralized state management.
- Redux and Redux Store.
- Redux Toolkit and `configureStore()`.
- Registering multiple reducers under named keys.
- Redux slices using `createSlice()`.
- Initial state and reducers.
- Actions, action payloads and dispatch.
- Reading Redux state using `useSelector()`.
- Connecting Redux to React using `Provider`.
- Redux unidirectional data flow.
- Difference between Redux state and persistent browser storage.

**Redux Cart Operations**

- JavaScript array methods: `find()`, `map()` and `filter()`.
- Spread operator for creating updated arrays.
- Checking existing products using their IDs.
- Adding, replacing and removing cart products.
- Clearing cart state.
- Redux Toolkit's Immer integration and mutation-like reducer syntax.

**Browser Storage and Data Management**

- Browser localStorage.
- `getItem()`, `setItem()` and `removeItem()`.
- `JSON.parse()` and `JSON.stringify()`.
- Restoring cart state from localStorage.
- Difference between in-memory Redux state and persistent localStorage data.
- Difference between application state, database storage and browser caching.

**Frontend-Backend Communication**

- Create React App development proxy.
- CORS (Cross-Origin Resource Sharing).
- Frontend and backend development ports.
- How proxy forwarding works with relative API URLs.
- Difference between proxy configuration and CORS.
- Frontend API requests using `fetch()`.
- Receiving and displaying backend product data.

### Important Observations

- Redux Store and cart reducers have been implemented.
- Cart actions have not yet been tested through the actual UI.
- Cart persistence is configured using localStorage.
- The current `addToCart` implementation replaces an existing product rather than incrementing its quantity.
- localStorage operations are currently performed inside reducers; moving persistence outside reducers is a future improvement.
- Initial frontend-backend product retrieval was successfully tested by displaying products on the Home page.
- Further UI styling and refinement will be handled in a future phase.

### Pending Work

- Test Redux cart operations through the frontend UI.
- Implement cart quantity management.
- Continue frontend page and component development.
- Continue frontend-backend integration for remaining features.
- Improve UI design and responsiveness in a future refinement phase.

---

## 2026-12-22 — Cartify Frontend Development: Authentication Pages and Product Details

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Created additional frontend pages:
   - `About.jsx`
   - `Disclaimer.jsx`
   - `ReturnPolicy.jsx`

2. Configured React Router routes for the three pages and added their navigation links to the Footer.

3. Created `Register.jsx`:
   - Implemented name, email and password input fields.
   - Managed form values using `useState()`.
   - Integrated the registration API using `fetch()`.
   - Connected the component with `AuthContext`.
   - Added navigation to the Login page.

4. Created `Login.jsx`:
   - Implemented email and password input fields.
   - Managed form values using `useState()`.
   - Integrated the login API using `fetch()`.
   - Connected the component with `AuthContext`.
   - Added response handling and navigation after successful login.
   - Added navigation to the Register page.

5. Configured Login and Register routes in `App.jsx`.

6. Defined initial authentication page styling in `auth.css`.

7. Created `ProductDetail.jsx`:
   - Retrieved the product ID using React Router's `useParams()`.
   - Implemented individual product fetching using `useEffect()` and `fetch()`.
   - Added loading and product-not-found states.
   - Displayed product image, name, price, description and stock information.
   - Added breadcrumb navigation.

8. Connected the Product Detail page with Redux cart functionality using `useDispatch()` and the `addToCart` action.

### Testing and Verification

- Successfully opened the corresponding Product Detail page by clicking View Details.
- Verified that the selected product's information was displayed correctly.
- Tested Add to Cart from the Product Detail page.
- Verified that the Navbar cart count increased after adding a product.

### Concepts Learned

- React Router's `useParams()` for retrieving URL parameters.
- Fetching individual product information using a dynamic API URL.
- React `useEffect()` for handling API requests when a component mounts or its dependencies change.
- Controlled form inputs using `useState()`.
- Handling form submission using `onSubmit` and `preventDefault()`.
- Sending POST requests using `fetch()`.
- Sending JSON request bodies using `JSON.stringify()`.
- Processing API responses using `response.json()`.
- Checking API response status using `response.ok`.
- Using React Context to access authentication functions.
- Client-side navigation using `useNavigate()`.
- Redux `useDispatch()` for dispatching cart actions.
- Connecting product information with Redux cart state.

### Important Observations

- Product Detail navigation and product information retrieval were successfully verified in the browser.
- Adding products from the Product Detail page successfully updates the Navbar cart count.
- Complete cart operations, including quantity management and removal, still require further UI implementation and testing.
- Login and registration components have been implemented; complete browser-based authentication testing remains pending.

### Pending Work

- Continue Cart page development.
- Implement cart quantity management and product removal.
- Test complete registration and login workflows through the frontend.
- Continue frontend development and API integration.

---

## 2026-12-24 — Cartify Frontend Development: Shop, Cart and Application Configuration

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Updated npm scripts in the root `package.json` to coordinate frontend and backend development, production execution, frontend building and database seeding.

2. Updated frontend `package.json` scripts:
   - `start` and `dev` to start the React development server.
   - `build` to generate the production frontend build.
   - Retained test and eject scripts.

3. Updated backend `package.json` scripts:
   - `start` to run the Express server using Node.js.
   - `dev` to run the server using Nodemon.
   - `seed` to execute the database seed script.

4. Created `Shop.jsx`:
   - Implemented product fetching from `/api/products` using `fetch()` and `useEffect()`.
   - Added loading state using `useState()`.
   - Implemented product search using a controlled input.
   - Filtered products by name using JavaScript `filter()`.
   - Displayed products using the reusable `ProductCard` component.
   - Configured the `/shop` route in `App.jsx`.

5. Created `Cart.jsx`:
   - Retrieved cart items from Redux using `useSelector()`.
   - Used `useDispatch()` to dispatch cart actions.
   - Implemented product removal using `removeFromCart()`.
   - Implemented quantity updates using `addToCart()`.
   - Calculated the total cart price using JavaScript `reduce()`.
   - Added navigation to the Shop and Checkout pages.
   - Configured the `/cart` route in `App.jsx`.

6. Created the `cart.css` stylesheet for Cart page styling.

7. Tested Shop page functionality in the browser:
   - Verified product fetching and display.
   - Verified product search functionality.

8. Tested Cart page functionality in the browser:
   - Verified quantity increment and decrement.
   - Verified product removal.
   - Verified total price calculation.

### Concepts Learned

**NPM Scripts and Application Execution**

- How root-level npm scripts coordinate frontend and backend processes.
- Difference between `node index.js` and `nodemon index.js`.
- Difference between development execution and production execution.
- How npm scripts can invoke scripts defined in another package.

**React Build and Deployment**

- Difference between a React development server and a production build.
- How Create React App generates optimized static files inside `frontend/build`.
- Difference between building frontend files and serving those files.
- How Express `express.static()` serves generated frontend files.
- How Express can serve both React frontend content and backend API routes in a monolithic deployment.
- Difference between monolithic deployment and separate frontend/backend deployments.
- How React Router handles client-side navigation when Express serves the React application.

**Shop and Cart Functionality**

- Client-side product filtering using JavaScript `filter()`.
- Controlled search inputs using React state.
- Reading Redux state using `useSelector()`.
- Updating Redux state using `useDispatch()`.
- Updating existing cart products using the Redux `addToCart` action.
- Removing cart products using Redux actions.
- Calculating totals using JavaScript `reduce()`.

### Important Observations

- Shop and Cart pages have been implemented and their routes configured.
- Cart quantity updates, product removal and total calculation are implemented.
- Shop page product fetching and search functionality successfully tested in the browser.
- Cart page quantity updates, product removal and total price calculation successfully tested in the browser.

### Pending Work

- Continue implementing the remaining frontend pages and features.

---

## 2026-12-25 — Cartify Frontend Development: Checkout, Payment, Order Success and Profile

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Created `Checkout.jsx`:
   - Connected the component with AuthContext to access logged-in user information.
   - Retrieved cart items from Redux using `useSelector()`.
   - Used `useDispatch()` for cart operations.
   - Managed shipping address information using `useState()`.
   - Calculated the total payment amount using JavaScript `reduce()`.

2. Implemented the checkout payment workflow:
   - Created `handleSubmit()` to handle checkout form submission and check user authentication.
   - Implemented `handlePayment()` to initiate Razorpay payment.
   - Sent a request to `/api/payment/order` to create a Razorpay order through the backend.
   - Configured Razorpay Checkout options using the order details returned by the backend.
   - Implemented the Razorpay payment handler to receive payment response details.
   - Sent payment information to `/api/payment/verify` for backend verification.
   - Implemented order creation through `POST /api/orders` after successful payment verification.
   - Passed cart items, total amount, shipping address and payment ID to the order API.
   - Cleared the Redux cart and navigated to the order success page after successful order creation.

3. Implemented Student Bypass Mode:
   - Added an option to place a test order when Razorpay order initialization fails.
   - Implemented a separate `bypassPayment()` function to save a test order without completing the Razorpay payment flow.

4. Completed the Checkout page interface:
   - Added controlled inputs for full name, street, city, postal code and country.
   - Connected input values with the shipping address state.
   - Added required-field validation using HTML `required`.
   - Displayed the total amount to pay.
   - Added the Pay Now form submission button.

5. Integrated Razorpay Checkout SDK:
   - Added the Razorpay Checkout script to `frontend/public/index.html`.
   - Made the Razorpay Checkout SDK available through `window.Razorpay`.

6. Created `OrderSuccess.jsx`:
   - Implemented a payment/order success message.
   - Added inline styling for the success page.
   - Added a Continue Shopping link to `/shop`.
   - Configured the `/ordersuccess` route in `App.jsx`.

7. Created `Profile.jsx`:
   - Integrated AuthContext to access user information and logout functionality.
   - Implemented navigation to the Login page when the user is not authenticated.
   - Added order and loading states using `useState()`.
   - Retrieved the authenticated user's order history from `/api/orders/myorders`.
   - Sent the JWT token through the Authorization header.
   - Implemented handling for unauthorized responses and logout on HTTP 401.
   - Added conditional rendering for loading, empty order history and available orders.
   - Displayed order ID, order date, total amount and order status.
   - Added order status badges with conditional styling.
   - Added logout functionality.
   - Configured the `/profile` route in `App.jsx`.

### Concepts Learned

**Checkout and Form Handling**

- React controlled components.
- Managing multiple form fields using a single state object.
- Updating object state using the spread operator.
- HTML form submission using `onSubmit`.
- Preventing default form submission using `preventDefault()`.
- Built-in HTML form validation using the `required` attribute.
- Connecting form submission with asynchronous functions.

**Razorpay Payment Integration**

- Purpose of the Razorpay Checkout JavaScript SDK.
- Loading an external JavaScript SDK through an HTML script tag.
- Accessing globally available JavaScript objects using `window`.
- Razorpay Checkout configuration options.
- Difference between Razorpay Key ID and Key Secret.
- Creating a Razorpay order through the backend.
- Receiving payment response information through the Razorpay handler callback.
- Sending payment details to the backend for verification.
- Connecting payment verification with order creation.
- Understanding the normal payment flow and the test bypass flow.

**Order Management and Redux**

- Connecting checkout data with the existing Order Management API.
- Sending authenticated requests using JWT Bearer tokens.
- Passing cart items, address and payment information to the order API.
- Clearing Redux cart state after successful order creation.
- Programmatic navigation after order placement.

**Profile and Order History**

- Accessing authentication information using `useContext()`.
- Fetching authenticated user data using `fetch()` and `useEffect()`.
- Sending JWT tokens through the Authorization header.
- Handling HTTP response status using `res.ok` and `res.status`.
- Handling unauthorized requests using HTTP 401.
- Managing loading and order states using `useState()`.
- Conditional rendering using nested ternary operators.
- Rendering order lists using JavaScript `map()`.
- Formatting dates using `Date` and `toLocaleDateString()`.
- Formatting monetary values using `toFixed()`.
- Conditional styling based on order status.

### Important Observations

- Checkout, OrderSuccess and Profile pages have been implemented and their routes configured.
- Razorpay Checkout SDK has been added to the frontend.
- The payment and order placement workflow has been implemented but requires end-to-end testing.
- Student Bypass Mode is intended only for testing and must not be available in production.
- Profile order-history retrieval and logout functionality require browser testing.

### Pending Work

- Test Checkout form submission and shipping address handling.
- Test Razorpay order creation and payment verification.
- Test order creation after successful payment.
- Test the Student Bypass Mode.
- Test OrderSuccess navigation after successful order placement.
- Test Profile page order-history retrieval and logout functionality.
- Continue implementing the remaining frontend pages and features.

---

## 2026-12-26 — Cartify Frontend Development: Admin Panel, Order Testing and Production Deployment

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Completed the Admin Dashboard:
   - Created `AdminDashboard.jsx`.
   - Implemented admin-role checking.
   - Integrated the dashboard with the Analytics API.
   - Displayed total users, products, orders and revenue.
   - Added navigation to admin management pages.

2. Implemented Admin User Management:
   - Created `AdminUsers.jsx`.
   - Retrieved registered users through the admin-protected authentication API.
   - Displayed user information, roles and registration dates.

3. Implemented Admin Product Management:
   - Created `AdminProducts.jsx`.
   - Retrieved and displayed products.
   - Implemented product deletion.
   - Added navigation to Add Product and Edit Product pages.

4. Implemented Product Creation and Editing:
   - Created `AddProduct.jsx` with controlled form inputs.
   - Integrated product creation using `FormData`.
   - Connected image uploads with the existing Cloudinary backend workflow.
   - Created `EditProduct.jsx`.
   - Implemented product retrieval, form prepopulation and product updates.
   - Implemented optional image replacement.

5. Implemented Admin Order Management:
   - Created `AdminOrders.jsx`.
   - Retrieved all orders through the admin-protected API.
   - Implemented order status updates.
   - Corrected the frontend user field access to match the backend response.
   - Corrected order status values to match the lowercase Mongoose enum.
   - Tested admin order management functionality.

6. Tested Checkout and Order Placement:
   - Tested checkout using Student Bypass Mode.
   - Identified a Mongoose validation error caused by a mismatch between the frontend cart item structure and the backend Order schema.
   - Fixed the issue by mapping cart item `_id` values to the backend-required `productId` field.
   - Verified successful order creation.
   - Verified cart clearing and navigation to the OrderSuccess page.
   - Verified order history retrieval through the Profile page.

7. Prepared Cartify for production deployment:
   - Chose Render as the hosting provider.
   - Configured the Cartify project root directory in Render.
   - Configured build and start commands.
   - Configured production environment variables.
   - Prepared the application for a single-service monolithic deployment.

8. Resolved production deployment issues:
   - Fixed a frontend filename casing mismatch that caused the React build to fail on Linux.
   - Learned why Windows and Linux handle filename casing differently.
   - Configured installation of backend dependencies during the Render build process.
   - Identified an Express 5 wildcard route compatibility error.
   - Replaced the old `app.get("*")` fallback with `app.use()` to handle frontend routes.
   - Successfully deployed Cartify on Render.

### Concepts Learned

**Admin Panel and Role-Based Access**

- Admin-only page access and role checking.
- Integrating frontend admin pages with protected backend APIs.
- Displaying users, products and orders in administrative interfaces.
- Deleting products through HTTP DELETE requests.
- Updating order status through HTTP PUT requests.
- Matching frontend response fields with backend Mongoose document fields.
- Keeping frontend enum values consistent with backend schema definitions.

**FormData and Product Image Upload**

- Using the browser `FormData` API.
- Sending multipart/form-data requests using `fetch()`.
- Uploading product images from the frontend.
- Integrating frontend forms with Multer and Cloudinary.
- Handling optional image replacement during product updates.

**Order Management and Data Mapping**

- Understanding the difference between frontend cart item objects and backend order item schema.
- Mapping product `_id` to the backend `productId` field.
- Understanding Mongoose validation errors.
- Understanding why frontend and backend data structures must match.
- Verifying order creation, cart clearing and order history retrieval.

**Production Deployment and Hosting**

- Difference between local development and production environments.
- Purpose of `NODE_ENV=production`.
- Configuring environment variables through a hosting provider.
- Understanding Render Root Directory, Build Command and Start Command.
- Installing dependencies from separate package directories using npm.
- Building a Create React App frontend for production.
- Serving React static files using Express `express.static()`.
- Serving frontend and backend from one Express application.
- Understanding how React Router routes are handled through an Express fallback.
- Difference between `app.get()` and `app.use()`.
- Express 5 wildcard route compatibility changes.
- Understanding Linux case-sensitive file systems compared with Windows.
- Using Git to track case-only filename changes.
- Debugging deployment failures through build and runtime logs.

### Important Observations

- Admin dashboard and management workflows have been implemented and tested.
- Checkout and test order placement are working through Student Bypass Mode.
- Razorpay credentials are not configured yet, so actual payment processing remains untested.
- Student Bypass Mode must not be available in production.
- Cartify has been successfully deployed on Render as a single-service monolithic application.
- Express serves the production React build and handles backend API routes.
- Additional production testing, security improvements and payment integration remain necessary.

### Pending Work

- Configure Razorpay credentials and test the complete payment workflow.
- Disable Student Bypass Mode in production.
- Complete registration OTP verification.
- Perform comprehensive production testing.
- Improve application security, validation and error handling.
- Improve frontend UI and responsiveness.
- Continue production optimization and maintenance.

---

## 2026-12-28 — Cartify: Razorpay Integration and Payment Security Testing

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Completed Razorpay account onboarding and configured Test Mode credentials in the backend environment.
2. Integrated and tested the Razorpay checkout workflow.
3. Removed Student Bypass Mode from the checkout workflow.
4. Added JWT authentication protection to payment order creation and payment verification routes.
5. Implemented server-side cart validation:
   - Validated product IDs.
   - Validated positive integer quantities.
   - Retrieved actual product prices from MongoDB.
   - Calculated payment amounts using trusted database prices.
6. Strengthened order creation payment verification:
   - Checked Razorpay order ID.
   - Checked payment amount.
   - Checked payment currency.
   - Checked captured payment status.
7. Implemented duplicate payment protection:
   - Checked whether a payment ID had already been used.
   - Added a unique sparse MongoDB index on `paymentId`.
   - Handled duplicate database key errors.
8. Improved invalid payment lookup handling by returning HTTP 400 for invalid or unavailable payment IDs.

### Testing and Verification

- Successfully tested Razorpay Test Mode payment and order creation.
- Verified that successful orders are saved in MongoDB with correct product prices and total amount.
- Verified cart clearing after successful order placement.
- Tested failed payment and confirmed that no order was created and the cart was retained.
- Tested checkout cancellation and confirmed that no order was created and the cart was retained.
- Verified that unauthenticated payment and order creation requests return HTTP 401.
- Tested malformed product IDs and non-existent products.
- Tested zero, negative and decimal quantities.
- Tested payment amount tampering and confirmed rejection.
- Tested duplicate payment submission and confirmed HTTP 409.
- Verified that invalid payment IDs return HTTP 400.
- Tested payment ID and Razorpay order ID mismatch and confirmed rejection.
- Tested currency validation and confirmed rejection.

### Concepts Learned

**Payment Security**

- Why frontend-submitted prices must not be trusted.
- Calculating payment amounts using database product prices.
- Converting rupees into paise for Razorpay.
- Validating payment amount, currency, order ID and captured status.
- Handling invalid payment lookups.
- Why authentication is required for payment-related endpoints.

**Database Integrity**

- MongoDB unique indexes.
- Sparse indexes and their behavior.
- Preventing duplicate payment usage.
- Handling MongoDB duplicate key error code `11000`.

**API Testing**

- Testing authenticated and unauthenticated endpoints.
- Testing invalid request payloads.
- Testing payment tampering scenarios.
- Verifying HTTP status codes and database side effects.

### Pending Work

- Test payment status validation.
- Test invalid and missing shipping address handling.
- Test duplicate payment submission under concurrent requests.
- Perform final end-to-end checkout regression testing.
- Review remaining payment security improvements before merging the feature branch.

---

## 2026-12-31 — Cartify: Checkout Security, Address Validation and Concurrent Payment Protection

**Project:** Cartify — MERN E-commerce

### Work Completed

1. Continued checkout security development on the `feature/secure-checkout-validation` branch.

2. Completed payment validation testing:
   - Tested Razorpay payment status rejection handling.
   - Verified that an INR payment was rejected when the expected currency condition was temporarily changed during testing.
   - Restored the original payment validation conditions after testing.

3. Implemented and tested shipping address validation:
   - Reviewed required address fields in the Order Mongoose schema.
   - Tested order creation without the shipping address.
   - Confirmed that Mongoose detected all five missing required address fields.
   - Improved error handling to return HTTP 400 for Mongoose validation errors instead of HTTP 500.
   - Added explicit backend validation for the required shipping address fields.
   - Rejected missing, non-string, empty and whitespace-only address values.

4. Implemented shipping address sanitization:
   - Created a sanitized address object.
   - Applied JavaScript `trim()` to `fullName`, `street`, `city`, `postalCode` and `country`.
   - Saved the sanitized address instead of the original request object.
   - Verified in MongoDB that leading and trailing spaces were removed.

5. Tested concurrent duplicate-payment protection:
   - Added a temporary five-second delay after the duplicate-payment lookup to simulate concurrent order creation.
   - Prepared two identical authenticated order requests using PowerShell.
   - Used PowerShell `Start-Job` to launch both requests independently.
   - Observed one HTTP 201 response and one HTTP 409 response.
   - Verified that only one order document was created in MongoDB for the payment ID.
   - Removed the temporary delay after testing.
   - Retained the existing duplicate-payment lookup and unique sparse MongoDB index.

6. Committed and pushed the checkout security implementation:
   - Branch: `feature/secure-checkout-validation`
   - Commit: `b590716`
   - Message: `fix(cartify): strengthen checkout and address validation`

### Testing and Verification

- Missing shipping address was rejected with HTTP 400.
- Mongoose validation errors were mapped to HTTP 400.
- Whitespace-only address values were rejected with HTTP 400.
- Valid address values containing extra spaces were successfully trimmed before MongoDB storage.
- Concurrent requests using the same payment ID resulted in one successful order creation and one rejected request.
- MongoDB contained only one order for the tested payment ID.
- Temporary concurrency-test code was removed after testing.

### Concepts Learned

**Mongoose Validation and API Error Handling**

- Difference between Mongoose `required` validation and explicit request validation.
- Why whitespace-only strings can pass Mongoose string `required` validation.
- JavaScript `trim()` and whitespace normalization.
- Validating object properties using `typeof`.
- Using JavaScript array `some()` to detect invalid fields.
- Difference between HTTP 400 Bad Request and HTTP 500 Internal Server Error.
- Handling Mongoose `ValidationError` through `error.name`.

**Database Integrity and Concurrency**

- Difference between sequential and concurrent API requests.
- Race conditions during duplicate-payment checks.
- Why a database-level unique index is necessary in addition to an application-level `findOne()` check.
- MongoDB unique sparse indexes.
- Handling duplicate key errors using MongoDB error code `11000`.
- Understanding how database constraints protect against duplicate records.

**PowerShell API Testing**

- Creating variables and request payloads in PowerShell.
- Converting PowerShell objects into JSON using `ConvertTo-Json`.
- Validating JSON using `ConvertFrom-Json`.
- Creating reusable PowerShell script blocks.
- Sending HTTP requests using `curl.exe`.
- Passing JSON request bodies through temporary files.
- Running concurrent background jobs using `Start-Job`.
- Waiting for jobs using `Wait-Job`.
- Collecting responses using `Receive-Job`.
- Cleaning up background jobs using `Remove-Job`.

### Important Observations

- Mongoose `required: true` alone does not reject whitespace-only strings.
- Explicit request validation provides clearer HTTP 400 responses for invalid shipping addresses.
- Sanitizing input before database storage keeps address data clean.
- Application-level duplicate checks can be affected by race conditions.
- A unique MongoDB index provides an additional database-level guarantee against duplicate payment IDs.
- The concurrent test produced one successful response and one conflict, with only one order stored in MongoDB.
- The temporary synchronization delay was used only for local testing and was removed afterward.
- Final end-to-end regression testing and the final checkout security review remain pending.

### Pending Work

- Perform final end-to-end checkout regression testing.
- Review remaining payment lifecycle and webhook handling improvements.
- Review trusted server-side binding between Razorpay orders and authenticated users.
- Review race-safe idempotency and payment/order consistency.
- Complete final security review before merging the feature branch into `main`.
