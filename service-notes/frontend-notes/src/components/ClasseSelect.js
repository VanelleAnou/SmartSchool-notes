import React, { useEffect, useState } from "react";
import { getClasses } from "../api";

export default function ClasseSelect({ onClasseChange }) {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    getClasses().then(setClasses);
  }, []);

  return (
    <select onChange={(e) => onClasseChange(e.target.value)}>
      <option value="">--Choisir une classe--</option>
      {classes.map((classe) => (
        <option key={classe.id} value={classe.id}>
          {classe.nom}
        </option>
      ))}
    </select>
  );
}
