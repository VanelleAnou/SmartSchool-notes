import React, { useEffect, useState } from "react";
import { getEleves, postNotes } from "../api";

export default function ElevesTable({ classeId, matiereId }) {
  const [eleves, setEleves] = useState([]);
  const [notes, setNotes] = useState({});

  useEffect(() => {
    if (classeId) {
      getEleves(classeId).then(setEleves);
    }
  }, [classeId]);

  const handleChange = (eleveId, value) => {
    setNotes({ ...notes, [eleveId]: parseFloat(value) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = eleves.map((ele) => ({
      inscription_id: ele.id,
      teacher_id: 1, // à remplacer par l’enseignant connecté
      matter_id: matiereId,
      sequence1: notes[ele.id] || 0,
    }));
    await postNotes(payload);
    alert("Notes enregistrées !");
  };

  return (
    <form onSubmit={handleSubmit}>
      <table border="1">
        <thead>
          <tr>
            <th>Nom de l'élève</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {eleves.map((ele) => (
            <tr key={ele.id}>
              <td>{ele.nom}</td>
              <td>
                <input
                  type="number"
                  min="0"
                  max="20"
                  onChange={(e) => handleChange(ele.id, e.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="submit">Enregistrer</button>
    </form>
  );
}
