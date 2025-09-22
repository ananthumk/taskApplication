import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './component/Header'
import Sidebar from './component/Sidebar'
import Home from './component/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <div className='flex gap-3'>
      <Sidebar />
      <Home />
      </div>
    </>
  )
}

export default App
