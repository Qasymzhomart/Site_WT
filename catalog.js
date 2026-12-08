'use strict';

const fieldNames = {
  biology: {"kk":"Биология","ru":"Биология","en":"Biology"},
  space: {"kk":"Астрономия","ru":"Астрономия","en":"Astronomy"},
  ecology: {"kk":"Экология","ru":"Экология","en":"Ecology"},
  water: {"kk":"Гидрология","ru":"Гидрология","en":"Hydrology"},
  geology: {"kk":"Геология","ru":"Геология","en":"Geology"},
  physics: {"kk":"Физика","ru":"Физика","en":"Physics"},
  chemistry: {"kk":"Химия","ru":"Химия","en":"Chemistry"},
  math: {"kk":"Математика","ru":"Математика","en":"Mathematics"},
  energy: {"kk":"Энергетика","ru":"Энергетика","en":"Energy science"},
  linguistics: {"kk":"Тіл білімі","ru":"Лингвистика","en":"Linguistics"},
  archaeology: {"kk":"Археология","ru":"Археология","en":"Archaeology"},
  climate: {"kk":"Климаттану","ru":"Климатология","en":"Climatology"},
  acoustics: {"kk":"Акустика","ru":"Акустика","en":"Acoustics"},
  geography: {"kk":"География","ru":"География","en":"Geography"},
  computing: {"kk":"Информатика","ru":"Информатика","en":"Computer science"}
};

