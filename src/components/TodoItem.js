import React from 'react';
import styles from '../styles/TodoItem.module.css';

function TodoItem(props) {
  const task = props.task;

  return React.createElement(
    'li',
    { className: styles.box },
    React.createElement(
      'span',
      {
        className: task.completed ? styles.completed : ''
      },
      task.text
    ),
    React.createElement(
      'button',
      { onClick: () => props.onToggleCompleted(task.id) },
      task.completed ? 'Undo' : 'Completed'
    ),
    React.createElement(
      'button',
      { onClick: () => props.onRemoveTask(task.id) },
      'Remove'
    )
  );
}

export default TodoItem;