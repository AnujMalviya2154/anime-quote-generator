<div align="center">
  <h1>✨ Anime Quote Generator ✨</h1>
  <p>A beautifully designed, modern web application that fetches and displays inspirational quotes from your favorite anime characters.</p>

  [![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
  [![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)](https://expressjs.com/)
  [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
</div>

<br />

<div align="center">
  <img src="assets/screenshot-1.png" alt="Anime Quote Generator Default State" width="45%" />
  &nbsp;
  <img src="assets/screenshot-2.png" alt="Anime Quote Generator Loading State" width="45%" />
</div>

<br />

## 🌟 Overview
This project was built to explore and demonstrate the integration of external third-party APIs into a full-stack Node.js environment. It goes beyond a simple API wrapper by focusing on a **premium user experience**, featuring modern UI/UX design principles like glassmorphism, fluid animations, and robust error handling.

> [!WARNING]
> **API Rate Limit Notice**: The free tier of the [AnimeChan API](https://animechan.io/) currently supports only **5 requests per hour** per IP address. If you exceed this limit, the application will gracefully fall back to a cached quote or display a friendly error message until the limit resets.

## ✨ Features
- **External API Integration:** Seamlessly fetches random anime quotes using the [AnimeChan API](https://animechan.io/).
- **Premium UI/UX:** Features a beautiful deep indigo gradient background with floating orbs and glassmorphic quote cards.
- **Robust Error Handling:** Gracefully handles API rate limits (`429 Too Many Requests`) with a built-in fallback cache and custom error pages.
- **Interactive Elements:**
  - 📋 **One-Click Copy:** Easily copy quotes to your clipboard with an animated toast notification.
  - ⌨️ **Keyboard Shortcuts:** Press `Spacebar` to instantly generate a new quote.
  - 🔄 **Loading States:** Elegant button spinners and disabled states prevent race conditions and duplicate API calls.
- **Fully Responsive:** Perfectly optimized for desktops, tablets, and mobile devices.

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, EJS (Embedded JavaScript templating)
- **HTTP Client:** Axios

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/anime-quote-app.git
   cd anime-quote-app
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```

### Running the App
To start the application in development mode (with auto-reload):
```bash
npm run dev
```
Alternatively, to start the production server:
```bash
npm start
```
The app will be available at `http://localhost:3000`.

## 🧠 What I Learned
Building this project solidified core concepts of modern web development:
- Making asynchronous API calls from a Node backend using `axios`.
- Parsing JSON responses and passing data dynamically to an `EJS` view engine.
- Managing strict API rate limits and preventing UI freezes during slow network requests.
- Implementing advanced CSS techniques like `backdrop-filter` for glass effects and CSS keyframe animations.

## 📄 License
This project is open source and available under the [MIT License](LICENSE).
