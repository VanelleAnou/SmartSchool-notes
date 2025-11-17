const API_URL = "http://127.0.0.1:8000/api";

export const getClasses = async () => {
  const res = await fetch(`${API_URL}/classes/`);
  return res.json();
};

export const getMatieres = async (classeId) => {
  const res = await fetch(`${API_URL}/matieres/?classe=${classeId}`);
  return res.json();
};

export const getEleves = async (classeId) => {
  const res = await fetch(`${API_URL}/eleves/?classe=${classeId}`);
  return res.json();
};

export const postNotes = async (notes) => {
  const res = await fetch(`${API_URL}/notes/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(notes),
  });
  return res.json();
};
