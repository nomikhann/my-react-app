import React, { useState } from 'react';

function LoginForm() {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [message, setMessage] = useState('');

const handleSubmit = (event) => {
event.preventDefault();

if (!email.includes('@')) {
  setMessage('Invalid email. Email must contain @ symbol.');
} else if (password.length < 6) {
  setMessage('Password must be at least 6 characters long.');
} else {
  setMessage('Login successful!');
}

};

return React.createElement(
'div',
{ style: { maxWidth: '300px', margin: '30px auto' } },
React.createElement('h2', null, 'Login Form'),

React.createElement(
  'form',
  { onSubmit: handleSubmit },

  React.createElement('label', null, 'Email:'),
  React.createElement('br'),
  React.createElement('input', {
    type: 'email',
    value: email,
    onChange: (event) => setEmail(event.target.value),
    placeholder: 'Enter your email'
  }),

  React.createElement('br'),
  React.createElement('br'),

  React.createElement('label', null, 'Password:'),
  React.createElement('br'),
  React.createElement('input', {
    type: 'password',
    value: password,
    onChange: (event) => setPassword(event.target.value),
    placeholder: 'Enter your password'
  }),

  React.createElement('br'),
  React.createElement('br'),

  React.createElement(
    'button',
    { type: 'submit' },
    'Login'
  )
),

React.createElement('p', null, message)

);
}

export default LoginForm;