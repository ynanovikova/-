export default function Hero() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-4 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">
            Монтаж водяного теплого пола
          </h2>
          <p className="text-gray-600 mb-6">
            По технологии Energy Efficient Economy за 5 дней с гарантией!
          </p>
          <button className="bg-yellow-500 text-white px-6 py-3 rounded hover:bg-yellow-600 transition">
            Рассчитать стоимость
          </button>
        </div>
        <img
          src="Group 846.svg"
          alt="hero"
          className="rounded-lg shadow-lg"
        />
      </div>
    </section>
  );
}
