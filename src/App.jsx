
import { useState } from 'react'
import './App.css'
import Baner from './componant/Baner/Baner'
import Footer from './componant/Footer/Footer'
import Navbar from './componant/Navbar/Navbar'

function App() {
  const [toggleStatus, setToggleStatus] = useState("btn")
  console.log(toggleStatus);
  
  

  return (
    <>
    <Navbar></Navbar>
    <Baner></Baner>
        

      <div className='text-right max-w-[1600px] mx-auto p-5 '>
          <button onClick={() => setToggleStatus("All")} className='bg-green-400 text-purple-50 hover:bg-pink-400 rounded-l-xl px-4 py-3 font-semibold text-lg'>All</button>
          <button onClick={() => setToggleStatus("Pending")} className='bg-green-400 text-purple-50  hover:bg-pink-400 cursor-pointer px-4 py-3 font-semibold text-lg'>Pending</button>
          <button onClick={() => setToggleStatus("Submitted")} className='bg-green-400 text-purple-50  hover:bg-pink-400 cursor-pointer px-4 py-3 font-semibold text-lg'>Submitted</button>
          <button onClick={() => setToggleStatus("Reviewed")} className='bg-green-400 text-purple-50  hover:bg-pink-400 cursor-pointer rounded-r-xl px-4 py-3 font-semibold text-lg'>Reviewed</button>
        </div>
      
    
  
        <Footer></Footer>
    </>
  )
}

export default App
