/* FixerCoach public site fixercoachapp.com (SITE1/SITE2, SITE3 2026-12-09, SITE5 2026-12-10): the text of every page
   in four languages, the language switch, the phone menu, the live example and the phone "Open" bar.
   No requests, no cookies, no analytics.
   The Privacy Policy, Terms of Use, Support and Delete account pages keep their body text in English (lang="en" on
   the article); only the header, the footer and the note "provided in English" follow the language choice.
   SITE5: no Android button until the Android app exists - the removed block and its texts are kept in the main
   repository, docs/SITE5_SAVED_ANDROID_INSTALL_BLOCK.md. */
var DICT = {
  en: {
    'meta.title': 'FixerCoach — Smart Diagnostic Tool',
    'meta.description': 'Step-by-step appliance diagnostics, sealed system diagnostics and a technician reference.',
    'nav.label': 'Main navigation',
    'nav.how': 'How it works',
    'lang.label': 'Language',
    'header.signin': 'Sign in',
    'hero.eyebrow': 'MADE FOR TECHNICIANS.',
    'hero.title': 'Know what<br>to check <span class="accent">next.</span>',
    'hero.lead': 'Appliance diagnostics, one step at a time. Check the right part, enter your readings, and see the likely cause.',
    'dl.browser': 'Open in browser',
    'byline': 'Made by App Maker Lab · Naples, Florida.',
    'apl.label': 'Supported appliance types',
    'apl.title': '6 APPLIANCE TYPES',
    'apl.fridge': 'Refrigerators & freezers',
    'apl.washer': 'Washers',
    'apl.dryer': 'Dryers',
    'apl.dish': 'Dishwashers',
    'apl.range': 'Ovens & cooktops',
    'apl.ice': 'Ice makers',
    'ft.eyebrow': 'FEATURES',
    'ft.title': 'From a symptom<br>to a likely cause.',
    'ft.lead': 'Enter pressures, temperatures and compressor amps. Get a reasoned assessment — low charge (leak), restriction, weak compressor and more — plus the recommended next step.',
    'ft.trees': 'Choose the appliance and the complaint. Follow each check step by step to a result.',
    'ft.how': 'Short animations of each check: where to put the probes and what a working part should read.',
    'ft.cases': 'Your sealed system diagnoses stay saved in your account, with the model number if you add it. Find them by model and continue later.',
    'ft.ref.t': 'Technician reference',
    'ft.ref': 'Sensor tables, error codes and test modes by appliance and brand, with a sensor check.',
    'ft.voice.t': 'Speak it. In your language.',
    'ft.voice': 'Voice input for your sealed system readings in English, Spanish, Russian and Ukrainian, when it is turned on for your account.',
    'how.eyebrow': 'HOW IT WORKS',
    'how.title': 'One check at a time.',
    'how.1t': 'Choose the appliance<br>and symptom.',
    'how.1': 'Start with what you’re working on and what’s going wrong.',
    'how.2t': 'Check it.<br>Enter your readings.',
    'how.2': 'Follow the steps and record what you find at the appliance.',
    'how.3t': 'See the<br>likely cause.',
    'how.3': 'Understand the result and what to verify next.',
    'foot.place': 'Naples, Florida',
    'foot.linksLabel': 'Legal and support',
    'foot.privacy': 'Privacy Policy',
    'foot.terms': 'Terms of Use',
    'foot.support': 'Support',
    'foot.delete': 'Delete account',
    'foot.supportLabel': 'Support:',
    'title.privacy': 'Privacy Policy — FixerCoach',
    'title.terms': 'Terms of Use — FixerCoach',
    'title.support': 'Support — FixerCoach',
    'title.delete': 'Delete your account — FixerCoach',
    'page.legal': 'LEGAL',
    'page.help': 'HELP',
    'page.account': 'YOUR ACCOUNT',
    'note.legalEnglish': 'Legal text is provided in English.',
    'note.pageEnglish': 'This page is provided in English.',
    'nav.features': 'Features',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'cta.access': 'Get access',
    'cta.newHere': 'Create an account — we review new accounts and confirm by email.',
    'soon.line': 'Android, App Store and Google Play — coming soon',
    'shot.home': 'FixerCoach on a phone: the home screen with Parts Lookup, New Technician, Diagnostic Trees, How to Diagnose, Sealed System Diagnostics and Diagnostic Cases.',
    'shot.tree': 'A Diagnostic Trees step in FixerCoach: “Does the thermometer read warmer than normal?”, two answers and How to check.',
    'shot.calc': 'Sealed System Diagnostics in FixerCoach: the recommended next step for the readings entered — a 15 % trial portion of refrigerant, or a 10-minute equalization test.',
    'ex.eyebrow': 'LIVE EXAMPLE',
    'ex.title': 'Try three real steps.',
    'ex.intro': 'Answer as you would at the appliance. The questions and answers are the app’s own, from its refrigerator tree.',
    'ex.step': 'Step {n} of 3',
    'ex.continue': 'Continue in the app',
    'ex.restart': 'Start over',
    'ex.more': 'The next checks continue in the app.',
    'ex.caption': 'Example from the refrigerator tree',
    'faq.title': 'Questions and answers',
    'faq.q1': 'What do I need to use it?',
    'faq.a1': 'A phone or a computer with a web browser. FixerCoach opens in the browser, so there is nothing to install. On a phone you can add it to your home screen.',
    'faq.q2': 'Does it work without internet?',
    'faq.a2': 'Signing in needs internet. Diagnostic Trees can keep working offline on your device for up to 30 days after you were last online with your account.',
    'faq.q3': 'Which appliances does it cover?',
    'faq.a3': 'Six types: refrigerators and freezers, washers, dryers, dishwashers, ovens and cooktops, and ice makers.',
    'faq.q4': 'Which languages?',
    'faq.a4': 'English, Spanish, Russian and Ukrainian. You can change the language in the app’s Settings.',
    'faq.q5': 'Who is it for?',
    'faq.a5': 'Professional appliance service technicians. It guides your checks; it does not replace your training or the manufacturer’s service information.',
    'faq.q6': 'How much does it cost?',
    'faq.a6': 'Prices will be announced later. To get access now, create an account — we review new accounts and confirm by email.',
    'contact.title': 'Questions or access?',
    'contact.text': 'Write to us:',
    'sticky.open': 'Open FixerCoach',
    'foot.siteLabel': 'Site'
  },
  es: {
    'meta.title': 'FixerCoach — Herramienta de diagnóstico',
    'meta.description': 'Diagnóstico de electrodomésticos paso a paso, diagnóstico del sistema sellado y referencia para técnicos.',
    'nav.label': 'Navegación principal',
    'nav.how': 'Cómo funciona',
    'lang.label': 'Idioma',
    'header.signin': 'Iniciar sesión',
    'hero.eyebrow': 'HECHO PARA TÉCNICOS.',
    'hero.title': 'Sepa qué revisar<br><span class="accent">después.</span>',
    'hero.lead': 'Diagnóstico de electrodomésticos, paso a paso. Revise la pieza correcta, ingrese sus mediciones y vea la causa probable.',
    'dl.browser': 'Abrir en el navegador',
    'byline': 'Desarrollado por App Maker Lab · Naples, Florida.',
    'apl.label': 'Tipos de equipos',
    'apl.title': '6 TIPOS DE EQUIPOS',
    'apl.fridge': 'Refrigeradores y congeladores',
    'apl.washer': 'Lavadoras',
    'apl.dryer': 'Secadoras',
    'apl.dish': 'Lavavajillas',
    'apl.range': 'Hornos y placas de cocción',
    'apl.ice': 'Máquinas de hielo',
    'ft.eyebrow': 'FUNCIONES',
    'ft.title': 'Del síntoma<br>a la causa probable.',
    'ft.lead': 'Ingrese presiones, temperaturas y amperios del compresor. Obtenga una evaluación razonada — baja carga de refrigerante (fuga), restricción, compresor débil y más — y el siguiente paso recomendado.',
    'ft.trees': 'Elija el electrodoméstico y el síntoma. Siga cada prueba paso a paso hasta el resultado.',
    'ft.how': 'Animaciones cortas de cada prueba: dónde colocar las puntas y qué debe medir una pieza que funciona.',
    'ft.cases': 'Sus diagnósticos del sistema sellado quedan guardados en su cuenta, con el número de modelo si lo agrega. Búsquelos por modelo y continúe después.',
    'ft.ref.t': 'Referencia del técnico',
    'ft.ref': 'Tablas de sensores, códigos de error y modos de prueba por electrodoméstico y marca, con verificación de sensores.',
    'ft.voice.t': 'Dígalo. En su idioma.',
    'ft.voice': 'Entrada por voz para las mediciones del sistema sellado en inglés, español, ruso y ucraniano, cuando está activada para su cuenta.',
    'how.eyebrow': 'CÓMO FUNCIONA',
    'how.title': 'Una prueba a la vez.',
    'how.1t': 'Elija el electrodoméstico<br>y el síntoma.',
    'how.1': 'Empiece por el equipo que está reparando y lo que falla.',
    'how.2t': 'Pruébelo.<br>Ingrese sus mediciones.',
    'how.2': 'Siga los pasos y anote lo que encuentra en el equipo.',
    'how.3t': 'Vea la<br>causa probable.',
    'how.3': 'Entienda el resultado y qué verificar después.',
    'foot.place': 'Naples, Florida',
    'foot.linksLabel': 'Legal y soporte',
    'foot.privacy': 'Política de privacidad',
    'foot.terms': 'Términos de uso',
    'foot.support': 'Soporte',
    'foot.delete': 'Eliminar la cuenta',
    'foot.supportLabel': 'Soporte:',
    'title.privacy': 'Política de privacidad — FixerCoach',
    'title.terms': 'Términos de uso — FixerCoach',
    'title.support': 'Soporte — FixerCoach',
    'title.delete': 'Eliminar su cuenta — FixerCoach',
    'page.legal': 'LEGAL',
    'page.help': 'AYUDA',
    'page.account': 'SU CUENTA',
    'note.legalEnglish': 'El texto legal está disponible en inglés.',
    'note.pageEnglish': 'Esta página está disponible en inglés.',
    'nav.features': 'Funciones',
    'nav.faq': 'Preguntas',
    'nav.contact': 'Contacto',
    'nav.menu': 'Menú',
    'cta.access': 'Solicitar acceso',
    'cta.newHere': 'Cree una cuenta: revisamos las cuentas nuevas y confirmamos por correo.',
    'soon.line': 'Android, App Store y Google Play — próximamente',
    'shot.home': 'FixerCoach en un teléfono: la pantalla de inicio con Parts Lookup, New Technician, Diagnostic Trees, How to Diagnose, Sealed System Diagnostics y Diagnostic Cases.',
    'shot.tree': 'Un paso de Diagnostic Trees en FixerCoach: la pregunta de si el termómetro marca más caliente de lo normal, dos respuestas y el botón How to check.',
    'shot.calc': 'Sealed System Diagnostics en FixerCoach: el siguiente paso recomendado para las lecturas ingresadas — una porción de prueba del 15 % de refrigerante o una prueba de igualación de 10 minutos.',
    'ex.eyebrow': 'EJEMPLO',
    'ex.title': 'Pruebe tres pasos reales.',
    'ex.intro': 'Responda como lo haría frente al equipo. Las preguntas y respuestas son las de la app, de su árbol de refrigeradores.',
    'ex.step': 'Paso {n} de 3',
    'ex.continue': 'Continuar en la app',
    'ex.restart': 'Empezar de nuevo',
    'ex.more': 'Las siguientes revisiones siguen en la app.',
    'ex.caption': 'Ejemplo del árbol de refrigeradores',
    'faq.title': 'Preguntas y respuestas',
    'faq.q1': '¿Qué necesito para usarla?',
    'faq.a1': 'Un teléfono o una computadora con navegador web. FixerCoach se abre en el navegador, así que no hay nada que instalar. En el teléfono puede agregarla a la pantalla de inicio.',
    'faq.q2': '¿Funciona sin internet?',
    'faq.a2': 'Para iniciar sesión necesita internet. Diagnostic Trees puede seguir funcionando sin conexión en su dispositivo hasta 30 días después de la última vez que estuvo en línea con su cuenta.',
    'faq.q3': '¿Qué equipos cubre?',
    'faq.a3': 'Seis tipos: refrigeradores y congeladores, lavadoras, secadoras, lavavajillas, hornos y placas de cocción, y máquinas de hielo.',
    'faq.q4': '¿En qué idiomas?',
    'faq.a4': 'Inglés, español, ruso y ucraniano. Puede cambiar el idioma en los ajustes de la app.',
    'faq.q5': '¿Para quién es?',
    'faq.a5': 'Para técnicos profesionales de servicio de electrodomésticos. Guía sus revisiones; no reemplaza su formación ni la información de servicio del fabricante.',
    'faq.q6': '¿Cuánto cuesta?',
    'faq.a6': 'Los precios se anunciarán más adelante. Para obtener acceso ahora, cree una cuenta: revisamos las cuentas nuevas y confirmamos por correo.',
    'contact.title': '¿Preguntas o acceso?',
    'contact.text': 'Escríbanos:',
    'sticky.open': 'Abrir FixerCoach',
    'foot.siteLabel': 'Sitio'
  },
  ru: {
    'meta.title': 'FixerCoach — инструмент диагностики',
    'meta.description': 'Пошаговая диагностика бытовой техники, диагностика холодильного контура и справочник техника.',
    'nav.label': 'Главное меню',
    'nav.how': 'Как это работает',
    'lang.label': 'Язык',
    'header.signin': 'Войти',
    'hero.eyebrow': 'СДЕЛАНО ДЛЯ ТЕХНИКОВ.',
    'hero.title': 'Знайте, что<br>проверить <span class="accent">дальше.</span>',
    'hero.lead': 'Диагностика бытовой техники шаг за шагом. Проверьте нужную деталь, введите измерения и увидите вероятную причину.',
    'dl.browser': 'Открыть в браузере',
    'byline': 'Разработка: App Maker Lab · Нейплс, Флорида.',
    'apl.label': 'Виды техники',
    'apl.title': '6 ВИДОВ ТЕХНИКИ',
    'apl.fridge': 'Холодильники и морозильники',
    'apl.washer': 'Стиральные машины',
    'apl.dryer': 'Сушильные машины',
    'apl.dish': 'Посудомоечные машины',
    'apl.range': 'Духовки и варочные поверхности',
    'apl.ice': 'Льдогенераторы',
    'ft.eyebrow': 'ВОЗМОЖНОСТИ',
    'ft.title': 'От симптома<br>к вероятной причине.',
    'ft.lead': 'Введите давления, температуры и ток компрессора. Получите обоснованную оценку — низкий заряд (утечка), ограничение, слабый компрессор и другое — и рекомендуемый следующий шаг.',
    'ft.trees': 'Выберите технику и жалобу. Пройдите проверки шаг за шагом до результата.',
    'ft.how': 'Короткие анимации каждой проверки: куда ставить щупы и что должна показывать исправная деталь.',
    'ft.cases': 'Диагнозы холодильного контура сохраняются в вашей учётной записи — с номером модели, если вы его укажете. Ищите по модели и продолжайте позже.',
    'ft.ref.t': 'Справочник техника',
    'ft.ref': 'Таблицы сенсоров, коды ошибок и тест-режимы по видам техники и брендам, с проверкой сенсора.',
    'ft.voice.t': 'Говорите. На своём языке.',
    'ft.voice': 'Голосовой ввод показаний холодильного контура на английском, испанском, русском и украинском — если он включён для вашей учётной записи.',
    'how.eyebrow': 'КАК ЭТО РАБОТАЕТ',
    'how.title': 'Одна проверка за раз.',
    'how.1t': 'Выберите технику<br>и симптом.',
    'how.1': 'Начните с того, что ремонтируете, и что не так.',
    'how.2t': 'Проверьте.<br>Введите измерения.',
    'how.2': 'Следуйте шагам и записывайте, что видите у техники.',
    'how.3t': 'Узнайте вероятную<br>причину.',
    'how.3': 'Поймите результат и что проверить дальше.',
    'foot.place': 'Нейплс, Флорида',
    'foot.linksLabel': 'Правовая информация и поддержка',
    'foot.privacy': 'Политика конфиденциальности',
    'foot.terms': 'Условия использования',
    'foot.support': 'Поддержка',
    'foot.delete': 'Удалить учётную запись',
    'foot.supportLabel': 'Поддержка:',
    'title.privacy': 'Политика конфиденциальности — FixerCoach',
    'title.terms': 'Условия использования — FixerCoach',
    'title.support': 'Поддержка — FixerCoach',
    'title.delete': 'Удаление учётной записи — FixerCoach',
    'page.legal': 'ПРАВОВАЯ ИНФОРМАЦИЯ',
    'page.help': 'ПОМОЩЬ',
    'page.account': 'УЧЁТНАЯ ЗАПИСЬ',
    'note.legalEnglish': 'Юридический текст приведён на английском языке.',
    'note.pageEnglish': 'Эта страница — на английском языке.',
    'nav.features': 'Возможности',
    'nav.faq': 'Вопросы',
    'nav.contact': 'Контакты',
    'nav.menu': 'Меню',
    'cta.access': 'Получить доступ',
    'cta.newHere': 'Создайте аккаунт — мы проверяем новые аккаунты и подтверждаем по почте.',
    'soon.line': 'Android, App Store и Google Play — скоро',
    'shot.home': 'FixerCoach на телефоне: главный экран — Parts Lookup, New Technician, Diagnostic Trees, How to Diagnose, Sealed System Diagnostics и Diagnostic Cases.',
    'shot.tree': 'Шаг Diagnostic Trees в FixerCoach: вопрос, теплее ли нормы показывает термометр, два ответа и кнопка How to check.',
    'shot.calc': 'Sealed System Diagnostics в FixerCoach: рекомендуемый следующий шаг по введённым показаниям — пробная порция хладагента 15 % или тест выравнивания на 10 минут.',
    'ex.eyebrow': 'ПРИМЕР',
    'ex.title': 'Пройдите три настоящих шага.',
    'ex.intro': 'Отвечайте так, как ответили бы у техники. Вопросы и ответы — из самого приложения, из дерева холодильника.',
    'ex.step': 'Шаг {n} из 3',
    'ex.continue': 'Продолжить в приложении',
    'ex.restart': 'Начать заново',
    'ex.more': 'Следующие проверки — в приложении.',
    'ex.caption': 'Пример из дерева холодильника',
    'faq.title': 'Вопросы и ответы',
    'faq.q1': 'Что нужно, чтобы пользоваться?',
    'faq.a1': 'Телефон или компьютер с браузером. FixerCoach открывается в браузере, устанавливать ничего не нужно. На телефоне его можно добавить на главный экран.',
    'faq.q2': 'Работает ли без интернета?',
    'faq.a2': 'Для входа нужен интернет. Diagnostic Trees может работать без сети на вашем устройстве до 30 дней после того, как вы последний раз были онлайн со своим аккаунтом.',
    'faq.q3': 'Какая техника?',
    'faq.a3': 'Шесть видов: холодильники и морозильники, стиральные машины, сушильные машины, посудомоечные машины, духовки и варочные поверхности, льдогенераторы.',
    'faq.q4': 'На каких языках?',
    'faq.a4': 'Английский, испанский, русский и украинский. Язык меняется в настройках приложения.',
    'faq.q5': 'Для кого?',
    'faq.a5': 'Для профессиональных техников по ремонту бытовой техники. Приложение ведёт по проверкам, но не заменяет вашу подготовку и сервисную документацию производителя.',
    'faq.q6': 'Сколько стоит?',
    'faq.a6': 'Цены объявим позже. Чтобы получить доступ сейчас, создайте аккаунт — мы проверяем новые аккаунты и подтверждаем по почте.',
    'contact.title': 'Вопросы или доступ?',
    'contact.text': 'Напишите нам:',
    'sticky.open': 'Открыть FixerCoach',
    'foot.siteLabel': 'Сайт'
  },
  uk: {
    'meta.title': 'FixerCoach — інструмент діагностики',
    'meta.description': 'Покрокова діагностика побутової техніки, діагностика холодильного контуру й довідник техніка.',
    'nav.label': 'Головне меню',
    'nav.how': 'Як це працює',
    'lang.label': 'Мова',
    'header.signin': 'Увійти',
    'hero.eyebrow': 'СТВОРЕНО ДЛЯ ТЕХНІКІВ.',
    'hero.title': 'Знайте, що<br>перевірити <span class="accent">далі.</span>',
    'hero.lead': 'Діагностика побутової техніки крок за кроком. Перевірте потрібну деталь, введіть вимірювання й побачите ймовірну причину.',
    'dl.browser': 'Відкрити в браузері',
    'byline': 'Розробка: App Maker Lab · Нейплс, Флорида.',
    'apl.label': 'Види техніки',
    'apl.title': '6 ВИДІВ ТЕХНІКИ',
    'apl.fridge': 'Холодильники та морозильники',
    'apl.washer': 'Пральні машини',
    'apl.dryer': 'Сушильні машини',
    'apl.dish': 'Посудомийні машини',
    'apl.range': 'Духовки й варильні поверхні',
    'apl.ice': 'Льодогенератори',
    'ft.eyebrow': 'МОЖЛИВОСТІ',
    'ft.title': 'Від симптому<br>до ймовірної причини.',
    'ft.lead': 'Введіть тиски, температури й струм компресора. Отримайте обґрунтовану оцінку — недозаряд холодоагенту (витік), обмеження, слабкий компресор тощо — і рекомендований наступний крок.',
    'ft.trees': 'Виберіть техніку та скаргу. Пройдіть перевірки крок за кроком до результату.',
    'ft.how': 'Короткі анімації кожної перевірки: куди ставити щупи та що має показувати справна деталь.',
    'ft.cases': 'Діагнози холодильного контуру зберігаються у вашому обліковому записі — з номером моделі, якщо ви його вкажете. Шукайте за моделлю й продовжуйте пізніше.',
    'ft.ref.t': 'Довідник техніка',
    'ft.ref': 'Таблиці сенсорів, коди помилок і тест-режими за видами техніки та брендами, з перевіркою сенсора.',
    'ft.voice.t': 'Говоріть. Своєю мовою.',
    'ft.voice': 'Голосове введення показників холодильного контуру англійською, іспанською, російською та українською — якщо його ввімкнено для вашого облікового запису.',
    'how.eyebrow': 'ЯК ЦЕ ПРАЦЮЄ',
    'how.title': 'Одна перевірка за раз.',
    'how.1t': 'Виберіть техніку<br>і симптом.',
    'how.1': 'Почніть із того, що ремонтуєте, і що не так.',
    'how.2t': 'Перевірте.<br>Введіть вимірювання.',
    'how.2': 'Виконуйте кроки й записуйте, що бачите біля техніки.',
    'how.3t': 'Дізнайтеся ймовірну<br>причину.',
    'how.3': 'Зрозумійте результат і що перевірити далі.',
    'foot.place': 'Нейплс, Флорида',
    'foot.linksLabel': 'Правова інформація та підтримка',
    'foot.privacy': 'Політика конфіденційності',
    'foot.terms': 'Умови використання',
    'foot.support': 'Підтримка',
    'foot.delete': 'Видалити обліковий запис',
    'foot.supportLabel': 'Підтримка:',
    'title.privacy': 'Політика конфіденційності — FixerCoach',
    'title.terms': 'Умови використання — FixerCoach',
    'title.support': 'Підтримка — FixerCoach',
    'title.delete': 'Видалення облікового запису — FixerCoach',
    'page.legal': 'ПРАВОВА ІНФОРМАЦІЯ',
    'page.help': 'ДОПОМОГА',
    'page.account': 'ОБЛІКОВИЙ ЗАПИС',
    'note.legalEnglish': 'Юридичний текст наведено англійською мовою.',
    'note.pageEnglish': 'Ця сторінка — англійською мовою.',
    'nav.features': 'Можливості',
    'nav.faq': 'Питання',
    'nav.contact': 'Контакти',
    'nav.menu': 'Меню',
    'cta.access': 'Отримати доступ',
    'cta.newHere': 'Створіть акаунт — ми перевіряємо нові акаунти й підтверджуємо поштою.',
    'soon.line': 'Android, App Store і Google Play — незабаром',
    'shot.home': 'FixerCoach на телефоні: головний екран — Parts Lookup, New Technician, Diagnostic Trees, How to Diagnose, Sealed System Diagnostics і Diagnostic Cases.',
    'shot.tree': 'Крок Diagnostic Trees у FixerCoach: питання, чи показує термометр тепліше за норму, дві відповіді й кнопка How to check.',
    'shot.calc': 'Sealed System Diagnostics у FixerCoach: рекомендований наступний крок за введеними показами — пробна порція холодоагенту 15 % або тест вирівнювання на 10 хвилин.',
    'ex.eyebrow': 'ПРИКЛАД',
    'ex.title': 'Пройдіть три справжні кроки.',
    'ex.intro': 'Відповідайте так, як відповіли б біля техніки. Питання й відповіді — із самого застосунку, з дерева холодильника.',
    'ex.step': 'Крок {n} з 3',
    'ex.continue': 'Продовжити в застосунку',
    'ex.restart': 'Почати знову',
    'ex.more': 'Наступні перевірки — у застосунку.',
    'ex.caption': 'Приклад із дерева холодильника',
    'faq.title': 'Питання й відповіді',
    'faq.q1': 'Що потрібно, щоб користуватися?',
    'faq.a1': 'Телефон або комп’ютер із браузером. FixerCoach відкривається в браузері, нічого встановлювати не треба. На телефоні його можна додати на головний екран.',
    'faq.q2': 'Чи працює без інтернету?',
    'faq.a2': 'Для входу потрібен інтернет. Diagnostic Trees може працювати без мережі на вашому пристрої до 30 днів після того, як ви востаннє були онлайн зі своїм акаунтом.',
    'faq.q3': 'Яка техніка?',
    'faq.a3': 'Шість видів: холодильники та морозильники, пральні машини, сушильні машини, посудомийні машини, духовки й варильні поверхні, льодогенератори.',
    'faq.q4': 'Якими мовами?',
    'faq.a4': 'Англійська, іспанська, російська й українська. Мову можна змінити в налаштуваннях застосунку.',
    'faq.q5': 'Для кого?',
    'faq.a5': 'Для професійних техніків із ремонту побутової техніки. Застосунок веде перевірками, але не замінює вашої підготовки й сервісної документації виробника.',
    'faq.q6': 'Скільки коштує?',
    'faq.a6': 'Ціни оголосимо пізніше. Щоб отримати доступ зараз, створіть акаунт — ми перевіряємо нові акаунти й підтверджуємо поштою.',
    'contact.title': 'Питання чи доступ?',
    'contact.text': 'Напишіть нам:',
    'sticky.open': 'Відкрити FixerCoach',
    'foot.siteLabel': 'Сайт'
  }
};
/* EXAMPLE:BEGIN - three real steps of the refrigerator tree, word for word from
   lib/diagnostic-guides/comparison/refrigerator-field.v4.json (refrigerator-field-guide v4, the tree the app uses;
   checked by artifacts/web-app/tests/site3-fixercoach-domain.test.mjs). Nothing is added to the tree's text. */
