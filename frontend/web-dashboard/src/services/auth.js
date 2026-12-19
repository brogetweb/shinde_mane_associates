
export const isAuthenticated = () => {
  return Boolean(localStorage.getItem('adminToken'));
};

export const logoutAdmin = () => {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
  window.location.href = '/login';
};

export const saveAdminSession = (data) => {
  // Adjust these fields to match your login API response.
  const token = data.access_token || data.accessToken || data.token;

  if (!token) {
    throw new Error('Login response did not contain an access token');
  }

  localStorage.setItem('adminToken', token);

  const user = data.user || data.admin || {};
  localStorage.setItem('adminUser', JSON.stringify(user));
};
