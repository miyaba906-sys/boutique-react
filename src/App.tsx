function App() { return <h1>Mini-boutique</h1>;}export default App;
import { catalogue } from "./catalogue.ts";
import { Entete } from "./components/Entete.tsx";
import { CarteProduit } from "./components/CarteProduit.tsx";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <CarteProduit produit={catalogue[0]} />
    </>
  );
}
export default App;