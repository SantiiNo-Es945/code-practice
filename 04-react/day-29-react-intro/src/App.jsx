import { useState } from "react";
function App() {
  const [name, setName] = useState("");
  return (
    <div>
      <h1>Cocktail Search</h1>
      <input type="text" onChange={(event) => setName(event.target.value)} value = {name}/>
      <p>You typed: {name}</p>
    </div>
  );
}

export default App;
