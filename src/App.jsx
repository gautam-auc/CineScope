import React from 'react'
import './App.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import { AppLayout } from './components/UI/AppLayout'
import { About } from './components/pages/About'
import { Contact } from './components/pages/Contact'
import { Movies } from './components/pages/Movies'
import { MovieDetails } from './components/pages/MovieDetails'

export const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout/>,
      children: [
        { path: "/about", element: <About/>},
        { path: "/movies", element: <Movies/>},
        { path: "/movies/:id", element: <MovieDetails/> },
        { path: "/contact", element: <Contact/>},
      ]
    },
  ])

  // const router = createBrowserRouter(
  //   createRoutesFromElements(
  //     <Route>
  //       <Route path='/' element={<AppLayout/>}/>
  //       <Route path='/movies' element={<Movies/>}/>
  //     </Route>
  //   )
  // )
  return (
    <div className="app-container">
      <RouterProvider router={router}/>
    </div>
  )
}
