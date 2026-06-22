'use client';

// 1- Accessing Input Values
//import { useRef } from 'react';
// function UncontrolledForm() {

//   return (
//     <form >
//       <label>
//         Name:
//         <input type="text" />
//       </label>
//       <button type="submit">Submit</button>
//     </form>
//   );
// }
// export default UncontrolledForm;

// Accessing Input Values
// import React, { useRef } from 'react';
// function UncontrolledForm() {
//   const nameRef = useRef<HTMLInputElement | null>(null);
//   const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     if (nameRef.current) {
//       console.log('Name:', nameRef.current.value); // Access input value via ref;
//     }
//   };
//   return (
//     <form onSubmit={handleSubmit}>
//       <label>
//         Name:
//         <input type="text" ref={nameRef} />
//       </label>
//       <button type="submit">Submit</button>
//     </form>
//   );
// }
// export default UncontrolledForm;

// 2-  Focusing an Input Field
// import { useRef } from 'react';
// function FocusInput() {
//   return (
//     <div>
//       <input type="text" placeholder="Focus me!" />
//       <button>Focus Input</button>
//     </div>
//   );
// }
// export default FocusInput;

// Focusing an Input Field
//  import React, { useRef } from 'react';
// function FocusInput() {
//   const inputRef = useRef<HTMLInputElement | null>(null);
//   const focusInput = () => {
//     if(inputRef.current)
//     inputRef.current.focus(); // Focus the input field
//   };
//   return (
//     <div>
//       <input type="text" ref={inputRef} placeholder="Focus me!" />
//       <button onClick={focusInput}>Focus Input</button>
//     </div>
//   );
// }
// export default FocusInput;

// 3-  Managing File Inputs
//import { useRef } from 'react';

// function FileInput() {

//   return (
//     <div>
//       <input type="file" />
//       <button >Upload File</button>
//     </div>
//   );
// }
// export default FileInput;

// Managing File Inputs
// import { useRef } from 'react';

// function FileInput() {
//   const fileInputRef = useRef<HTMLInputElement | null>(null);
//   const handleFileUpload = () => {
//     let file;
//     if(fileInputRef.current?.files)
//     file = fileInputRef.current.files[0];
//     console.log('Selected file:', file);
//   };
//   return (
//     <div>
//       <input type="file" ref={fileInputRef} />
//       <button onClick={handleFileUpload}>Upload File</button>
//     </div>
//   );
// }
// export default FileInput;
