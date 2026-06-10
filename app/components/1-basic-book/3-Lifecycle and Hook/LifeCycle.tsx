'use client';

import React, { useState, useEffect } from 'react';

export default function LifeCycle() {
  const [count, setCount] = useState<number>(0);

  // on mount

  // on update

  //  unmounting

  return (
    <>
      <h1>LifeCycle</h1>
      <button onClick={() => setCount(count + 1)}>Increment +</button>
      <button onClick={() => setCount(count - 1)}>Decrement - </button>
      <div className="text-lg">{count}</div>
    </>
  );
}

// import React, { useState, useEffect } from 'react';

// export default function LifeCycle() {
//   const [count, setCount] = useState<number>(0);

// on mount
// useEffect(() => {
// console.log("mount cycle")
// }, [])

// on update
// useEffect(() => {
//  console.log("updating")
// }, [count])

// unmounting
// useEffect(() => {
//   const timer = setInterval(() => {
//     console.log('Timer running');
//   }, 1000);

//  return () => {
//   clearInterval(timer)
//   console.log('timer stopped')
//  }

// }, []);

//   return (
//     <>
//       <h1>LifeCycle</h1>
//       <button onClick={() => setCount(count + 1)}>Increment +</button>
//       <button onClick={() => setCount(count - 1)}>Decrement - </button>
//       <div className="text-lg">{count}</div>
//     </>
//   );
// }
