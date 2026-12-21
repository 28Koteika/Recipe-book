/* =====================================================================
   ДАННЫЕ: ТЕКСТЫ ИНТЕРФЕЙСА И РЕЦЕПТЫ НА ТРЁХ ЯЗЫКАХ
   Языки: ru (русский), en (English), pl (polski).

   Чтобы добавить блюдо: скопируйте один блок { ... } в списке RECIPES,
   вставьте после запятой и переведите тексты во всех трёх разделах l: { ru, en, pl }.
   Структура (число шагов, страниц, групп ингредиентов) во всех языках
   должна быть одинаковой.

   sketch — зарисовка, если нет фото: tomato, garlic, wheat, whisk, pin,
   pot, cherries, chili, mushroom, cutlery, holly, herb.
   img    — путь к фото в папке images.
   units  — какие листки с мерами показывать: cup (стакан), tbsp (ст. ложка), tsp (ч. ложка).
   ===================================================================== */

const UI = {
  ru: {
    htmlLang: "ru",
    pageTitle: "Книга рецептов",
    title: "Книга рецептов",
    tagline: "Проверенные временем блюда и их секреты",
    prev: "← Назад", next: "Дальше →",
    contents: "Оглавление",
    runhead: "Книга рецептов · Блюдо №",
    region: "Регион:", era: "Эпоха:", type: "Тип:", serves: "Порций:", time: "Время:",
    stamp: "Рецепт<br>проверен",
    history: "Предыстория", ingredients: "Ингредиенты", need: "Понадобится:",
    tips: "Нюансы и хитрости", source: "Источник.",
    folio: (d, nD, s, nS) => `Блюдо ${d} из ${nD} · разворот ${s} из ${nS}`,
    bmSet: "🔖 Поставить закладку", bmRemove: "🔖 Снять закладку",
    bmGo: "Перейти к закладке", bmHere: "Закладка на этой странице",
    measures: { cup: "1 стакан = 300 мл", tbsp: "1 ст. ложка = 15 мл", tsp: "1 ч. ложка = 5 мл" }
  },
  en: {
    htmlLang: "en",
    pageTitle: "Recipe Book",
    title: "Recipe Book",
    tagline: "Time-tested dishes and their secrets",
    prev: "← Back", next: "Next →",
    contents: "Contents",
    runhead: "Recipe Book · Dish No.",
    region: "Region:", era: "Era:", type: "Type:", serves: "Serves:", time: "Time:",
    stamp: "Recipe<br>tested",
    history: "Background", ingredients: "Ingredients", need: "You will need:",
    tips: "Tips and Tricks", source: "Source.",
    folio: (d, nD, s, nS) => `Dish ${d} of ${nD} · spread ${s} of ${nS}`,
    bmSet: "🔖 Place bookmark", bmRemove: "🔖 Remove bookmark",
    bmGo: "Go to bookmark", bmHere: "Bookmark is on this page",
    measures: { cup: "1 cup = 300 ml", tbsp: "1 tbsp = 15 ml", tsp: "1 tsp = 5 ml" }
  },
  pl: {
    htmlLang: "pl",
    pageTitle: "Księga przepisów",
    title: "Księga przepisów",
    tagline: "Sprawdzone przez czas dania i ich sekrety",
    prev: "← Wstecz", next: "Dalej →",
    contents: "Spis treści",
    runhead: "Księga przepisów · Danie nr",
    region: "Region:", era: "Epoka:", type: "Rodzaj:", serves: "Porcje:", time: "Czas:",
    stamp: "Przepis<br>sprawdzony",
    history: "Historia", ingredients: "Składniki", need: "Będzie potrzebne:",
    tips: "Wskazówki i sekrety", source: "Źródło.",
    folio: (d, nD, s, nS) => `Danie ${d} z ${nD} · rozkładówka ${s} z ${nS}`,
    bmSet: "🔖 Wstaw zakładkę", bmRemove: "🔖 Usuń zakładkę",
    bmGo: "Przejdź do zakładki", bmHere: "Zakładka jest na tej stronie",
    measures: { cup: "1 szklanka = 300 ml", tbsp: "1 łyżka = 15 ml", tsp: "1 łyżeczka = 5 ml" }
  }
};

