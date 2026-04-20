import {useState} from 'react'
import axios from 'axios'

function ToDoForm({onToDoAdded}){
    const [text, setText] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!text) return;

        await axios.post('http://localhost:5000/api/todos', {text});
        setText('');
        onToDoAdded();  
    };
    return(
        <div className='input-row'>
            <input
                type="text"
                placeholder="Add your tasks here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button onClick={handleSubmit}>Add Todo</button>
        </div>
    );
    
}
export default ToDoForm;