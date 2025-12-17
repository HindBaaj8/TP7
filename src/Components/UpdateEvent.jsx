import { useState } from "react";

export default function UpdateEvent({ event, onUpdate, onCancel }) {
  const [title, setTitle] = useState(event.title);
  const [date, setDate] = useState(event.date);
  const [location, setLocation] = useState(event.location);
  const [type, setType] = useState(event.type);
  const [description, setDescription] = useState(event.description);

  function handleUpdate() {
    onUpdate({
      ...event,
      title,
      date,
      location,
      type,
      description
    });
  }

  return (
    <div>
      <h3>Modifier événement</h3>

      <input value={title} onChange={e => setTitle(e.target.value)} />
      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <input value={location} onChange={e => setLocation(e.target.value)} />

      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="atelier">atelier</option>
        <option value="conference">conference</option>
        <option value="Personnel">Personnel</option>
        <option value="autre">autre</option>
      </select>

      <input value={description} onChange={e => setDescription(e.target.value)} />

      <button onClick={handleUpdate}>Sauvegarder</button>
      <button onClick={onCancel}>Annuler</button>
    </div>
  );
}
