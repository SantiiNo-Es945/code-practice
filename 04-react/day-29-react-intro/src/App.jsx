import { useState } from "react";
function App() {
  const [name, setName] = useState("");
  const [drinks, setDrinks] = useState([]);
  const [message,setMessage] = useState("");
  async function search() {
    const response = await fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=" + name);
    const data = await response.json();
    
    if (data.drinks === null) {
      setDrinks([]);
      setMessage("No drinks found");
      return;
    }
    setDrinks(data.drinks);
    setMessage("");
    
  }
  return (
    <div>
      <h1>Cocktail Search</h1>
      <input type="text" onChange={(event) => setName(event.target.value)} value = {name}/>
      <button onClick={search}>Search</button>
      <ul>
        {drinks.map((drink) =>(
          <li key={drink.idDrink}>{drink.strDrink}</li>
        ))}
      </ul>
      <p>{message}</p>
      <p>Found: {drinks.length}</p>
      <p>You typed: {name}</p>
    </div>
  );
}

export default App;
