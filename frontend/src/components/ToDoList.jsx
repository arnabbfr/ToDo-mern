import axios from 'axios';

function TodoList({ todos, onToDoDeleted }) {
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/todos/${id}`);
    onToDoDeleted();
  };

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo._id}>
          <span>{todo.text}</span>
          <button onClick={() => handleDelete(todo._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;