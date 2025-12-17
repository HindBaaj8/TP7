import { useState } from "react";
import AddEvent from "./AddEvent";
import UpdateEvent from "./UpdateEvent";
import EventItem from "./EventItem";
import Header from "./Header";
import SearchEvent from "./SearchEvent";

const Events = [
  { id: 1, title: "photographie", description: "", date: "2025-12-19", location: "tanger", type: "atelier", favoris: false },
  { id: 2, title: "machine learning", description: "learning machine", date: "2025-12-27", location: "a distance", type: "conference", favoris: false }
];

export default function EventList() {
  const [evenements, setEvenements] = useState(Events);
  const [asc, setAsc] = useState(true);
  const [trier, setTrier] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [eventAModifier, setEventAModifier] = useState(null);


  const onFavoris = (id) => {
    setEvenements(
      evenements.map(ev => ev.id === id ? { ...ev, favoris: !ev.favoris } : ev)
    );
  };

  const ajouterEvenements = (ev) => setEvenements([...evenements, ev]);

 
  const supprimerEvenements = (id) => {
    setEvenements(evenements.filter(ev => ev.id !== id));
  };

  
  const trierParDate = () => {
    const sorted = [...evenements].sort((a, b) => {
      const da = new Date(a.date);
      const db = new Date(b.date);
      return asc ? da - db : db - da;
    });
    setEvenements(sorted);
    setAsc(!asc);
  };


  const modifierEvenements = (event) => {
    setEventAModifier(event);
  };

  const updateEvenement = (updatedEvent) => {
    setEvenements(
      evenements.map(ev => ev.id === updatedEvent.id ? updatedEvent : ev)
    );
    setEventAModifier(null);
  };

   const filteredEvents = evenements.filter(
  ev => trier === "" || ev.type.toLowerCase() === trier.toLowerCase()
);

  const totalEvents = evenements.length;
  const totalFavoris = evenements.filter(ev => ev.favoris).length;

  return (
    <div>
      <Header totalEvents={totalEvents} totalFavoris={totalFavoris} />

      <SearchEvent
        trierParDate={trierParDate}
        trier={trier}
        setTrier={setTrier}
      />

      <button onClick={() => setShowAddForm(!showAddForm)}>
        {showAddForm ? "Cacher Formulaire" : "Ajouter un Événement"}
      </button>

      {showAddForm && <AddEvent ajouterEvenements={ajouterEvenements} />}

      {eventAModifier && (
        <UpdateEvent
          event={eventAModifier}
          onUpdate={updateEvenement}
          onCancel={() => setEventAModifier(null)}
        />
      )}

        {filteredEvents.map(ev => (
        <EventItem
          key={ev.id}
          event={ev}
          supprimerEvenements={supprimerEvenements}
          onFavoris={onFavoris}
          modifierEvenements={modifierEvenements}
        />
      ))}
    </div>
  );
}
