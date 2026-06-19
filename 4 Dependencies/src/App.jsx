import React, { useCallback, useState } from "react"

const App = () => {
  const [count, setCount] = useState(0)

  function increaseCount() {
    setCount((previousCount) => previousCount + 1)
  }

  const showCount = useCallback(() => {
    console.log("Current count is:", count)
  }, [count])

  return (
    <div>
      <h1>useCallback Exercise 4: Dependencies</h1>

      <h2>Count: {count}</h2>

      <button onClick={increaseCount}>Increase Count</button>

      <button onClick={showCount}>Show Count</button>
    </div>
  )
}

export default App