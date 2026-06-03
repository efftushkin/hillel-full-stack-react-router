# Coffee Recipe Browser ☕🧊

A modern React application for browsing coffee recipes, built with React Router and Vite. Explore delicious hot and iced coffee recipes with detailed ingredients and descriptions.

## 🚀 Features

- **Two Coffee Categories**: Browse hot coffee ☕ and iced coffee 🧊 recipes
- **Modern Routing**: Built with React Router v6 using `createBrowserRouter` and `RouterProvider`
- **Dynamic Navigation**: Sidebar with active state highlighting using `NavLink`
- **Auto-Selection**: Automatically displays the first recipe when selecting a category
- **Responsive Design**: Fully responsive layout with light/dark mode support
- **Real-time Data**: Fetches recipes from [Sample APIs - Coffee](https://sampleapis.com/api-list/coffee)

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hillel-full-stack-react-router
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in terminal)

## 📁 Project Structure

```
src/
├── components/
│   ├── Home.jsx           # Landing page with coffee type selection
│   ├── CoffeeLayout.jsx   # Main layout with data fetching
│   ├── CoffeeList.jsx     # Sidebar with drink thumbnails
│   └── CoffeeRecipe.jsx   # Detailed recipe view
├── App.jsx                # Router configuration
├── App.css                # Component styles
├── index.css              # Global styles and CSS variables
└── main.jsx               # Application entry point
```

## 🗺️ Routes

- `/` - Home page (choose hot or iced coffee)
- `/coffee/hot` - Hot coffee recipes (auto-redirects to first recipe)
- `/coffee/hot/:id` - Specific hot coffee recipe
- `/coffee/iced` - Iced coffee recipes (auto-redirects to first recipe)
- `/coffee/iced/:id` - Specific iced coffee recipe

## 🎨 Key Technologies

- **React 19.2.6** - UI library
- **React Router DOM** - Client-side routing
- **Vite 8.0.12** - Build tool and dev server
- **ESLint** - Code linting

## 💡 React Router Concepts Demonstrated

### 1. Modern Router Setup
Uses the recommended object-based routing configuration with `createBrowserRouter`:

```javascript
const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/coffee/:type',
    element: <CoffeeLayout />,
    children: [
      {
        path: ':id?',
        element: <CoffeeRecipe />,
      },
    ],
  },
]);
```

### 2. Dynamic Routes
- `:type` parameter captures "hot" or "iced"
- `:id?` optional parameter for specific recipe selection

### 3. Nested Routes
- `CoffeeLayout` serves as parent route
- `CoffeeRecipe` renders inside `<Outlet />` component

### 4. Navigation Components
- **`<Link>`** - Standard navigation (Home button)
- **`<NavLink>`** - Navigation with active state styling (drink list)
- **`<Navigate>`** - Programmatic redirection (auto-select first recipe)

### 5. Router Hooks
- **`useParams()`** - Access route parameters (type, id)
- **`useOutletContext()`** - Share data between parent and child routes

## 📊 API Integration

The app fetches data from:
- Hot Coffee: `https://api.sampleapis.com/coffee/hot`
- Iced Coffee: `https://api.sampleapis.com/coffee/iced`

Each recipe includes:
- `id` - Unique identifier
- `title` - Recipe name
- `description` - Recipe description
- `image` - Recipe photo URL
- `ingredients` - Array of ingredient strings

## 🎨 Styling Features

- CSS custom properties (variables) for theming
- Automatic light/dark mode support via `prefers-color-scheme`
- Responsive grid layout for sidebar + detail view
- Smooth transitions and hover effects
- Modern card-based UI design

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📚 Learning Objectives

This project demonstrates:
1. React Router v6 modern patterns
2. Dynamic and nested routing
3. API integration with loading/error states
4. Component composition with context sharing
5. Responsive CSS with CSS variables
6. Modern React with functional components and hooks

## 🌟 Future Enhancements

- Search functionality
- Favorites/bookmarking
- Filter by ingredients
- Recipe ratings and reviews
- Share recipe links

## 📝 License

MIT

## 👨‍💻 Author

Built as part of Hillel Full Stack React course
