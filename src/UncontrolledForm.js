import React, { useRef, useState } from 'react';

function UncontrolledForm() {
const inputRef = useRef(null);
const [message, setMessage] = useState('');

const handleClick = () => {
const value = inputRef.current.value;

if (value.trim() === '') {
  setMessage('Nothing to display');
} else {
  setMessage(value);
}

};

return React.createElement(
'div',
{ style: { textAlign: 'center', marginTop: '30px' } },

React.createElement('h2', null, 'Uncontrolled Form'),

React.createElement('input', {
  ref: inputRef,
  type: 'text',
  placeholder: 'Type something...'
}),

React.createElement('br'),
React.createElement('br'),

React.createElement(
  'button',
  { onClick: handleClick },
  'Show Value'
),

React.createElement('p', null, message)

);
}

export default UncontrolledForm;