# ShopLite

A small online store built with React. Browse products, open a product page and keep a shopping cart.

**Live demo:** https://shop-lite-gamma.vercel.app

![ShopLite screenshot](screenshot.png)

## Features

- Product grid from the DummyJSON API, with loading and error states
- Product page with its own URL (`/product/:id`)
- Shopping cart shared across pages with React Context
- Change quantity, remove items, line totals and grand total
- Cart count in the navigation bar
- Cart saved in localStorage
- Responsive grid

## Tech stack

React, Vite, React Router, Context API, CSS

## Run it

npm install
npm run dev

## What I learned

- Routing with `Routes`, `Link` and `useParams`
- Sharing state with `createContext` and `useContext`
- Persisting state with `localStorage`
