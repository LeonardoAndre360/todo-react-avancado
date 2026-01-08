import React, { useContext, useMemo } from 'react';
import { TodoContext } from '../context/TodoContext';
import TodoItem from './TodoItem';

const TodoList = () => {
  const { todos } = useContext(TodoContext);

  const memoizedTodos = useMemo(() => {
    return todos.map((todo) => <TodoItem key={todo.id} todo={todo} />);
  }, [todos]);

  return (
    <ul>
      {memoizedTodos}
    </ul>
  );
};

export default React.memo(TodoList);