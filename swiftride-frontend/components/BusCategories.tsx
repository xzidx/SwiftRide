
const categories = [
  {
    name: "Luxury Coach",
    seats: "48 Seats",
    description: "Premium comfort for long-distance journeys.",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Panorama Coach",
    seats: "52 Seats",
    description: "Enjoy beautiful views through panoramic windows.",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Executive Coach",
    seats: "36 Seats",
    description: "Extra space and comfort for business travel.",
    image:
      "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Classic Coach",
    seats: "48 Seats",
    description: "Reliable and comfortable everyday travel.",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=85",
  },
];

export default function BusCategories() {
  return (
    <section className="bg-surface px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-[85rem]">
        <div className="mb-12 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-secondary">
            Explore our fleet
          </p>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-primary md:text-4xl">
            Choose Your Coach
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-muted">
            Discover the perfect coach for your next journey with SwiftRide.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <article
              key={category.name}
              className="group overflow-hidden rounded-2xl border border-border bg-background transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-primary">
                    {category.name}
                  </h3>

                  <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-secondary">
                    {category.seats}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-6 text-muted">
                  {category.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
