export default function StatsSection() {
  const stats = [
    { value: "2,500+", label: "Installationer" },
    { value: "15,000", label: "Ton CO₂ Sparat" },
    { value: "45", label: "MW Installerad Effekt" },
    { value: "15", label: "År av Erfarenhet" }
  ];

  return (
    <section className="py-20 bg-green-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Nortvolt Solar i Siffror</h2>
          <p className="text-xl text-green-100">Våra resultat talar för sig själva</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl font-bold text-white mb-2" data-testid={`stat-value-${index}`}>
                {stat.value}
              </div>
              <p className="text-green-100 text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
