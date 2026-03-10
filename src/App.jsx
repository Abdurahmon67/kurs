import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Converter from "./components/Converter.jsx";
import RateDisplay from "./components/RateDisplay.jsx";
import WorldRates from "./components/WorldRates.jsx";
import "./styles/style.css";

export default function App() {
  const [rates, setRates] = useState(null);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/USD")
      .then((res) => res.json())
      .then((data) => setRates(data.rates));
  }, []);

  const uzsRate = rates ? rates.UZS : null;

  return (
    <div className={dark ? "app dark" : "app"}>
      <div className="container">
        <Header dark={dark} setDark={setDark} />
        <RateDisplay rate={uzsRate} />
        <Converter rate={uzsRate} />
        <WorldRates rates={rates} />
      </div>
    </div>
  );
}