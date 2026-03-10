import { useState } from "react";

export default function Converter({ rate }) {
  const [usd, setUsd] = useState(1);

  const uzs = rate ? (usd * rate).toLocaleString() : "...";

  return (
    <div className="card">
      <h3>Convert USD to UZS</h3>

      <input
        className="input"
        type="number"
        value={usd}
        onChange={(e) => setUsd(e.target.value)}
      />

      <div className="result">
        {usd} USD = {uzs} UZS
      </div>
    </div>
  );
}