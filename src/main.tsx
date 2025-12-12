import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './pages/Root'
import MenuMain from './pages/MenuMain'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Newsletter from './pages/Newsletter'
import { Provider } from 'react-redux'
import store from './redux/store'



const routes = createBrowserRouter([
  {
    path :"/",
    element : <Root /> ,
    children :[{
      path : "" ,
      element : <Home/>
    },
    {
      path : "blog" ,
      element : <Blog/>
    },
    {
      path : "newsletter" ,
      element : <Newsletter/>
    }]
  },
  {
    path:'/MenuMain' ,
    element : <MenuMain/>
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
    <RouterProvider router={routes}/>
    </Provider>
  </StrictMode>,
)