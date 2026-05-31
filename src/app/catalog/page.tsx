const products = [
  { id: 1, name: 'Диван "Скандинавия"', price: '45 000 ₽', category: 'Гостиная', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=2070&auto=format&fit=crop' },
  { id: 2, name: 'Кровать "Морфей"', price: '32 000 ₽', category: 'Спальня', image: 'https://images.unsplash.com/photo-1505691938895-1758d7eaa511?q=80&w=2070&auto=format&fit=crop' },
  { id: 3, name: 'Кухонный гарнитур "Модерн"', price: '120 000 ₽', category: 'Кухня', image: 'https://images.unsplash.com/photo-1556911223-e1520412a615?q=80&w=2070&auto=format&fit=crop' },
  { id: 4, name: 'Кресло "Комфорт"', price: '15 000 ₽', category: 'Гостиная', image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?q=80&w=1964&auto=format&fit=crop' },
  { id: 5, name: 'Шкаф-купе "Зеркальный"', price: '55 000 ₽', category: 'Спальня', image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=1974&auto=format&fit=crop' },
  { id: 6, name: 'Обеденный стол "Дуб"', price: '28 000 ₽', category: 'Кухня', image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?q=80&w=1974&auto=format&fit=crop' },
];

export default function Catalog() {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Каталог мебели</h1>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Placeholder */}
          <aside className="w-full md:w-64">
            <h2 className="text-xl font-semibold mb-4">Фильтры</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">Категории</h3>
                <div className="space-y-2">
                  {['Все', 'Гостиная', 'Спальня', 'Кухня'].map((cat) => (
                    <label key={cat} className="flex items-center">
                      <input type="checkbox" className="rounded text-amber-600 focus:ring-amber-500" />
                      <span className="ml-2 text-gray-700">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="group border rounded-lg overflow-hidden hover:shadow-lg transition">
                  <div
                    className="h-64 bg-cover bg-center"
                    style={{ backgroundImage: `url("${product.image}")` }}
                  ></div>
                  <div className="p-4">
                    <span className="text-sm text-amber-600 font-medium">{product.category}</span>
                    <h3 className="text-xl font-bold mt-1">{product.name}</h3>
                    <p className="text-lg font-semibold text-gray-900 mt-2">{product.price}</p>
                    <button className="w-full mt-4 bg-gray-900 text-white py-2 rounded hover:bg-gray-800 transition">
                      В корзину
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
