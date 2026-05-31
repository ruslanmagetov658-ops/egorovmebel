import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-gray-800">
              EgorovMebel
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-gray-900 transition">Главная</Link>
            <Link href="/catalog" className="text-gray-600 hover:text-gray-900 transition">Каталог</Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900 transition">О нас</Link>
            <Link href="/contacts" className="text-gray-600 hover:text-gray-900 transition">Контакты</Link>
          </div>
          {/* Mobile menu button could be added here */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
