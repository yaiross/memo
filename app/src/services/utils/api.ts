import * as Config from 'utils/config';
import * as Status from 'services/utils/status-codes';
import axios, { AxiosInstance, AxiosResponse } from 'axios';

axios.defaults.withCredentials = true;

export const API: AxiosInstance = axios.create({
  baseURL: Config.BASE_URL,
  withCredentials: true,
  timeout: 300000
});

API.interceptors.request.use((config) => {
  const mi: string | null = localStorage.getItem('mi');
  if (mi) {
    config.headers['Authorization'] = `Bearer ${mi}`;
  }
  return config;
});

API.interceptors.response.use(
  (response: AxiosResponse<any, any>) => {
    return response.data;
  }),
  (error: any) => {
    const response = error.response;
    if (response.status === Status.HTTP_401_UNAUTHORIZED) {
      sessionStorage.setItem('redirect', window.location.href);
      window.location.href = '/';
    }
  };

export const APIForm: AxiosInstance = axios.create({
  baseURL: Config.BASE_URL,
  withCredentials: true,
  timeout: 300000,
  headers: { "Content-Type": "multipart/form-data" }
});

APIForm.interceptors.request.use((config) => {
  const mi: string | null = localStorage.getItem('mi');
  if (mi) {
    config.headers['Authorization'] = `Bearer ${mi}`;
  }
  return config;
});

APIForm.interceptors.response.use(
  (response: AxiosResponse<any, any>) => {
    return response.data;
  }),
  (error: any) => {
    const response = error.response;
    if (response.status === Status.HTTP_401_UNAUTHORIZED) {
      sessionStorage.setItem('redirect', window.location.href);
      window.location.href = '/';
    }
  };