import { useState } from 'react'
import History from './components/History'
import Login from './components/Login'
import './App.css'
import Register from './components/Register'
import Favorites from './components/Favorites'
import Books from './components/Books'

function App() {

  return (
    <>

    <Register />
    <Favorites />
    <History />
    <Books />
    <Login />
    

    </>
  )
}

export default App
