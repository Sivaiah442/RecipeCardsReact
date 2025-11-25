
 export default function RecipeCard(props){
    return(
     <div className="recipe-container">
      <header className="recipe-header"> 
  <h2>{props.con.RecipeName}</h2>
   <p>{props.con.time}</p>
  </header>
    <section className="recipe-details">
      <div>
    <p>{props.con.serving}</p>
    <p>{props.con.difficulty}</p>
    <p>{props.con.type}</p>
    </div>
    <img className="foodimg" src={props.con.img} alt="Chai" />

  </section>
   <footer className="recipe-footer">
    <small>{props.con.chefname}</small>
  </footer>
  </div>

    )
}