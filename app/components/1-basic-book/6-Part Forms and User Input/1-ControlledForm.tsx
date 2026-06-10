'use client';

import React, { useState } from 'react';

function ControlledForm() {
  return (
    <>
      <form>
        <label>
          Name:
          <input type="text" name="name" />
        </label>
        <label>
          Email:
          <input type="email" name="email" />
        </label>
        <button type="submit">Submit</button>
      </form>
      <div>
        <p>Name: {}</p>
        <p>Email: {}</p>
      </div>
    </>
  );
}
export default ControlledForm;

// import React, { useState } from 'react';

// function ControlledForm() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//   });

//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   const handleChange = (event: any) => {
//     const { name, value } = event.target;
//     setFormData({...formData, [name]: value })
//   };

//   return (
//     <>
//       <form>
//         <label>
//           Name:
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//           />
//         </label>
//         <label>
//           Email:
//           <input type="email" name="email" value={formData.email} onChange={handleChange}/>
//         </label>
//         <button type="submit">Submit</button>
//       </form>
//       <div>
//         <p>Name: {formData.name}</p>
//         <p>Email: {formData.email}</p>
//       </div>
//     </>
//   );
// }
// export default ControlledForm;
