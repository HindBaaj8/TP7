import { useState } from "react";

export default function AddEvent(props) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");

  function ajouterEv() {
    const newEvent = {
      id: Date.now(),
      title,
      date,
      location,
      type,
      description,
      favoris: false
    };

    props.ajouterEvenements(newEvent);
    setTitle('')
    setDate('')
    setLocation('')
    setType('')
    setDescription('')
  }

  return (
    <div>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">Choisir un type</option>
        <option value="atelier">atelier</option>
        <option value="conference">conference</option>
        <option value="Personnel">Personnel</option>
        <option value="autre">autre</option>
      </select>

      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={ajouterEv}>Enregistrer</button>
    </div>
  );
}
