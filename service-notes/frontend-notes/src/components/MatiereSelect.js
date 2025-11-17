import React, { useEffect, useState } from "react";
import { getMatieres } from "../api";

export default function MatiereSelect({ classeId, onMatiereChange }) {
  const [matieres, setMatieres] = useState([]);

  useEffect(() => {
    if (classeId) {
      getMatieres(classeId).then(setMatieres);
    }
  }, [classeId]);

  return (
    <select onChange={(e) => onMatiereChange(e.target.value)}>
      <option value="">--Choisir une matière--</option>
      {matieres.map((matiere) => (
        <option key={matiere.id} value={matiere.id}>
          {matiere.nom}
        </option>
      ))}
    </select>
  );
}
