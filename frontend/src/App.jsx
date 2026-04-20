import { useState, useEffect } from 'react';
import axios from 'axios';
import ToDoForm from './components/ToDoForm';
import ToDoList from './components/ToDoList';

function App() {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    const res = await axios.get('http://localhost:5000/api/todos');
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className='container'>
      <h1>Todo App</h1>
      <ToDoForm onToDoAdded={fetchTodos} />
      <ToDoList todos={todos} onToDoDeleted={fetchTodos} />
    </div>
  );
}

export default App;