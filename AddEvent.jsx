import { useState } from "react";

function AddEvent(props){
  const [tit, settit] = useState("");
  const [date, setdate] = useState("");
  const [lieu, setlieu] = useState("");
  const [con, setcon] = useState("");
  const [des, setdes] = useState("");

  const handlesubmit = (e) => {
    e.preventDefault();
    const ajouter = {
      id: Date.now(),
      title: tit,
      description: des,
      date: date,
      location: lieu,
      type: con
    };
    props.onAddEvent(ajouter);
    settit("");
    setdate("");
    setlieu("");
    setcon("");
    setdes("");
  };

  return(
    <form onSubmit={handlesubmit} style={{
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      padding: "15px",
      margin: "15px 0",
      border: "1px solid #ccc",
      borderRadius: "8px",
      backgroundColor: "#f9f9f9",
      maxWidth: "400px"
    }}>
      <input value={tit} onChange={(e)=>settit(e.target.value)} placeholder="Titre" style={{padding:"8px", borderRadius:"4px", border:"1px solid #ccc"}}/>
      <input type="date" value={date} onChange={(e)=>setdate(e.target.value)} style={{padding:"8px", borderRadius:"4px", border:"1px solid #ccc"}}/>
      <input value={lieu} onChange={(e)=>setlieu(e.target.value)} placeholder="Lieu" style={{padding:"8px", borderRadius:"4px", border:"1px solid #ccc"}}/>
      <select value={con} onChange={(e)=>setcon(e.target.value)} style={{padding:"8px", borderRadius:"4px", border:"1px solid #ccc"}}>
        <option value="">Choisir</option>
        <option value="Atelier">Atelier</option>
        <option value="Conference">Conference</option>
        <option value="Personnel">Personnel</option>
        <option value="Autre">Autre</option>
      </select>
      <textarea value={des} onChange={(e)=>setdes(e.target.value)} placeholder="Description" style={{padding:"8px", borderRadius:"4px", border:"1px solid #ccc"}}></textarea>
      <button type="submit" style={{
        padding:"10px",
        border:"none",
        borderRadius:"5px",
        backgroundColor:"#4CAF50",
        color:"#fff",
        cursor:"pointer",
        fontWeight:"bold"
      }}>Enregistrer</button>
    </form>
  );
}

export default AddEvent;
