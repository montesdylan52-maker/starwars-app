import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com/comments';

export const getCommentsByCharacter = async (characterId) => {
  const { data } = await axios.get(BASE_URL, {
    params: { postId: characterId },
  });
  return data;
};

export const createComment = async (commentData) => {
  const { data } = await axios.post(BASE_URL, commentData);
  return data;
};

export const updateComment = async (id, commentData) => {
  const { data } = await axios.put(`${BASE_URL}/${id}`, commentData);
  return data;
};

export const deleteComment = async (id) => {
  await axios.delete(`${BASE_URL}/${id}`);
  return id;
};