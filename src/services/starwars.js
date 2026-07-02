import axios from 'axios';

const BASE_URL = process.env.REACT_APP_BASE_URL;

export const getCharacters = async () => {
  const { data } = await axios.get(`${BASE_URL}/people`);
  return data;
};