import React, { useState } from "react";
import ClasseSelect from "./components/ClasseSelect";
import MatiereSelect from "./components/MatiereSelect";
import ElevesTable from "./components/EleveTable";

function App() {
  const [classeId, setClasseId] = useState("");
  const [matiereId, setMatiereId] = useState("");

  return (
    <div>
      <h1>Gestion des notes</h1>
      <ClasseSelect onClasseChange={setClasseId} />
      <MatiereSelect classeId={classeId} onMatiereChange={setMatiereId} />
      {classeId && matiereId && (
        <ElevesTable classeId={classeId} matiereId={matiereId} />
      )}
    </div>
  );
}

export default App;
