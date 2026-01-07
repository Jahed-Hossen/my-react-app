import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Users from './users'
import Friends from './friends'

function App() {
  // const [count,setCousnt]=useState(0)
  // function IncrisehandleClick(){
  //      const newcount=count+1; 
  //      setCousnt(newcount);
  // }

  // function decriceHanldeClick(){
  //   const newcount =count-1;
  //   setCousnt(newcount);
  // }
 
  return (
    <>
    
    <Friends></Friends>
      {/* <h1>count: {count}</h1>
        <button onClick={IncrisehandleClick}>Incrise Button </button>
        <button onClick={decriceHanldeClick   }>Decrise Button </button> */}
    </>
  ) 
}

export default App
