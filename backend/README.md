# Authentication and CRUD Example Backend

A robust Node.js backend API built with Express.js, providing user authentication and product management functionalities. This project demonstrates secure API development practices including JWT-based authentication, input validation, error handling, and file uploads.

## Features

- **User Authentication**: Secure user registration and login with JSON Web Tokens (JWT)
- **Product Management**: Full CRUD operations for products with image upload support
- **Input Validation**: Comprehensive validation using express-validator
- **Security**: Password hashing with bcryptjs, CORS protection, and Helmet security headers
- **Error Handling**: Centralized error handling with custom error classes
- **File Uploads**: Image upload functionality for product images using Multer
- **Database**: MongoDB integration with Mongoose ODM
- **Logging**: Request logging with Morgan middleware

## Tech Stack

- **Runtime**: Node.js with ES modules
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcryptjs, Helmet, CORS
- **Validation**: express-validator
- **File Handling**: Multer
- **Logging**: Morgan
- **Environment**: dotenv

## Project Structure

```
backend/
├── src/
│   ├── controllers/
│   │   └── authController.js          # Authentication logic
│   ├── database/
│   │   └── connection.js              # MongoDB connection
│   ├── middlewares/
│   │   ├── authMiddleware.js          # JWT authentication middleware
│   │   ├── errorHandler.js            # Global error handling
│   │   ├── notFound.js                # 404 handler
│   │   ├── uploadMiddleware.js        # File upload configuration
│   │   └── validate.js                # Validation middleware
│   ├── models/
│   │   ├── user.js                    # User schema
│   │   └── product.js                 # Product schema
│   ├── routes/                        # API routes (to be implemented)
│   ├── utils/
│   │   ├── appError.js                # Custom error class
│   │   ├── asyncHandler.js            # Async error wrapper
│   │   └── httpCodes.js               # HTTP status codes
│   └── validators/
│       ├── authValidators.js          # Authentication validation rules
│       └── productValidators.js       # Product validation rules
├── uploads/                           # Uploaded files directory
├── server.js                          # Application entry point
├── package.json                       # Dependencies and scripts
└── README.md                          # This file
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd autentication-CRUD-example-COGM/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory with the following variables:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/your-database-name
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRES_IN=1d
   ```

4. **Start MongoDB**
   Ensure MongoDB is running on your system or provide a cloud MongoDB URI.

5. **Run the application**
   ```bash
   npm start
   ```

   For development with auto-restart:
   ```bash
   npm install -g nodemon
   nodemon server.js
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login

### Products (Protected Routes)
- `GET /api/products` - Get all products (with pagination and search)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create a new product (with image upload)
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## Request/Response Examples

### User Registration
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

### User Login
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

### Create Product
```json
POST /api/products
Content-Type: multipart/form-data

{
  "name": "Sample Product",
  "description": "A great product",
  "price": 29.99,
  "stock": 100,
  "image": [file]
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | development |
| `PORT` | Server port | 5000 |
| `MONGO_URI` | MongoDB connection string | Required |
| `JWT_SECRET` | JWT signing secret | Required |
| `JWT_EXPIRES_IN` | JWT expiration time | 1d |

## Security Features

- **Password Hashing**: Uses bcryptjs with salt rounds
- **JWT Authentication**: Stateless authentication with expiration
- **Input Sanitization**: Validation and sanitization of all inputs
- **CORS Protection**: Configured CORS policies
- **Security Headers**: Helmet middleware for security headers
- **File Upload Security**: Restricted to image files with size limits

## Error Handling

The API uses centralized error handling with custom error classes:
- **Validation Errors**: 422 Unprocessable Entity
- **Authentication Errors**: 401 Unauthorized
- **Not Found Errors**: 404 Not Found
- **Server Errors**: 500 Internal Server Error

## Development

### Available Scripts
- `npm start` - Start the production server
- `npm test` - Run tests (currently not implemented)

### Code Quality
- Uses ES6+ features with modules
- Async/await for asynchronous operations
- Consistent error handling patterns
- Input validation on all endpoints

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Contact

For questions or support, please contact the development team.