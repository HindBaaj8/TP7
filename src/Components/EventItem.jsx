export default function EventItem(props) {
  const b = { background: "#111", color: "#fff" };
  return (
    <div style={Date.now() > new Date(props.event.date).getTime() ? b : {}}>
      <h1>{props.event.title}</h1>
      <p>{props.event.date}</p>
      <p>{props.event.description}</p>
      <button onClick={() => props.supprimerEvenements(props.event.id)}>X</button>
      <button onClick={() => props.modifierEvenements(props.event)}>modifier</button>
      <button onClick={() => props.onFavoris(props.event.id)}>
        {props.event.favoris ? "★" : "☆"}
      </button>
    </div>
  );
}
