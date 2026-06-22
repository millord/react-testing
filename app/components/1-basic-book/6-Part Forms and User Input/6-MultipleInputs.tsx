'use client';


// import { useState } from 'react';
function MultiInputForm() {

  return (
    <form >
      <label>
        First Name:
        <input
          type="text"
          name="firstName"
        />
      </label>
      <br />
      <label>
        Last Name:
        <input
          type="text"
          name="lastName"
        />
      </label>
      <br />
      <label>
        Email:
        <input
          type="email"
          name="email"
        />
      </label>
      <br />
      <button type="submit">Submit</button>
    </form>
  );
}
export default MultiInputForm;







// import React, { useState } from 'react';
// function MultiInputForm() {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//   });
//   const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = event.target;
//     setFormData({
//       ...formData, // Spread the previous state
//       [name]: value, // Dynamically update the field
//     });
//   };
//   const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     console.log('Form Data:', formData);
//   };
//   return (
//     <form onSubmit={handleSubmit}>
//       <label>
//         First Name:
//         <input
//           type="text"
//           name="firstName"
//           value={formData.firstName}
//           onChange={handleChange}
//         />
//       </label>
//       <br />
//       <label>
//         Last Name:
//         <input
//           type="text"
//           name="lastName"
//           value={formData.lastName}
//           onChange={handleChange}
//         />
//       </label>
//       <br />
//       <label>
//         Email:
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//         />
//       </label>
//       <br />
//       <button type="submit">Submit</button>
//     </form>
//   );
// }
// export default MultiInputForm;
