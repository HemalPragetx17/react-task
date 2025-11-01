# React Task (Vite + TypeScript + Tailwind + Redux Toolkit)

This is a small scaffold for the interview task. It demonstrates:

- Vite + React + TypeScript
- Tailwind CSS
- Routing with react-router-dom using createBrowserRouter
- Lazy-loaded routes and a ProtectedRoute wrapper
- Redux Toolkit with createAsyncThunk (thunk) for API calls (jsonplaceholder)

How to run

1. Install deps:

```powershell
npm install
```

2. Run dev server:

```powershell
npm run dev
```

3. Open http://localhost:5173

Notes

- Login is a simple client-side toggle (no real auth). After logging in you can access protected routes.
- Users page fetches data from https://jsonplaceholder.typicode.com/users
