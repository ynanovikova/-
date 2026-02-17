export default function Process() {
  const steps = [
    "Подготовка основания",
    "Укладка утеплителя",
    "Монтаж трубы",
    "Монтаж коллектора",
    "Опрессовка",
    "Заливка стяжки",
    "Установка автоматики",
    "Запуск системы"
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <h3 className="text-2xl font-bold text-center mb-10">
          Как проходит монтаж
        </h3>
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="bg-white p-6 rounded shadow hover:shadow-lg transition">
              <h4 className="font-semibold">{step}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
