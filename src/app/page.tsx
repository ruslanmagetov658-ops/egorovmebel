import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop")', filter: 'brightness(0.6)' }}
        ></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Создайте уют в вашем доме</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Эксклюзивная мебель ручной работы и современные решения для вашего интерьера.
          </p>
          <Link
            href="/catalog"
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-lg transition text-lg"
          >
            Смотреть каталог
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Популярные категории</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Гостиная', image: 'https://images.unsplash.com/photo-1583847268964-b28dc2f51ac9?q=80&w=1974&auto=format&fit=crop' },
              { title: 'Спальня', image: 'https://images.unsplash.com/photo-1505691938895-1758d7eaa511?q=80&w=2070&auto=format&fit=crop' },
              { title: 'Кухня', image: 'https://images.unsplash.com/photo-1556911223-e1520412a615?q=80&w=2070&auto=format&fit=crop' },
            ].map((cat, i) => (
              <div key={i} className="group relative h-80 overflow-hidden rounded-xl cursor-pointer">
                <div
                  className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url("${cat.image}")` }}
                ></div>
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-end p-6">
                  <h3 className="text-white text-2xl font-bold">{cat.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: '🪵', title: 'Материалы', desc: 'Только натуральное дерево' },
              { icon: '🛠️', title: 'Сборка', desc: 'Бесплатная сборка и установка' },
              { icon: '🚚', title: 'Доставка', desc: 'Быстрая доставка по Москве' },
              { icon: '🛡️', title: 'Гарантия', desc: 'Гарантия 2 года на все изделия' },
            ].map((f, i) => (
              <div key={i} className="p-6">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h4 className="text-xl font-bold mb-2">{f.title}</h4>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
