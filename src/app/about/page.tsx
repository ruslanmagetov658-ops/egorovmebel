export default function About() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 text-center">О компании EgorovMebel</h1>

        <div className="prose prose-lg mx-auto text-gray-700 space-y-6">
          <p>
            EgorovMebel — это семейное предприятие с 15-летней историей. Мы начинали как небольшая столярная мастерская, а сегодня являемся одним из ведущих производителей мебели по индивидуальным заказам.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-12">Наша философия</h2>
          <p>
            Мы верим, что мебель — это не просто предметы интерьера, а часть вашей жизни и комфорта. Поэтому мы используем только высококачественные экологичные материалы и уделяем внимание каждой детали.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
              <h3 className="text-xl font-bold mb-4">Наше производство</h3>
              <p>Собственный цех с современным оборудованием позволяет нам контролировать качество на каждом этапе — от распила до финишной сборки.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
              <h3 className="text-xl font-bold mb-4">Наши мастера</h3>
              <p>В нашей команде работают опытные краснодеревщики и дизайнеры, которые любят свое дело и постоянно совершенствуют свои навыки.</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-12">Почему выбирают нас?</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Индивидуальный подход к каждому клиенту</li>
            <li>Сжатые сроки изготовления без потери качества</li>
            <li>Прозрачное ценообразование</li>
            <li>Бесплатный выезд замерщика и 3D-проект</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
