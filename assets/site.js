/* FixerCoach public site fixercoachapp.com (SITE1/SITE2, SITE3 2026-12-09): the text of every page in four
   languages and the language switch. No requests, no cookies, no analytics.
   The Privacy Policy, Terms of Use, Support and Delete account pages keep their body text in English (lang="en" on
   the article); only the header, the footer and the note "provided in English" follow the language choice.
   Android download: the real file appears after AND1. Until then APK_URL stays the placeholder below (the only
   place it is set) and every "Download for Android" button is secondary, marked "Coming soon", and only shows a
   short note when pressed.
   AFTER AND1 swap the buttons back: "Download for Android" = primary (class btn-main, first), "Open in browser" =
   secondary (class btn-quiet) - in the hero and the download card; the end bar gets the download button again. */
var APK_URL = '[APK URL]';
var DICT = {
  en: {
    'meta.title': 'FixerCoach — Smart Diagnostic Tool',
    'meta.description': 'Step-by-step appliance diagnostics, sealed system diagnostics and a technician reference.',
    'nav.label': 'Main navigation', 'nav.tools': 'The tools', 'nav.how': 'How it works',
    'lang.label': 'Language', 'header.signin': 'Sign in',
    'hero.eyebrow': 'MADE FOR TECHNICIANS.',
    'hero.title': 'Know what<br>to check <span class="accent">next.</span>',
    'hero.lead': 'Appliance diagnostics, one step at a time. Check the right part, enter your readings, and see the likely cause.',
    'dl.android': 'Download for Android', 'dl.browser': 'Open in browser',
    'dl.soonNote': 'The Android app file will be here soon. For now, open FixerCoach in your browser.',
    'soon': 'Coming soon', 'soon.lower': 'coming soon',
    'byline': 'Made by App Maker Lab · Naples, Florida.',
    'demo.label': 'Illustrative diagnostic interface', 'demo.top': 'GUIDED DIAGNOSTICS', 'demo.appliance': 'Refrigerator',
    'demo.applianceCap': 'APPLIANCE', 'demo.symptom': 'Not cooling', 'demo.step': 'YOUR NEXT CHECK',
    'demo.q': 'Is the compressor running?', 'demo.qcopy': 'Check the compressor, then select what you find.',
    'demo.yes': 'Yes', 'demo.no': 'No', 'demo.how': 'How to check', 'demo.caption': 'Illustrative interface',
    'apl.label': 'Supported appliance categories', 'apl.title': 'MADE FOR THE APPLIANCES YOU SERVICE',
    'apl.fridge': 'Refrigerators & freezers', 'apl.washer': 'Washers', 'apl.dryer': 'Dryers', 'apl.dish': 'Dishwashers',
    'apl.range': 'Ovens & cooktops', 'apl.ice': 'Ice makers',
    'get.eyebrow': 'GET THE APP', 'get.title': 'Your tools.<br>Your way to work.',
    'get.intro': 'On your phone or in your browser. Start here.', 'get.kicker': 'FOR ALL TECHNICIANS',
    'get.cardText': 'Your diagnostic tools and technician reference, ready for the next call.',
    'inst.title': 'How to install on Android',
    'inst.1t': 'Download', 'inst.1': 'Save the Android app file.',
    'inst.2t': 'Open the file', 'inst.2': 'Find it in Downloads.',
    'inst.3t': 'Allow once', 'inst.3': 'Allow installation from your browser when asked.',
    'inst.4t': 'Install & sign in', 'inst.4': 'Open the app and sign in.',
    'inst.foot': 'The Android download is an app file. Google Play is coming soon.',
    'ft.eyebrow': 'THE TOOLS BEHIND YOUR NEXT CHECK', 'ft.title': 'From a symptom<br>to a likely cause.',
    'ft.intro': 'Guidance you can use at the appliance, with your own measurements.',
    'ft.lead.t': 'Make sense of your sealed system readings.',
    'ft.lead': 'Enter pressures, temperatures and compressor amps. Get a reasoned assessment — low charge (leak), restriction, weak compressor and more — plus the recommended next step.',
    'ft.fields': 'Illustrative input fields', 'ft.m.p': 'Pressure', 'ft.m.t': 'Temperature', 'ft.m.a': 'Compressor current', 'ft.m.n': 'Next step',
    'ft.trees': 'Choose the appliance and the complaint. Follow each check step by step to a result.',
    'ft.how': 'Short animations of each check: where to put the probes and what a working part should read.',
    'ft.cases': 'Your sealed system diagnoses stay saved in your account, with the model number if you add it. Find them by model and continue later.',
    'ft.ref.t': 'Technician reference',
    'ft.ref': 'Sensor tables, error codes and test modes by appliance and brand, with a sensor check.',
    'ft.voice.t': 'Speak it. In your language.',
    'ft.voice': 'Voice input for your sealed system readings in English, Spanish, Russian and Ukrainian, when it is turned on for your account.',
    'how.eyebrow': 'HOW IT WORKS', 'how.title': 'One check at a time.',
    'how.1t': 'Choose the appliance<br>and symptom.', 'how.1': 'Start with what you’re working on and what’s going wrong.',
    'how.2t': 'Check it.<br>Enter your readings.', 'how.2': 'Follow the steps and record what you find at the appliance.',
    'how.3t': 'See the<br>likely cause.', 'how.3': 'Understand the result and what to verify next.',
    'end.title': 'Ready for the next check?', 'end.text': 'Open FixerCoach in your browser. The Android app is coming soon.',
    'foot.downloads': 'Downloads',
    'foot.place': 'Naples, Florida', 'foot.linksLabel': 'Legal and support', 'foot.privacy': 'Privacy Policy',
    'foot.terms': 'Terms of Use', 'foot.support': 'Support', 'foot.delete': 'Delete account', 'foot.supportLabel': 'Support:',
    'title.privacy': 'Privacy Policy — FixerCoach', 'title.terms': 'Terms of Use — FixerCoach',
    'title.support': 'Support — FixerCoach', 'title.delete': 'Delete your account — FixerCoach',
    'page.legal': 'LEGAL', 'page.help': 'HELP', 'page.account': 'YOUR ACCOUNT',
    'note.legalEnglish': 'Legal text is provided in English.', 'note.pageEnglish': 'This page is provided in English.'
  },
  es: {
    'meta.title': 'FixerCoach — Herramienta de diagnóstico',
    'meta.description': 'Diagnóstico de electrodomésticos paso a paso, diagnóstico del sistema sellado y referencia para técnicos.',
    'nav.label': 'Navegación principal', 'nav.tools': 'Herramientas', 'nav.how': 'Cómo funciona',
    'lang.label': 'Idioma', 'header.signin': 'Iniciar sesión',
    'hero.eyebrow': 'HECHO PARA TÉCNICOS.',
    'hero.title': 'Sepa qué revisar<br><span class="accent">después.</span>',
    'hero.lead': 'Diagnóstico de electrodomésticos, paso a paso. Revise la pieza correcta, ingrese sus mediciones y vea la causa probable.',
    'dl.android': 'Descargar para Android', 'dl.browser': 'Abrir en el navegador',
    'dl.soonNote': 'El archivo de la app para Android estará aquí pronto. Por ahora, abra FixerCoach en el navegador.',
    'soon': 'Próximamente', 'soon.lower': 'próximamente',
    'byline': 'Desarrollado por App Maker Lab · Naples, Florida.',
    'demo.label': 'Interfaz de diagnóstico ilustrativa', 'demo.top': 'DIAGNÓSTICO GUIADO', 'demo.appliance': 'Refrigerador',
    'demo.applianceCap': 'ELECTRODOMÉSTICO', 'demo.symptom': 'No enfría', 'demo.step': 'SU SIGUIENTE PRUEBA',
    'demo.q': '¿Está funcionando el compresor?', 'demo.qcopy': 'Revise el compresor y elija lo que encuentre.',
    'demo.yes': 'Sí', 'demo.no': 'No', 'demo.how': 'Cómo comprobar', 'demo.caption': 'Interfaz ilustrativa',
    'apl.label': 'Tipos de electrodomésticos', 'apl.title': 'PARA LOS ELECTRODOMÉSTICOS QUE USTED REPARA',
    'apl.fridge': 'Refrigeradores y congeladores', 'apl.washer': 'Lavadoras', 'apl.dryer': 'Secadoras', 'apl.dish': 'Lavavajillas',
    'apl.range': 'Hornos y placas de cocción', 'apl.ice': 'Máquinas de hielo',
    'get.eyebrow': 'OBTENGA LA APP', 'get.title': 'Sus herramientas.<br>A su manera.',
    'get.intro': 'En su teléfono o en el navegador. Empiece aquí.', 'get.kicker': 'PARA TODOS LOS TÉCNICOS',
    'get.cardText': 'Sus herramientas de diagnóstico y la referencia del técnico, listas para la próxima visita.',
    'inst.title': 'Cómo instalar en Android',
    'inst.1t': 'Descargue', 'inst.1': 'Guarde el archivo de la app para Android.',
    'inst.2t': 'Abra el archivo', 'inst.2': 'Búsquelo en Descargas.',
    'inst.3t': 'Permita una vez', 'inst.3': 'Cuando se le pida, permita la instalación desde el navegador.',
    'inst.4t': 'Instale e inicie sesión', 'inst.4': 'Abra la app e inicie sesión.',
    'inst.foot': 'La descarga para Android es un archivo de app. Google Play estará disponible próximamente.',
    'ft.eyebrow': 'LAS HERRAMIENTAS DETRÁS DE SU SIGUIENTE PRUEBA', 'ft.title': 'Del síntoma<br>a la causa probable.',
    'ft.intro': 'Orientación para usar junto al electrodoméstico, con sus propias mediciones.',
    'ft.lead.t': 'Entienda las lecturas de su sistema sellado.',
    'ft.lead': 'Ingrese presiones, temperaturas y amperios del compresor. Obtenga una evaluación razonada — baja carga de refrigerante (fuga), restricción, compresor débil y más — y el siguiente paso recomendado.',
    'ft.fields': 'Campos de entrada ilustrativos', 'ft.m.p': 'Presión', 'ft.m.t': 'Temperatura', 'ft.m.a': 'Corriente del compresor', 'ft.m.n': 'Siguiente paso',
    'ft.trees': 'Elija el electrodoméstico y el síntoma. Siga cada prueba paso a paso hasta el resultado.',
    'ft.how': 'Animaciones cortas de cada prueba: dónde colocar las puntas y qué debe medir una pieza que funciona.',
    'ft.cases': 'Sus diagnósticos del sistema sellado quedan guardados en su cuenta, con el número de modelo si lo agrega. Búsquelos por modelo y continúe después.',
    'ft.ref.t': 'Referencia del técnico',
    'ft.ref': 'Tablas de sensores, códigos de error y modos de prueba por electrodoméstico y marca, con verificación de sensores.',
    'ft.voice.t': 'Dígalo. En su idioma.',
    'ft.voice': 'Entrada por voz para las mediciones del sistema sellado en inglés, español, ruso y ucraniano, cuando está activada para su cuenta.',
    'how.eyebrow': 'CÓMO FUNCIONA', 'how.title': 'Una prueba a la vez.',
    'how.1t': 'Elija el electrodoméstico<br>y el síntoma.', 'how.1': 'Empiece por el equipo que está reparando y lo que falla.',
    'how.2t': 'Pruébelo.<br>Ingrese sus mediciones.', 'how.2': 'Siga los pasos y anote lo que encuentra en el equipo.',
    'how.3t': 'Vea la<br>causa probable.', 'how.3': 'Entienda el resultado y qué verificar después.',
    'end.title': '¿Listo para la siguiente prueba?', 'end.text': 'Abra FixerCoach en el navegador. La app para Android llegará pronto.',
    'foot.downloads': 'Descargas',
    'foot.place': 'Naples, Florida', 'foot.linksLabel': 'Legal y soporte', 'foot.privacy': 'Política de privacidad',
    'foot.terms': 'Términos de uso', 'foot.support': 'Soporte', 'foot.delete': 'Eliminar la cuenta', 'foot.supportLabel': 'Soporte:',
    'title.privacy': 'Política de privacidad — FixerCoach', 'title.terms': 'Términos de uso — FixerCoach',
    'title.support': 'Soporte — FixerCoach', 'title.delete': 'Eliminar su cuenta — FixerCoach',
    'page.legal': 'LEGAL', 'page.help': 'AYUDA', 'page.account': 'SU CUENTA',
    'note.legalEnglish': 'El texto legal está disponible en inglés.', 'note.pageEnglish': 'Esta página está disponible en inglés.'
  },
  ru: {
    'meta.title': 'FixerCoach — инструмент диагностики',
    'meta.description': 'Пошаговая диагностика бытовой техники, диагностика холодильного контура и справочник техника.',
    'nav.label': 'Главное меню', 'nav.tools': 'Инструменты', 'nav.how': 'Как это работает',
    'lang.label': 'Язык', 'header.signin': 'Войти',
    'hero.eyebrow': 'СДЕЛАНО ДЛЯ ТЕХНИКОВ.',
    'hero.title': 'Знайте, что<br>проверить <span class="accent">дальше.</span>',
    'hero.lead': 'Диагностика бытовой техники шаг за шагом. Проверьте нужную деталь, введите измерения и увидите вероятную причину.',
    'dl.android': 'Скачать для Android', 'dl.browser': 'Открыть в браузере',
    'dl.soonNote': 'Файл приложения для Android скоро появится здесь. Пока откройте FixerCoach в браузере.',
    'soon': 'Скоро', 'soon.lower': 'скоро',
    'byline': 'Разработка: App Maker Lab · Нейплс, Флорида.',
    'demo.label': 'Пример экрана диагностики', 'demo.top': 'ПОШАГОВАЯ ДИАГНОСТИКА', 'demo.appliance': 'Холодильник',
    'demo.applianceCap': 'ТЕХНИКА', 'demo.symptom': 'Не охлаждает', 'demo.step': 'СЛЕДУЮЩАЯ ПРОВЕРКА',
    'demo.q': 'Компрессор работает?', 'demo.qcopy': 'Проверьте компрессор и выберите, что вы видите.',
    'demo.yes': 'Да', 'demo.no': 'Нет', 'demo.how': 'Как проверить', 'demo.caption': 'Пример интерфейса',
    'apl.label': 'Виды техники', 'apl.title': 'ДЛЯ ТЕХНИКИ, КОТОРУЮ ВЫ ОБСЛУЖИВАЕТЕ',
    'apl.fridge': 'Холодильники и морозильники', 'apl.washer': 'Стиральные машины', 'apl.dryer': 'Сушильные машины', 'apl.dish': 'Посудомоечные машины',
    'apl.range': 'Духовки и варочные поверхности', 'apl.ice': 'Льдогенераторы',
    'get.eyebrow': 'УСТАНОВИТЕ ПРИЛОЖЕНИЕ', 'get.title': 'Ваши инструменты.<br>Как вам удобно.',
    'get.intro': 'На телефоне или в браузере. Начните здесь.', 'get.kicker': 'ДЛЯ ВСЕХ ТЕХНИКОВ',
    'get.cardText': 'Инструменты диагностики и справочник техника — готовы к следующему вызову.',
    'inst.title': 'Как установить на Android',
    'inst.1t': 'Скачайте', 'inst.1': 'Сохраните файл приложения для Android.',
    'inst.2t': 'Откройте файл', 'inst.2': 'Найдите его в «Загрузках».',
    'inst.3t': 'Разрешите один раз', 'inst.3': 'Когда телефон спросит, разрешите установку из браузера.',
    'inst.4t': 'Установите и войдите', 'inst.4': 'Откройте приложение и войдите.',
    'inst.foot': 'Для Android скачивается файл приложения. Google Play — скоро.',
    'ft.eyebrow': 'ИНСТРУМЕНТЫ ДЛЯ СЛЕДУЮЩЕЙ ПРОВЕРКИ', 'ft.title': 'От симптома<br>к вероятной причине.',
    'ft.intro': 'Подсказки прямо у техники — по вашим собственным измерениям.',
    'ft.lead.t': 'Разберитесь в показаниях холодильного контура.',
    'ft.lead': 'Введите давления, температуры и ток компрессора. Получите обоснованную оценку — низкий заряд (утечка), ограничение, слабый компрессор и другое — и рекомендуемый следующий шаг.',
    'ft.fields': 'Пример полей ввода', 'ft.m.p': 'Давление', 'ft.m.t': 'Температура', 'ft.m.a': 'Ток компрессора', 'ft.m.n': 'Следующий шаг',
    'ft.trees': 'Выберите технику и жалобу. Пройдите проверки шаг за шагом до результата.',
    'ft.how': 'Короткие анимации каждой проверки: куда ставить щупы и что должна показывать исправная деталь.',
    'ft.cases': 'Диагнозы холодильного контура сохраняются в вашей учётной записи — с номером модели, если вы его укажете. Ищите по модели и продолжайте позже.',
    'ft.ref.t': 'Справочник техника',
    'ft.ref': 'Таблицы сенсоров, коды ошибок и тест-режимы по видам техники и брендам, с проверкой сенсора.',
    'ft.voice.t': 'Говорите. На своём языке.',
    'ft.voice': 'Голосовой ввод показаний холодильного контура на английском, испанском, русском и украинском — если он включён для вашей учётной записи.',
    'how.eyebrow': 'КАК ЭТО РАБОТАЕТ', 'how.title': 'Одна проверка за раз.',
    'how.1t': 'Выберите технику<br>и симптом.', 'how.1': 'Начните с того, что ремонтируете, и что не так.',
    'how.2t': 'Проверьте.<br>Введите измерения.', 'how.2': 'Следуйте шагам и записывайте, что видите у техники.',
    'how.3t': 'Узнайте вероятную<br>причину.', 'how.3': 'Поймите результат и что проверить дальше.',
    'end.title': 'Готовы к следующей проверке?', 'end.text': 'Откройте FixerCoach в браузере. Приложение для Android — скоро.',
    'foot.downloads': 'Загрузки',
    'foot.place': 'Нейплс, Флорида', 'foot.linksLabel': 'Правовая информация и поддержка', 'foot.privacy': 'Политика конфиденциальности',
    'foot.terms': 'Условия использования', 'foot.support': 'Поддержка', 'foot.delete': 'Удалить учётную запись', 'foot.supportLabel': 'Поддержка:',
    'title.privacy': 'Политика конфиденциальности — FixerCoach', 'title.terms': 'Условия использования — FixerCoach',
    'title.support': 'Поддержка — FixerCoach', 'title.delete': 'Удаление учётной записи — FixerCoach',
    'page.legal': 'ПРАВОВАЯ ИНФОРМАЦИЯ', 'page.help': 'ПОМОЩЬ', 'page.account': 'УЧЁТНАЯ ЗАПИСЬ',
    'note.legalEnglish': 'Юридический текст приведён на английском языке.', 'note.pageEnglish': 'Эта страница — на английском языке.'
  },
  uk: {
    'meta.title': 'FixerCoach — інструмент діагностики',
    'meta.description': 'Покрокова діагностика побутової техніки, діагностика холодильного контуру й довідник техніка.',
    'nav.label': 'Головне меню', 'nav.tools': 'Інструменти', 'nav.how': 'Як це працює',
    'lang.label': 'Мова', 'header.signin': 'Увійти',
    'hero.eyebrow': 'СТВОРЕНО ДЛЯ ТЕХНІКІВ.',
    'hero.title': 'Знайте, що<br>перевірити <span class="accent">далі.</span>',
    'hero.lead': 'Діагностика побутової техніки крок за кроком. Перевірте потрібну деталь, введіть вимірювання й побачите ймовірну причину.',
    'dl.android': 'Завантажити для Android', 'dl.browser': 'Відкрити в браузері',
    'dl.soonNote': 'Файл застосунку для Android незабаром з’явиться тут. Поки що відкрийте FixerCoach у браузері.',
    'soon': 'Незабаром', 'soon.lower': 'незабаром',
    'byline': 'Розробка: App Maker Lab · Нейплс, Флорида.',
    'demo.label': 'Приклад екрана діагностики', 'demo.top': 'ПОКРОКОВА ДІАГНОСТИКА', 'demo.appliance': 'Холодильник',
    'demo.applianceCap': 'ТЕХНІКА', 'demo.symptom': 'Не охолоджує', 'demo.step': 'НАСТУПНА ПЕРЕВІРКА',
    'demo.q': 'Компресор працює?', 'demo.qcopy': 'Перевірте компресор і виберіть, що ви бачите.',
    'demo.yes': 'Так', 'demo.no': 'Ні', 'demo.how': 'Як перевірити', 'demo.caption': 'Приклад інтерфейсу',
    'apl.label': 'Види техніки', 'apl.title': 'ДЛЯ ТЕХНІКИ, ЯКУ ВИ ОБСЛУГОВУЄТЕ',
    'apl.fridge': 'Холодильники та морозильники', 'apl.washer': 'Пральні машини', 'apl.dryer': 'Сушильні машини', 'apl.dish': 'Посудомийні машини',
    'apl.range': 'Духовки й варильні поверхні', 'apl.ice': 'Льодогенератори',
    'get.eyebrow': 'ВСТАНОВІТЬ ЗАСТОСУНОК', 'get.title': 'Ваші інструменти.<br>Як вам зручно.',
    'get.intro': 'На телефоні або в браузері. Почніть тут.', 'get.kicker': 'ДЛЯ ВСІХ ТЕХНІКІВ',
    'get.cardText': 'Інструменти діагностики й довідник техніка — готові до наступного виклику.',
    'inst.title': 'Як встановити на Android',
    'inst.1t': 'Завантажте', 'inst.1': 'Збережіть файл застосунку для Android.',
    'inst.2t': 'Відкрийте файл', 'inst.2': 'Знайдіть його в «Завантаженнях».',
    'inst.3t': 'Дозвольте один раз', 'inst.3': 'Коли телефон запитає, дозвольте встановлення з браузера.',
    'inst.4t': 'Встановіть і увійдіть', 'inst.4': 'Відкрийте застосунок і увійдіть.',
    'inst.foot': 'Для Android завантажується файл застосунку. Google Play — незабаром.',
    'ft.eyebrow': 'ІНСТРУМЕНТИ ДЛЯ НАСТУПНОЇ ПЕРЕВІРКИ', 'ft.title': 'Від симптому<br>до ймовірної причини.',
    'ft.intro': 'Підказки просто біля техніки — за вашими власними вимірюваннями.',
    'ft.lead.t': 'Розберіться в показниках холодильного контуру.',
    'ft.lead': 'Введіть тиски, температури й струм компресора. Отримайте обґрунтовану оцінку — недозаряд холодоагенту (витік), обмеження, слабкий компресор тощо — і рекомендований наступний крок.',
    'ft.fields': 'Приклад полів введення', 'ft.m.p': 'Тиск', 'ft.m.t': 'Температура', 'ft.m.a': 'Струм компресора', 'ft.m.n': 'Наступний крок',
    'ft.trees': 'Виберіть техніку та скаргу. Пройдіть перевірки крок за кроком до результату.',
    'ft.how': 'Короткі анімації кожної перевірки: куди ставити щупи та що має показувати справна деталь.',
    'ft.cases': 'Діагнози холодильного контуру зберігаються у вашому обліковому записі — з номером моделі, якщо ви його вкажете. Шукайте за моделлю й продовжуйте пізніше.',
    'ft.ref.t': 'Довідник техніка',
    'ft.ref': 'Таблиці сенсорів, коди помилок і тест-режими за видами техніки та брендами, з перевіркою сенсора.',
    'ft.voice.t': 'Говоріть. Своєю мовою.',
    'ft.voice': 'Голосове введення показників холодильного контуру англійською, іспанською, російською та українською — якщо його ввімкнено для вашого облікового запису.',
    'how.eyebrow': 'ЯК ЦЕ ПРАЦЮЄ', 'how.title': 'Одна перевірка за раз.',
    'how.1t': 'Виберіть техніку<br>і симптом.', 'how.1': 'Почніть із того, що ремонтуєте, і що не так.',
    'how.2t': 'Перевірте.<br>Введіть вимірювання.', 'how.2': 'Виконуйте кроки й записуйте, що бачите біля техніки.',
    'how.3t': 'Дізнайтеся ймовірну<br>причину.', 'how.3': 'Зрозумійте результат і що перевірити далі.',
    'end.title': 'Готові до наступної перевірки?', 'end.text': 'Відкрийте FixerCoach у браузері. Застосунок для Android — незабаром.',
    'foot.downloads': 'Завантаження',
    'foot.place': 'Нейплс, Флорида', 'foot.linksLabel': 'Правова інформація та підтримка', 'foot.privacy': 'Політика конфіденційності',
    'foot.terms': 'Умови використання', 'foot.support': 'Підтримка', 'foot.delete': 'Видалити обліковий запис', 'foot.supportLabel': 'Підтримка:',
    'title.privacy': 'Політика конфіденційності — FixerCoach', 'title.terms': 'Умови використання — FixerCoach',
    'title.support': 'Підтримка — FixerCoach', 'title.delete': 'Видалення облікового запису — FixerCoach',
    'page.legal': 'ПРАВОВА ІНФОРМАЦІЯ', 'page.help': 'ДОПОМОГА', 'page.account': 'ОБЛІКОВИЙ ЗАПИС',
    'note.legalEnglish': 'Юридичний текст наведено англійською мовою.', 'note.pageEnglish': 'Ця сторінка — англійською мовою.'
  }
};
/* Language: EN / ES / RU / UK. Default = the browser language when it is one of the four, otherwise English.
   The choice is remembered on this device only (localStorage, guarded). No cookies, no requests. */
