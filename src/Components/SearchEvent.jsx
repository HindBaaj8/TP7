export default function SearchEvent(props) {
  return (
    <div>
      <select
        value={props.trier}
        onChange={(e) => props.setTrier(e.target.value)}
      >
        <option value="">Tous</option>
        <option value="atelier">atelier</option>
        <option value="conference">conference</option>
        <option value="Personnel">Personnel</option>
        <option value="autre">autre</option>
      </select>
      <button onClick={() => props.trierParDate()}>trier par date</button>
    </div>
  );
}
