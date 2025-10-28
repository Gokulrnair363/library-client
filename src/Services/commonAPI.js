import axios from 'axios';

export const commonAPI = async (method, url, reqBody, reqHeader = {}) => {
  try {
    const token = localStorage.getItem('token');

    const config = {
      method,
      url,
      data: reqBody,
      headers: {
        ...reqHeader,
        ...(token && { Authorization: `Bearer ${token}` })
      }
    };

    const result = await axios(config);
    return result;
  } catch (err) {
    throw err;
  }
};
