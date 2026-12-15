import "./find-bus.css";
import Icon from "@/app/customer/find-bus/Icon";
const times = [
  ["Early Morning", "00:00 – 06:00"],
  ["Morning", "06:00 – 12:00"],
  ["Afternoon", "12:00 – 18:00"],
  ["Evening", "18:00 – 24:00"],
];
const types = ["Luxury Coach", "Panorama Coach", "Executive", "Double Decker", "Standard Coach"];

export default function FindBusPage() {
  return (
    <div className="find-bus-page">
      <main className="find-bus container">
        <h1>Find a Bus</h1>
        <p className="subtitle">Choose your route and travel date to see available coaches.</p>

        <form className="search-form">
          <div className="field">
            <label htmlFor="from">From</label>
            <div className="control">
              <Icon name="pin" className="icon-accent" />
              <select id="from"><option>Departure city</option></select>
              <Icon name="chevron" className="icon-chevron" />
            </div>
          </div>

          <button type="button" className="swap" aria-label="Swap cities">
            <Icon name="swap" />
          </button>

          <div className="field">
            <label htmlFor="to">To</label>
            <div className="control">
              <Icon name="pin" className="icon-accent" />
              <select id="to"><option>Destination city</option></select>
              <Icon name="chevron" className="icon-chevron" />
            </div>
          </div>

          <div className="field field-date">
            <label htmlFor="date">Travel date</label>
            <div className="control">
              <Icon name="calendar" className="icon-accent" />
              <input id="date" type="date" defaultValue="2026-12-08" />
            </div>
          </div>

          <div className="field field-passengers">
            <label htmlFor="passengers">Passengers</label>
            <div className="control">
              <Icon name="users" className="icon-accent" />
              <select id="passengers">
                <option>1 passenger</option>
                <option>2 passengers</option>
                <option>3 passengers</option>
              </select>
              <Icon name="chevron" className="icon-chevron" />
            </div>
          </div>

          <button type="button" className="btn-primary search-btn">
            <Icon name="search" /> Search Buses
          </button>
        </form>

        <div className="layout">
          <aside>
            <form className="card filters">
              <div className="filters-head">
                <h2><Icon name="filters" /> Filters</h2>
                <button type="reset" className="reset">× Reset</button>
              </div>

              <div className="price-head">
                <label htmlFor="price">Max price</label>
                <output htmlFor="price">CHF 100</output>
              </div>
              <input id="price" type="range" min={10} max={100} defaultValue={100} />
              <div className="price-limits"><span>CHF 10</span><span>CHF 100</span></div>

              <fieldset className="times">
                <legend>Departure time</legend>
                {times.map(([label, hours]) => (
                  <label className="check" key={label}>
                    <input type="checkbox" />
                    {label}<small>{hours}</small>
                  </label>
                ))}
              </fieldset>

              <fieldset className="types">
                <legend>Bus type</legend>
                {types.map((type) => (
                  <label className="check" key={type}>
                    <input type="checkbox" />
                    {type}
                  </label>
                ))}
              </fieldset>

              <label className="check only-available">
                <input type="checkbox" />
                Only show available
              </label>
            </form>
          </aside>

          <section className="empty">
            <div className="empty-icon"><Icon name="zoom" /></div>
            <h2>Where do you want to go?</h2>
            <p>Use the search form above to pick your departure city,<br />destination, and travel date.</p>
          </section>
        </div>
      </main>
    </div>
  );
}