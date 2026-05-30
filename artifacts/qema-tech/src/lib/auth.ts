export const getToken = () => localStorage.getItem('qema_admin_token');
export const setToken = (t: string) => localStorage.setItem('qema_admin_token', t);
export const clearToken = () => localStorage.removeItem('qema_admin_token');
export const isAuthenticated = () => !!getToken();