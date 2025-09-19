import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import MainLayout from './views/MainLayout';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Cart from './views/Cart';
function App() {
  
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
    },
    {
      path: '/cart',
      element: <Cart />
    }
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
