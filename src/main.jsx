import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Root from './component/Root.jsx'
import Navli from './component/HaderBav/Nav.jsx'
import Home from './component/Home/Home.jsx'
import Booklish from './component/BookLis/Booklish.jsx'
import Chart from './component/Chart/Chart.jsx'
import ViewDEtaile from './component/ViewDetaile/ViewDEtaile.jsx'





const router = createBrowserRouter([

  {
    path: '/',
    Component: Root,
    children: [
      {
        index: true,
        loader: () => fetch('/booksData.json'),
        Component: Home,
      },

      {
        path: 'booklist',
        loader: () => fetch('/booksData.json'),

        Component: Booklish
      },
      {
        path: 'chart',
        loader: () => fetch('/booksData.json'),
        Component: Chart
      },
      {
        path: "books/:bookId",
        loader: async ({ params }) => {
          const res = await fetch('/booksData.json');
          const books = await res.json();

          const bookId = Number(params.bookId);
          return books.find(book => book.bookId === bookId);
        },
        Component: ViewDEtaile
      },


    ]
  },
  {
    path: "app",
    Component: App
  }


])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
