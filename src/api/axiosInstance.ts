import axios from 'axios';

const BASE_URL = 'https://www.googleapis.com';

export const createAxiosInstance = (token: string | null) => {
  const instance = axios.create({
    baseURL: BASE_URL,
    headers: {
      Authorization: token ? `Bearer ${token}` : '',
    },
  });

  return instance;
};