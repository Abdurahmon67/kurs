export default function RateDisplay({ rate }) {
  return (
    <div className="card">
      <h3>Current USD → UZS Rate</h3>

      <div className="rate">
        {rate ? `1 USD = ${rate.toLocaleString()} UZS` : "Loading..."}
      </div>
    </div>
  );
}