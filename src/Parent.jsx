import React, { useState } from 'react';

function Display(props) {
return (
<h2>Number: {props.number}</h2>
);
}

function IncrementButton(props) {
return (
<button onClick={props.onIncrement}>
Increment
</button>
);
}

function Parent() {
const [number, setNumber] = useState(0);

const increaseNumber = () => {
setNumber(number + 1);
};

return (
<div>
<h1>Parent Component</h1>
<Display number={number} />
<IncrementButton onIncrement={increaseNumber} />
</div>
);
}

export default Parent;