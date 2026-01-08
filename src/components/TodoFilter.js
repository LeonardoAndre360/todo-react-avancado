import React, { useContext } from 'react';
import { TodoContext } from '../context/TodoContext';

const TodoFilter = () => {
  const { setFilter } = useContext(TodoContext);

  return (
    <div>
      <button onClick={() => setFilter('all')}>Todos</button>
      <button onClick={() => setFilter('completed')}>Completo</button>
      <button onClick={() => setFilter('pending')}>Pendente</button>
    </div>
  );
};

export default TodoFilter;