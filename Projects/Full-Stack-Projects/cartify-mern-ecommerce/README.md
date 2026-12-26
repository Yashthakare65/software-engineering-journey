# 🛒 Cartify — MERN E-Commerce Platform

A full-stack e-commerce web application built using the **MERN stack (MongoDB, Express.js, React.js, and Node.js)**. Cartify provides product browsing, shopping cart management, user authentication, order management, payment integration and an administrative dashboard.

🌐 **Live Demo:** [https://cartify-2h6u.onrender.com](https://cartify-2h6u.onrender.com)

---

## 📌 Project Overview

Cartify is a full-stack e-commerce application designed to provide a complete online shopping experience.

Customers can browse products, search for items, manage their shopping cart, place orders and view their order history. Administrators can manage products, users and customer orders through a dedicated admin dashboard.

The application follows a **monolithic architecture**, with the React frontend and Express backend maintained in a single project and deployed together as one service.

---

## ✨ Features

### 👤 User Authentication

- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based authorization for admin functionality.
- Email functionality using Nodemailer.

### 🛍️ Shopping Experience

- Browse available products.
- View detailed product information.
- Search products by name.
- Add products to the shopping cart.
- Update product quantities.
- Remove products from the cart.
- Calculate cart totals.
- Persist cart data using browser localStorage.

### 📦 Order Management

- Checkout with shipping address information.
- Create customer orders.
- View personal order history.
- Track order status.
- Send order confirmation emails.

### 💳 Payment Integration

- Razorpay payment order creation.
- Backend payment signature verification.
- Payment-to-order workflow integration.

**Note:** Actual Razorpay payment processing is pending credential configuration and end-to-end testing.

### 🛠️ Admin Dashboard

- Admin dashboard with application statistics.
- View registered users.
- View and manage products.
- Add new products.
- Edit existing products.
- Delete products.
- View customer orders.
- Update order statuses.

### ☁️ Image Management

- Upload product images using Multer.
- Store product images using Cloudinary.
- Support product image replacement.

---

## 🧰 Tech Stack

| Category         | Technologies                     |
| ---------------- | -------------------------------- |
| Frontend         | React.js, JavaScript, CSS        |
| Routing          | React Router DOM                 |
| State Management | Redux Toolkit, React Context API |
| Backend          | Node.js, Express.js              |
| Database         | MongoDB, Mongoose                |
| Authentication   | JWT, bcryptjs                    |
| Image Upload     | Multer, Cloudinary               |
| Email            | Nodemailer                       |
| Payment Gateway  | Razorpay                         |
| API Testing      | Postman                          |
| Version Control  | Git, GitHub                      |
| Deployment       | Render                           |

---

## 🏗️ Application Architecture

Cartify uses a monolithic application architecture.

```text
Cartify
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── admin/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── redux/
│       └── styles/
│
├── backend/
│   ├── config/
│   ├── controller/
│   ├── middleware/
│   ├── model/
│   ├── routes/
│   ├── utils/
│   └── index.js
│
├── package.json
└── README.md
```

**Architecture notes:**

- React handles the frontend user interface.
- Express provides REST APIs and serves the production React build.
- MongoDB Atlas stores application data.
- Cloudinary stores product images.
- The frontend and backend are deployed together through a single Render Web Service.

---

## ⚙️ Getting Started

Follow these instructions to run Cartify locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Yashthakare65/software-engineering-journey.git
```

### 2. Navigate to the Cartify Project

```bash
cd software-engineering-journey/Projects/Full-Stack-Projects/cartify-mern-ecommerce
```

### 3. Install Dependencies

```bash
npm run install-all
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend/` directory.

Add the required configuration:

```env
PORT=5000
NODE_ENV=development

MONGO_URL=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

**Important:**

- Replace placeholder values with your own credentials.
- Variable names must match the backend configuration.
- Razorpay variables are required when configuring actual payment processing.
- Never commit `.env` files or expose secret credentials publicly.

### 5. Start the Application

Run both frontend and backend together:

```bash
npm run dev
```

The application will be available locally at:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000`

### 6. Build for Production

```bash
npm run build
```

### 7. Start the Backend

```bash
npm start
```

---

## 🔗 API Overview

The backend exposes REST API endpoints under the `/api` prefix.

| Module         | Base Route       | Purpose                                  |
| -------------- | ---------------- | ---------------------------------------- |
| Authentication | `/api/auth`      | Registration, login and user management  |
| Products       | `/api/products`  | Product CRUD operations                  |
| Orders         | `/api/orders`    | Order creation and management            |
| Payments       | `/api/payment`   | Razorpay order creation and verification |
| Analytics      | `/api/analytics` | Admin dashboard statistics               |

Protected routes require a valid JWT authentication token. Administrative endpoints additionally require admin authorization.

---

## 🚀 Deployment

Cartify is deployed on **Render** as a single-service monolithic application.

**Live Application:** [https://cartify-2h6u.onrender.com](https://cartify-2h6u.onrender.com)

Deployment configuration:

- **Hosting Provider:** Render
- **Root Directory:** `Projects/Full-Stack-Projects/cartify-mern-ecommerce`
- **Build Command:**

```bash
npm install && npm --prefix backend install && npm run build
```

- **Start Command:**

```bash
npm run start
```

- **Database:** MongoDB Atlas
- **Image Storage:** Cloudinary

Render's free instance may spin down after inactivity, so the first request after a period of inactivity can take longer to respond.

---

## 🔮 Future Improvements

- [ ] Complete and verify registration OTP functionality.
- [ ] Configure Razorpay credentials and test actual payments.
- [ ] Disable Student Bypass Mode in production.
- [ ] Improve product image validation and error handling.
- [ ] Improve backend validation and security.
- [ ] Add comprehensive application testing.
- [ ] Improve frontend responsiveness and UI/UX.
- [ ] Add production logging and monitoring.
- [ ] Configure a custom domain.
- [ ] Optimize application performance.

---

## 👨‍💻 Author

**Yash Ravi Thakare**

- GitHub: [@Yashthakare65](https://github.com/Yashthakare65)
- Project Repository: [Software Engineering Journey](https://github.com/Yashthakare65/software-engineering-journey)

---

## 📄 License

This project is developed for educational and portfolio purposes.
