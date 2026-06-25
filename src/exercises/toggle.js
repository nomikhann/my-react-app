import React, { useState } from 'react';

const ToggleButton = () => {
const [isOn, setIsOn] = useState(false);

const handleClick = () => {
setIsOn(!isOn);
};

return React.createElement(
'button',
{ onClick: handleClick },
isOn ? 'ON' : 'OFF'
);
};

export default ToggleButton;
