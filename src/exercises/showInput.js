import React, { useState } from 'react';

function NameForm() {
const [name, setName] = useState('');

const showName = () => {
alert(`Your name is: ${name}`);
};

return React.createElement(
'div',
null,
React.createElement('input', {
type: 'text',
placeholder: 'Enter your name',
value: name,
onChange: (event) => setName(event.target.value)
}),
React.createElement(
'button',
{ onClick: showName },
'Show Name'
)
);
}

export default NameForm;
