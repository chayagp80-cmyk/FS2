# DeepaVastra - E-Commerce App

A modern e-commerce application built with React, featuring product browsing, cart management, checkout, and user authentication.

## Features

- **Product Catalog**: Browse products fetched from Fake Store API
- **Shopping Cart**: Add/remove items, view cart summary
- **Checkout**: Complete purchase flow with order details
- **User Authentication**: Combined login/register page with tabbed interface
- **Responsive Design**: Built with Tailwind CSS and shadcn/ui components
- **Custom UI Elements**: Animated ShineBorder component for enhanced visuals

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, shadcn/ui
- **Backend**: Node.js with Express (minimal demo server)
- **Routing**: React Router
- **State Management**: React hooks (useState)
- **API**: Axios for HTTP requests
- **Data Persistence**: LocalStorage for demo purposes

## Project Structure

```
FS2/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/ui/  # shadcn/ui components
│   │   ├── pages/          # Page components
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
└── server/                 # Node.js backend
    ├── server.js
    └── models/
```

## Setup and Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Frontend Setup

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5178`

### Backend Setup (Optional)

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies (if any):
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   node server.js
   ```

   The server will run on `http://localhost:3000`

## Usage

1. **Home Page**: Browse products and add to cart
2. **Cart**: View and manage cart items
3. **Checkout**: Complete purchase
4. **Authentication**: Use the /auth page for login/register
5. **Order Details**: View order information after checkout

## Authentication

- Login and register are combined in a single page with tabs
- Demo authentication saves user data to localStorage
- Login tab has a custom background image
- Register tab has a different background image

## Customization

- **Branding**: Update app name in `client/index.html` and `client/package.json`
- **Styling**: Modify Tailwind classes in components
- **Components**: Add new shadcn/ui components via `npx shadcn-ui@latest add [component]`
- **Background Images**: Update URLs in `client/src/pages/Auth.jsx`

## Troubleshooting

### Common Issues

1. **PostCSS Error**: Ensure `client/postcss.config.js` uses ES module syntax
2. **Missing Components**: Run `npx shadcn-ui@latest add [component]` to add missing UI components
3. **Build Errors**: Check for syntax errors in JSX files
4. **Image Loading**: Ensure background image URLs are accessible

### Development Tips

- Use `npm run build` to create a production build
- Enable Tailwind's JIT mode in `tailwind.config.js` for faster builds
- Use React DevTools for debugging component state

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes. Please respect copyright and licensing for any assets used.