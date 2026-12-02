function TodoList({ todos = [] }) {
  return (
    <section className="todo-section">
      <h2>Todo List</h2>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={`todo-item ${todo.completed ? "is-completed" : ""}`}
          >
            <label className="todo-label">
              <input type="checkbox" checked={todo.completed} readOnly />
              <span className="todo-text">{todo.text}</span>
            </label>
          </li>
        ))}
      </ul>
      <button type="button" className="remove-btn">
        Remove Completed
      </button>
    </section>
  );
}

export default TodoList;