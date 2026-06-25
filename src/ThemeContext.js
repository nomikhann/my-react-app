import React, { createContext, useState } from 'react';

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
const [theme, setTheme] = useState('light');

const toggleTheme = () => {
setTheme((currentTheme) =>
currentTheme === 'light' ? 'dark' : 'light'
);
};

return React.createElement(
ThemeContext.Provider,
{ value: { theme, toggleTheme } },
children
);
};

export { ThemeContext, ThemeProvider };