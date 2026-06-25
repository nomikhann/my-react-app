import React, { useState } from 'react';

function AddTask(props) {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = () => {
    if (taskText.trim() !== '') {
      props.onAddTask(taskText);
      setTaskText('');
    }
  };

  return React.createElement(
    'div',
    null,
    React.createElement('input', {
      type: 'text',
      placeholder: 'Enter a task',
      value: taskText,
      onChange: (event) => setTaskText(event.target.value)
    }),
    React.createElement(
      'button',
      { onClick: handleSubmit },
      'Add Task'
    )
  );
}

export default AddTask;