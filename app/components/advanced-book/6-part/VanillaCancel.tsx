'use client';

import React, { useEffect, useState } from 'react';

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const URL = 'https://jsonplaceholder.typicode.com/posts';

export default function FetchVanilla() {
  const [data, setData] = useState<Post[]>([]);
  const [error, setError] = useState<null | Error>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    const fetchPost = async () => {
      try {
        const response = await fetch(URL, { signal });
        if (!response.ok) throw new Error('Http Error');
        const result = await response.json();
        setData(result);
        setLoading(false);
      } catch (error) {
        if (error instanceof Error) {
          setError(error);
        }
        setLoading(false);
      }
    };
    fetchPost();
    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <>
        <h1>Loading...</h1>
      </>
    );
  }

  if (error) {
    return (
      <>
        <h1>Error</h1>
      </>
    );
  }

  return (
    <>
      <h1>Fetching data</h1>
      <ul>
        {data.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </>
  );
}
