function SearchEvent(props){
  return(
    <div style={{margin:"15px 0", display:"flex", gap:"10px", alignItems:"center"}}>
      <select onChange={(e)=>props.onFilter(e.target.value)} style={{padding:"8px", borderRadius:"4px", border:"1px solid #ccc"}}>
        <option value="Tous">Tous</option>
        <option value="Atelier">Atelier</option>
        <option value="Conference">Conference</option>
        <option value="Personnel">Personnel</option>
      </select>

      <button onClick={props.onSort} style={{
        padding:"8px 12px",
        border:"none",
        borderRadius:"5px",
        backgroundColor:"#2196F3",
        color:"#fff",
        cursor:"pointer"
      }}>Trier par date</button>
    </div>
  );
}

export default SearchEvent;
