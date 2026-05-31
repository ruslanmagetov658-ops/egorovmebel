import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">EgorovMebel</h2>
            <p className="text-gray-400 max-w-md">
              Создаем качественную мебель для вашего уюта с 2010 года.
              Индивидуальный подход и собственное производство.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Навигация</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white transition">Главная</Link></li>
              <li><Link href="/catalog" className="text-gray-400 hover:text-white transition">Каталог</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition">О нас</Link></li>
              <li><Link href="/contacts" className="text-gray-400 hover:text-white transition">Контакты</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Контакты</h3>
            <ul className="space-y-2 text-gray-400">
              <li>г. Москва, ул. Примерная, д. 1</li>
              <li>+7 (999) 000-00-00</li>
              <li>info@egorovmebel.ru</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} EgorovMebel. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
