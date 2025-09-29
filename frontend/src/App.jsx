import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios';

function App() {
  const [value, setValue] = useState("")
  async function HandlerCreate()
  {
    const data = await axios.post('http://localhost:6500/create', {data:value});
    console.log('create',data)
  }
  async function HandlerDelete()
  {
    const data = await axios.post('http://localhost:6500/delete', {data:value});
    console.log('delete ',data)
  }
  return (
    <>
      <input type='text' onChange={(e)=>setValue(e.target.value)}/>
      <button onClick={()=>HandlerCreate()}>Create <i class="fa-solid fa-folder"></i></button>
      <button onClick={()=>HandlerDelete()}><i class="fa-solid fa-trash"></i></button>

    </>
  )
}

export default App
