import React from 'react';

const Card: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => {
  return (
    <>
      <h2>{title}</h2>
      <div>{children}</div>
    </>
  );
};

export default function PracticeComponent() {
  return (
    <Card title="title">
      <div>This is children. Just text</div>
    </Card>
  );
}
