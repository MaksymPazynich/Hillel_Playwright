import { test, expect } from '@playwright/test';
import axios from 'axios';

axios.interceptors.request.use((config) => {
  console.log(`[API REQUEST] ${config.method?.toUpperCase()} ${config.url}`);
  return config;
});

test('Валідація JSONPlaceholder через Axios', async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');

  expect(response.status).toBe(200);
  expect(response.data.id).toBe(1);
});
