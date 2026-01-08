import React, { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

const TodoItem = ({ todo }) => {
  const { toggleTodo, removeTodo } = useContext(TodoContext);

  return (
    <li style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
      {todo.text}
      <button onClick={() => toggleTodo(todo.id)}>Alterar</button>
      <button onClick={() => removeTodo(todo.id)}>Remover</button>
    </li>
  );
};

export default TodoItem;