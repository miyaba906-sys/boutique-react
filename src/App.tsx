function App() { return <h1>Mini-boutique</h1>;}export default App;
import { catalogue } from "./catalogue.ts";
import { Entete } from "./components/Entete.tsx";
import { Catalogue } from "./components/Catalogue.tsx";

function App() {
  return (
    <>
      <Entete nombreArticles={0} />
      <Catalogue produits={catalogue} />
    </>
  );
}
export default App;