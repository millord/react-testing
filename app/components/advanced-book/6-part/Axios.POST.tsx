'use client';

import React, { useState } from 'react';
import axios from 'axios';

type Post = {
  userId?: number;
  id?: number;
  title: string;
  body: string;
  message?: string;
};

const url = 'https://jsonplaceholder.typicode.com/posts';

export default function FetchExampleAxiosPost() {
  const [data, setData] = useState<Post | null>(null);

  const handlePost = async () => {
    const response = await axios.post(url, {
      title: 'New Post',
      body: 'Content',
    });
    setData(response.data);
  };

  const handlePut = async () => {
    const urlDelete = 'https://jsonplaceholder.typicode.com/posts/1';
    const response = await axios.put(urlDelete, {
      title: 'Updated post',
      body: 'Updated content',
    });
    setData(response.data);
  };

  const handleDelete = async () => {
    const urlDelete = 'https://jsonplaceholder.typicode.com/posts/1';
    await axios.delete(urlDelete);
    setData(null);
  };

  return (
    <>
      <h1>Axios POST-PUT-DELELETE</h1>
      <div>
        <button onClick={handlePost}>Create Post</button>
        <button onClick={handlePut}>Update Post</button>
        <button onClick={handleDelete}>Delete Post</button>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    </>
  );
}
