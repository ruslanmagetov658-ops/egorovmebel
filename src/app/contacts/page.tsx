export default function Contacts() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-12 text-center">Контакты</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Свяжитесь с нами</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="text-2xl mr-4">📍</div>
                <div>
                  <h3 className="font-bold">Адрес офиса и шоурума</h3>
                  <p className="text-gray-600">г. Москва, ул. Примерная, д. 1, офис 101</p>
                  <p className="text-gray-600 text-sm mt-1">Работаем ежедневно с 10:00 до 20:00</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-2xl mr-4">📞</div>
                <div>
                  <h3 className="font-bold">Телефон</h3>
                  <p className="text-gray-600">+7 (999) 000-00-00</p>
                  <p className="text-gray-600">+7 (495) 000-00-00</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-2xl mr-4">✉️</div>
                <div>
                  <h3 className="font-bold">Email</h3>
                  <p className="text-gray-600">info@egorovmebel.ru</p>
                  <p className="text-gray-600">sales@egorovmebel.ru</p>
                </div>
              </div>
            </div>

            <div className="mt-12 h-64 bg-gray-200 rounded-xl flex items-center justify-center">
              <span className="text-gray-500">Карта проезда (заглушка)</span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
            <h2 className="text-2xl font-bold mb-6">Напишите нам</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ваше имя</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  placeholder="Иван Иванов"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email или телефон</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  placeholder="example@mail.ru"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Сообщение</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition"
                  placeholder="Ваш вопрос или пожелание..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-lg transition"
              >
                Отправить сообщение
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