// All campaign amounts are in RUB, the original catalog's unit.
const projects = [
  {
    id: 'ocean', category: 'biology', image: 'assets/plankton.webp',
    raised: 864000, goal: 1200000, days: 24,
    title: {"kk":"Мұхиттың көзге көрінбес тіршілігі","ru":"Невидимая жизнь океана","en":"The ocean's invisible life"},
    team: {"kk":"«Тереңдік» зертханасы","ru":"Лаборатория «Глубина»","en":"Depth Lab"},
    description: {"kk":"Теңіз экожүйесіндегі өзгерістерді байқау үшін планктонды зерттейміз.","ru":"Исследуем морской планктон, чтобы лучше понять, как меняются океанские экосистемы.","en":"We study marine plankton to understand changes in ocean ecosystems."},
    question: {"kk":"Планктон құрамына қарап теңіздегі өзгерісті ерте байқауға бола ма? Топ жағалаудың бірнеше тұсынан алынған су үлгілерін салыстырып, ашық бақылау каталогын жасайды.","ru":"Можно ли по составу планктона заметить изменения в морской экосистеме раньше, чем они станут видны на поверхности? В этом демонстрационном исследовании команда планирует сравнить образцы воды из нескольких участков побережья и собрать открытый каталог наблюдений.","en":"Can plankton communities reveal changes before they become visible at the surface? The team will compare coastal water samples and build an open catalog of observations."},
    headline: {"kk":"Кішкентай ағзалар, үлкен сұрақтар","ru":"Маленькие организмы. Большие ответы.","en":"Tiny organisms, big questions"},
    caption: {"kk":"Планктон әлеміне үңілу","ru":"Открываем невидимую жизнь океана","en":"Explore the hidden world of plankton"},
    alt: {"kk":"Көкшіл жарық шашқан планктонның көркем бейнесі","ru":"Художественная визуализация синего светящегося планктона","en":"Artist's illustration of luminous blue plankton"},
    journalTitle: {"kk":"Картадағы алғашқы нүктелер","ru":"Первые точки на карте","en":"The first points on the map"},
    journalText: {"kk":"Топ жағалаудағы үш жердің тереңдігі мен қолжетімділігін салыстырды. Келесі сапарда бірдей жағдайда қайта үлгі алуға болатынын тексереді.","ru":"Команда сопоставила глубину и доступность трёх прибрежных участков. На следующем выезде наблюдатели проверят, можно ли брать повторные пробы в одинаковых условиях.","en":"The team compared the depth and accessibility of three coastal sites. On the next visit, they will check whether repeat samples can be collected under similar conditions."},
    steps: [
      {"kk":"Үлгі алу тәсілі мен орындарын анықтау.","ru":"Подготовить протокол и выбрать точки отбора проб.","en":"Choose a sampling protocol and sites."},
      {"kk":"Экспедицияға шығып, үлгілерді микроскоппен зерттеу.","ru":"Провести экспедицию и микроскопическое исследование.","en":"Collect samples and examine them under a microscope."},
      {"kk":"Деректерді, әдістерді және шектеулерді жариялау.","ru":"Опубликовать набор данных, методы и ограничения.","en":"Publish the data, methods and limitations."}
    ],
    budget: [
      {"label":{"kk":"Экспедиция және үлгі жинау","ru":"Экспедиция и сбор проб","en":"Fieldwork and sampling"},"amount":480000},
      {"label":{"kk":"Зертханалық талдау","ru":"Лабораторные анализы","en":"Laboratory analysis"},"amount":540000},
      {"label":{"kk":"Өңдеу және ашық деректер","ru":"Обработка и открытые данные","en":"Processing and open data"},"amount":180000}
    ],
  },
  {
    id: 'space', category: 'space', image: 'assets/space.svg',
    raised: 546000, goal: 900000, days: 18,
    title: {"kk":"Көрші жұлдыздар маңындағы жаңа әлемдер","ru":"Новые миры у соседних звёзд","en":"New worlds around nearby stars"},
    team: {"kk":"«Орбита» тобы","ru":"Команда «Орбита»","en":"Orbit Team"},
    description: {"kk":"Жұлдыз жарығының әлсіз өзгерісінен алыс ғаламшарлардың ізін іздейміз.","ru":"Ищем следы далёких планет в едва заметных изменениях яркости звёзд.","en":"We look for signs of distant planets in tiny changes in starlight."},
    question: {"kk":"Жақын жұлдыздарды бақылау деректерінде қандай әлсіз сигналдар жасырынуы мүмкін? Топ жарық өзгерісін табатын ашық алгоритмді белгілі деректермен тексереді. Үміткер ғаламшарларды растау үшін қосымша бақылау қажет.","ru":"Какие слабые сигналы могут скрываться в наблюдениях за близкими звёздами? В этом учебном примере команда разрабатывает открытый алгоритм поиска изменений яркости и проверяет его на известных данных. Найденные кандидаты потребуют независимых наблюдений.","en":"What faint signals might be hidden in observations of nearby stars? The team will test an open algorithm on known changes in brightness. Planet candidates will need independent observations."},
    headline: {"kk":"Жұлдыз алдынан өткен ғаламшар","ru":"Планета в тени звезды.","en":"A planet crossing its star"},
    caption: {"kk":"Алыс әлемдерден жеткен жарықты зерттеу","ru":"Читаем свет далёких миров","en":"Read the light from distant worlds"},
    alt: {"kk":"Жұлдыздар аясындағы сақиналы ғаламшар","ru":"Иллюстрация планеты с кольцами на фоне звёзд","en":"Illustration of a ringed planet against the stars"},
    journalTitle: {"kk":"Сигналды шудан қалай ажыратамыз?","ru":"Как отличить сигнал от шума","en":"How do we tell a signal from noise?"},
    journalText: {"kk":"Топ әдісті тексеру үшін транзиттері бұрыннан белгілі жұлдыздарды таңдады. Сол арқылы бақылау шуында қандай жарық өзгерістерін көруге болатынын бағалайды.","ru":"Для проверки метода команда выбрала звёзды с известными транзитами. По ним исследователи оценят, какие изменения яркости удаётся заметить в шумных наблюдениях.","en":"The team selected stars with known transits to test their method. These examples will help them estimate which brightness changes remain visible in noisy observations."},
    steps: [
      {"kk":"Ашық бақылау деректерін жинап, тазалау.","ru":"Собрать и очистить открытые данные наблюдений.","en":"Collect and clean open observations."},
      {"kk":"Сигнал іздеу алгоритмін жасап, сынау.","ru":"Разработать и проверить алгоритм поиска сигналов.","en":"Develop and test the signal detection algorithm."},
      {"kk":"Код пен тексеруге арналған үміткерлер тізімін жариялау.","ru":"Опубликовать код и каталог кандидатов для проверки.","en":"Publish code and a catalog of candidates."}
    ],
    budget: [
      {"label":{"kk":"Есептеу және сақтау","ru":"Вычисления и хранение","en":"Computing and storage"},"amount":360000},
      {"label":{"kk":"Қосымша бақылаулар","ru":"Дополнительные наблюдения","en":"Follow-up observations"},"amount":405000},
      {"label":{"kk":"Деректер мен кодты жариялау","ru":"Публикация данных и кода","en":"Data and code publication"},"amount":135000}
    ],
  },
  {
    id: 'forest', category: 'ecology', image: 'assets/forest.svg',
    raised: 327000, goal: 600000, days: 32,
    title: {"kk":"Қала орманы не айтады?","ru":"Что расскажет нам городской лес?","en":"What can the urban forest tell us?"},
    team: {"kk":"«Жапырақ» зерттеу тобы","ru":"Исследовательская группа «Лист»","en":"Leaf Research Group"},
    description: {"kk":"Ағаштардың жағдайын картаға түсіріп, жасыл аймақтардың ыстыққа төзімділігін зерттейміз.","ru":"Создаём карту состояния деревьев и изучаем, как зелёные зоны переживают жару.","en":"We map tree health and study how green spaces respond to heat."},
    question: {"kk":"Қаланың әр бөлігіндегі жағдай ағаштардың күйімен қалай байланысты? Далалық өлшеулер мен тұрғындардың бақылауы негізінде басқа қалалар да қолдана алатын әдістемесі бар ашық карта жасалады.","ru":"Как условия в разных районах города связаны с состоянием деревьев? Демонстрационный проект объединяет полевые измерения и наблюдения жителей. Результатом станет открытая карта с описанием методики, чтобы её можно было воспроизвести в другом городе.","en":"How do conditions in different neighborhoods relate to tree health? Field measurements and residents' observations will become an open map with a method other cities can repeat."},
    headline: {"kk":"Ағаш саясындағы қала","ru":"Город под кроной.","en":"A city under the canopy"},
    caption: {"kk":"Қала аудандарындағы ағаштарды салыстыру","ru":"Сравниваем деревья разных районов","en":"Compare trees across neighborhoods"},
    alt: {"kk":"Жасыл жапырақты бұтақтың ботаникалық суреті","ru":"Ботаническая иллюстрация зелёной ветки с листьями","en":"Botanical illustration of a leafy green branch"},
    journalTitle: {"kk":"Қала ішіндегі екі бағыт","ru":"Два маршрута через город","en":"Two routes through the city"},
    journalText: {"kk":"Алғашқы бақылауға саябақ пен көлігі көп көше таңдалды. Бақылаушылар бір күнде екі бағытты да жүріп өтіп, температура мен көлеңке қоюлығын салыстырады.","ru":"Для пробной прогулки выбраны парк и оживлённая улица. Наблюдатели пройдут оба маршрута в один день и запишут, насколько различаются температура и плотность тени.","en":"A park and a busy street were chosen for the first walk. Observers will visit both on the same day to compare temperature and shade."},
    steps: [
      {"kk":"Телімдерді белгілеп, бақылау әдісін келісу.","ru":"Разметить участки и согласовать метод наблюдения.","en":"Mark the sites and agree on an observation method."},
      {"kk":"Температураны, ылғалды және ағаштардың күйін өлшеу.","ru":"Измерить температуру, влажность и состояние деревьев.","en":"Measure temperature, humidity and tree condition."},
      {"kk":"Ашық карта мен есеп дайындау.","ru":"Подготовить открытую карту и исследовательский отчёт.","en":"Prepare an open map and research report."}
    ],
    budget: [
      {"label":{"kk":"Далалық жабдық","ru":"Полевое оборудование","en":"Field equipment"},"amount":240000},
      {"label":{"kk":"Өлшеу және өңдеу","ru":"Измерения и обработка","en":"Measurement and processing"},"amount":270000},
      {"label":{"kk":"Ашық карта және есеп","ru":"Открытая карта и отчёт","en":"Open map and report"},"amount":90000}
    ],
  },
  {
    id: 'river', category: 'water', teamName: 'Arna',
    raised: 385000, goal: 710000, days: 28,
    title: {"kk":"Сырдарияның көктемгі ағысы","ru":"Весенний сток Сырдарьи","en":"Spring flow of the Syr Darya"},
    description: {"kk":"Қар еріген кезде өзендегі су шығыны қалай өзгереді?","ru":"Как меняется расход воды в реке во время таяния снега?","en":"How does river discharge change during the spring thaw?"},
    method: {"kk":"Күнделікті өлшемдерден апталық орташа су шығынын есептеу.","ru":"Рассчитать недельный средний расход по ежедневным измерениям.","en":"Calculate weekly mean discharge from daily readings."},
    journalTitle: {"kk":"Бір өлшеу бекеті","ru":"Один гидропост","en":"One monitoring station"},
    journalText: {"kk":"Бекеттердің жазбаларын араластырмау үшін топ алдымен бір тұстан алынған өлшемдерді салыстырды.","ru":"Чтобы не смешивать данные разных постов, команда начала со сравнения измерений одного участка.","en":"The team began with readings from one site to keep differences between stations out of the comparison."},
    chart: { background: '#204f62', color: '#86e3f0', measure: {"kk":"Апта · су шығыны, м³/с","ru":"Неделя · расход, м³/с","en":"Week · discharge, m³/s"},
      x: [1,2,3,4,5,6,7,8], y: [38,42,53,68,90,81,65,57] }
  },
  {
    id: 'strata', category: 'geology', teamName: 'Qatpar',
    raised: 275000, goal: 620000, days: 35,
    title: {"kk":"Өзен террасасының қабаттары","ru":"Слои речной террасы","en":"Layers of a river terrace"},
    description: {"kk":"Тереңдеген сайын шөгінді түйіршіктерінің мөлшері қалай өзгереді?","ru":"Как меняется размер частиц осадка с глубиной?","en":"How does sediment grain size vary with depth?"},
    method: {"kk":"Әр тереңдіктен алынған үлгілерді електен өткізіп, медианасын есептеу.","ru":"Просеять образцы с каждой глубины и определить медианный размер частиц.","en":"Sieve samples from each depth and calculate the median grain size."},
    journalTitle: {"kk":"Құм мен қиыршықтас шекарасы","ru":"Граница песка и гравия","en":"Where sand meets gravel"},
    journalText: {"kk":"Алғашқы қима қабат шекараларында жиірек үлгі алу керегін көрсетті.","ru":"Пробный разрез подсказал, где стоит чаще брать пробы на границах слоёв.","en":"A trial section helped identify where to sample more densely near layer boundaries."},
    chart: { background: '#67452f', color: '#f8cc89', measure: {"kk":"Тереңдік, см · түйіршік, мм","ru":"Глубина, см · частица, мм","en":"Depth, cm · grain size, mm"},
      x: [10,20,30,40,50,60,70,80], y: [1,1.4,2.2,2.8,4.1,3.3,2.6,1.9] }
  },
  {
    id: 'pendulum', category: 'physics', teamName: 'Terbelis',
    raised: 210000, goal: 450000, days: 22,
    title: {"kk":"Маятниктің бір тербелісі","ru":"Один цикл маятника","en":"One swing of a pendulum"},
    description: {"kk":"Жіп ұзындығы маятниктің тербеліс периодына қалай әсер етеді?","ru":"Как длина нити влияет на период колебания маятника?","en":"How does string length affect a pendulum's period?"},
    method: {"kk":"Бірдей кіші бұрыштан жіберіп, он тербелістің уақытын өлшеу.","ru":"Отпускать маятник с одного малого угла и засекать десять колебаний.","en":"Release from the same small angle and time ten oscillations."},
    journalTitle: {"kk":"Он тербелісті бірге өлшеу","ru":"Зачем измерять десять циклов","en":"Timing ten swings together"},
    journalText: {"kk":"Бір циклді өлшеуде реакция уақыты қатты әсер етті. Топ бірнеше циклдің орташа уақытын алуға көшті.","ru":"При замере одного цикла мешало время реакции. Команда перешла к усреднению нескольких циклов.","en":"Reaction time affected single-cycle readings, so the team switched to timing several swings together."},
    chart: { background: '#353c73', color: '#bfc5ff', measure: {"kk":"Ұзындық, см · период, с","ru":"Длина, см · период, с","en":"Length, cm · period, s"},
      x: [10,20,30,40,50,60,70,80], y: [0.63,0.9,1.1,1.27,1.42,1.55,1.68,1.79] }
  },
  {
    id: 'crystal', category: 'chemistry', teamName: 'Kristall',
    raised: 218000, goal: 560000, days: 30,
    title: {"kk":"Судағы тұз ерітіндісі","ru":"Раствор соли в воде","en":"Salt in solution"},
    description: {"kk":"Судың температурасы ас тұзының ерігіштігіне қалай әсер етеді?","ru":"Как температура воды влияет на растворимость поваренной соли?","en":"How does water temperature affect table salt solubility?"},
    method: {"kk":"Бірдей су массасы үшін әр температурадағы қаныққан ерітінділерді салыстыру.","ru":"Сравнить насыщенные растворы при одинаковой массе воды и разных температурах.","en":"Compare saturated solutions at different temperatures using equal masses of water."},
    journalTitle: {"kk":"Бірдей өлшем бірлігі","ru":"Общий знаменатель","en":"A common denominator"},
    journalText: {"kk":"Кестелерді салыстыру үшін топ барлық мәнді 100 грамм суға шақтап жазды.","ru":"Чтобы сопоставить таблицы, команда пересчитала значения на 100 граммов воды.","en":"To compare tables, the team expressed every value per 100 grams of water."},
    chart: { background: '#314f58', color: '#a8e3da', measure: {"kk":"Су, °C · тұз, г/100 г су","ru":"Вода, °C · соль, г/100 г воды","en":"Water, °C · salt, g/100 g water"},
      x: [0,10,20,30,40,50,60,70], y: [35.7,35.8,36,36.2,36.5,36.8,37.1,37.5] }
  },
  {
    id: 'polygon', category: 'math', teamName: 'Sheñber',
    raised: 169000, goal: 320000, days: 42,
    title: {"kk":"Көпбұрыштан шеңберге","ru":"От многоугольника к окружности","en":"From polygon to circle"},
    description: {"kk":"Дұрыс көпбұрыш арқылы π санын қаншалықты дәл жуықтауға болады?","ru":"Насколько точно правильный многоугольник приближает число π?","en":"How closely can a regular polygon approximate π?"},
    method: {"kk":"Іштей сызылған көпбұрыштың периметрін диаметрге бөліп, қатені есептеу.","ru":"Делить периметр вписанного многоугольника на диаметр и вычислять ошибку.","en":"Divide an inscribed polygon's perimeter by the diameter and calculate the error."},
    journalTitle: {"kk":"Қабырға санын екі еселеу","ru":"Удвоение числа сторон","en":"Doubling the sides"},
    journalText: {"kk":"Үшбұрыш пен алтыбұрыш бір шеңберге салынды. Келесі қадамда топ қабырға саны артқанда қатенің кемуін салыстырады.","ru":"Треугольник и шестиугольник вписали в одну окружность. Далее команда сравнит, как быстро убывает ошибка.","en":"A triangle and hexagon were inscribed in the same circle. Next the team will compare how quickly the error falls."},
    chart: { background: '#51355b', color: '#efbbf8', measure: {"kk":"Қабырға саны · абсолют қате","ru":"Число сторон · абсолютная ошибка","en":"Side count · absolute error"},
      x: [3,4,5,6,8,10,12,16], y: [0.544,0.313,0.203,0.142,0.08,0.051,0.036,0.02] }
  },
  {
    id: 'solar', category: 'energy', teamName: 'Quwat',
    raised: 463000, goal: 840000, days: 25,
    title: {"kk":"Күн панелінің бір күні","ru":"День солнечной панели","en":"A day in the life of a solar panel"},
    description: {"kk":"Панельдің тәулік ішіндегі қуаты қалай өзгереді?","ru":"Как меняется мощность панели в течение дня?","en":"How does panel output vary across the day?"},
    method: {"kk":"Панель бұрышын өзгертпей, қуат пен бұлттылықты сағат сайын жазу.","ru":"Каждый час записывать мощность и облачность при одном наклоне панели.","en":"Log output and cloud cover hourly at a fixed panel tilt."},
    journalTitle: {"kk":"Түстен кейінгі көлеңке","ru":"Послеполуденная тень","en":"An afternoon shadow"},
    journalText: {"kk":"Сынақ орнында күннің екінші жартысында көлеңке пайда болды. Топ сол аралықты журналда бөлек белгілейді.","ru":"Во второй половине дня на тестовой площадке появилась тень. Этот интервал будут отмечать отдельно.","en":"Shade reached the test site in the afternoon. The team will flag that interval in the log."},
    chart: { background: '#674825', color: '#ffdb7e', measure: {"kk":"Сағат · қуат, Вт","ru":"Час · мощность, Вт","en":"Hour · output, W"},
      x: [7,8,9,10,11,12,13,14,15,16,17], y: [8,20,41,65,82,93,89,75,51,29,12] }
  },
  {
    id: 'words', category: 'linguistics', teamName: 'Söz',
    raised: 157000, goal: 380000, days: 26,
    title: {"kk":"Қазақ мәтініндегі сөз ұзындығы","ru":"Длина слова в казахском тексте","en":"Word length in Kazakh texts"},
    description: {"kk":"Әңгіме мен жаңалық мәтіндеріндегі сөз ұзындығы қалай ерекшеленеді?","ru":"Чем отличается длина слова в рассказах и новостях?","en":"How does word length differ between stories and news articles?"},
    method: {"kk":"Мәтін көлемін теңестіріп, сөздерді әріп саны бойынша топтау.","ru":"Выровнять объём выборок и сгруппировать слова по числу букв.","en":"Match sample sizes and group words by letter count."},
    journalTitle: {"kk":"Дефисі бар сөздер","ru":"Слова с дефисом","en":"Words with hyphens"},
    journalText: {"kk":"Топ дефисі бар сөздерді санау ережесін екі мәтінге де бірдей қолдануға келісті.","ru":"Команда согласовала единое правило подсчёта слов с дефисом для обоих жанров.","en":"The team agreed to apply the same rule for hyphenated words in both genres."},
    chart: { background: '#48375c', color: '#dec9ff', measure: {"kk":"Әріп саны · сөз саны","ru":"Число букв · число слов","en":"Letters · word count"},
      x: [2,3,4,5,6,7,8,9], y: [12,24,37,48,43,32,21,13] }
  },
  {
    id: 'pottery', category: 'archaeology', teamName: 'Qumyra',
    raised: 318000, goal: 690000, days: 40,
    title: {"kk":"Қыш ыдыстың жиегі","ru":"Край керамического сосуда","en":"Reading a pottery rim"},
    description: {"kk":"Жиек сынығынан ыдыстың диаметрін анықтауға бола ма?","ru":"Можно ли оценить диаметр сосуда по фрагменту края?","en":"Can a rim fragment reveal a vessel's diameter?"},
    method: {"kk":"Музей көшірмелерінің доғаларын шеңбер үлгілерімен салыстыру.","ru":"Сопоставить дуги музейных реплик с шаблонами окружностей.","en":"Compare arcs on museum replicas to circular templates."},
    journalTitle: {"kk":"Үлгіні екінші рет өлшеу","ru":"Повторный замер","en":"Measuring twice"},
    journalText: {"kk":"Екі зерттеуші бір сынықты бөлек өлшеді. Айырмашылық бағалау қатесін сипаттауға көмектеседі.","ru":"Два исследователя независимо измерили один фрагмент. Разница поможет оценить погрешность.","en":"Two researchers measured the same fragment independently to estimate measurement uncertainty."},
    chart: { background: '#704334', color: '#f4b497', measure: {"kk":"Диаметр, см · үлгі саны","ru":"Диаметр, см · число образцов","en":"Diameter, cm · sample count"},
      x: [10,12,14,16,18,20,22,24], y: [2,4,8,12,9,7,4,2] }
  },
  {
    id: 'sunshine', category: 'climate', teamName: 'Aspan',
    raised: 427000, goal: 760000, days: 31,
    title: {"kk":"Даладағы күн сәулесінің ұзақтығы","ru":"Солнечные часы в степи","en":"Sunshine hours on the steppe"},
    description: {"kk":"Күн сәулесінің орташа ұзақтығы жыл мезгіліне қарай қалай өзгереді?","ru":"Как средняя продолжительность солнечного сияния меняется по сезонам?","en":"How does mean sunshine duration vary with the seasons?"},
    method: {"kk":"Бір станцияның күнделікті жазбаларынан айлық орташа мәндерді есептеу.","ru":"Рассчитать среднемесячные значения по дневным записям одной станции.","en":"Calculate monthly means from daily records at one station."},
    journalTitle: {"kk":"Бос жазба нөлге тең емес","ru":"Пропуск в журнале","en":"A gap in the record"},
    journalText: {"kk":"Аспап істемеген күндер бөлек белгіленді. Олар бұлтты күндер ретінде есептелмейді.","ru":"Дни простоя прибора пометили отдельно, чтобы не принять их за пасмурные.","en":"Instrument downtime was flagged so it would not be counted as overcast weather."},
    chart: { background: '#364c70', color: '#c2ddff', measure: {"kk":"Ай · күн сәулесі, сағ/тәулік","ru":"Месяц · часы солнца в сутки","en":"Month · sunshine hours/day"},
      x: [1,2,3,4,5,6,7,8,9,10,11,12], y: [3,4,5,7,9,11,11,10,8,6,4,3] }
  },
  {
    id: 'echo', category: 'acoustics', teamName: 'Dybys',
    raised: 192000, goal: 430000, days: 29,
    title: {"kk":"Бөлмедегі дыбыстың бәсеңдеуі","ru":"Как затихает звук в комнате","en":"How sound fades in a room"},
    description: {"kk":"Жиһаз орналасуы дыбыстың бәсеңдеуіне әсер ете ме?","ru":"Влияет ли расстановка мебели на затухание звука?","en":"Does furniture placement affect sound decay?"},
    method: {"kk":"Микрофон орнын сақтап, бірдей қысқа дыбыстың жазбаларын салыстыру.","ru":"Сравнить записи одного короткого звука при неизменном положении микрофона.","en":"Compare recordings of the same short sound with a fixed microphone position."},
    journalTitle: {"kk":"Тыныштықты өлшеу","ru":"Сначала измерить фон","en":"Measuring the background"},
    journalText: {"kk":"Алғашқы жазбада желдеткіш естілді. Енді әр өлшеу алдында бөлменің фондық дыбысы жазылады.","ru":"В первой записи был слышен вентилятор. Перед каждым опытом будут записывать фоновый шум.","en":"A fan was audible in the first recording. Background noise will now be recorded before each trial."},
    chart: { background: '#335461', color: '#8ae0ed', measure: {"kk":"Уақыт, мс · салыстырмалы амплитуда","ru":"Время, мс · относительная амплитуда","en":"Time, ms · relative amplitude"},
      x: [0,50,100,150,200,250,300,350], y: [1,0.74,0.55,0.41,0.3,0.22,0.16,0.12] }
  },
  {
    id: 'ridge', category: 'geography', teamName: 'Bel',
    raised: 295000, goal: 640000, days: 36,
    title: {"kk":"Жотаның биіктік қимасы","ru":"Высотный профиль хребта","en":"A ridge in profile"},
    description: {"kk":"Соқпақтың қай тұсында еңіс ең тік болады?","ru":"Где уклон тропы становится самым крутым?","en":"Where does a trail reach its steepest gradient?"},
    method: {"kk":"Бірдей аралықтағы биіктіктерді салыстырып, әр бөліктің еңісін есептеу.","ru":"Сравнить высоты через равные интервалы и рассчитать уклон каждого участка.","en":"Compare elevations at equal intervals and calculate the slope of each section."},
    journalTitle: {"kk":"Екі карта, бір бағыт","ru":"Две карты одного маршрута","en":"Two maps of one route"},
    journalText: {"kk":"Топ бір бағытты екі картада белгіледі. Айырмашылықтарды тексеру үшін нүктелердің аралығы теңестірілді.","ru":"Маршрут нанесли на две карты. Для сравнения отметки расположили с одинаковым шагом.","en":"The route was marked on two maps. Samples were spaced evenly to compare elevations."},
    chart: { background: '#43563b', color: '#ccedaa', measure: {"kk":"Қашықтық, км · биіктік, м","ru":"Расстояние, км · высота, м","en":"Distance, km · elevation, m"},
      x: [0,1,2,3,4,5,6,7], y: [620,670,735,850,920,895,790,710] }
  },
  {
    id: 'sorting', category: 'computing', teamName: 'Algoritm',
    raised: 226000, goal: 520000, days: 33,
    title: {"kk":"Сұрыптау құны","ru":"Цена сортировки","en":"The cost of sorting"},
    description: {"kk":"Тізім ұзарғанда алгоритм қанша салыстыру жасайды?","ru":"Сколько сравнений требует алгоритм при росте списка?","en":"How many comparisons does an algorithm make as a list grows?"},
    method: {"kk":"Бірдей кіріс тізімінде екі алгоритмнің салыстыру санын тіркеу.","ru":"Подсчитать сравнения двух алгоритмов на одних и тех же списках.","en":"Count comparisons for two algorithms on identical input lists."},
    journalTitle: {"kk":"Қайталанатын сынақ","ru":"Повторяемый тест","en":"A repeatable benchmark"},
    journalText: {"kk":"Алғашқы тізімдер сақталды. Әр алгоритмге дәл сол сандар беріледі.","ru":"Исходные списки сохранили, чтобы каждый алгоритм получал одинаковые числа.","en":"The input lists were saved so every algorithm receives the same numbers."},
    chart: { background: '#2d4a4b', color: '#87e8bf', measure: {"kk":"Тізім ұзындығы · салыстыру саны","ru":"Длина списка · число сравнений","en":"List length · comparisons"},
      x: [4,8,12,16,20,24,28,32], y: [5,16,31,48,66,88,109,134] }
  }
];
