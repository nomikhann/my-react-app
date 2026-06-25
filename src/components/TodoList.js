import React from 'react';
import TodoItem from './TodoItem.js';

function TodoList(props) {
  return React.createElement(
    'ul',
    null,
    props.tasks.map((task) =>
      React.createElement(TodoItem, {
        key: task.id,
        task: task,
        onRemoveTask: props.onRemoveTask,
        onToggleCompleted: props.onToggleCompleted
      })
    )
  );
}

export default TodoList;