import Card from "./components/Card";
import {HEROES} from "./data.js";


function App() {
  return (
      <>
        <header>
          <h1> Avengers </h1>
          <p>Avenger assemble!</p>
        </header>
        <main>
          <ul className="cards-container">
            {HEROES.map(hero => (<Card key={hero.id} hero={hero} />))}
          </ul>
        </main>
      </>
  );
}

export default App;
