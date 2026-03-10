export default function WorldRates({ rates }) {
  if (!rates) return null;

  const currencies = [
    { name: "Euro", code: "EUR" },
    { name: "Russian Ruble", code: "RUB" },
    { name: "Kazakh Tenge", code: "KZT" },
    { name: "British Pound", code: "GBP" },
    { name: "Japanese Yen", code: "JPY" }
  ];

  return (
    <div className="card">
      <h3>UZS value in other currencies</h3>

      <div className="currencyGrid">
        {currencies.map((c) => {
          const value = rates.UZS / rates[c.code];

          return (
            <div className="currencyBox" key={c.code}>
              <div className="currencyName">{c.name}</div>
              <div className="currencyValue">
                {value.toFixed(2)} UZS
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}