var LANGS = ['en', 'es', 'ru', 'uk'];
var STORE_KEY = 'fixercoach-site-lang';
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
function applyLang(lang) {
  var d = DICT[lang] || DICT.en;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var v = d[el.getAttribute('data-i18n')];
    if (v == null) v = DICT.en[el.getAttribute('data-i18n')];
    if (v != null) el.textContent = v;
  });
  // Values used here are fixed strings from DICT in this file (line breaks / accent only) - never user input.
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
    var v = d[el.getAttribute('data-i18n-html')];
    if (v == null) v = DICT.en[el.getAttribute('data-i18n-html')];
    if (v != null) el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
    el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
      var p = pair.split(':'), v = d[p[1]];
      if (v == null) v = DICT.en[p[1]];
      if (v != null) el.setAttribute(p[0], v);
    });
  });
  // Home page: its title and description; other pages (body data-page): their own title, the English description stays.
  var page = document.body.getAttribute('data-page');
  var title = page ? (d['title.' + page] || DICT.en['title.' + page]) : d['meta.title'];
  if (title) document.title = title;
  var desc = document.querySelector('meta[name=description]');
  if (!page && desc && d['meta.description']) desc.setAttribute('content', d['meta.description']);
  // "Provided in English" notes: shown in every language except English.
  document.querySelectorAll('[data-not-en]').forEach(function (el) { el.hidden = lang === 'en'; });
  document.querySelectorAll('select.lang').forEach(function (s) { s.value = lang; });
}
var saved = readSaved();
applyLang(LANGS.indexOf(saved) !== -1 ? saved : browserLang());
document.querySelectorAll('select.lang').forEach(function (s) {
  s.addEventListener('change', function () {
    var lang = LANGS.indexOf(s.value) !== -1 ? s.value : 'en';
    save(lang);
    applyLang(lang);
  });
});
var apkReady = /^https:\/\//.test(APK_URL);
document.querySelectorAll('[data-soon]').forEach(function (el) { el.hidden = apkReady; });
document.querySelectorAll('[data-apk]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    if (apkReady) { location.href = APK_URL; return; }
    var lang = document.documentElement.lang, d = DICT[lang] || DICT.en;
    var section = btn.closest('section, article'), note = null;
    var next = btn.nextElementSibling;
    if (next && next.hasAttribute('data-apk-note')) note = next;
    if (!note && btn.parentElement && btn.parentElement.nextElementSibling && btn.parentElement.nextElementSibling.hasAttribute('data-apk-note')) note = btn.parentElement.nextElementSibling;
    if (!note && section && section.nextElementSibling && section.nextElementSibling.hasAttribute('data-apk-note')) note = section.nextElementSibling;
    if (note) { note.setAttribute('data-i18n', 'dl.soonNote'); note.textContent = d['dl.soonNote']; }
  });
});
document.querySelectorAll('.choice').forEach(function (el) {
  el.addEventListener('click', function () {
    document.querySelectorAll('.choice').forEach(function (b) { b.setAttribute('aria-pressed', String(b === el)); });
  });
});
