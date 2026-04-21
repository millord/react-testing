'use client';

import React, { useEffect, useState } from 'react';

type Post = {
  userId?: number;
  id?: number;
  title: string;
  body: string;
  message?: string;
};

const url = new URL('https://jsonplaceholder.typicode.com/posts');

type HttpMethod = 'POST' | 'PUT' | 'GET' | 'DELETE';

type PostBody = Post | null;

const fetchRequest = async (
  url: URL,
  method: HttpMethod,
  body: PostBody = null
) => {
  try {
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : null,
    };
    const response = await fetch(url, options);
    if (!response.ok) throw new Error(`Http erro!, status ${response.status}`);
    return await response.json();
  } catch (error) {
    throw error;
  }
};

export default function FetchExamplePost() {
  const [data, setData] = useState<Post[]>([]);

  const handlePost = async () => {
    const data = await fetchRequest(url, 'POST', {
      title: 'New Post',
      body: 'Content',
    });
    setData(data);
  };

  const handlePut = async () => {
    const urlDelete = new URL('https://jsonplaceholder.typicode.com/posts/1');
    const data = await fetchRequest(urlDelete, 'PUT', {
      title: 'Updated post',
      body: 'Updated content',
    });
    setData(data);
  };

  const handleDelete = async () => {
    const urlDelete = new URL('https://jsonplaceholder.typicode.com/posts/1');
    await fetchRequest(urlDelete, 'DELETE');
    setData([]);
  };

  return (
    <>
      <h1>Fetching data</h1>
      <div>
        <button onClick={handlePost}>Create Post</button>
        <button onClick={handlePut}>Update Post</button>
        <button onClick={handleDelete}>Delete Post</button>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    </>
  );
}
