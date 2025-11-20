import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import MyForm from './components/MyForm'

function App() {


  return (
    <>
      <header className='bg-body-tertiary mb-3'>
        <Navbar />
      </header>
      <MyForm />
    </>
  )
}

export default App