var EXAMPLE = {"tree": "refrigerator-field-guide", "version": 4, "path": {"en": ["Refrigerators and freezers", "Not cooling or cooling poorly"], "es": ["Refrigeradores y congeladores", "No enfría o enfría poco"], "ru": ["Холодильники и морозильники", "Не холодит или плохо холодит"], "uk": ["Холодильники й морозильники", "Не холодить або погано холодить"]}, "start": "N_REAL", "steps": ["N_REAL", "N_SETUP", "N_DOOR"], "nodes": {"N_REAL": {"q": {"en": "Does the thermometer read warmer than normal?", "es": "¿El termómetro marca más caliente de lo normal?", "ru": "Термометр показывает теплее нормы?", "uk": "Термометр показує тепліше за норму?"}, "note": {"en": "Norm at 37 °F / 0 °F: fresh food 34–42 °F (1–5 °C), freezer −8…+6 °F (−22…−14 °C). Warmer after loading or defrost is no fault.", "es": "Normal a 37 °F / 0 °F: refrigerador 34–42 °F (1–5 °C), congelador −8 a +6 °F (−22 a −14 °C). Tras cargar o deshielo, más caliente no es falla.", "ru": "Норма при 37 °F / 0 °F: холодильная 34–42 °F (1–5 °C), морозилка −8…+6 °F (−22…−14 °C). После загрузки или оттайки теплее — не поломка.", "uk": "Норма при 37 °F / 0 °F: холодильна 34–42 °F (1–5 °C), морозильна −8…+6 °F (−22…−14 °C). Після завантаження чи відтавання тепліше — не поломка."}, "answers": [{"id": "warm", "next": "N_SETUP", "label": {"en": "Yes, warmer than normal", "es": "Sí, más caliente de lo normal", "ru": "Да, теплее нормы", "uk": "Так, тепліше за норму"}}, {"id": "normal", "next": "N_TEMP_OK", "label": {"en": "No, it is normal", "es": "No, está normal", "ru": "Нет, в норме", "uk": "Ні, у нормі"}}]}, "N_SETUP": {"q": {"en": "Is cooling on, Demo / Showroom off and the setting right?", "es": "¿El enfriamiento está encendido, el modo Demo / Showroom apagado y la temperatura bien fijada?", "ru": "Охлаждение включено, Demo / Showroom выключен, уставка правильная?", "uk": "Охолодження ввімкнене, Demo / Showroom вимкнений, уставка правильна?"}, "note": {"en": "Demo (Showroom): lights and display work, the compressor does not. Setting: 37 °F fresh food, 0 °F freezer.", "es": "Demo (Showroom): luces y pantalla funcionan, el compresor no. Ajuste: 37 °F refrigerador, 0 °F congelador.", "ru": "Demo (Showroom): свет и дисплей работают, компрессор нет. Уставка: 37 °F холодильная, 0 °F морозилка.", "uk": "Demo (Showroom): світло й дисплей працюють, компресор ні. Уставка: 37 °F холодильна, 0 °F морозильна."}, "answers": [{"id": "ok", "next": "N_DOOR", "label": {"en": "Yes, all correct", "es": "Sí, todo bien", "ru": "Да, всё правильно", "uk": "Так, усе правильно"}}, {"id": "wrong", "next": "R_SETTINGS", "label": {"en": "No", "es": "No", "ru": "Нет", "uk": "Ні"}}]}, "N_DOOR": {"q": {"en": "Do the doors close tight, with the gaskets sealing all the way around?", "es": "¿Las puertas cierran bien y los empaques sellan en todo el contorno?", "ru": "Двери закрываются плотно, уплотнители прилегают по всему периметру?", "uk": "Двері зачиняються щільно, ущільнювачі прилягають по всьому периметру?"}, "note": {"en": "Look for drawers or food in the way, a sagging hinge, a torn door gasket.", "es": "Revise cajones o alimentos que estorben, bisagra caída, empaque (door gasket) roto.", "ru": "Мешающие ящики или продукты, перекос петли, порванный уплотнитель (door gasket).", "uk": "Шухляди чи продукти, що заважають, перекіс петлі, порваний ущільнювач (door gasket)."}, "answers": [{"id": "tight", "next": "SOURCE_ROUTE", "label": {"en": "Yes", "es": "Sí", "ru": "Да", "uk": "Так"}}, {"id": "leaks", "next": "R_DOOR", "label": {"en": "No", "es": "No", "ru": "Нет", "uk": "Ні"}}]}, "R_SETTINGS": {"q": {"en": "Wrong setting: Demo, cooling off or the set temperature", "es": "Ajuste incorrecto: Demo, enfriamiento apagado o la temperatura fijada", "ru": "Неверная настройка: Demo, охлаждение выключено или уставка", "uk": "Неправильне налаштування: Demo, охолодження вимкнене або уставка"}, "action": {"en": "Correct the setting and check the temperature after 24 hours.", "es": "Corrija el ajuste y revise la temperatura después de 24 horas.", "ru": "Исправьте настройку и проверьте температуру через 24 часа.", "uk": "Виправте налаштування й перевірте температуру через 24 години."}}, "R_DOOR": {"q": {"en": "The door does not seal: hinge, door gasket or something in the way", "es": "La puerta no sella: bisagra, empaque (door gasket) o algo que estorba", "ru": "Дверь не прилегает: петля, уплотнитель (door gasket) или помеха", "uk": "Двері не прилягають: петля, ущільнювач (door gasket) або перешкода"}, "action": {"en": "Fix the hinge or replace the gasket, remove what is in the way. Check the temperature after 24 hours.", "es": "Repare la bisagra o cambie el empaque, quite lo que estorba. Revise la temperatura después de 24 horas.", "ru": "Почините петлю или замените уплотнитель, уберите помеху. Проверьте температуру через 24 часа.", "uk": "Полагодьте петлю або замініть ущільнювач, приберіть перешкоду. Перевірте температуру через 24 години."}}, "N_TEMP_OK": {"q": {"en": "The section holds temperature now", "es": "El compartimento mantiene la temperatura ahora", "ru": "Сейчас камера держит температуру", "uk": "Зараз камера тримає температуру"}, "note": {"en": "Tell the customer: the temperature is normal now; avoid loading a lot of warm food at once. Record the reading. Do not replace parts.", "es": "Al cliente: la temperatura está normal ahora; no cargue muchos alimentos calientes a la vez. Anote la medición. No cambie piezas.", "ru": "Клиенту: температура сейчас в норме; не загружайте сразу много тёплых продуктов. Запишите замер. Детали не меняйте.", "uk": "Клієнтові: температура зараз у нормі; не завантажуйте одразу багато теплих продуктів. Запишіть замір. Деталі не міняйте."}}, "SOURCE_ROUTE": {"continues": true}}};
/* EXAMPLE:END */
/* Language: EN / ES / RU / UK. Default = the browser language when it is one of the four, otherwise English.
   The choice is remembered on this device only (localStorage, guarded). No cookies, no requests. */
