# Tourist Guide Portal Backend

## Project Description
This is the backend for the Tourist Guide Portal built using Node.js, Express.js, MongoDB Atlas, and Mongoose. It provides RESTful APIs to manage tourist places with complete CRUD operations.

---

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- CORS

---

## Project Structure

backend/
│
├── config/
│   └── db.js
│
├── models/
│   └── Place.js
│
├── routes/
│   └── placeRoutes.js
│
├── controllers/
│   └── placeController.js
│
├── middleware/
│   └── logger.js
│
├── .env
├── server.js
└── package.json

---

## MongoDB Connection

The application connects to MongoDB Atlas using Mongoose.

Environment Variable:

MONGO_URI=your_mongodb_connection_string

---

## API Endpoints

### Create Place

POST /api/places

### Get All Places

GET /api/places

### Get Single Place

GET /api/places/:id

### Update Place

PUT /api/places/:id

### Delete Place

DELETE /api/places/:id

---

## Validations

- Required fields
- Mongoose Schema validation
- ObjectId validation
- Error handling

---

## How to Run

Install dependencies

npm install

Start the server

npm start

or

nodemon server.js

---

## Postman Testing

Include screenshots of:

- POST request
- GET All request
- GET by ID request
- PUT request
- DELETE request
- Invalid ID test
- Validation error test

---

## Author

Tallapaneni Harika