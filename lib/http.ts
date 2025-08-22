import axios from 'axios';

export const api = axios.create({
  baseURL: '',
  withCredentials: true,
});

let isRefreshing = false;
let refreshWaiters: Array<() => void> = [];

function onRefreshed() {
  refreshWaiters.forEach((cb) => cb());
  refreshWaiters = [];
}

api.interceptors.response.use(
  (r) => r,
  async (error) => {
    const { response, config } = error || {};
    if (response?.status === 401 && !config.__isRetryRequest) {
      if (!isRefreshing) {
        isRefreshing = true;
        try {
          await api.post('/api/auth/refresh');
          onRefreshed();
        } catch {
          // ignore
        } finally {
          isRefreshing = false;
        }
      }
      await new Promise<void>((resolve) => refreshWaiters.push(resolve));
      config.__isRetryRequest = true;
      return api(config);
    }
    return Promise.reject(error);
  },
);