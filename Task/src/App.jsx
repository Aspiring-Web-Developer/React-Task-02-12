import { useState } from 'react'
import './App.css'
import Normel from './Normel'
import Role from './Role'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Normel/> */}
      <Role/>
    </>
  )
}

export default App
