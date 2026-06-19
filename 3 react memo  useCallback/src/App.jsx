import React, { memo, useCallback, useState } from "react"

const ChildButton = memo(function ChildButton({ handleClick }) {
  console.log("ChildButton rendered")

  return (
    <div>
      <h2>Child Button Component</h2>
      <button onClick={handleClick}>Click from Child</button>
    </div>
  )
})

const App = () => {
  const [count, setCount] = useState(0)

  console.log("App rendered")

  function handleIncreaseCount() {
    setCount((previousCount) => previousCount + 1)
  }

  const handleClick = useCallback(() => {
    console.log("Button clicked from child")
  }, [])

  return (
    <div>
      <h1>useCallback Exercise 3</h1>

      <h2>Count: {count}</h2>

      <button onClick={handleIncreaseCount}>Increase Count</button>

      <ChildButton handleClick={handleClick} />
    </div>
  )
}

export default App