'use client';

import React, { useEffect, useState } from 'react';

export default function LifeCycle() {
  const [count, setCount] = useState<number>(0);

  // on mount
  useEffect(() => {
    console.log('only once ');
  }, []);

  // on update
  useEffect(() => {
    console.log('when variable updates ');
  }, [count]);

  return (
    <>
      <h1>LifeCycle</h1>
      <button onClick={() => setCount(count + 1)}>Increment +</button>
      <button onClick={() => setCount(count - 1)}>Decrement - </button>
      <div className="text-lg">{count}</div>
    </>
  );
}
