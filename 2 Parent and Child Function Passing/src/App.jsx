import React, { useCallback, useState } from 'react'

function ChildButton({handleClick}){
  return(
    <div>
      <h2>Child button component</h2>
      <button
        onClick={handleClick}>Click from child</button>
    </div>
  )
}


const App = () => {

  const[count, setCount]= useState(0)

  const handleClick = useCallback(()=>{
    console.log("Button clicked from child")
  },[])

  function handleIncreaseCount(){
    setCount((previous)=>previous+1)
    console.log("component rendered")
  }

  return (
    <div>
      <h1>Parent and Child Function Passing</h1>
      <h2>Count {count}</h2>
      <button
        onClick={handleIncreaseCount}>Increase Count</button>

        <ChildButton handleClick={handleClick}/>
    </div>
  )
}

export default App
