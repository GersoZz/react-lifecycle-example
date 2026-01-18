import { useState } from 'react'
import './App.css'
import Lifecycle from './components/Lifecycle'

function App() {
  const [show, setShow] = useState(true)

  return (
    <>
      <h1>Component Lifecycle</h1>
      <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <Lifecycle />}
    </>
  )
}

export default App
