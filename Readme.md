🛒 E-Commerce Backend (Node.js + Express + MongoDB)
📌 Overview

This is a backend for an E-commerce application, built with Node.js, Express, and MongoDB.
It provides RESTful APIs for authentication, product management, cart, wishlist, orders, reviews, coupons, and more.
The project is designed with clean architecture and modular folder structure for scalability and maintainability.

📂 Project Structure
e-commerce-backend/
│
├── config/                # Environment configuration (.env)
│
├── src/
│   ├── components/        # All app features (modular structure)
│   │   ├── user/          # user.api, user.auth, user.model, user.service
│   │   ├── address/       # address.api, address.service
│   │   ├── wishlist/      # wishlist.api, wishlist.service
│   │   ├── product/       # product.api, product.model, product.service
│   │   ├── category/      # category.api, category.model, category.service
│   │   ├── subcategory/   # subcategory.api, subcategory.model, subcategory.service
│   │   ├── brand/         # brand.api, brand.model, brand.service
│   │   ├── review/        # review.api, review.model, review.service
│   │   ├── coupon/        # coupon.api, coupon.model, coupon.service
│   │   └── cart/          # cart.api, cart.model, cart.service
│   │
│   ├── handlers/          # Generic factory handlers (CRUD)
│   ├── database/          # dbConnection.js (MongoDB connection)
│   ├── utils/             # Helpers (apifeatures, appError, catchAsync, fileUpload, cloudinary, sendEmail, etc.)
│   └── app.js             # Main express app (routes + middlewares)
│
├── .env                   # Environment variables
├── package.json           
└── server.js              # Entry point

🚀 Features

Authentication & Authorization (JWT + bcrypt)

Users Management ( update, delete)

Address Management (linked to users)

Wishlist (add/remove products)

Products & Brands CRUD

Categories & Subcategories (hierarchical structure)

Cart Management (add/remove/update quantity)

Apply Coupon Discounts

Reviews System (prevent duplicate reviews)

Cloudinary Integration (image uploads)

Email Service (send reset password / verification emails)

Error Handling Middleware (global + custom AppError)

Reusable Factory Handlers (for generic CRUD ops)

Advanced API Features (filter, search, pagination, sorting, field limiting)

🛠️ Tech Stack

Backend: Node.js, Express.js

Database: MongoDB + Mongoose

Auth: JWT, bcrypt

File Uploads: Multer + Cloudinary

Email: Nodemailer

Error Handling: Custom Middleware + Async Wrapper


⚙️ Installation & Setup

Clone the repository

git clone https://github.com/ahmedhamdinooo/e-commerce.git
cd e-commerce-backend


Install dependencies

npm install


Environment Variables
Create a .env file in the config/ folder with:

PORT=3000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password


Run the project

npm run dev

📌 API Endpoints
🔑 Auth & Users

POST /auth/signup – Register new user

POST /auth/login – Login user



🛍️ Products & Categories

GET /products – Get all products (filter, search, paginate)

POST /products – Create product (Admin)

GET /categories – List categories

❤️ Wishlist

POST /wishlist – Add product to wishlist

DELETE /wishlist/:id – Remove product

🛒 Cart

POST /cart – Add product to cart

PATCH /cart/ – Update quantity

DELETE /cart/ – Remove product

POST /cart/applyCoupon – Apply discount

⭐ Reviews

POST /reviews – Add review to product

GET /reviews/:productId – Get product reviews

🧪 Testing

You can test APIs using Postman / Insomnia.
Import the collection (to be added in repo).

👤 Author

Ahmed Hamdy
Backend Developer – Node.js | Express | MongoDB

📧 ah908784@gmail.com

🔗 LinkedIn: https://www.linkedin.com/in/ahmed-hamdy-98675a215/ 
