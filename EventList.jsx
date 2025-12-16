import { useState } from "react";
import Header from "./Header";
import EventItem from "./EventItem";
import AddEvent from "./AddEvent";
import SearchEvent from "./SearchEvent";

function EventList(){
  const [liste, setListe] = useState([
    { id: 1, title: "Photographie", description: "", date: "2025-12-19", location: "Tanger", type: "Atelier" },
    { id: 2, title: "Machine Learning", description: "Learning machine", date: "2025-12-27", location: "à distance", type: "Conference" }
  ]);

  const [favoris, setFavoris] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState("Tous");

  const ajouterEvent = (ev) =>
     { setListe([...liste, ev]);
     setShowAdd(false)
    }
  const supprimerEvent = (id) => { setListe(liste.filter(e => e.id !== id)); };
  const toggleFavorite = (id) => {
    if(favoris.includes(id)){
      setFavoris(favoris.filter(f => f !== id));
    }else{
      setFavoris([...favoris, id]);
    }
  };
  const trierParDate = () => { setListe([...liste].sort((a,b)=> new Date(a.date)-new Date(b.date))); };

  const listeFiltre = filter === "Tous" ? liste : liste.filter(e => e.type === filter);

  return(
    <div style={{maxWidth:"600px", margin:"0 auto", padding:"20px", fontFamily:"Arial, sans-serif"}}>
      <Header nombreEvents={liste.length} nombreFavoris={favoris.length} />

      <button onClick={()=>setShowAdd(!showAdd)} style={{
        padding:"10px 15px",
        border:"none",
        borderRadius:"5px",
        backgroundColor:"#009688",
        color:"#fff",
        cursor:"pointer",
        marginBottom:"15px"
      }}>Ajouter un événement</button>

      {showAdd && <AddEvent onAddEvent={ajouterEvent} />}

      <SearchEvent onFilter={setFilter} onSort={trierParDate} />

      {listeFiltre.map(event => (
        <EventItem key={event.id} event={event} onDelete={supprimerEvent} onToggleFavorite={toggleFavorite} />
      ))}
    </div>
  );
}

export default EventList;
