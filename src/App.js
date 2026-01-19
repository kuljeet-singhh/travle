
import "./App.css";
import Header from "./components/Header";
import Entery from "./components/Entery";
import x from "./data";

function App() {
  const element =x.map((entry)=>{
    return(
      <Entery 
      key={entry.id}
      {...entry}
      />
    )
  })
  return (
    <>
      <Header />
    <main className="container">
      {element}
    </main>
    </>
  );
}

export default App;
