import React from 'react';

const Message = (props) => {
const content = React.createElement(
'h1',
null,
`Welcome to learn React, ${props.name}!`
);

return content;
};

export default Message;
