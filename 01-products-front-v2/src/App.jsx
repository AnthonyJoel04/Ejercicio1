import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Card } from '../components/card'
import { useEffect } from 'react'


function App() {
  useEffect(() => {
    fetch('http://localhost:3000/products')
      .then(response => response.json())
      .then(data => console.log(data))
  }, [])

  return (
    <>
      <h1>Productos</h1>
      <Card />
    </>
  )
}

export default App
