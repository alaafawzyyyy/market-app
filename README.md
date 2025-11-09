# Market App

Market App is a simple shopping cart web application built with React, TypeScript, and Vite.
It demonstrates how to manage complex state using the useReducer hook with TypeScript for better structure and safety.

## Features

- Display a list of available products
- Add and remove products from the cart
- Increase and decrease product quantities
- Centralized state management with useReducer
- Fully typed with TypeScript
- Fast development environment using Vite

## Technologies Used

- React (functional components + hooks)
- TypeScript
- Vite
- CSS

## screenshots

![market home page](./src/assets/app1.png)

![adding to cart](./src/assets/app2.png)

## Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/alaafawzyyyy/market-app.git
   ```
2. Navigate to project directory
   ```bash
   cd market-app
   ```
3. Install dependencies
   ```bash
   npm install
   ```
4. Start development server
   ```bash
   npm run dev
   ```

## Project structure

````bash
## 📁 Project Structure

```bash

src/
├── assets/
├── components/
│   ├── Cart/
│   │   ├── index.tsx
│   │   └── style.css
│   │
│   ├── CartItem/
│   │   ├── index.tsx
│   │   └── style.css
│   │
│   ├── Item/
│   │   ├── index.tsx
│   │   └── style.css
│   │
│   └── Product/
│       ├── index.tsx
│       └── style.css
│
├── reducers/
│   ├── index.tsx
│   └── product.tsx
│
├── App.tsx
├── index.css
├── main.tsx
└── types.tsx


````

## Contact

Created by Alaa Fawzy
Feel free to connect via [GitHub](https://github.com/alaafawzyyyy)
for questions or suggestions.
