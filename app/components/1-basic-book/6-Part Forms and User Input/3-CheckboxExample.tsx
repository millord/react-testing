'use client';

import { useState } from 'react';

function CheckboxExample() {
  const [] = useState(false);

  return (
    <div>
      <label>
        <input type="checkbox" />I agree to the terms and conditions
      </label>
      <p>{''}</p>
    </div>
  );
}
export default CheckboxExample;

// import { useState } from 'react';

// function CheckboxExample() {
//   const [isChecked, setIsChecked] = useState(false);
//   const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setIsChecked(event.target.checked);
//   };
//   return (
//     <div>
//       <label>
//         <input type="checkbox" checked={isChecked} onChange={handleChange} />I
//         agree to the terms and conditions
//       </label>
//       <p>{isChecked ? 'Checked' : 'Unchecked'}</p>
//     </div>
//   );
// }
// export default CheckboxExample;
