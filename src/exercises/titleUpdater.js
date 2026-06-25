import React, { useState, useEffect } from 'react';

const TitleUpdater = () => {
const [count, setCount] = useState(0);

useEffect(() => {
const interval = setInterval(() => {
setCount((prevCount) => prevCount + 1);
}, 1000);

return () => {
  clearInterval(interval);
};

}, []);

useEffect(() => {
document.title = 'Counter: ' + count;
}, [count]);

return React.createElement(
'h1',
null,
'Counter value: ' + count
);
};

export default TitleUpdater;