import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { Routes } from './util/routes/Routes'

const App:React.FC = () => {
  return (
    <RouterProvider router={Routes}/>
  )
}

export default App