import "./styles/App.scss";

import { Header } from "./components/Header";
import { Main } from "./components/Main";
import { Footer } from "./components/Footer";
import { Card } from "./components/Card";

interface CardData { title: string; textContent: string; footerContent: string; }

function App() {
  const cardData: CardData = {
    title: "Mit Card",
    textContent: "Dette er indholdet af cardet.",
    footerContent: "Footer tekst her",
  };

  return (
    <>
      <Header />
      <Main />
      <Card data={cardData} />
      <Footer />
      <p>Hej verden</p>
    </>
  );
}

export default App;
