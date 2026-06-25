import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext.js';

const ThemeDisplay = () => {
const { theme, toggleTheme } = useContext(ThemeContext);

return React.createElement(
'div',
null,
React.createElement('h1', null, 'Current theme: ' + theme),
React.createElement(
'button',
{ onClick: toggleTheme },
'Switch Theme'
)
);
};

export default ThemeDisplay;