var LANGS = ['en', 'es', 'ru', 'uk'];
var STORE_KEY = 'fixercoach-site-lang';
var current = 'en';
function readSaved() { try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; } }
function save(lang) { try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* private mode: not remembered */ } }
function browserLang() {
  var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
  for (var i = 0; i < list.length; i++) {
    var code = String(list[i] || '').toLowerCase().split('-')[0];
    if (LANGS.indexOf(code) !== -1) return code;
  }
  return 'en';
}
function t(key) { var d = DICT[current] || DICT.en; return d[key] != null ? d[key] : DICT.en[key]; }
function applyLang(lang) {
  current = lang;
  var d = DICT[lang] || DICT.en;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var v = t(el.getAttribute('data-i18n'));
    if (v != null) el.textContent = v;
  });
  // Values used here are fixed strings from DICT in this file (line breaks / accent only) - never user input.
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
    var v = t(el.getAttribute('data-i18n-html'));
    if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
    el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
      var p = pair.split(':'), v = t(p[1]);
      if (v != null) el.setAttribute(p[0], v);
    });
  });
  // Home page: its title and description; other pages (body data-page): their own title, the English description stays.
  var page = document.body.getAttribute('data-page');
  var title = page ? t('title.' + page) : d['meta.title'];
  if (title) document.title = title;
  var desc = document.querySelector('meta[name=description]');
  if (!page && desc && d['meta.description']) desc.setAttribute('content', d['meta.description']);
  // "Provided in English" notes: shown in every language except English.
  document.querySelectorAll('[data-not-en]').forEach(function (el) { el.hidden = lang === 'en'; });
  document.querySelectorAll('select.lang').forEach(function (s) { s.value = lang; });
  renderExample();
}

