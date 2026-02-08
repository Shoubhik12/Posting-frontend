import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider ,createBrowserRouter } from 'react-router-dom'
import Details from './pages/Details.jsx'
import Post from './pages/Post.jsx'

const router = createBrowserRouter([{
  path:"/",
  element:<App />
},{
  path:"/details/:id",
  element:<Details />
},{
  path:"/post",
  element:<Post />
}])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}  />
  </StrictMode>,
)
