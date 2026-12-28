import type { Bus } from "./types";

type BusCardProps = {
  bus: Bus;
  passengers: number;
};

export default function BusCard({ bus, passengers }: BusCardProps) {
  const canBook = bus.seatsAvailable >= passengers;

  return (
    <article className="bus-card">
      {/* Bus Image */}
      <div className="bus-card-image">
        {bus.image ? (
          <img src={bus.image} alt={bus.name} />
        ) : (
          <div className="bus-placeholder">🚌</div>
        )}

        <span className="bus-badge">{bus.type}</span>
      </div>

      {/* Bus Details */}
      <div className="bus-card-content">
        <div className="bus-card-title">
          <h2>{bus.name}</h2>

          <div className="bus-price">
            {bus.currency} {bus.price}
            <small>per seat</small>
          </div>
        </div>

        {/* Departure and Arrival */}
        <div className="bus-trip-info">
          <div>
            <small>DEPARTURE</small>
            <strong>{bus.departure}</strong>
            <span>{bus.from}</span>
          </div>

          <div className="bus-duration">
            <span>→</span>
            <small>{bus.duration}</small>
          </div>

          <div className="bus-arrival">
            <small>ARRIVAL</small>
            <strong>{bus.arrival}</strong>
            <span>{bus.to}</span>
          </div>
        </div>

        {/* Date and Seats */}
        <div className="bus-availability">
          <span>📅 {bus.date}</span>

          <strong>
            {bus.seatsAvailable} seats available
          </strong>
        </div>

        {/* Amenities */}
        <div className="bus-amenities">
          {bus.amenities.map((amenity) => (
            <span key={amenity}>{amenity}</span>
          ))}
        </div>

        {/* Action */}
        <button
          type="button"
          className="view-seats-button"
          disabled={!canBook}
        >
          {canBook ? "View Seats →" : "Not Enough Seats"}
        </button>
      </div>
    </article>
  );
}