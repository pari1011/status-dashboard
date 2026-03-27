const BASE_URL = "http://localhost:8000/api"; 

export const getContainers = async (hostId) => {
  const res = await fetch(`${BASE_URL}/hosts/${hostId}/containers/`);
  return res.json();
};

export const startContainer = async (hostId, id) => {
  await fetch(`${BASE_URL}/hosts/${hostId}/containers/${id}/start/`, {
    method: "POST",
  });
};

export const stopContainer = async (hostId, id) => {
  await fetch(`${BASE_URL}/hosts/${hostId}/containers/${id}/stop/`, {
    method: "POST",
  });
};