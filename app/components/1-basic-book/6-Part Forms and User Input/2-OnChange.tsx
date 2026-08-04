'use client';

import { useState } from 'react';

function TextInput() {
  const [] = useState('');

  return (
    <div>
      <input type="text" placeholder="Type something..." />
      <p>Current value: {''}</p>
    </div>
  );
}

export default TextInput;

// import React, { useState } from 'react';
// function TextInput() {
//   const [inputValue, setInputValue] = useState('');
//   const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setInputValue(event.target.value);
//   };
//   return (
//     <div>
//       <input
//         type="text"
//         value={inputValue}
//         onChange={handleChange}
//         placeholder="Type something..."
//       />
//       <p>Current value: {inputValue}</p>
//     </div>
//   );
// }

// export default TextInput;
