'use client';

import { useState } from 'react';

function DropdownExample() {
  const [] = useState('');

  return (
    <div>
      <label>
        Choose a fruit:
        <select>
          <option value="">--Select--</option>
          <option value="apple">Apple</option>
          <option value="banana">Banana</option>
          <option value="cherry">Cherry</option>
        </select>
      </label>
      <p>Selected: {''}</p>
    </div>
  );
}
export default DropdownExample;

// import { useState } from "react";

// function DropdownExample() {
//   const [selectedOption, setSelectedOption] = useState('');
//   const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
//     setSelectedOption(event.target.value);
//   };
//   return (
//     <div>
//       <label>
//         Choose a fruit:
//         <select value={selectedOption} onChange={handleChange}>
//           <option value="">--Select--</option>
//           <option value="apple">Apple</option>
//           <option value="banana">Banana</option>
//           <option value="cherry">Cherry</option>
//         </select>
//       </label>
//       <p>Selected: {selectedOption}</p>
//     </div>
//   );
// }
// export default DropdownExample;
