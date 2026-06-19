import React, { useCallback, useState } from 'react'

const App = () => {

  const[count, setCount] = useState(0)

  function handleIncreaseCount(){
    setCount((previouscount)=>previouscount+1)
  }

  const sayHello = useCallback(()=>{
    console.log("Hello Nissan")
  },[])

  return (
    <div>
      <h1>useCallBack exercise 1</h1>
      <h2>count : {count}</h2>

      <button
        onClick={handleIncreaseCount}>Increase count</button>

      <button
      onClick={sayHello}>Say Hello</button>
    </div>
  )
}

export default App
