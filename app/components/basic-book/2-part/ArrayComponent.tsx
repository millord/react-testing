import React from 'react';

type Item = {
  title: string;
  description: string;
};

const items: Item[] = [
  {
    title: 'First Item',
    description: 'This is the description for the first test item.',
  },
  {
    title: 'Second Item',
    description: 'This is the description for the second test item.',
  },
];

// Create a component and iterate on this list above

export default function ArrayComponent() {
  return (
    <>
      <h1>List</h1>
      <ul>
        {items.map((item) => (
          <li key={item.title}>{item.title}</li>
        ))}
      </ul>
    </>
  );
}
