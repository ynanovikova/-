export default function About() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-4 items-center">
        <img
          src="unsplash_L7EwHkq1B2s.svg"
          alt="about"
          className="rounded shadow-lg"
        />
        <div>
          <h3 className="text-2xl font-bold mb-6">
            Заказ монтажа теплых полов
          </h3>
          <p className="text-gray-600 mb-6">
            Компания ООО «СтопРадиаторс» занимается монтажом инженерных систем.
          </p>
          <button className="bg-yellow-500 text-white px-6 py-3 rounded hover:bg-yellow-600 transition">
            Заказать монтаж
          </button>
        </div>
      </div>
    </section>
  );
}
