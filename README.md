# Stock Tracker (StockTraderPro)

A stock tracking web application that allows users to search for stocks, view real-time price data, track their portfolio value, and manage a watchlist.

The app connects to the Twelve Data stock API to retrieve live market data and uses localStorage to store portfolio and watchlist information.

## Features

- Search for stocks by symbol (ex: AAPL, MSFT, GOOGL)
- View real-time stock price and market data
- Track how many shares you own
- Calculate total portfolio value
- Add and remove stocks from a watchlist
- Data persistence using localStorage
- Responsive design for desktop and mobile

## Tech Stack

Frontend: HTML, CSS, JavaScript  
API: Twelve Data API  
Storage: Browser localStorage  
Deployment: GitHub Pages

## Live Demo

https://nachar99.github.io/Major-Project-2-StockTraderPro/

## Setup Instructions

To run this project locally, you will need a free API key from Twelve Data.

1. Go to https://twelvedata.com/
2. Create a free account and generate an API key
3. Open the project files
4. Add your API key inside the JavaScript file where the API request is made.

Example:

```javascript
const API_KEY = "YOUR_API_KEY_HERE";
```

5. Open `index.html` in your browser.

## Purpose

This project was built to practice working with external APIs, asynchronous JavaScript (fetch/async-await), DOM manipulation, and localStorage while building a responsive web application.
