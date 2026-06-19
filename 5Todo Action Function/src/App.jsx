import React, { useCallback, useState } from "react"

const App = () => {
  const [todoText, setTodoText] = useState("")
  const [todos, setTodos] = useState([])

  const addTodo = useCallback(() => {
    if (todoText.trim() === "") {
      return
    }

    const newTodo = {
      id: crypto.randomUUID(),
      text: todoText,
    }

    setTodos((previousTodos) => [...previousTodos, newTodo])
    setTodoText("")
  }, [todoText])

  const deleteTodo = useCallback((id) => {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    )
  }, [])

  return (
    <div>
      <h1>useCallback Exercise 5: Todo Action Function</h1>

      <input
        type="text"
        value={todoText}
        onChange={(event) => setTodoText(event.target.value)}
        placeholder="Enter todo"
      />

      <button onClick={addTodo}>Add Todo</button>

      <h2>Todo List</h2>

      {todos.length === 0 ? (
        <p>No todos yet.</p>
      ) : (
        todos.map((todo) => (
          <div key={todo.id}>
            <p>{todo.text}</p>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  )
}

export default App