const RECIPES = [

/* ============================ 1. БОЛОНЬЕЗЕ ============================ */
{
  sketch: "tomato", img: "images/bolognese.jpg", units: ["cup", "tbsp"], serves: "6",
  l: {
  ru: {
    name: "Болоньезе", sub: "Ragù alla Bolognese",
    region: "Болонья, Эмилия-Романья", era: "Рецепт 1982 г., обновлён в 2023", type: "Соус к пасте", time: "≈ 3,5 часа",
    toast: "Приятного аппетита",
    background: "Главный соус болонской кухни. Итальянская академия кухни официально внесла его рецепт в торговую палату Болоньи в 1982 году и обновила в 2023-м. Это мясное рагу, а не томатный соус с мясом: томатов здесь совсем немного, а главное — время и тихий огонь.",
    ingredients: [
      { group: null, items: [
        ["Говяжий фарш крупного помола", "400 г"],
        ["Свежая панчетта (не копчёная)", "150 г"],
        ["Лук репчатый", "½ шт. (≈ 60 г)"],
        ["Морковь", "1 средняя (≈ 60 г)"],
        ["Сельдерей, стебель", "1 шт. (≈ 60 г)"],
        ["Сухое вино, красное или белое", "½ стакана (150 мл)"],
        ["Протёртые томаты (пассата)", "200 г"],
        ["Томатная паста (двойная)", "1 ст. л."],
        ["Цельное молоко (по желанию)", "½ стакана (150 мл)"],
        ["Лёгкий бульон, горячий", "≈ 2 стакана (600 мл)"],
        ["Оливковое масло extra virgin", "3 ст. л. (45 мл)"],
        ["Соль и чёрный перец", "по вкусу"],
        ["Мускатный орех (по желанию)", "щепотка"]
      ]}
    ],
    equip: "Кастрюля с толстым дном 24–26 см (чугун с эмалью или алюминий), деревянная ложка, острый нож. Овощи не измельчайте блендером.",
    stepPages: [
      { title: "Основа соуса", steps: [
        ["Посуда и нарезка", "Возьмите кастрюлю с толстым дном диаметром 24–26 см: в тонкой соус пригорит. Лук, морковь и сельдерей мелко нарежьте ножом, а не блендером — в блендере они превратятся в кашу и отдадут слишком много воды. Панчетту тоже мелко порубите."],
        ["Жир и панчетта", "Влейте в холодную кастрюлю масло, добавьте панчетту и поставьте на слабый огонь. Топите, пока она не отдаст жир и не станет полупрозрачной. Подрумянивать её не нужно."],
        ["Овощи", "Добавьте лук, морковь и сельдерей. Томите на слабом огне и постоянно помешивайте деревянной ложкой, пока овощи не станут мягкими. Цвет они менять не должны: если потемнели, огонь слишком сильный."],
        ["Мясо", "Прибавьте огонь до среднего, выложите фарш и сразу разомните ложкой на мелкие комочки. Жарьте около 10 минут, не переставая мешать, пока мясо не зашипит и не станет коричневым. Вся влага должна выпариться."]
      ]},
      { title: "Томление", steps: [
        ["Вино", "Влейте вино и варите на среднем огне, пока оно полностью не выпарится и не исчезнет запах спирта. На дне должна остаться почти сухая мясная масса, а не лужа."],
        ["Томаты и бульон", "Добавьте пассату и томатную пасту, хорошо перемешайте. Влейте стакан кипящего бульона (300 мл), накройте крышкой, оставив щель, и убавьте огонь до минимума: соус должен едва «дышать»."],
        ["Долгое томление", "Варите 2–3 часа, проверяя каждые 15–20 минут. Когда соус густеет, подливайте горячий бульон по половнику: холодная жидкость остановит варку. На середине срока влейте молоко и дайте ему полностью выпариться, оно смягчает кислинку."],
        ["Соль и подача", "Солите и перчите только в конце: панчетта и бульон уже солёные, а соус сильно уваривается. По желанию добавьте щепотку мускатного ореха. Готовый соус тёмно-бордовый, густой и блестящий. Классическая подача — с яичной тальятелле."]
      ]}
    ],
    tips: [
      "Мясо. В Болонье берут говяжью диафрагму (skirt); подойдут также лопатка, грудинка и шея. Допустима смесь говядины и свинины, примерно 60 % говядины.",
      "Чего не кладут по версии академии: телятину, копчёную панчетту и бекон, чеснок, розмарин, петрушку и другие травы, бренди вместо вина и муку для густоты.",
      "Чем можно обогатить: куриной печенью и сердечками, свиной колбаской без оболочки, ошпаренным зелёным горошком в конце, замоченными сушёными белыми грибами.",
      "Хранение: в холодильнике 2–3 дня, хорошо замораживается."
    ],
    source: "Составлено по рецепту Итальянской академии кухни (Accademia Italiana della Cucina), депонированному в торговой палате Болоньи 20 апреля 2023 г. Текст пересказан своими словами."
  },
  en: {
    name: "Bolognese", sub: "Ragù alla Bolognese",
    region: "Bologna, Emilia-Romagna", era: "Recipe of 1982, updated in 2023", type: "Pasta sauce", time: "≈ 3.5 hours",
    toast: "Buon appetito",
    background: "The signature sauce of Bolognese cooking. The Italian Academy of Cuisine officially filed its recipe with the Bologna Chamber of Commerce in 1982 and renewed it in 2023. It is a meat ragù, not a tomato sauce with some meat in it: there is very little tomato, and what matters most is time and a very low flame.",
    ingredients: [
      { group: null, items: [
        ["Coarsely ground beef", "400 g"],
        ["Fresh pancetta (not smoked)", "150 g"],
        ["Onion", "½ (≈ 60 g)"],
        ["Carrot", "1 medium (≈ 60 g)"],
        ["Celery stalk", "1 (≈ 60 g)"],
        ["Dry wine, red or white", "½ cup (150 ml)"],
        ["Strained tomatoes (passata)", "200 g"],
        ["Tomato paste (double concentrated)", "1 tbsp"],
        ["Whole milk (optional)", "½ cup (150 ml)"],
        ["Light broth, hot", "≈ 2 cups (600 ml)"],
        ["Extra virgin olive oil", "3 tbsp (45 ml)"],
        ["Salt and black pepper", "to taste"],
        ["Nutmeg (optional)", "a pinch"]
      ]}
    ],
    equip: "A heavy-bottomed pot, 24–26 cm (enamelled cast iron or aluminium), a wooden spoon, a sharp knife. Do not chop the vegetables in a blender.",
    stepPages: [
      { title: "The base of the sauce", steps: [
        ["Pot and chopping", "Take a heavy-bottomed pot 24–26 cm wide: in a thin one the sauce will catch and burn. Chop the onion, carrot and celery finely with a knife, not a blender, which would turn them to mush and release too much water. Chop the pancetta finely as well."],
        ["Fat and pancetta", "Pour the oil into the cold pot, add the pancetta and set it over low heat. Let it melt until it has released its fat and turned translucent. It should not brown."],
        ["Vegetables", "Add the onion, carrot and celery. Cook over low heat, stirring constantly with the wooden spoon, until the vegetables are soft. They must not change colour: if they darken, the heat is too high."],
        ["Meat", "Raise the heat to medium, add the beef and break it up straight away into small crumbs. Cook for about 10 minutes, stirring all the time, until the meat sizzles and turns brown. All the moisture must evaporate."]
      ]},
      { title: "The slow simmer", steps: [
        ["Wine", "Pour in the wine and cook over medium heat until it has evaporated completely and the smell of alcohol is gone. What is left at the bottom should be an almost dry meat mixture, not a puddle."],
        ["Tomatoes and broth", "Add the passata and tomato paste and stir well. Pour in a cup of boiling broth (300 ml), cover with the lid left slightly ajar, and turn the heat down to the minimum: the sauce should barely “breathe”."],
        ["Long simmer", "Cook for 2–3 hours, checking every 15–20 minutes. When the sauce thickens, add hot broth a ladle at a time: cold liquid stops the cooking. Halfway through, pour in the milk and let it evaporate completely; it softens the acidity."],
        ["Salt and serving", "Season with salt and pepper only at the end: the pancetta and broth are already salty and the sauce reduces a lot. Add a pinch of nutmeg if you like. The finished sauce is a deep maroon, thick and glossy. The classic way to serve it is with egg tagliatelle."]
      ]}
    ],
    tips: [
      "Meat. In Bologna they use beef skirt (the diaphragm); shoulder, brisket and chuck also work. A mix of beef and pork is allowed, about 60% beef.",
      "What the Academy leaves out: veal, smoked pancetta and bacon, garlic, rosemary, parsley and other herbs, brandy instead of wine, and flour as a thickener.",
      "What may be added: chicken livers and hearts, skinned crumbled pork sausage, blanched peas at the end, rehydrated dried porcini.",
      "Storage: 2–3 days in the fridge; it freezes well."
    ],
    source: "Based on the recipe of the Italian Academy of Cuisine (Accademia Italiana della Cucina), filed with the Bologna Chamber of Commerce on 20 April 2023. The text is paraphrased in my own words."
  },
  pl: {
    name: "Bolognese", sub: "Ragù alla Bolognese",
    region: "Bolonia, Emilia-Romania", era: "Przepis z 1982 r., zaktualizowany w 2023", type: "Sos do makaronu", time: "≈ 3,5 godziny",
    toast: "Smacznego",
    background: "Najważniejszy sos kuchni bolońskiej. Włoska Akademia Kuchni oficjalnie złożyła jego przepis w izbie handlowej w Bolonii w 1982 roku i odnowiła go w 2023. To mięsne ragù, a nie sos pomidorowy z mięsem: pomidorów jest tu bardzo mało, a najważniejszy jest czas i bardzo mały ogień.",
    ingredients: [
      { group: null, items: [
        ["Mielona wołowina, gruba", "400 g"],
        ["Świeża panczeta (niewędzona)", "150 g"],
        ["Cebula", "½ szt. (≈ 60 g)"],
        ["Marchew", "1 średnia (≈ 60 g)"],
        ["Seler naciowy, łodyga", "1 szt. (≈ 60 g)"],
        ["Wino wytrawne, czerwone lub białe", "½ szklanki (150 ml)"],
        ["Przecier pomidorowy (passata)", "200 g"],
        ["Koncentrat pomidorowy (podwójny)", "1 łyżka"],
        ["Mleko pełne (opcjonalnie)", "½ szklanki (150 ml)"],
        ["Lekki bulion, gorący", "≈ 2 szklanki (600 ml)"],
        ["Oliwa extra virgin", "3 łyżki (45 ml)"],
        ["Sól i czarny pieprz", "do smaku"],
        ["Gałka muszkatołowa (opcjonalnie)", "szczypta"]
      ]}
    ],
    equip: "Garnek z grubym dnem 24–26 cm (żeliwo emaliowane lub aluminium), drewniana łyżka, ostry nóż. Warzyw nie miksuj blenderem.",
    stepPages: [
      { title: "Baza sosu", steps: [
        ["Garnek i krojenie", "Weź garnek z grubym dnem o średnicy 24–26 cm: w cienkim sos się przypali. Cebulę, marchew i seler posiekaj drobno nożem, nie blenderem — w blenderze zamienią się w papkę i puszczą za dużo wody. Panczetę też drobno posiekaj."],
        ["Tłuszcz i panczeta", "Wlej oliwę do zimnego garnka, dodaj panczetę i postaw na małym ogniu. Wytapiaj, aż odda tłuszcz i stanie się półprzezroczysta. Nie powinna się rumienić."],
        ["Warzywa", "Dodaj cebulę, marchew i seler. Duś na małym ogniu, ciągle mieszając drewnianą łyżką, aż warzywa zmiękną. Nie powinny zmieniać koloru: jeśli ciemnieją, ogień jest za duży."],
        ["Mięso", "Zwiększ ogień do średniego, wsyp mięso i od razu rozgnieć łyżką na drobne grudki. Smaż około 10 minut, nie przestając mieszać, aż mięso zacznie skwierczeć i się zarumieni. Cała woda musi odparować."]
      ]},
      { title: "Powolne duszenie", steps: [
        ["Wino", "Wlej wino i gotuj na średnim ogniu, aż całkowicie odparuje i zniknie zapach alkoholu. Na dnie powinna zostać prawie sucha masa mięsna, a nie kałuża."],
        ["Pomidory i bulion", "Dodaj passatę i koncentrat, dobrze wymieszaj. Wlej szklankę wrzącego bulionu (300 ml), przykryj pokrywką, zostawiając szparę, i zmniejsz ogień do minimum: sos ma ledwo „oddychać”."],
        ["Długie duszenie", "Gotuj 2–3 godziny, sprawdzając co 15–20 minut. Gdy sos gęstnieje, dolewaj gorący bulion chochlą: zimny płyn zatrzyma gotowanie. W połowie czasu wlej mleko i pozwól mu całkowicie odparować, łagodzi kwaskowość."],
        ["Sól i podanie", "Sól i pieprz dodaj dopiero na końcu: panczeta i bulion są już słone, a sos mocno się redukuje. Jeśli chcesz, dodaj szczyptę gałki muszkatołowej. Gotowy sos jest ciemnobordowy, gęsty i błyszczący. Klasycznie podaje się go z tagliatelle jajecznym."]
      ]}
    ],
    tips: [
      "Mięso. W Bolonii używa się przepony wołowej (skirt); sprawdzi się też łopatka, mostek i szyja. Dozwolona jest mieszanka wołowiny i wieprzowiny, ok. 60% wołowiny.",
      "Czego nie dodaje się według Akademii: cielęciny, wędzonej panczety i boczku, czosnku, rozmarynu, pietruszki i innych ziół, brandy zamiast wina oraz mąki do zagęszczania.",
      "Czym można wzbogacić: wątróbką i serduszkami drobiowymi, rozkruszoną surową kiełbasą wieprzową, blanszowanym groszkiem na koniec, namoczonymi suszonymi borowikami.",
      "Przechowywanie: w lodówce 2–3 dni, dobrze się mrozi."
    ],
    source: "Opracowano na podstawie przepisu Włoskiej Akademii Kuchni (Accademia Italiana della Cucina), złożonego w izbie handlowej w Bolonii 20 kwietnia 2023 r. Tekst jest sparafrazowany własnymi słowami."
  }
  }
},

/* ============================ 2. ЛАЗАНЬЯ ============================ */
{
  sketch: "wheat", img: "images/lasagne.jpg", units: ["cup", "tbsp"], serves: "8",
  l: {
  ru: {
    name: "Лазанья по-болонски", sub: "Lasagne alla Bolognese",
    region: "Эмилия-Романья", era: "Классическая традиция", type: "Основное блюдо", time: "≈ 5 часов",
    toast: "Приятного аппетита",
    background: "Лазанья из Болоньи — это тонкие зелёные листы со шпинатом, мясное рагу и нежный бешамель, а не рикотта с моцареллой. Её по традиции готовят на воскресный обед, а лучше всего за день до подачи: слои успевают «подружиться».",
    ingredients: [
      { group: "Зелёное тесто", items: [
        ["Семолина из твёрдой пшеницы", "350 г"],
        ["Мука 00 (тонкого помола)", "150 г"],
        ["Шпинат", "250 г (≈ 100 г пюре)"],
        ["Яйца", "2 шт."],
        ["Яичные желтки", "3 шт."],
        ["Семолина для подсыпки", "немного"]
      ]},
      { group: "Рагу", items: [
        ["Говяжий фарш крупного помола", "300 г"],
        ["Панчетта", "150 г"],
        ["Морковь, сельдерей, лук", "по 50 г"],
        ["Красное вино", "100 мл"],
        ["Томатное пюре", "300 г"],
        ["Горячий овощной бульон", "≈ 2 стакана (600 мл)"],
        ["Оливковое масло", "1 ст. л."],
        ["Соль и перец", "по вкусу"]
      ]},
      { group: "Бешамель", items: [
        ["Сливочное масло", "70 г"],
        ["Мука", "70 г"],
        ["Цельное молоко", "1 л"],
        ["Соль, мускатный орех", "щепотка"]
      ]},
      { group: "Для сборки", items: [
        ["Пармезан (Пармиджано-Реджано), тёртый", "270 г"],
        ["Сливочное масло для формы и верха", "≈ 30 г"],
        ["Соль для воды", "2 ст. л. на 3 л"]
      ]}
    ],
    equip: "Глубокая форма ≈ 30×20 см, машинка для пасты или скалка, широкая кастрюля, шумовка, льняное полотенце, венчик. Духовка — 170 °C.",
    stepPages: [
      { title: "Часть I. Рагу", steps: [
        ["Бульон и нарезка", "Заранее вскипятите бульон и держите его горячим на малом огне. Панчетту нарежьте полосками, затем мелко порубите. Морковь, сельдерей и лук мелко нарежьте ножом. В кастрюле с толстым дном нагрейте масло, выложите панчетту и ложкой распределите по дну."],
        ["Овощи и мясо", "Когда панчетта начнёт румяниться, добавьте овощи и готовьте 5–6 минут. Затем положите фарш, прибавьте огонь и дайте ему как следует подрумяниться. Пока мясо не обжарено и влага не ушла, жидкость не добавляйте."],
        ["Вино, томат, томление", "Влейте вино и выпарите полностью, затем добавьте томатное пюре. Когда снова закипит, влейте 1–2 половника горячего бульона. Томите под крышкой с щелью 2–3 часа, иногда помешивая и подливая бульон. Посолите и поперчите в конце."]
      ]},
      { title: "Часть II. Зелёная паста", steps: [
        ["Шпинат", "Положите шпинат в сковороду с небольшим количеством воды, накройте крышкой и тушите 5–6 минут, пока не осядет. Откиньте, остудите и сильно отожмите руками: лишняя вода сделает тесто липким. Измельчите блендером в пюре — нужно около 100 г."],
        ["Замес", "Насыпьте горкой семолину и муку, посередине сделайте углубление. Влейте шпинатное пюре, слегка взбитые яйца и желтки. Начинайте замешивать вилкой от центра к краям, чтобы яйца не вытекли, затем месите руками до однородного плотного теста."],
        ["Отдых теста", "Заверните тесто в плёнку и оставьте на 30 минут при комнатной температуре. За это время приготовьте бешамель (шаг 8). Открытое тесто быстро сохнет, поэтому не оставляйте его без плёнки."],
        ["Раскатка", "Отрезайте небольшие куски, остальное держите под плёнкой. Слегка расплющите кусок, подсыпав семолины, и пропускайте через машинку с самой широкой настройки, складывая вдвое. Если липнет, подсыпайте семолину. Доведите до тонкого листа и нарежьте прямоугольниками примерно 30×20 см."]
      ]},
      { title: "Часть III. Бешамель и сборка", steps: [
        ["Бешамель", "Подогрейте молоко, не доводя до кипения. В другой кастрюле растопите масло, всыпьте всю муку сразу и прогрейте 2–3 минуты до золотистого цвета. Вливайте горячее молоко в три приёма, каждый раз тщательно размешивая венчиком. Посолите, добавьте мускат, варите до кремовой густоты. Накройте плёнкой вплотную к поверхности."],
        ["Варка листов", "В большой кастрюле вскипятите воду с солью. Опускайте листы по одному, варите 30–40 секунд и вынимайте шумовкой. Раскладывайте на льняное полотенце рядом друг с другом, не внахлёст, и слегка промокните: мокрые листы разжижат слои."],
        ["Форма и первый слой", "Разогрейте духовку до 170 °C (без конвекции). Смажьте дно формы маслом, нанесите тонкий слой бешамеля, затем тонкий слой рагу. Сверху положите первый лист пасты."]
      ]},
      { title: "Часть IV. Слои и запекание", steps: [
        ["Слои", "На лист выложите бешамель, затем рагу и щедро посыпьте пармезаном. Накройте следующим листом. Повторяйте, пока не получится 5 слоёв пасты. Рагу и бешамель наносите тонко: лазанья должна быть лёгкой, а не тяжёлой."],
        ["Верх", "Последний лист полностью закройте рагу, чтобы он не пересох и не затвердел. Обильно посыпьте пармезаном и разложите сверху маленькие кусочки сливочного масла."],
        ["Запекание и отдых", "Запекайте 40 минут при 170 °C до золотистой корочки. Перед нарезкой дайте лазанье постоять 10 минут: слои схватятся, и куски не развалятся. Угловые куски с хрустящими краями считаются лучшими."]
      ]}
    ],
    tips: [
      "Заранее. Рагу хранится в холодильнике 2–3 дня. Собранную лазанью можно держать в холодильнике 1–2 дня и запекать на следующий день: так вкуснее.",
      "Заморозка. Собирайте из свежих продуктов, плотно заверните, перед запеканием оттаивайте в холодильнике сутки.",
      "Нет машинки? Раскатайте тесто скалкой как можно тоньше или возьмите готовые листы и варите по инструкции на упаковке.",
      "Кислинка томата. В конце варки рагу можно добавить немного цельного молока или щепотку сахара.",
      "Никакой рикотты и моцареллы: слои связывает бешамель."
    ],
    source: "Составлено по рецепту «Lasagne alla Bolognese» сайта GialloZafferano (Mondadori Digital). Текст пересказан своими словами."
  },
  en: {
    name: "Lasagne alla Bolognese", sub: "Lasagne alla Bolognese",
    region: "Emilia-Romagna", era: "Classic tradition", type: "Main course", time: "≈ 5 hours",
    toast: "Buon appetito",
    background: "Lasagne from Bologna means thin green sheets made with spinach, a meat ragù and a delicate béchamel, not ricotta and mozzarella. It is traditionally made for Sunday lunch, and it is best made the day before serving: the layers have time to settle into each other.",
    ingredients: [
      { group: "Green pasta dough", items: [
        ["Durum wheat semolina", "350 g"],
        ["Type 00 flour", "150 g"],
        ["Spinach", "250 g (≈ 100 g purée)"],
        ["Eggs", "2"],
        ["Egg yolks", "3"],
        ["Semolina for dusting", "a little"]
      ]},
      { group: "Ragù", items: [
        ["Coarsely ground beef", "300 g"],
        ["Pancetta", "150 g"],
        ["Carrot, celery, onion", "50 g each"],
        ["Red wine", "100 ml"],
        ["Tomato purée", "300 g"],
        ["Hot vegetable broth", "≈ 2 cups (600 ml)"],
        ["Olive oil", "1 tbsp"],
        ["Salt and pepper", "to taste"]
      ]},
      { group: "Béchamel", items: [
        ["Butter", "70 g"],
        ["Flour", "70 g"],
        ["Whole milk", "1 l"],
        ["Salt, nutmeg", "a pinch"]
      ]},
      { group: "For assembly", items: [
        ["Parmigiano Reggiano, grated", "270 g"],
        ["Butter for the dish and the top", "≈ 30 g"],
        ["Salt for the water", "2 tbsp per 3 l"]
      ]}
    ],
    equip: "A deep baking dish ≈ 30×20 cm, a pasta machine or rolling pin, a wide pot, a slotted spoon, a linen cloth, a whisk. Oven at 170 °C.",
    stepPages: [
      { title: "Part I. The ragù", steps: [
        ["Broth and chopping", "Boil the broth in advance and keep it hot over a low flame. Cut the pancetta into strips, then chop it finely. Chop the carrot, celery and onion finely with a knife. Heat the oil in a heavy-bottomed pot, add the pancetta and spread it over the bottom with a spoon."],
        ["Vegetables and meat", "When the pancetta starts to brown, add the vegetables and cook for 5–6 minutes. Then add the beef, raise the heat and let it brown properly. Do not add any liquid until the meat is browned and the moisture has gone."],
        ["Wine, tomato, simmering", "Pour in the wine and let it evaporate completely, then add the tomato purée. When it comes back to the boil, add 1–2 ladles of hot broth. Simmer with the lid slightly ajar for 2–3 hours, stirring occasionally and topping up with broth. Season with salt and pepper at the end."]
      ]},
      { title: "Part II. Green pasta", steps: [
        ["Spinach", "Put the spinach in a pan with a little water, cover and cook for 5–6 minutes until wilted. Drain, cool and squeeze it very dry with your hands: extra water will make the dough sticky. Blend it into a purée; you need about 100 g."],
        ["Kneading", "Pile the semolina and flour on the work surface and make a well in the middle. Add the spinach purée, the lightly beaten eggs and the yolks. Start mixing with a fork from the centre outwards so the eggs do not run out, then knead by hand into a smooth, firm dough."],
        ["Resting", "Wrap the dough in cling film and leave it for 30 minutes at room temperature. Make the béchamel in the meantime (step 8). Uncovered dough dries out quickly, so never leave it without its wrapping."],
        ["Rolling out", "Cut off small pieces and keep the rest wrapped. Flatten a piece slightly with a little semolina and pass it through the machine on the widest setting, folding it in half. If it sticks, dust with more semolina. Roll it down to a thin sheet and cut into rectangles of about 30×20 cm."]
      ]},
      { title: "Part III. Béchamel and assembly", steps: [
        ["Béchamel", "Warm the milk without letting it boil. In another pan melt the butter, add all the flour at once and cook for 2–3 minutes until golden. Pour in the hot milk in three batches, whisking thoroughly each time. Add salt and nutmeg and cook until creamy. Cover with cling film pressed right onto the surface."],
        ["Cooking the sheets", "Bring a large pot of salted water to the boil. Lower the sheets in one at a time, cook for 30–40 seconds and lift out with a slotted spoon. Lay them side by side on a linen cloth, not overlapping, and pat them lightly dry: wet sheets will thin out the layers."],
        ["Dish and first layer", "Heat the oven to 170 °C (no fan). Grease the bottom of the dish with butter, spread a thin layer of béchamel and then a thin layer of ragù. Lay the first sheet of pasta on top."]
      ]},
      { title: "Part IV. Layers and baking", steps: [
        ["Layers", "On the sheet spread béchamel, then ragù, and sprinkle generously with Parmigiano. Cover with the next sheet. Repeat until you have 5 layers of pasta. Spread the ragù and béchamel thinly: lasagne should be light, not heavy."],
        ["The top", "Cover the last sheet completely with ragù so it does not dry out and harden. Sprinkle generously with Parmigiano and dot with small pieces of butter."],
        ["Baking and resting", "Bake for 40 minutes at 170 °C until golden. Before cutting, let the lasagne stand for 10 minutes: the layers set and the portions will not fall apart. The corner pieces with crisp edges are considered the best."]
      ]}
    ],
    tips: [
      "Ahead of time. The ragù keeps 2–3 days in the fridge. The assembled lasagne can wait 1–2 days in the fridge and be baked the next day: it tastes even better.",
      "Freezing. Use fresh ingredients, wrap tightly, and thaw in the fridge for a day before baking.",
      "No pasta machine? Roll the dough as thin as you can with a rolling pin, or use ready-made sheets and cook them as the package says.",
      "Tomato acidity. Towards the end of the ragù you can add a little whole milk or a pinch of sugar.",
      "No ricotta and no mozzarella: the béchamel holds the layers together."
    ],
    source: "Based on the recipe “Lasagne alla Bolognese” from GialloZafferano (Mondadori Digital). The text is paraphrased in my own words."
  },
  pl: {
    name: "Lasagne alla Bolognese", sub: "Lasagne alla Bolognese",
    region: "Emilia-Romania", era: "Klasyczna tradycja", type: "Danie główne", time: "≈ 5 godzin",
    toast: "Smacznego",
    background: "Lasagne z Bolonii to cienkie zielone płaty ze szpinakiem, mięsne ragù i delikatny sos beszamelowy, a nie ricotta z mozzarellą. Tradycyjnie przygotowuje się ją na niedzielny obiad, a najlepiej dzień wcześniej: warstwy mają czas, by się „zaprzyjaźnić”.",
    ingredients: [
      { group: "Zielone ciasto", items: [
        ["Semolina z pszenicy durum", "350 g"],
        ["Mąka typu 00", "150 g"],
        ["Szpinak", "250 g (≈ 100 g puree)"],
        ["Jajka", "2 szt."],
        ["Żółtka jaj", "3 szt."],
        ["Semolina do podsypywania", "trochę"]
      ]},
      { group: "Ragù", items: [
        ["Mielona wołowina, gruba", "300 g"],
        ["Panczeta", "150 g"],
        ["Marchew, seler, cebula", "po 50 g"],
        ["Czerwone wino", "100 ml"],
        ["Przecier pomidorowy", "300 g"],
        ["Gorący bulion warzywny", "≈ 2 szklanki (600 ml)"],
        ["Oliwa z oliwek", "1 łyżka"],
        ["Sól i pieprz", "do smaku"]
      ]},
      { group: "Beszamel", items: [
        ["Masło", "70 g"],
        ["Mąka", "70 g"],
        ["Mleko pełne", "1 l"],
        ["Sól, gałka muszkatołowa", "szczypta"]
      ]},
      { group: "Do złożenia", items: [
        ["Parmezan (Parmigiano Reggiano), starty", "270 g"],
        ["Masło do formy i na wierzch", "≈ 30 g"],
        ["Sól do wody", "2 łyżki na 3 l"]
      ]}
    ],
    equip: "Głęboka forma ≈ 30×20 cm, maszynka do makaronu lub wałek, szeroki garnek, łyżka cedzakowa, lniana ściereczka, trzepaczka. Piekarnik 170 °C.",
    stepPages: [
      { title: "Część I. Ragù", steps: [
        ["Bulion i krojenie", "Zagotuj bulion z wyprzedzeniem i trzymaj go gorący na małym ogniu. Panczetę pokrój w paski, potem drobno posiekaj. Marchew, seler i cebulę drobno posiekaj nożem. W garnku z grubym dnem rozgrzej oliwę, wyłóż panczetę i rozprowadź łyżką po dnie."],
        ["Warzywa i mięso", "Gdy panczeta zacznie się rumienić, dodaj warzywa i smaż 5–6 minut. Następnie wsyp mięso, zwiększ ogień i dobrze je obsmaż. Dopóki mięso nie jest zrumienione, a woda nie odparowała, nie dolewaj płynów."],
        ["Wino, pomidory, duszenie", "Wlej wino i całkowicie odparuj, potem dodaj przecier pomidorowy. Gdy znów zawrze, wlej 1–2 chochle gorącego bulionu. Duś pod pokrywką z szparą 2–3 godziny, od czasu do czasu mieszając i dolewając bulion. Posól i popieprz na końcu."]
      ]},
      { title: "Część II. Zielony makaron", steps: [
        ["Szpinak", "Włóż szpinak na patelnię z odrobiną wody, przykryj i duś 5–6 minut, aż opadnie. Odcedź, ostudź i mocno odciśnij rękami: nadmiar wody sprawi, że ciasto będzie lepkie. Zmiksuj na puree — potrzebujesz około 100 g."],
        ["Wyrabianie", "Wsyp na stolnicę semolinę i mąkę, w środku zrób dołek. Wlej puree ze szpinaku, lekko roztrzepane jajka i żółtka. Zacznij mieszać widelcem od środka ku brzegom, żeby jajka nie wypłynęły, potem wyrabiaj rękami na gładkie, zwarte ciasto."],
        ["Odpoczynek ciasta", "Zawiń ciasto w folię i zostaw na 30 minut w temperaturze pokojowej. W tym czasie przygotuj beszamel (krok 8). Odkryte ciasto szybko wysycha, więc nie zostawiaj go bez folii."],
        ["Wałkowanie", "Odrywaj małe kawałki, resztę trzymaj pod folią. Lekko spłaszcz kawałek, podsypując semoliną, i przepuszczaj przez maszynkę na najszerszym ustawieniu, składając na pół. Jeśli się klei, podsyp semoliną. Rozwałkuj do cienkiego płata i pokrój w prostokąty ok. 30×20 cm."]
      ]},
      { title: "Część III. Beszamel i składanie", steps: [
        ["Beszamel", "Podgrzej mleko, nie doprowadzając do wrzenia. W drugim rondlu roztop masło, wsyp całą mąkę naraz i podsmażaj 2–3 minuty do złotego koloru. Wlewaj gorące mleko w trzech partiach, za każdym razem dokładnie mieszając trzepaczką. Dodaj sól i gałkę muszkatołową, gotuj do kremowej gęstości. Przykryj folią tuż przy powierzchni."],
        ["Gotowanie płatów", "W dużym garnku zagotuj osoloną wodę. Wkładaj płaty pojedynczo, gotuj 30–40 sekund i wyjmuj łyżką cedzakową. Układaj na lnianej ściereczce obok siebie, bez nakładania, i lekko osusz: mokre płaty rozrzedzą warstwy."],
        ["Forma i pierwsza warstwa", "Rozgrzej piekarnik do 170 °C (bez termoobiegu). Wysmaruj dno formy masłem, nałóż cienką warstwę beszamelu, potem cienką warstwę ragù. Na wierzch połóż pierwszy płat makaronu."]
      ]},
      { title: "Część IV. Warstwy i pieczenie", steps: [
        ["Warstwy", "Na płat wyłóż beszamel, potem ragù i obficie posyp parmezanem. Przykryj kolejnym płatem. Powtarzaj, aż powstanie 5 warstw makaronu. Ragù i beszamel nakładaj cienko: lasagne ma być lekka, a nie ciężka."],
        ["Wierzch", "Ostatni płat całkowicie przykryj ragù, żeby nie wysechł i nie stwardniał. Obficie posyp parmezanem i ułóż małe kawałki masła."],
        ["Pieczenie i odpoczynek", "Piecz 40 minut w 170 °C do złotej skórki. Przed krojeniem pozwól lasagne postać 10 minut: warstwy się zwiążą i porcje się nie rozpadną. Narożne kawałki z chrupiącymi brzegami uchodzą za najlepsze."]
      ]}
    ],
    tips: [
      "Z wyprzedzeniem. Ragù wytrzyma w lodówce 2–3 dni. Złożoną lasagne można trzymać w lodówce 1–2 dni i upiec następnego dnia: jest wtedy smaczniejsza.",
      "Mrożenie. Używaj świeżych składników, szczelnie zawiń, przed pieczeniem rozmrażaj w lodówce przez dobę.",
      "Nie masz maszynki? Rozwałkuj ciasto wałkiem jak najcieniej lub kup gotowe płaty i gotuj według instrukcji na opakowaniu.",
      "Kwaskowość pomidorów. Pod koniec gotowania ragù można dodać odrobinę mleka pełnego lub szczyptę cukru.",
      "Żadnej ricotty ani mozzarelli: warstwy łączy beszamel."
    ],
    source: "Opracowano na podstawie przepisu „Lasagne alla Bolognese” ze strony GialloZafferano (Mondadori Digital). Tekst jest sparafrazowany własnymi słowami."
  }
  }
},

/* ============================ 3. ПУДИНГ ============================ */
{
  sketch: "holly", img: "images/pudding.jpg", units: ["tbsp", "tsp"], serves: "8–10",
  l: {
  ru: {
    name: "Рождественский пудинг", sub: "Christmas Pudding",
    region: "Англия", era: "Викторианская классика", type: "Десерт", time: "8 ч пропаривания + ночь",
    toast: "С Рождеством",
    background: "Тёмный, пряный, набитый сухофруктами пудинг, который пропаривают много часов. В Англии его подают на Рождество, обычно с пылающим бренди. Готовят заранее: после пропаривания он ждёт праздника в прохладном месте, а в сам день его пропаривают ещё раз.",
    ingredients: [
      { group: "Для пудинга", items: [
        ["Говяжий суэт (жир), измельчённый", "110 г"],
        ["Белые сухари из свежего хлеба", "100 г"],
        ["Пряная смесь mixed spice", "1 ч. л. (без горки)"],
        ["Мускатный орех, свежетёртый", "¼ ч. л."],
        ["Молотая корица", "щепотка"],
        ["Тёмный коричневый сахар", "225 г"],
        ["Султана (светлый изюм)", "110 г"],
        ["Тёмный изюм", "110 г"],
        ["Коринка (мелкий тёмный изюм)", "275 г"],
        ["Цукаты, мелко нарубленные", "25 г"],
        ["Миндаль, рубленый", "25 г"],
        ["Небольшое яблоко", "1 шт."],
        ["Цедра апельсина и лимона", "по ½ плода"],
        ["Ром", "2 ст. л. (30 мл)"],
        ["Ячменное вино (barley wine)", "75 мл"],
        ["Стаут (тёмное пиво)", "75 мл"],
        ["Яйца", "2 шт."],
        ["Самоподнимающаяся мука", "50 г"],
        ["Масло для формы", "немного"]
      ]},
      { group: "Для подачи", items: [
        ["Бренди для фламбе", "1 половник (≈ 100 мл)"],
        ["Веточка падуба (для украшения)", "1 шт."]
      ]}
    ],
    equip: "Чаша для пудинга на 1,2 л, пергамент, фольга, шпагат, пароварка (или кастрюля с решёткой), большая миска, длинные спички.",
    stepPages: [
      { title: "Накануне", steps: [
        ["Сухая смесь", "Смажьте чашу маслом. В самую большую миску насыпьте суэт, сухари, пряности и сахар и очень тщательно перемешайте, чтобы жир равномерно распределился по сухарям."],
        ["Фрукты и цедра", "Постепенно вмешайте султану, изюм, коринку, цукаты и миндаль. Затем добавьте совсем мелко нарезанное яблоко (сердцевину уберите, кожуру можно оставить) и тёртую цедру апельсина и лимона."],
        ["Жидкость", "В отдельной миске смешайте ром, ячменное вино и стаут, вбейте яйца и хорошо взбейте. Влейте в большую миску и тщательно перемешайте. Тесто должно быть жидковатым: при постукивании ложкой о край оно сразу падает с неё. Если гуще, добавьте немного стаута."],
        ["Загадать желание", "По традиции каждый в семье, особенно дети, должен помешать тесто и загадать желание. Накройте миску и оставьте на ночь: сухофрукты впитают жидкость, вкус соберётся."]
      ]},
      { title: "Пропаривание", steps: [
        ["Мука и чаша", "Утром просейте муку и хорошо вмешайте в тесто. Выложите массу в смазанную чашу и плотно утрамбуйте ложкой, чтобы не осталось воздушных пустот."],
        ["Крышка", "Накройте чашу двумя слоями пергамента и листом фольги и крепко перевяжите шпагатом (пусть кто-нибудь придержит узел пальцем). Ещё одну петлю из шпагата перекиньте через верх чаши: это ручка, за которую удобно вынимать пудинг."],
        ["Пропаривание 8 часов", "Поставьте чашу в пароварку над кастрюлей с кипящей водой, огонь слабый. Пропаривайте 8 часов. Следите за водой и примерно в середине срока долейте кипяток из чайника: если вода выкипит, кастрюля пригорит."],
        ["Хранение", "Дайте пудингу полностью остыть, замените пергамент и фольгу свежими и снова сделайте ручку из шпагата. Храните в прохладном тёмном месте до праздника."]
      ]},
      { title: "В день праздника", steps: [
        ["Повторное пропаривание", "За 2 часа до обеда вскипятите воду в кастрюле, поставьте сверху пароварку и убавьте огонь. Пропаривайте пудинг ещё 2 часа, периодически проверяя воду."],
        ["На блюдо", "Выньте чашу, снимите обёртку. Пройдитесь палитровым ножом по краю между пудингом и стенкой чаши и переверните на тёплое блюдо. Украсьте веточкой падуба."],
        ["Фламбе", "Нагрейте половник бренди на огне, снимите с огня и подожгите длинной спичкой. Горящий половник поставьте на пудинг, а лить бренди начинайте уже за столом, медленно, по бокам. Не наклоняйтесь над пламенем. Подавайте с ромовым соусом или масляным кремом."]
      ]}
    ],
    tips: [
      "Остатки можно завернуть в фольгу и разогреть в духовке на следующий день.",
      "Если форм две, по 570 мл, время пропаривания остаётся прежним: 8 часов.",
      "Мини-порции в подарок: восемь форм по 175 мл. Пропаривайте 3 часа, а перед подачей ещё час.",
      "Ячменное вино можно заменить тёмным крепким элем.",
      "Горящий пудинг не носят по комнате: подожгли уже на столе, и пламя гаснет само."
    ],
    source: "Составлено по рецепту Делии Смит «Traditional Christmas Pudding» из книги «Delia’s Happy Christmas». Текст пересказан своими словами."
  },
  en: {
    name: "Christmas Pudding", sub: "Plum Pudding",
    region: "England", era: "Victorian classic", type: "Dessert", time: "8 h steaming + overnight",
    toast: "Merry Christmas",
    background: "A dark, spiced pudding packed with dried fruit and steamed for many hours. In England it is served at Christmas, usually under flaming brandy. It is made well ahead: after steaming it waits for the holiday in a cool place, and on the day itself it is steamed once more.",
    ingredients: [
      { group: "For the pudding", items: [
        ["Beef suet, shredded", "110 g"],
        ["White breadcrumbs from fresh bread", "100 g"],
        ["Mixed spice", "1 level tsp"],
        ["Nutmeg, freshly grated", "¼ tsp"],
        ["Ground cinnamon", "a pinch"],
        ["Soft dark brown sugar", "225 g"],
        ["Sultanas", "110 g"],
        ["Raisins", "110 g"],
        ["Currants", "275 g"],
        ["Candied peel, finely chopped", "25 g"],
        ["Almonds, chopped", "25 g"],
        ["Small cooking apple", "1"],
        ["Zest of orange and lemon", "½ of each"],
        ["Rum", "2 tbsp (30 ml)"],
        ["Barley wine", "75 ml"],
        ["Stout", "75 ml"],
        ["Eggs", "2"],
        ["Self-raising flour", "50 g"],
        ["Butter for the basin", "a little"]
      ]},
      { group: "For serving", items: [
        ["Brandy for flaming", "1 ladleful (≈ 100 ml)"],
        ["Sprig of holly (decoration)", "1"]
      ]}
    ],
    equip: "A 1.2 l pudding basin, baking parchment, foil, string, a steamer (or a pot with a rack), a large bowl, long matches.",
    stepPages: [
      { title: "The day before", steps: [
        ["Dry mixture", "Grease the basin with butter. In your largest bowl put the suet, breadcrumbs, spices and sugar and mix very thoroughly so the fat is evenly spread through the crumbs."],
        ["Fruit and zest", "Gradually mix in the sultanas, raisins, currants, candied peel and almonds. Then add the very finely chopped apple (core removed, skin can stay) and the grated orange and lemon zest."],
        ["Liquid", "In a separate bowl mix the rum, barley wine and stout, add the eggs and beat well. Pour into the large bowl and mix thoroughly. The mixture should be fairly sloppy: when you tap the spoon on the side of the bowl it should fall off at once. If it is thicker, add a little more stout."],
        ["Make a wish", "By tradition everyone in the family, especially the children, should stir the mixture and make a wish. Cover the bowl and leave overnight: the dried fruit absorbs the liquid and the flavour comes together."]
      ]},
      { title: "Steaming", steps: [
        ["Flour and basin", "In the morning sift the flour and stir it thoroughly into the mixture. Spoon it into the greased basin and press down firmly with the spoon so there are no air pockets."],
        ["The lid", "Cover the basin with two layers of baking parchment and a sheet of foil and tie it tightly with string (get someone to hold the knot with a finger). Tie another loop of string across the top of the basin: this is a handle for lifting the pudding out."],
        ["Steaming for 8 hours", "Put the basin in a steamer over a pan of simmering water, on a low heat. Steam for 8 hours. Keep an eye on the water and about halfway through top it up with boiling water from the kettle: if the pan boils dry it will burn."],
        ["Storing", "Let the pudding get completely cold, replace the parchment and foil with fresh ones and make a string handle again. Keep it in a cool, dark place until the holiday."]
      ]},
      { title: "On the day", steps: [
        ["Steaming again", "Two hours before the meal, bring a pan of water to the boil, set the steamer on top and turn the heat down. Steam the pudding for another 2 hours, checking the water from time to time."],
        ["Onto the plate", "Lift out the basin and remove the wrapping. Run a palette knife around the edge between the pudding and the basin and turn it out onto a warmed plate. Top with a sprig of holly."],
        ["Flaming", "Warm a ladleful of brandy over the heat, take it off the heat and light it with a long match. Set the flaming ladle on top of the pudding, and start pouring the brandy only when you reach the table, slowly, over the sides. Do not lean over the flames. Serve with rum sauce or brandy butter."]
      ]}
    ],
    tips: [
      "Leftovers can be wrapped in foil and reheated in the oven the next day.",
      "If you use two 570 ml basins, the steaming time stays the same: 8 hours.",
      "Gift-size puddings: eight 175 ml basins. Steam for 3 hours, and for another hour before serving.",
      "Barley wine can be replaced with a dark strong ale.",
      "A flaming pudding is not carried around the room: light it at the table and the flames die down on their own."
    ],
    source: "Based on Delia Smith’s “Traditional Christmas Pudding” from the book “Delia’s Happy Christmas”. The text is paraphrased in my own words."
  },
  pl: {
    name: "Pudding bożonarodzeniowy", sub: "Christmas Pudding",
    region: "Anglia", era: "Wiktoriańska klasyka", type: "Deser", time: "8 godz. parowania + noc",
    toast: "Wesołych Świąt",
    background: "Ciemny, korzenny pudding wypchany suszonymi owocami, który gotuje się na parze wiele godzin. W Anglii podaje się go na Boże Narodzenie, zwykle z płonącym brandy. Przygotowuje się go z wyprzedzeniem: po parowaniu czeka na święta w chłodnym miejscu, a w sam dzień paruje się go jeszcze raz.",
    ingredients: [
      { group: "Na pudding", items: [
        ["Łój wołowy, rozdrobniony", "110 g"],
        ["Biała bułka tarta ze świeżego chleba", "100 g"],
        ["Mieszanka przypraw korzennych", "1 płaska łyżeczka"],
        ["Gałka muszkatołowa, świeżo starta", "¼ łyżeczki"],
        ["Mielony cynamon", "szczypta"],
        ["Ciemny brązowy cukier", "225 g"],
        ["Sułtanki", "110 g"],
        ["Rodzynki ciemne", "110 g"],
        ["Porzeczki suszone (currants)", "275 g"],
        ["Kandyzowana skórka, drobno posiekana", "25 g"],
        ["Migdały, posiekane", "25 g"],
        ["Małe jabłko", "1 szt."],
        ["Skórka z pomarańczy i cytryny", "po ½ owocu"],
        ["Rum", "2 łyżki (30 ml)"],
        ["Wino jęczmienne (barley wine)", "75 ml"],
        ["Stout (ciemne piwo)", "75 ml"],
        ["Jajka", "2 szt."],
        ["Mąka z proszkiem do pieczenia", "50 g"],
        ["Masło do formy", "trochę"]
      ]},
      { group: "Do podania", items: [
        ["Brandy do flambirowania", "1 chochla (≈ 100 ml)"],
        ["Gałązka ostrokrzewu (dekoracja)", "1 szt."]
      ]}
    ],
    equip: "Miska do puddingu 1,2 l, pergamin, folia aluminiowa, sznurek, parowar (lub garnek z kratką), duża miska, długie zapałki.",
    stepPages: [
      { title: "Dzień wcześniej", steps: [
        ["Suche składniki", "Wysmaruj formę masłem. Do największej miski wsyp łój, bułkę tartą, przyprawy i cukier i bardzo dokładnie wymieszaj, żeby tłuszcz równomiernie rozprowadził się w bułce."],
        ["Owoce i skórka", "Stopniowo wmieszaj sułtanki, rodzynki, porzeczki, kandyzowaną skórkę i migdały. Następnie dodaj bardzo drobno pokrojone jabłko (wytnij gniazdo nasienne, skórkę można zostawić) oraz startą skórkę z pomarańczy i cytryny."],
        ["Płyny", "W osobnej misce wymieszaj rum, wino jęczmienne i stout, wbij jajka i dobrze roztrzep. Wlej do dużej miski i dokładnie wymieszaj. Masa ma być dość rzadka: po postukaniu łyżką o brzeg miski od razu z niej spada. Jeśli jest gęstsza, dolej trochę stoutu."],
        ["Pomyśl życzenie", "Zgodnie z tradycją każdy w rodzinie, zwłaszcza dzieci, powinien zamieszać masę i pomyśleć życzenie. Przykryj miskę i zostaw na noc: suszone owoce wchłoną płyn, a smak się połączy."]
      ]},
      { title: "Parowanie", steps: [
        ["Mąka i forma", "Rano przesiej mąkę i dokładnie wmieszaj w masę. Przełóż do wysmarowanej formy i mocno ubij łyżką, żeby nie zostały puste przestrzenie."],
        ["Przykrycie", "Przykryj formę dwiema warstwami pergaminu i arkuszem folii i mocno zwiąż sznurkiem (niech ktoś przytrzyma węzeł palcem). Drugą pętlę ze sznurka przerzuć nad wierzchem formy: to uchwyt, za który wygodnie wyjmuje się pudding."],
        ["Parowanie 8 godzin", "Postaw formę w parowarze nad garnkiem z wrzącą wodą, na małym ogniu. Paruj 8 godzin. Pilnuj wody i mniej więcej w połowie czasu dolej wrzątek z czajnika: jeśli woda wyparuje, garnek się przypali."],
        ["Przechowywanie", "Pozwól puddingowi całkiem ostygnąć, wymień pergamin i folię na świeże i znów zrób uchwyt ze sznurka. Przechowuj w chłodnym, ciemnym miejscu do świąt."]
      ]},
      { title: "W dniu świąt", steps: [
        ["Ponowne parowanie", "Na 2 godziny przed obiadem zagotuj wodę w garnku, postaw na nim parowar i zmniejsz ogień. Paruj pudding jeszcze 2 godziny, od czasu do czasu sprawdzając wodę."],
        ["Na półmisek", "Wyjmij formę i zdejmij opakowanie. Przejedź nożem po brzegu między puddingiem a ścianką formy i przewróć na ciepły półmisek. Udekoruj gałązką ostrokrzewu."],
        ["Flambirowanie", "Podgrzej chochlę brandy nad ogniem, zdejmij z ognia i podpal długą zapałką. Płonącą chochlę postaw na puddingu, a wylewaj brandy dopiero przy stole, powoli, po bokach. Nie pochylaj się nad płomieniem. Podawaj z sosem rumowym lub masłem brandy."]
      ]}
    ],
    tips: [
      "Resztki można zawinąć w folię i odgrzać w piekarniku następnego dnia.",
      "Jeśli masz dwie formy po 570 ml, czas parowania pozostaje ten sam: 8 godzin.",
      "Mini porcje na prezent: osiem foremek po 175 ml. Paruj 3 godziny, a przed podaniem jeszcze godzinę.",
      "Wino jęczmienne można zastąpić ciemnym mocnym piwem typu ale.",
      "Płonącego puddingu nie nosi się po pokoju: podpal go przy stole, a płomień sam zgaśnie."
    ],
    source: "Opracowano na podstawie przepisu Delii Smith „Traditional Christmas Pudding” z książki „Delia’s Happy Christmas”. Tekst jest sparafrazowany własnymi słowami."
  }
  }
}

];
