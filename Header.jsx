function Header(props){
  return(
    <div style={{marginBottom:"20px"}}>
      <h1 style={{margin:"0 0 5px 0"}}>Event Planner</h1>
      <p style={{margin:"0", color:"#555"}}>
        {props.nombreEvents} événements - {props.nombreFavoris} favoris</p>
    </div>
  );
}

export default Header;