/* Live example (home page): the tree's own question, note and answers; Yes / No move to the next real step. The
   ends show the tree's own text and a link to the app - no diagnosis of our own. */
var card = document.querySelector('[data-example]');
var exAt = EXAMPLE.start;
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function renderExample() {
  if (!card) return;
  var node = EXAMPLE.nodes[exAt], lang = current;
  var pick = function (o) { return o ? (o[lang] != null ? o[lang] : o.en) : ''; };
  var stepNo = EXAMPLE.steps.indexOf(exAt);
  card.querySelector('[data-ex-path]').textContent = pick(EXAMPLE.path).join(' · ');
  var step = card.querySelector('[data-ex-step]');
  step.hidden = stepNo === -1;
  step.textContent = t('ex.step').replace('{n}', String(stepNo + 1));
  var q = card.querySelector('[data-ex-q]'), note = card.querySelector('[data-ex-note]');
  q.textContent = node.continues ? t('ex.more') : pick(node.q);
  var noteText = node.note ? pick(node.note) : node.action ? pick(node.action) : '';
  note.textContent = noteText; note.hidden = !noteText;
  card.classList.toggle('is-end', stepNo === -1);
  var box = card.querySelector('[data-ex-answers]');
  box.textContent = '';
  (node.answers || []).forEach(function (a) {
    var b = el('button', 'btn btn-quiet ex-answer', pick(a.label));
    b.type = 'button';
    b.addEventListener('click', function () { exAt = a.next; renderExample(); focusCard(); });
    box.appendChild(b);
  });
  card.querySelector('[data-ex-end]').hidden = stepNo !== -1;
}
function focusCard() { var h = card.querySelector('[data-ex-q]'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
if (card) card.querySelector('[data-ex-restart]').addEventListener('click', function () { exAt = EXAMPLE.start; renderExample(); focusCard(); });

var saved = readSaved();
applyLang(LANGS.indexOf(saved) !== -1 ? saved : browserLang());
document.querySelectorAll('select.lang').forEach(function (s) {
  s.addEventListener('change', function () {
    var lang = LANGS.indexOf(s.value) !== -1 ? s.value : 'en';
    save(lang);
    applyLang(lang);
  });
});

/* Phone menu: the button opens the same four links as the computer header. */
var menuBtn = document.querySelector('.menu-btn'), nav = document.getElementById('site-nav');
function setMenu(open) { if (!menuBtn) return; menuBtn.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); }
if (menuBtn && nav) {
  menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
}

/* Phone "Open" bar: appears once the first screen's buttons have scrolled away (CSS shows it on phones only). */
var bar = document.querySelector('[data-sticky-open]'), heroActions = document.querySelector('[data-hero-actions]');
if (bar && heroActions && 'IntersectionObserver' in window) {
  new IntersectionObserver(function (entries) {
    var e = entries[0];
    bar.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0);
  }).observe(heroActions);
} else if (bar) bar.classList.add('show');
