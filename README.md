# 💱 React Currency Converter

A modern and responsive Currency Converter application built with React, Vite, and Tailwind CSS. The app fetches real-time currency exchange rates to perform high-speed, accurate conversions between various international currencies.

## ✨ Features

- **Real-Time Data:** Utilizes the reliable `@fawazahmed0/currency-api` to fetch the latest currency exchange rates effortlessly.
- **Custom React Hooks:** Features a modular `useCurrencyInfo` hook designed specifically to process API requests and maintain state dynamically.
- **Currency Swapping:** A convenient one-click swap button allows you to instantly invert the "From" and "To" currencies.
- **Glassmorphism UI:** A clean, visually striking, and responsive user interface styled with tailwind CSS.
- **Reusable Components:** A highly modular `InputBox` component keeps the React code clean and highly maintainable.

## 🚀 Tech Stack

- **Frontend Framework:** [React](https://react.dev/) powered by [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **API Data:** Currency API (by fawazahmed0)

## 🔗 API Reference

This project fetches its data from the free, open-source **Currency API** by Fawaz Ahmed, providing frequently updated exchange rates.

- **Base URL Endpoint:** `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`

## 📦 Installation & Setup

To get this project running locally on your machine, follow these simple steps:

1. **Clone the repository** (or download the files):

   ```bash
   git clone <your-repo-link>
   ```

2. **Navigate to the project directory:**

   ```bash
   cd currency_convertor
   ```

3. **Install dependencies:**

   ```bash
   npm install
   ```

4. **Start the development server:**

   ```bash
   npm run dev
   ```

5. **View the App:**
   Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

## 🛠️ Project Structure

```text
src/
├── components/
│   ├── InputBox.jsx      # Reusable form field component for currency inputs
│   └── index.js          # Main Component exporter
├── hooks/
│   └── useCurrencyInfo.js # Custom hook fetching the remote API exchange rates
├── App.jsx               # Main application component and state management
├── index.css             # Tailwind and global styles
└── main.jsx              # Application entry point
```
