# Tourist Guide System Portal

## Project Description

Tourist Guide System Portal is a React-based web application developed using Vite. The application helps users explore popular tourist destinations through a simple and responsive interface. It demonstrates React fundamentals such as components, JSX, props, reusable UI, and component-based architecture.

---

## Technologies Used

- React.js
- Vite
- JavaScript (ES6)
- HTML5
- CSS3

---

## Features Implemented

- Responsive Navigation Bar
- Login Page
- Home Page
- Tourist Places Page
- Gallery Page
- Contact Page
- Footer
- Reusable Components
- Component-Based Architecture
- External CSS Styling

---

## React Concepts Used

- React Introduction
- Project Creation using Vite
- React Project Structure
- JSX Syntax
- Functional Components
- Props
- Module Exports (Default Export)
- Component Reusability
- Component-Based Architecture
- External CSS Styling

---

## Project Structure

```
Tourist-Guide-System-Portal/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Places.jsx
│   │   ├── Gallery.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Login.jsx
│   │   └── Card.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Dashboard.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── public/
├── package.json
└── README.md
```

---

## Functional Components

This project uses Functional Components because they are:

- Easy to understand
- Easy to reuse
- Less code
- Support React Hooks

---

## Difference Between Class Components and Functional Components

| Class Components | Functional Components |
|------------------|----------------------|
| Uses ES6 classes | Uses JavaScript functions |
| Uses `this` keyword | Does not use `this` |
| Uses lifecycle methods | Uses Hooks |
| More code | Less code |
| Harder to maintain | Easier to maintain |

---

## Props

Props (Properties) are used to pass data from a parent component to a child component.

Features of Props:

- Read-only
- Used for component communication
- Improve component reusability

Example:

```jsx
<Card
  title="Goa"
  description="Beautiful Beaches"
  image={Goa}
/>
```

---

## Role of main.jsx

The `main.jsx` file is the entry point of the React application.

Responsibilities:

- Imports React
- Imports ReactDOM
- Imports global CSS
- Renders the App component
- Mounts the application into the HTML file

Example:

```jsx
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

## Styling Approach

This project uses:

- External CSS files
- Component-specific CSS
- Responsive layouts using Flexbox

---

## Components Used

- Navbar
- Hero
- Login
- Places
- Gallery
- Contact
- Footer
- Card

---

## Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/Tourist-Guide-System-Portal.git
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
npm run dev
```

---

## Future Enhancements

- Hotel Booking
- Weather Updates
- Google Maps Integration
- User Authentication with Backend
- Reviews and Ratings
- Online Tour Booking

---

## Screenshots

Add screenshots here:

- Login Page
- Home Page
- Places Page
- Gallery Page
- Contact Page

---

## Author

**Tallapaneni Harika**

B.Tech Student

Tourist Guide System Portal (React + Vite)