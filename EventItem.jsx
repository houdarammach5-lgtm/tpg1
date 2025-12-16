import { useState } from "react";

function EventItem(props){
  const isPast = new Date(props.event.date) < new Date();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(props.event.title);
  const [editDate, setEditDate] = useState(props.event.date);
  const [editLocation, setEditLocation] = useState(props.event.location);
  const [editType, setEditType] = useState(props.event.type);
  const [editDescription, setEditDescription] = useState(props.event.description);

  const handleEditSave = () => {
    const updatedEvent = {
      ...props.event,
      title: editTitle,
      date: editDate,
      location: editLocation,
      type: editType,
      description: editDescription
    };
    props.onEdit(updatedEvent);
    setIsEditing(false);
  };

  return(
    <div style={{
      background: isPast ? "#333" : "#f2f2f2",
      color: isPast ? "#fff" : "#000",
      padding: "15px",
      marginBottom: "10px",
      borderRadius: "8px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      {isEditing ? (
        <div style={{display:"flex", flexDirection:"column", gap:"5px"}}>
          <input value={editTitle} onChange={(e)=>setEditTitle(e.target.value)} style={{padding:"5px", borderRadius:"4px", border:"1px solid #ccc"}}/>
          <input type="date" value={editDate} onChange={(e)=>setEditDate(e.target.value)} style={{padding:"5px", borderRadius:"4px", border:"1px solid #ccc"}}/>
          <input value={editLocation} onChange={(e)=>setEditLocation(e.target.value)} style={{padding:"5px", borderRadius:"4px", border:"1px solid #ccc"}}/>
          <select value={editType} onChange={(e)=>setEditType(e.target.value)} style={{padding:"5px", borderRadius:"4px", border:"1px solid #ccc"}}>
            <option value="Atelier">Atelier</option>
            <option value="Conference">Conference</option>
            <option value="Personnel">Personnel</option>
            <option value="Autre">Autre</option>
          </select>
          <textarea value={editDescription} onChange={(e)=>setEditDescription(e.target.value)} style={{padding:"5px", borderRadius:"4px", border:"1px solid #ccc"}}></textarea>
          <button onClick={handleEditSave} style={{padding:"5px 10px", border:"none", borderRadius:"5px", backgroundColor:"#4CAF50", color:"#fff", cursor:"pointer", marginTop:"5px"}}>Sauvegarder</button>
          <button onClick={()=>setIsEditing(false)} style={{padding:"5px 10px", border:"none", borderRadius:"5px", backgroundColor:"#f44336", color:"#fff", cursor:"pointer", marginTop:"5px"}}>Annuler</button>
        </div>
      ) : (
        <>
          <h3 style={{margin: "0 0 5px 0"}}>{props.event.title}</h3>
          <p style={{margin: "0 0 5px 0"}}>{props.event.description}</p>
          <p style={{margin: "0 0 10px 0", fontStyle:"italic"}}>{props.event.date} - {props.event.location}</p>

          <button onClick={() => props.onToggleFavorite(props.event.id)} style={{
            marginRight: "10px",
            padding:"5px 10px",
            border:"none",
            borderRadius:"5px",
            backgroundColor:"#ff9800",
            color:"#fff",
            cursor:"pointer"
          }}>⭐</button>

          <button onClick={() => props.onDelete(props.event.id)} style={{
            marginRight: "10px",
            padding:"5px 10px",
            border:"none",
            borderRadius:"5px",
            backgroundColor:"#f44336",
            color:"#fff",
            cursor:"pointer"
          }}>🗑️</button>

          <button onClick={()=>setIsEditing(true)} style={{
            padding:"5px 10px",
            border:"none",
            borderRadius:"5px",
            backgroundColor:"#2196F3",
            color:"#fff",
            cursor:"pointer"
          }}>✏️</button>
        </>
      )}
    </div>
  );
}

export default EventItem;
