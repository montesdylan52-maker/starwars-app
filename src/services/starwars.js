import axios from 'axios';

const BASE_URL = process.env.REACT_APP_BASE_URL;

export const getCharacters = async (page = 1) => {
  const { data } = await axios.get(`${BASE_URL}/people?page=${page}&limit=10`);
  return data;
};

export const getCharacterById = async (id) => {
  const { data } = await axios.get(`${BASE_URL}/people/${id}`);
  return data;
};

export const getPlanets = async (page = 1) => {
  const { data } = await axios.get(`${BASE_URL}/planets?page=${page}&limit=10`);
  return data;
};

export const getStarships = async (page = 1) => {
  const { data } = await axios.get(`${BASE_URL}/starships?page=${page}&limit=10`);
  return data;
};