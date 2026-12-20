// Всё содержимое сайта лежит здесь. Чтобы добавить проект, скопируй любой блок в PROJECTS и поправь поля.
const SITE = {
  "title": "Программирование микроконтроллеров",
  "subtitle": "Отчёт по учебной практике: проекты и практические работы на Arduino. Видео сборки, модели в Tinkercad, код и PDF-отчёты в одном месте.",
  "student": "Бердышев Давид Владимирович",
  "group": "Группа RPO253, колледж Туран",
  "year": "2026",
  "fullReport": "reports/full-report.pdf",
  "parts": [
    [
      1,
      "Часть 1. Проекты",
      "Игры и устройства на Arduino: от светодиодной линейки до азбуки Морзе."
    ],
    [
      2,
      "Часть 2. Практические работы 2.1–2.4",
      "Яркость, парковочный радар и игра «Бинарная схватка»."
    ]
  ],
  "methodology": [
    [
      "Разобрать задание",
      "Изучить цель проекта и схему подключения: какие компоненты нужны и к каким пинам Arduino они подключаются."
    ],
    [
      "Собрать цепь на конструкторе",
      "Собрать схему на макетной плате и снять видео, на котором видно сборку и работу устройства."
    ],
    [
      "Смоделировать в Tinkercad",
      "Повторить схему в Tinkercad Circuits, загрузить скетч, проверить работу и записать видео модели."
    ],
    [
      "Написать и отладить скетч",
      "Написать программу в Arduino IDE, проверить логику на плате и в симуляции, исправить ошибки."
    ],
    [
      "Оформить отчёт",
      "Описать цель, схему подключения, алгоритм, код, таблицу элементов, схему из Tinkercad и принципиальную схему из Draw.io. Сохранить в PDF."
    ]
  ]
};

const PROJECTS = [
  {
    "id": "5",
    "slug": "molbert",
    "title": "Мольберт",
    "tagline": "Видео сборки на конструкторе и модель в Tinkercad.",
    "videos": {
      "build": "videos/molbert-build.mp4",
      "tinkercad": "videos/molbert-tinkercad.mp4"
    },
    "posters": {
      "build": "posters/molbert-build.jpg",
      "tinkercad": "posters/molbert-tinkercad.jpg"
    },
    "report": null,
    "note": "Для этого проекта письменный отчёт не требовался.",
    "part": 1
  },
  {
    "id": "6",
    "slug": "gribnik",
    "title": "Собиратель грибов",
    "tagline": "Игра с RGB-светодиодом, бегущими светодиодами, кнопкой и пьезодинамиком.",
    "goal": "Изучить работу с RGB-светодиодом, обычной светодиодной индикацией, кнопкой и пьезодинамиком. Освоить считывание сигнала с кнопки, управление индикацией и генерацию звуковых сигналов в Arduino IDE.",
    "wiring": [
      "RGB-светодиод: пин 11 (R), пин 10 (G), пин 9 (B)",
      "Обычные светодиоды: пины 6 и 5 через токоограничивающие резисторы",
      "Пьезодинамик: пин 3 (PWM)",
      "Кнопка: пин 2 со стягивающим резистором",
      "Питание: 5V и GND, общая земля для всей схемы"
    ],
    "algorithm": [
      "Инициализация: пины 3, 5, 6, 9, 10, 11 работают на вывод, пин 2 (кнопка) на ввод.",
      "Основной цикл: программа опрашивает кнопку на пине 2.",
      "При нажатии переключаются цвета RGB-модуля, включаются индикаторные светодиоды, пьезодинамик подаёт звуковой сигнал.",
      "После задержки индикация сбрасывается, и цикл начинается заново."
    ],
    "videos": {
      "build": "videos/gribnik-build.mp4",
      "tinkercad": null
    },
    "posters": {
      "build": "posters/gribnik-build.jpg",
      "tinkercad": null
    },
    "report": "reports/gribnik.pdf",
    "code": "//задаем наименование каждой ножке RGB светодиода\nconst int RED_LED_PIN = 11;\nconst int GREEN_LED_PIN = 10;\nconst int BLUE_LED_PIN = 9;\n//создаем переменную для хранения\n//загаданного цвета RGB светодиода\nint color_number = 4;\n//создаем переменную для хранения\n//положения бегущего светодиода\nint led_number = 3;\n//переменная duration хранит в себе скорость\n//игры (чем меньше значение хранимого\n//числа, тем быстрее скорость игры)\nint duration = 1000;\n//переменная для хранения начальной\n//точки отсчета таймера\nunsigned long prevMillis = 0;\n//логическая переменная для генерации нового цвета\nbool new_color = true;\n//переменная фиксирующая нажатия на кнопку\nbool clicked = false;\n//переменная для хранения количества\n//оставшихся жизней в игре\nint xp = 3;\nvoid setup() {\n  //задаем аналоговый пин 0 генератором случайных чисел\n  randomSeed(analogRead(0));\n  //Настраиваем пин для работы с кнопкой\n  pinMode(2, INPUT);\n  //настраиваем пин для пьезодинамика\n  pinMode(3, OUTPUT);\n  //настраиваем пины светодиодов\n  pinMode(4, OUTPUT);\n  pinMode(5, OUTPUT);\n  pinMode(6, OUTPUT);\n}\n\nvoid loop() {\n  //проверяем состояние логической переменной для\n  //генерации случайных чисел. Если переменная\n  //равна истине (true), то генерируем случайное\n  //число от 4 до 7. После генерации меняем\n  //состояние логической переменной на false.\n  if (new_color) {\n    color_number = random(4, 7);\n    new_color = false;\n  }\n\n  //Следующий блок кода отвечает за бегущие светодиоды.\n\n  //Задаем интервал между включениями-отключениями\n  //светодиода используя конструкцию с использованием\n  //функции millis() как альтернатива функции delay().\n  if (millis() - prevMillis >= duration) {\n    prevMillis = millis();\n    digitalWrite(led_number, LOW);\n    led_number++;\n\n    //Далее увеличиваем на единицу значение переменной\n    //led_number и проверяем не превысил ли значение\n    //промежутка от 4 до 6. Если превысил, то\n    //присваиваем начальное значение.\n    if (led_number > 6)\n      led_number = 4;\n    //Включаем соответствующий значению переменной led_number\n    //светодиод, и переводим значение логической переменной\n    //clicked на false для того чтобы фиксировать\n    //нажатия на кнопку.\n    digitalWrite(led_number, HIGH);\n    clicked = false;\n  }\n  //блок для управления цветами RGB светодиода.\n\n  //Так как переменная color_number одно из трех\n  //случайно сгенерированных цветов, мы меняем\n  //цвет RGB светодиода в зависимости от значения\n  //переменной.\n  switch (color_number) {\n    //если переменная color_number равна 4, то\n    case 4:\n      //включаем синий цвет и отключаем красный и зеленый.\n      analogWrite(RED_LED_PIN, 0);\n      analogWrite(GREEN_LED_PIN, 0);\n      analogWrite(BLUE_LED_PIN, 255);\n      break;\n    //если переменная color_number равна 5, то\n    case 5:\n      //включаем зеленый цвет и отключаем красный и синий.\n      analogWrite(RED_LED_PIN, 0);\n      analogWrite(GREEN_LED_PIN, 255);\n      analogWrite(BLUE_LED_PIN, 0);\n      break;\n\n    //если переменная color_number равна 6, то\n    case 6:\n      //включаем красный цвет и отключаем синий и зеленый.\n      analogWrite(RED_LED_PIN, 255);\n      analogWrite(GREEN_LED_PIN, 0);\n      analogWrite(BLUE_LED_PIN, 0);\n      break;\n  }\n\n  //В этом блоке кода сравниваем цвет пойманного\n  //светодиода с цветом RGB светодиода в момент\n  //нажатия на кнопку.\n  if (digitalRead(2) == HIGH && !clicked) {\n    if (color_number == led_number) {\n      //Если цвета совпадают, присваиваем переменной\n      //new_color значение true для генерации нового цвета,\n      //уменьшаем значение duration\n      //и воспроизводим звук правильного ответа.\n      new_color = true;\n      duration = duration - 20;\n      tone(3, 4000, 200);\n    }\n    //иначе: отнимаем одну жизнь\n    //и воспроизводим звук неверного ответа.\n    else {\n      xp--;\n      tone(3, 500, 1000);\n    }\n    clicked = true;\n  }\n\n//Блок завершения игры.\n  //Завершаем игру в том случае, если переменная xp\n  //будет равна 0. Для завершения игры отключаем RGB\n  //светодиод и вызываем функцию gameover().\n// Блок завершения игры.\n  if (xp == 0) {\n    analogWrite(GREEN_LED_PIN, 0);\n    analogWrite(RED_LED_PIN, 0);\n    analogWrite(BLUE_LED_PIN, 0);\n    gameover();\n  }\n\n} // Закрывающая скобка функции loop()\n\n//функция окончания игры\nvoid gameover() {\n  //внутри данной функции создаем\n  //бесконечный цикл while(true)\n  while (true) {\n    //индикатором окончания игры будет\n    //служить одновременное включение и\n    //потухание всех трех светодиодов.\n    digitalWrite(4, HIGH);\n    digitalWrite(5, HIGH);\n    digitalWrite(6, HIGH);\n    delay(1000);\n    digitalWrite(4, LOW);\n    digitalWrite(5, LOW);\n    digitalWrite(6, LOW);\n    delay(1000);\n  }\n}",
    "part": 1
  },
  {
    "id": "7",
    "slug": "pingpong",
    "title": "Пинг-понг",
    "tagline": "Игра для двух игроков: мяч бежит по линейке из шести светодиодов.",
    "goal": "Изучить работу с линейкой из 6 светодиодов (мяч), двумя кнопками и пьезодинамиком. Освоить считывание нескольких кнопок, управление скоростью и направлением «мяча» через millis() и звуковые сигналы ударов и промахов.",
    "wiring": [
      "Светодиоды: пины 6–11 через резисторы 220 Ом (красные на пинах 6 и 11 обозначают крайние зоны)",
      "Кнопка игрока №1: пин 2 со стягивающим резистором 10 кОм",
      "Кнопка игрока №2: пин 13 со стягивающим резистором 10 кОм",
      "Пьезодинамик: пин 12",
      "Питание: 5V и GND на макетной плате"
    ],
    "algorithm": [
      "Инициализация: пины 6–12 на вывод, пины 2 и 13 на ввод.",
      "Ожидание подачи: подсвечивается текущая позиция мяча.",
      "Движение мяча: позиция меняется через интервал duration, измеряемый функцией millis().",
      "Удар: игрок №1 нажимает кнопку, когда мяч на пине 6, игрок №2 когда мяч на пине 11. После отбития меняется направление и растёт скорость.",
      "Промах: звучит сигнал, скорость сбрасывается до 600 мс, подача переходит к сопернику."
    ],
    "videos": {
      "build": "videos/pingpong-build.mp4",
      "tinkercad": "videos/pingpong-tinkercad.mp4"
    },
    "posters": {
      "build": "posters/pingpong-build.jpg",
      "tinkercad": "posters/pingpong-tinkercad.jpg"
    },
    "report": "reports/pingpong.pdf",
    "code": "//логическая переменная, информирующая о начале игры\nbool started = false;\n//переменная для хранения позиции мяча\nint ball_position = 6;\n//переменная для хранения направления полета мяча\nint dir = -1;\n//переменная prevMillis используется для\n//хранения начальной точки отсчета таймера\nunsigned long prevMillis = 0;\n//переменная duration хранит в себе скорость\n//игры (чем меньше значение хранимого\n//числа, тем быстрее скорость игры)\nint duration = 600;\n\nvoid setup() {\n  //настраиваем пин кнопки первого игрока\n  pinMode(2, INPUT);\n  //настраиваем пин кнопки второго игрока\n  pinMode(13, INPUT);\n  //настраиваем пин для пьезодинамика\n  pinMode(12, OUTPUT);\n  //настраиваем пины светодиодов\n  pinMode(11, OUTPUT);\n  pinMode(10, OUTPUT);\n  pinMode(9, OUTPUT);\n  pinMode(8, OUTPUT);\n  pinMode(7, OUTPUT);\n  pinMode(6, OUTPUT);\n}\n\nvoid loop() {\n  //Данный блок кода отвечает за подсветку мяча.\n  //Проверяем логическую переменную на условие о начале игры\n  if (started) {\n    //включаем светодиод текущего положение мяча\n    digitalWrite(ball_position, HIGH);\n    //Задаем интервал между включениями-отключениями\n    //светодиода используя конструкцию с использованием\n    //функции millis() как альтернатива функции delay().\n    if (millis() - prevMillis >= duration) {\n      //выключаем светодиод текущего положения мяча\n      digitalWrite(ball_position, LOW);\n      //меняем текущее положение мяча на новое.\n      //Если мяч летит справа налево, то к текущему положению\n      //прибавляется (-1), если слева направо, то прибавляем 1.\n      ball_position += dir;\n      //перезаписываем значение prevMillis на текущее значение\n      prevMillis = millis();\n    }\n  }\n  //иначе, если игра еще не началась\n  else {\n    // подсвечиваем текущее положение мяча\n    digitalWrite(ball_position, HIGH);\n  }\n\n  //В этом блоке кода считываем нажатие кнопки у игрока No1\n  //проверяем на условие направления полета\n  //мяча в момент удара (нажатия на кнопку).\n  if (digitalRead(2) == HIGH && dir == -1) {\n    //проверяем на фальстарт и промах игрока No1.\n    if (ball_position == 6) {\n      //если игроку удалось отбить мяч:\n      //воспроизводим звук отбития мяча\n      tone(12, 1000, 100);\n      //меняем направление полета мяча на противоположную\n      dir = 1;\n      //уменьшаем значение переменной duration\n      duration = duration - 20;\n      //указываем значение переменной started на true\n      started = true;\n    }\n  }\n\n  //Идентично предыдущему блоку кода, но теперь\n  //считываем нажатие кнопки у игрока No2\n  if (digitalRead(13) == HIGH && dir == 1) {\n    if (ball_position == 11) {\n      tone(12, 1000, 100);\n      dir = -1;\n      duration = duration - 20;\n      started = true;\n    }\n  }\n\n  //В этом блоке кода проверяем на промах игроков.\n  //Если игрок No2 не успел отразить мяч, то\n  if (ball_position > 11) {\n    //следующий удар будет производить его оппонент.\n    ball_position = 6;\n    //направление полета мяча меняем на противоположную\n    dir = -1;\n    //указываем в логической переменной о приостановке игры\n    started = false;\n    //воспроизводим звук промаха.\n    tone(12, 200, 1000);\n    //возвращаем изначальную скорость игры.\n    duration = 600;\n  }\n  //аналогично и со вторым игроком.\n  else if (ball_position < 6) {\n    ball_position = 11;\n    dir = 1;\n    started = false;\n    tone(12, 200, 1000);\n    duration = 600;\n  }\n}",
    "part": 1
  },
  {
    "id": "9",
    "slug": "ogon",
    "title": "Огонь, вода, земля",
    "tagline": "Игра на двоих, аналог «камень, ножницы, бумага», на RGB-светодиодах.",
    "goal": "Создать игру, в которой два игрока соревнуются с помощью случайно выпавших стихий. Освоить RGB-светодиоды (цвет через ШИМ), кнопки, генерацию случайных чисел и игровую логику.",
    "wiring": [
      "Игрок №1: кнопка на пине 12 (резистор 10 кОм), RGB-светодиод: R пин 11, G пин 10, B пин 9 (резисторы 220 Ом)",
      "Игрок №2: кнопка на пине 4 (резистор 10 кОм), RGB-светодиод: R пин 7, G пин 6, B пин 5 (резисторы 220 Ом)",
      "Питание: 5V и GND, общие катоды RGB-светодиодов на GND"
    ],
    "algorithm": [
      "Инициализация: кнопки (пины 12 и 4) на ввод, пины RGB-светодиодов на вывод, генератор случайных чисел запускается с аналогового пина.",
      "Ход: при нажатии кнопки игроку выпадает число от 1 до 3: 1 — огонь (красный), 2 — земля (зелёный), 3 — вода (синий).",
      "Победитель: огонь побеждает землю, вода побеждает огонь, земля побеждает воду. У победителя светодиод продолжает гореть, у проигравшего гаснет.",
      "Ничья: оба светодиода мигают белым три раза, после чего раунд обнуляется."
    ],
    "components": [
      [
        "U1",
        "1",
        "Arduino Uno"
      ],
      [
        "1",
        "1",
        "Макетная плата"
      ],
      [
        "LED1, LED2",
        "2",
        "RGB светодиоды с общим катодом"
      ],
      [
        "S1, S2",
        "2",
        "Кнопки"
      ],
      [
        "R1–R6",
        "6",
        "Резистор 220 Ом"
      ],
      [
        "R7–R8",
        "2",
        "Резистор 10 кОм"
      ],
      [
        "W1",
        "N",
        "Соединительные провода"
      ]
    ],
    "videos": {
      "build": "videos/ogon-build.mp4",
      "tinkercad": "videos/ogon-tinkercad.mp4"
    },
    "posters": {
      "build": "posters/ogon-build.jpg",
      "tinkercad": "posters/ogon-tinkercad.jpg"
    },
    "report": "reports/ogon.pdf",
    "code": "#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\n// Two-player Fire–Earth–Water game.\n// 1 = Fire (red), 2 = Earth (green), 3 = Water (blue).\nconst byte P1_BUTTON = 12;\nconst byte P2_BUTTON = 4;\nconst byte P1_RED = 11, P1_GREEN = 10, P1_BLUE = 9;\nconst byte P2_RED = 7,  P2_GREEN = 6,  P2_BLUE = 5;\nLiquidCrystal_I2C lcd(0x27, 16, 2);\nint p1 = 0, p2 = 0;\nunsigned int score1 = 0, score2 = 0, draws = 0;\nvoid allOff(byte player) {\n  if (player == 1) {\n    digitalWrite(P1_RED, LOW); digitalWrite(P1_GREEN, LOW); digitalWrite(P1_BLUE, LOW);\n  } else {\n    digitalWrite(P2_RED, LOW); digitalWrite(P2_GREEN, LOW); digitalWrite(P2_BLUE, LOW);\n  }\n}\nvoid showMove(byte player, int move) {\n  byte redPin = (player == 1) ? P1_RED : P2_RED;\n  byte greenPin = (player == 1) ? P1_GREEN : P2_GREEN;\n  byte bluePin = (player == 1) ? P1_BLUE : P2_BLUE;\n  digitalWrite(redPin, move == 1 ? HIGH : LOW);\n  digitalWrite(greenPin, move == 2 ? HIGH : LOW);\n  digitalWrite(bluePin, move == 3 ? HIGH : LOW);\n}\nvoid updateScoreDisplay() {\n  lcd.setCursor(0, 0);\n  lcd.print(\"P1:\"); lcd.print(score1);\n  lcd.print(\" P2:\"); lcd.print(score2);\n  lcd.print(\"    \");\n  lcd.setCursor(0, 1);\n  lcd.print(\"Draws: \"); lcd.print(draws); lcd.print(\"     \");\n}\nvoid showResult(const char *message) {\n  lcd.setCursor(0, 1);\n  lcd.print(message);\n  lcd.print(\"                \");\n}\nvoid setup() {\n  pinMode(P1_BUTTON, INPUT_PULLUP);\n  pinMode(P2_BUTTON, INPUT_PULLUP);\n  pinMode(P1_RED, OUTPUT); pinMode(P1_GREEN, OUTPUT); pinMode(P1_BLUE, OUTPUT);\n  pinMode(P2_RED, OUTPUT); pinMode(P2_GREEN, OUTPUT); pinMode(P2_BLUE, OUTPUT);\n  allOff(1); allOff(2);\n  randomSeed(analogRead(A0));\n  lcd.init();\n  lcd.backlight();\n  updateScoreDisplay();\n}\nvoid loop() {\n  // A button press locks that player's random move for this round.\n  if (p1 == 0 && digitalRead(P1_BUTTON) == LOW) {\n    p1 = random(1, 4);\n    showMove(1, p1);\n    delay(30);\n  }\n  if (p2 == 0 && digitalRead(P2_BUTTON) == LOW) {\n    p2 = random(1, 4);\n    showMove(2, p2);\n    delay(30);\n  }\n  if (p1 != 0 && p2 != 0) {\n    delay(700); // reveal both moves before announcing the result\n    if (p1 == p2) {\n      ++draws;\n      showResult(\"NICHYA!\");\n      for (byte i = 0; i < 3; ++i) {\n        digitalWrite(P1_RED, HIGH); digitalWrite(P1_GREEN, HIGH); digitalWrite(P1_BLUE, HIGH);\n        digitalWrite(P2_RED, HIGH); digitalWrite(P2_GREEN, HIGH); digitalWrite(P2_BLUE, HIGH);\n        delay(350);\n        allOff(1); allOff(2);\n        delay(350);\n      }\n    } else {\n      // Fire beats Earth, Earth beats Water, Water beats Fire.\n      bool p1Wins = (p1 == 1 && p2 == 2) ||\n                    (p1 == 2 && p2 == 3) ||\n                    (p1 == 3 && p2 == 1);\n      if (p1Wins) {\n        ++score1;\n        allOff(2);\n        showResult(\"P1 WINS!\");\n      } else {\n        ++score2;\n        allOff(1);\n        showResult(\"P2 WINS!\");\n      }\n      delay(1000);\n    }\n    updateScoreDisplay();\n    p1 = 0;\n    p2 = 0;\n    delay(250); // brief pause before accepting the next round\n  }\n  delay(10);\n}",
    "part": 1
  },
  {
    "id": "10",
    "slug": "telegraf",
    "title": "Световой телеграф",
    "tagline": "Расшифровка азбуки Морзе на светодиодной матрице 8×8 MAX7219.",
    "goal": "Изучить работу со светодиодной матрицей 8×8 на драйвере MAX7219, кнопкой и пьезодинамиком. Освоить подавление дребезга, измерение длительности нажатия через millis() для точек и тире и вывод букв на матрицу через shiftOut без сторонних библиотек.",
    "wiring": [
      "Матрица MAX7219: DIN пин 11, CLK пин 13, CS пин 4, питание VCC и GND",
      "Кнопка ввода кода Морзе: пин 5, внутренняя подтяжка INPUT_PULLUP, второй контакт на GND",
      "Пьезодинамик: пин 6, второй вывод на GND"
    ],
    "algorithm": [
      "Инициализация: кнопка на ввод с подтяжкой, динамик и пины матрицы на вывод; матрица настраивается командами через shiftOut.",
      "Ввод: измеряется длительность нажатия. Короче 250 мс — точка, иначе тире. Пока кнопка нажата, звучит зуммер.",
      "Отображение: введённые точки и тире сразу выводятся на матрицу.",
      "Декодирование: после паузы 800 мс последовательность сравнивается со словарём MORSE. Найдена буква — она выводится на экран, ошибка — звуковой сигнал и очистка.",
      "Очистка: при бездействии 3000 мс экран гаснет."
    ],
    "components": [
      [
        "U1",
        "1",
        "Arduino Uno R3"
      ],
      [
        "1",
        "1",
        "Малая макетная плата"
      ],
      [
        "M1",
        "1",
        "Светодиодная матрица 8×8 MAX7219"
      ],
      [
        "S1",
        "1",
        "Кнопка"
      ],
      [
        "PIEZO1",
        "1",
        "Пьезоэлемент"
      ],
      [
        "W1",
        "10",
        "Соединительные провода"
      ]
    ],
    "videos": {
      "build": "videos/telegraf-build.mp4",
      "tinkercad": "videos/telegraf-tinkercad.mp4"
    },
    "posters": {
      "build": "posters/telegraf-build.jpg",
      "tinkercad": "posters/telegraf-tinkercad.jpg"
    },
    "report": "reports/telegraf.pdf",
    "code": "#define BTN_PIN 5\n#define BUZZ_PIN 6\n#define DASH_MS 250\n#define LETTER_MS 800\n#define CLEAR_MS 3000\n#define DEBOUNCE_MS 25\n\n// MAX7219 connections: DIN=D11, CLK=D13, CS=D4\nconst byte MATRIX_CS = 4;\nconst char* MORSE[26] = {\n  \".-\", \"-...\", \"-.-.\", \"-..\", \".\", \"..-.\", \"--.\", \"....\", \"..\",\n  \".---\", \"-.-\", \".-..\", \"--\", \"-.\", \"---\", \".--.\", \"--.-\", \".-.\",\n  \"...\", \"-\", \"..-\", \"...-\", \".--\", \"-..-\", \"-.--\", \"--..\"\n};\n// 5x7 glyphs, one byte per row; bits 6..2 hold the five columns.\nconst byte FONT[26][7] = {\n {14,17,17,31,17,17,17},{30,17,17,30,17,17,30},{14,17,16,16,16,17,14},\n {30,17,17,17,17,17,30},{31,16,16,30,16,16,31},{31,16,16,30,16,16,16},\n {14,17,16,23,17,17,15},{17,17,17,31,17,17,17},{14,4,4,4,4,4,14},\n {7,2,2,2,2,18,12},{17,18,20,24,20,18,17},{16,16,16,16,16,16,31},\n {17,27,21,21,17,17,17},{17,25,21,19,17,17,17},{14,17,17,17,17,17,14},\n {30,17,17,30,16,16,16},{14,17,17,17,21,18,13},{30,17,17,30,20,18,17},\n {15,16,16,14,1,1,30},{31,4,4,4,4,4,4},{17,17,17,17,17,17,14},\n {17,17,17,17,17,10,4},{17,17,17,21,21,21,10},{17,17,10,4,10,17,17},\n {17,17,10,4,4,4,4},{31,1,2,4,8,16,31}\n};\nchar sequence[8];\nbyte seqLen = 0;\nbool stablePressed = false;\nbool rawPressed = false;\nunsigned long rawChangedAt = 0, pressStartedAt = 0, lastReleaseAt = 0;\nbool screenDirty = false;\n\nvoid maxWrite(byte reg, byte value) {\n  digitalWrite(MATRIX_CS, LOW);\n  shiftOut(11, 13, MSBFIRST, reg);\n  shiftOut(11, 13, MSBFIRST, value);\n  digitalWrite(MATRIX_CS, HIGH);\n}\nvoid clearMatrix() { for (byte r=1; r<=8; ++r) maxWrite(r, 0); }\nvoid showSequence() {\n  clearMatrix();\n  byte dotPixels = 0;\n  byte dashPixels = 0;\n  for (byte i=0; i<seqLen && i<8; ++i) {\n    byte mask = (byte)(0x80 >> i);\n    if (sequence[i] == '-') dashPixels |= mask;\n    else dotPixels |= mask;\n  }\n  // Write each complete row once: repeated writes to the same MAX7219\n  // digit register replace its previous value rather than adding pixels.\n  maxWrite(4, dotPixels);\n  maxWrite(5, dashPixels);\n}\nvoid showLetter(byte index) {\n  clearMatrix();\n  for (byte r=0; r<7; ++r) maxWrite(r+1, (byte)(FONT[index][r] << 1));\n  screenDirty = true;\n}\nvoid decodeSequence() {\n  sequence[seqLen] = '\\0';\n  for (byte i=0; i<26; ++i) {\n    if (strcmp(sequence, MORSE[i]) == 0) { showLetter(i); seqLen=0; return; }\n  }\n  clearMatrix();\n  tone(BUZZ_PIN, 880, 250);\n  screenDirty = true;\n  seqLen=0;\n}\nvoid setup() {\n  pinMode(BTN_PIN, INPUT_PULLUP);\n  pinMode(BUZZ_PIN, OUTPUT);\n  pinMode(MATRIX_CS, OUTPUT);\n  digitalWrite(MATRIX_CS, HIGH);\n  pinMode(11, OUTPUT); pinMode(13, OUTPUT);\n  maxWrite(0x0F, 0); // test off\n  maxWrite(0x0C, 1); // normal operation\n  maxWrite(0x0B, 7); // 8 digits/rows\n  maxWrite(0x09, 0); // no decode\n  maxWrite(0x0A, 4); // brightness\n  clearMatrix();\n  rawPressed = (digitalRead(BTN_PIN) == LOW);\n  stablePressed = rawPressed;\n  rawChangedAt = millis();\n  if (stablePressed) pressStartedAt = rawChangedAt;\n}\nvoid loop() {\n  unsigned long now = millis();\n  bool sample = (digitalRead(BTN_PIN) == LOW);\n  if (sample != rawPressed) { rawPressed = sample; rawChangedAt = now; }\n  if (rawPressed != stablePressed && now - rawChangedAt >= DEBOUNCE_MS) {\n    stablePressed = rawPressed;\n    if (stablePressed) {\n      pressStartedAt = now;\n      digitalWrite(BUZZ_PIN, HIGH);\n    } else {\n      digitalWrite(BUZZ_PIN, LOW);\n      unsigned long held = now - pressStartedAt;\n      if (seqLen < 7) sequence[seqLen++] = (held >= DASH_MS) ? '-' : '.';\n      sequence[seqLen] = '\\0';\n      lastReleaseAt = now;\n      showSequence();\n      screenDirty = true;\n    }\n  }\n  if (!stablePressed && seqLen > 0 && now - lastReleaseAt >= LETTER_MS) {\n    decodeSequence();\n    lastReleaseAt = now;\n  }\n  if (!stablePressed && seqLen == 0 && screenDirty && now - lastReleaseAt >= CLEAR_MS) {\n    clearMatrix(); screenDirty = false;\n  }\n}",
    "part": 1
  },
  {
    "id": "2-1",
    "part": 2,
    "label": "2.1",
    "slug": "brightness",
    "title": "Настройка яркости",
    "tagline": "Плавная регулировка яркости светодиода двумя кнопками через ШИМ.",
    "goal": "Изучить принципы работы цифровых входов платы Arduino и широтно-импульсной модуляции (analogWrite), освоить схему подключения тактовых кнопок со стягивающими резисторами (pull-down) и реализовать алгоритм плавного увеличения и уменьшения яркости светодиода.",
    "wiring": [
      "Пин 12 (Digital): Подключение первой тактовой кнопки (увеличение яркости) со стягивающим резистором на землю (GND).",
      "Пин 10 (Digital PWM): Подключение второй тактовой кнопки (уменьшение яркости) со стягивающим резистором на землю (GND).",
      "Пин 11 (Digital PWM): Подключение анода красного светодиода через токоограничивающий резистор (катод подключен к общей земле).",
      "5V и GND: Подача питания (+5 В) на вторые контакты тактовых кнопок и организация общей шины земли на макетной плате."
    ],
    "algorithm": [
      "Микроконтроллер постоянно опрашивает состояние цифровых входов (пины 12 и 10) с интервалом в 10 миллисекунд.",
      "Удержание первой кнопки (пин 12): На вход подается высокий логический уровень (HIGH). Переменная уровня яркости level плавно увеличивается на 1 за каждый цикл вплоть до максимального значения 255.",
      "Удержание второй кнопки (пин 10): На вход подается высокий логический уровень (HIGH). Переменная level плавно уменьшается на 1 за каждый цикл вплоть до минимального значения 0 (полное выключение).",
      "Вывод сигнала: Текущее значение переменной level передается на 11-й пин с помощью функции analogWrite(), регулируя скважность ШИМ-сигнала и видимую яркость светодиода."
    ],
    "components": [
      [
        "Микроконтроллерная плата: Arduino Uno (или аналог ATmega328P)",
        "1"
      ],
      [
        "Светодиод красный: выводной, диаметр 5 мм",
        "1"
      ],
      [
        "Тактовая кнопка: 4-выводная, без фиксации",
        "2"
      ],
      [
        "Резистор постоянный (10 кОм): углеродистый/металлопленочный, 0.25 Вт",
        "2"
      ],
      [
        "Резистор постоянный (220 Ом): углеродистый/металлопленочный, 0.25 Вт",
        "1"
      ],
      [
        "Макетная плата: Breadboard, беспаечная (на 400 или 830 точек)",
        "1"
      ],
      [
        "Соединительные провода: гибкие перемычки типа «папа-папа»",
        "8"
      ],
      [
        "Интерфейсный кабель: USB Type-A — Type-B",
        "1"
      ],
      [
        "Персональный компьютер: с установленным ПО Arduino IDE (v1.8.x / v2.x)",
        "1"
      ]
    ],
    "videos": {
      "build": "videos/brightness-build.mp4",
      "tinkercad": "videos/brightness-tinkercad.mp4"
    },
    "posters": {
      "build": "posters/brightness-build.jpg",
      "tinkercad": "posters/brightness-tinkercad.jpg"
    },
    "report": "reports/brightness.pdf",
    "code": "// Создаем переменную для хранения уровня яркости светодиода.\nint level = 0;\nvoid setup() {\n  // Настраиваем пины для кнопок.\n  pinMode(12, INPUT);\n  pinMode(10, INPUT);\n  // Настраиваем пин светодиода.\n  pinMode(11, OUTPUT);\n}\nvoid loop() {\n  // Если первая кнопка нажата, повышаем яркость.\n  if (digitalRead(12) == HIGH) {\n    // Добавляем единицу, если значение переменной level не превысит максимального.\n    if (level + 1 <= 255) {\n      level = level + 1;\n    }\n  }\n  // Если вторая кнопка нажата, уменьшаем яркость.\n  if (digitalRead(10) == HIGH) {\n    // Отнимаем единицу, если значение переменной level не станет меньше минимального.\n    if (level - 1 >= 0) {\n      level = level - 1;\n    }\n  }\n  // Включаем светодиод на тот уровень яркости, который хранится в переменной level.\n  analogWrite(11, level);\n  // Ждем 10 миллисекунд.\n  delay(10);\n}"
  },
  {
    "id": "2-2",
    "part": 2,
    "label": "2.2",
    "slug": "sensor",
    "title": "Парковочный радар: датчик",
    "tagline": "Ультразвуковой датчик HC-SR04 измеряет расстояние. Результат на LCD-экране, в цвете RGB-светодиода и в звуке зуммера.",
    "goal": "Научиться работать с ультразвуковым дальномером HC-SR04, выводить данные на LCD-экран по шине I2C, управлять RGB-светодиодом и пьезодинамиком в зависимости от измеренного расстояния, а также организовать неблокирующий опрос датчика и кнопки с защитой от дребезга.",
    "wiring": [
      "Пин 7 (Digital): подключение вывода TRIG ультразвукового дальномера HC-SR04 (подача сигнала запуска ультразвукового импульса).",
      "Пин 6 (Digital): подключение вывода ECHO ультразвукового дальномера HC-SR04 (приём отражённого эхо-сигнала).",
      "Пин ~11 (Digital PWM): подключение вывода R (красный канал) RGB-светодиода через токоограничивающий резистор 220 Ом (или напрямую при использовании RGB-модуля со встроенными резисторами).",
      "Пин ~10 (Digital PWM): подключение вывода G (зелёный канал) RGB-светодиода через токоограничивающий резистор 220 Ом (или напрямую к модулю).",
      "Пин ~9 (Digital PWM): подключение вывода B (синий канал) RGB-светодиода через токоограничивающий резистор 220 Ом (или напрямую к модулю).",
      "Пин 8 (Digital): подключение плюсового вывода (+) пьезодинамика для генерации звукового сигнала функцией tone().",
      "Пин 2 (Digital): подключение первого контакта тактовой кнопки (настроен в режиме внутренней подтяжки INPUT_PULLUP; второй контакт кнопки замыкает пин 2 на землю при нажатии).",
      "Пины A4 (SDA) и A5 (SCL): подключение линий данных и тактирования шины I2C символьного дисплея LCD 16×2.",
      "5V и GND: подача питания (+5 В) на ультразвуковой датчик HC-SR04 и дисплей LCD 16×2, а также организация общей шины земли (GND) для датчика, общего катода (–) RGB-светодиода, минусового вывода (–) пьезодинамика, второго контакта кнопки и дисплея LCD."
    ],
    "algorithm": [
      "Инициализация (setup()): настраиваются режимы работы всех задействованных цифровых пинов (кнопка на пине 2 подключается с внутренней подтяжкой INPUT_PULLUP), запускается интерфейс I2C и включается подсветка LCD-экрана. По умолчанию единицей измерения установлены сантиметры (cm).",
      "Опрос кнопки с антидребезгом: на каждом проходе цикла loop() считывается состояние пина 2. Программный фильтр на базе функции millis() с задержкой 50 мс исключает ложные срабатывания из-за дребезга контактов. При фиксации нажатия флаг isInch инвертируется, переключая отображение расстояния между сантиметрами (cm) и дюймами (in), а экран очищается.",
      "Неблокирующее измерение расстояния (getDistance()): каждые 200 мс (частота опроса 5 Гц) запускается серия из 5 ультразвуковых импульсов длительностью 10 мкс на вывод TRIG, измеряется время возврата эха функцией pulseIn() и вычисляется среднее арифметическое расстояние в сантиметрах.",
      "Цветовая индикация (updateRGB()): с помощью ШИМ-сигналов (analogWrite()) цвет RGB-светодиода задаётся в соответствии с четырьмя зонами дальности: более 100 см — зелёный (R=0, G=255, B=0); от 50 до 100 см — жёлтый (R=255, G=255, B=0); от 20 до 50 см — оранжевый (R=255, G=100, B=0); менее 20 см — красный (R=255, G=0, B=0).",
      "Вывод информации на дисплей (updateDisplay()): в первой строке отображается текущая дистанция в выбранных единицах (Dist: XX.X cm или Dist: XX.X in). Во второй строке при расстоянии 10 см и более выводится динамическая графическая шкала заполнения (от 0 до 16 символов), длина которой обратно пропорциональна расстоянию (вычисляется функцией map()). При опасном сближении (менее 10 см) во второй строке с интервалом 250 мс мигает предупреждающая надпись STOP!.",
      "Звуковая сигнализация (handleBuzzer()): на расстоянии 100 см и более звук отключён. В диапазоне от 10 до 100 см пьезодинамик издаёт короткие сигналы частотой 1000 Гц, пауза между которыми уменьшается по мере приближения объекта (от 800 мс до 60 мс) без использования блокирующей функции delay(). На расстоянии менее 10 см включается непрерывный звуковой сигнал."
    ],
    "components": [
      [
        "Микроконтроллерная плата: Arduino Uno (на базе ATmega328P)",
        "1"
      ],
      [
        "Ультразвуковой дальномер (датчик движения): HC-SR04",
        "1"
      ],
      [
        "RGB-светодиод: с общим катодом (или RGB-модуль со встроенными резисторами)",
        "1"
      ],
      [
        "Резистор постоянный (220 Ом)",
        "3"
      ],
      [
        "Пьезодинамик (зуммер): пассивный или активный",
        "1"
      ],
      [
        "Символьный дисплей: LCD 16×2 с модулем интерфейса I2C",
        "1"
      ],
      [
        "Тактовая кнопка: без фиксации",
        "1"
      ],
      [
        "Макетная плата: Breadboard, беспаечная",
        "1"
      ],
      [
        "Интерфейсный кабель: USB Type-A — Type-B",
        "1"
      ],
      [
        "Персональный компьютер: с установленным ПО Arduino IDE",
        "1"
      ]
    ],
    "videos": {
      "build": "videos/sensor-build.mp4",
      "tinkercad": "videos/sensor-tinkercad.mp4"
    },
    "posters": {
      "build": "posters/sensor-build.jpg",
      "tinkercad": "posters/sensor-tinkercad.jpg"
    },
    "report": "reports/sensor.pdf",
    "code": "#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\n// Инициализация LCD дисплея по шине I2C (адрес 0x27, 16 символов, 2 строки)\nLiquidCrystal_I2C lcd(0x27, 16, 2);\n// Определение пинов подключения\nconst int PIN_TRIG = 7;\nconst int PIN_ECHO = 6;\nconst int PIN_RED = 11;\nconst int PIN_GREEN = 10;\nconst int PIN_BLUE = 9;\nconst int PIN_BUZZER = 8;\nconst int PIN_BUTTON = 2; // Укажите ваш пин кнопки\n// Константы таймингов (в миллисекундах)\nconst unsigned long SENSOR_INTERVAL = 200; // Опрос датчика 5 раз в секунду\nconst unsigned long DEBOUNCE_DELAY = 50;   // Задержка антидребезга кнопки\nconst unsigned long BLINK_INTERVAL = 250;  // Интервал мигания надписи STOP!\n// Переменные состояния\nunsigned long lastSensorTime = 0;\nunsigned long lastBlinkTime = 0;\nunsigned long lastDebounceTime = 0;\nbool isInch = false;            // false = сантиметры, true = дюймы\nbool lastButtonState = HIGH;    // Предыдущее состояние кнопки (INPUT_PULLUP)\nbool currentButtonState = HIGH; // Текущее зафиксированное состояние кнопки\nbool stopBlinkState = false;    // Состояние мигания надписи STOP!\nfloat currentDistanceCm = 200.0;\nvoid setup() {\n  pinMode(PIN_TRIG, OUTPUT);\n  pinMode(PIN_ECHO, INPUT);\n  pinMode(PIN_RED, OUTPUT);\n  pinMode(PIN_GREEN, OUTPUT);\n  pinMode(PIN_BLUE, OUTPUT);\n  pinMode(PIN_BUZZER, OUTPUT);\n  pinMode(PIN_BUTTON, INPUT_PULLUP);\n  // Инициализация LCD-дисплея\n  lcd.init();\n  lcd.backlight();\n}\nvoid loop() {\n  unsigned long currentMillis = millis();\n  // 1. Неблокирующий опрос кнопки с защитой от дребезга\n  bool reading = digitalRead(PIN_BUTTON);\n  if (reading != lastButtonState) {\n    lastDebounceTime = currentMillis;\n  }\n  if ((currentMillis - lastDebounceTime) > DEBOUNCE_DELAY) {\n    if (reading != currentButtonState) {\n      currentButtonState = reading;\n      if (currentButtonState == LOW) { // Нажатие (активный низкий уровень)\n        isInch = !isInch; // Переключение единиц измерения\n        lcd.clear();      // Очистка дисплея при смене единиц измерения\n        updateDisplay(currentDistanceCm);\n      }\n    }\n  }\n  lastButtonState = reading;\n  // 2. Периодический опрос ультразвукового датчика (5 раз в секунду)\n  if (currentMillis - lastSensorTime >= SENSOR_INTERVAL) {\n    lastSensorTime = currentMillis;\n    currentDistanceCm = getDistance();\n    // Обновление индикации\n    updateRGB(currentDistanceCm);\n    updateDisplay(currentDistanceCm);\n  }\n  // 3. Неблокирующее управление пьезодинамиком\n  handleBuzzer(currentMillis, currentDistanceCm);\n}\n// Функция получения среднего расстояния из 5 измерений\nfloat getDistance() {\n  float sum = 0;\n  int validMeasurements = 0;\n  for (int i = 0; i < 5; i++) {\n    digitalWrite(PIN_TRIG, LOW);\n    delayMicroseconds(2);\n    digitalWrite(PIN_TRIG, HIGH);\n    delayMicroseconds(10);\n    digitalWrite(PIN_TRIG, LOW);\n    // Замер длительности эхо-импульса с таймаутом 30000 мкс (~5 м)\n    long duration = pulseIn(PIN_ECHO, HIGH, 30000);\n    if (duration > 0) {\n      sum += duration / 58.2;\n      validMeasurements++;\n    }\n    delayMicroseconds(500);\n  }\n  if (validMeasurements == 0) return 999.0;\n  return sum / validMeasurements;\n}\n// Управление цветом RGB-светодиода с общим катодом\nvoid updateRGB(float cm) {\n  if (cm > 100) {\n    // Зелёный (> 100 см)\n    analogWrite(PIN_RED, 0);\n    analogWrite(PIN_GREEN, 255);\n    analogWrite(PIN_BLUE, 0);\n  } else if (cm >= 50 && cm <= 100) {\n    // Жёлтый (50–100 см)\n    analogWrite(PIN_RED, 255);\n    analogWrite(PIN_GREEN, 255);\n    analogWrite(PIN_BLUE, 0);\n  } else if (cm >= 20 && cm < 50) {\n    // Оранжевый (20–50 см)\n    analogWrite(PIN_RED, 255);\n    analogWrite(PIN_GREEN, 100);\n    analogWrite(PIN_BLUE, 0);\n  } else {\n    // Красный (< 20 см)\n    analogWrite(PIN_RED, 255);\n    analogWrite(PIN_GREEN, 0);\n    analogWrite(PIN_BLUE, 0);\n  }\n}\n// Управление звуковым сигналом без задержек основного цикла\nvoid handleBuzzer(unsigned long currentMillis, float cm) {\n  if (cm >= 100) {\n    noTone(PIN_BUZZER);\n    return;\n  }\n  // Непрерывный тон при расстоянии менее 10 см\n  if (cm < 10) {\n    tone(PIN_BUZZER, 1000);\n    return;\n  }\n  // Расчёт интервала между сигналами: чем ближе, тем меньше пауза (от 800 до 60 мс)\n  unsigned long beepInterval = map(constrain(cm, 10, 100), 10, 100, 60, 800);\n  static unsigned long lastBeepTime = 0;\n  static bool buzzerState = false;\n  if (buzzerState) {\n    if (currentMillis - lastBeepTime >= 40) {\n      noTone(PIN_BUZZER);\n      buzzerState = false;\n      lastBeepTime = currentMillis;\n    }\n  } else {\n    if (currentMillis - lastBeepTime >= beepInterval) {\n      tone(PIN_BUZZER, 1000);\n      buzzerState = true;\n      lastBeepTime = currentMillis;\n    }\n  }\n}\n// Обновление информации на LCD-дисплее\nvoid updateDisplay(float cm) {\n  // Первая строка: численное значение расстояния\n  lcd.setCursor(0, 0);\n  lcd.print(\"Dist: \");\n  if (isInch) {\n    float inch = cm / 2.54;\n    lcd.print(inch, 1);\n    lcd.print(\" in   \");\n  } else {\n    lcd.print(cm, 1);\n    lcd.print(\" cm   \");\n  }\n  // Вторая строка: графическая шкала приближения или предупреждение STOP!\n  lcd.setCursor(0, 1);\n  if (cm < 10) {\n    if (millis() - lastBlinkTime >= BLINK_INTERVAL) {\n      lastBlinkTime = millis();\n      stopBlinkState = !stopBlinkState;\n    }\n    if (stopBlinkState) {\n      lcd.print(\"   STOP!    \");\n    } else {\n      lcd.print(\"                \");\n    }\n  } else {\n    int numChars = map(constrain(cm, 10, 80), 10, 80, 16, 0);\n    for (int i = 0; i < 16; i++) {\n      if (i < numChars) {\n        lcd.print((char)255); // Закрашенный сегмент шкалы\n      } else {\n        lcd.print(\" \");       // Пустой сегмент шкалы\n      }\n    }\n  }\n}"
  },
  {
    "id": "2-3",
    "part": 2,
    "label": "2.3",
    "slug": "ultra",
    "title": "Парковочный радар: ультразвуковой",
    "tagline": "Радар с шкалой приближения, мигающим предупреждением STOP! и переключением сантиметров и дюймов.",
    "goal": "Научиться работать с ультразвуковым дальномером HC-SR04, выводить данные на LCD-экран по шине I2C, управлять RGB-светодиодом и пьезодинамиком в зависимости от измеренного расстояния, а также организовать неблокирующий опрос датчика и кнопки с защитой от дребезга.",
    "wiring": [
      "Пин 7 (Digital): подключение вывода TRIG ультразвукового дальномера HC-SR04 (подача сигнала запуска ультразвукового импульса).",
      "Пин 6 (Digital): подключение вывода ECHO ультразвукового дальномера HC-SR04 (приём отражённого эхо-сигнала).",
      "Пин ~11 (Digital PWM): подключение вывода R (красный канал) RGB-светодиода через токоограничивающий резистор 220 Ом (или напрямую при использовании RGB-модуля со встроенными резисторами).",
      "Пин ~10 (Digital PWM): подключение вывода G (зелёный канал) RGB-светодиода через токоограничивающий резистор 220 Ом (или напрямую к модулю).",
      "Пин ~9 (Digital PWM): подключение вывода B (синий канал) RGB-светодиода через токоограничивающий резистор 220 Ом (или напрямую к модулю).",
      "Пин 8 (Digital): подключение плюсового вывода (+) пьезодинамика для генерации звукового сигнала функцией tone().",
      "Пин 2 (Digital): подключение первого контакта тактовой кнопки (настроен в режиме внутренней подтяжки INPUT_PULLUP; второй контакт кнопки замыкает пин 2 на землю при нажатии).",
      "Пины A4 (SDA) и A5 (SCL): подключение линий данных и тактирования шины I2C символьного дисплея LCD 16×2.",
      "5V и GND: подача питания (+5 В) на ультразвуковой датчик HC-SR04 и дисплей LCD 16×2, а также организация общей шины земли (GND) для датчика, общего катода (–) RGB-светодиода, минусового вывода (–) пьезодинамика, второго контакта кнопки и дисплея LCD."
    ],
    "algorithm": [
      "Инициализация (setup()): настраиваются режимы работы всех задействованных цифровых пинов (кнопка на пине 2 подключается с внутренней подтяжкой INPUT_PULLUP), запускается интерфейс I2C и включается подсветка LCD-экрана. По умолчанию единицей измерения установлены сантиметры (cm).",
      "Опрос кнопки с антидребезгом: на каждом проходе цикла loop() считывается состояние пина 2. Программный фильтр на базе функции millis() с задержкой 50 мс исключает ложные срабатывания из-за дребезга контактов. При фиксации нажатия флаг isInch инвертируется, переключая отображение расстояния между сантиметрами (cm) и дюймами (in), а экран очищается.",
      "Неблокирующее измерение расстояния (getDistance()): каждые 200 мс (частота опроса 5 Гц) запускается серия из 5 ультразвуковых импульсов длительностью 10 мкс на вывод TRIG, измеряется время возврата эха функцией pulseIn() и вычисляется среднее арифметическое расстояние в сантиметрах.",
      "Цветовая индикация (updateRGB()): с помощью ШИМ-сигналов (analogWrite()) цвет RGB-светодиода задаётся в соответствии с четырьмя зонами дальности: более 100 см — зелёный (R=0, G=255, B=0); от 50 до 100 см — жёлтый (R=255, G=255, B=0); от 20 до 50 см — оранжевый (R=255, G=100, B=0); менее 20 см — красный (R=255, G=0, B=0).",
      "Вывод информации на дисплей (updateDisplay()): в первой строке отображается текущая дистанция в выбранных единицах (Dist: XX.X cm или Dist: XX.X in). Во второй строке при расстоянии 10 см и более выводится динамическая графическая шкала заполнения (от 0 до 16 символов), длина которой обратно пропорциональна расстоянию (вычисляется функцией map()). При опасном сближении (менее 10 см) во второй строке с интервалом 250 мс мигает предупреждающая надпись STOP!.",
      "Звуковая сигнализация (handleBuzzer()): на расстоянии 100 см и более звук отключён. В диапазоне от 10 до 100 см пьезодинамик издаёт короткие сигналы частотой 1000 Гц, пауза между которыми уменьшается по мере приближения объекта (от 800 мс до 60 мс) без использования блокирующей функции delay(). На расстоянии менее 10 см включается непрерывный звуковой сигнал."
    ],
    "components": [
      [
        "Микроконтроллерная плата: Arduino Uno (на базе ATmega328P)",
        "1"
      ],
      [
        "Ультразвуковой дальномер (датчик движения): HC-SR04",
        "1"
      ],
      [
        "RGB-светодиод: с общим катодом (или RGB-модуль со встроенными резисторами)",
        "1"
      ],
      [
        "Резистор постоянный (220 Ом)",
        "3"
      ],
      [
        "Пьезодинамик (зуммер): пассивный или активный",
        "1"
      ],
      [
        "Символьный дисплей: LCD 16×2 с модулем интерфейса I2C",
        "1"
      ],
      [
        "Тактовая кнопка: без фиксации",
        "1"
      ],
      [
        "Макетная плата: Breadboard, беспаечная",
        "1"
      ],
      [
        "Интерфейсный кабель: USB Type-A — Type-B",
        "1"
      ],
      [
        "Персональный компьютер: с установленным ПО Arduino IDE",
        "1"
      ]
    ],
    "videos": {
      "build": "videos/ultra-build.mp4",
      "tinkercad": "videos/ultra-tinkercad.mp4"
    },
    "posters": {
      "build": "posters/ultra-build.jpg",
      "tinkercad": "posters/ultra-tinkercad.jpg"
    },
    "report": "reports/ultra.pdf",
    "code": "#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\n// Инициализация LCD-дисплея по шине I2C (адрес 0x27, 16 символов, 2 строки)\nLiquidCrystal_I2C lcd(0x27, 16, 2);\n// Определение пинов подключения\nconst int PIN_TRIG = 7;\nconst int PIN_ECHO = 6;\nconst int PIN_RED = 11;\nconst int PIN_GREEN = 10;\nconst int PIN_BLUE = 9;\nconst int PIN_BUZZER = 8;\nconst int PIN_BUTTON = 2;\n// Константы таймингов (в миллисекундах)\nconst unsigned long SENSOR_INTERVAL = 200; // Опрос датчика 5 раз в секунду\nconst unsigned long DEBOUNCE_DELAY = 50;   // Задержка антидребезга кнопки\nconst unsigned long BLINK_INTERVAL = 250;  // Интервал мигания надписи STOP!\n// Переменные состояния\nunsigned long lastSensorTime = 0;\nunsigned long lastBlinkTime = 0;\nunsigned long lastDebounceTime = 0;\nbool isInch = false;            // false = сантиметры, true = дюймы\nbool lastButtonState = HIGH;    // Предыдущее состояние кнопки (INPUT_PULLUP)\nbool currentButtonState = HIGH; // Текущее зафиксированное состояние кнопки\nbool stopBlinkState = false;    // Состояние мигания надписи STOP!\nfloat currentDistanceCm = 200.0;\nvoid setup() {\n  pinMode(PIN_TRIG, OUTPUT);\n  pinMode(PIN_ECHO, INPUT);\n  pinMode(PIN_RED, OUTPUT);\n  pinMode(PIN_GREEN, OUTPUT);\n  pinMode(PIN_BLUE, OUTPUT);\n  pinMode(PIN_BUZZER, OUTPUT);\n  pinMode(PIN_BUTTON, INPUT_PULLUP);\n  // Инициализация LCD-дисплея\n  lcd.init();\n  lcd.backlight();\n}\nvoid loop() {\n  unsigned long currentMillis = millis();\n  // 1. Неблокирующий опрос кнопки с защитой от дребезга\n  bool reading = digitalRead(PIN_BUTTON);\n  if (reading != lastButtonState) {\n    lastDebounceTime = currentMillis;\n  }\n  if ((currentMillis - lastDebounceTime) > DEBOUNCE_DELAY) {\n    if (reading != currentButtonState) {\n      currentButtonState = reading;\n      if (currentButtonState == LOW) { // Нажатие (активный низкий уровень)\n        isInch = !isInch;\n        lcd.clear();\n        updateDisplay(currentDistanceCm);\n      }\n    }\n  }\n  lastButtonState = reading;\n  // 2. Периодический опрос ультразвукового датчика (5 раз в секунду)\n  if (currentMillis - lastSensorTime >= SENSOR_INTERVAL) {\n    lastSensorTime = currentMillis;\n    currentDistanceCm = getDistance();\n    // Обновление индикации\n    updateRGB(currentDistanceCm);\n    updateDisplay(currentDistanceCm);\n  }\n  // Мигание надписи STOP! с точным интервалом 250 мс при опасном сближении\n  if (currentDistanceCm < 10 && (currentMillis - lastBlinkTime >= BLINK_INTERVAL)) {\n    lastBlinkTime = currentMillis;\n    stopBlinkState = !stopBlinkState;\n    updateDisplay(currentDistanceCm);\n  }\n  // 3. Неблокирующее управление пьезодинамиком\n  handleBuzzer(currentMillis, currentDistanceCm);\n}\n// Функция получения среднего расстояния из 5 измерений\nfloat getDistance() {\n  float sum = 0;\n  int validMeasurements = 0;\n  for (int i = 0; i < 5; i++) {\n    digitalWrite(PIN_TRIG, LOW);\n    delayMicroseconds(2);\n    digitalWrite(PIN_TRIG, HIGH);\n    delayMicroseconds(10);\n    digitalWrite(PIN_TRIG, LOW);\n    // Замер длительности эхо-импульса с таймаутом 30000 мкс (~5 м)\n    unsigned long duration = pulseIn(PIN_ECHO, HIGH, 30000);\n    if (duration > 0) {\n      sum += duration / 58.2;\n      validMeasurements++;\n    }\n    delayMicroseconds(500);\n  }\n  if (validMeasurements == 0) return 999.0;\n  return sum / validMeasurements;\n}\n// Управление цветом RGB-светодиода с общим катодом\nvoid updateRGB(float cm) {\n  if (cm > 100) {\n    // Зелёный (> 100 см)\n    analogWrite(PIN_RED, 0);\n    analogWrite(PIN_GREEN, 255);\n    analogWrite(PIN_BLUE, 0);\n  } else if (cm >= 50 && cm <= 100) {\n    // Жёлтый (50–100 см)\n    analogWrite(PIN_RED, 255);\n    analogWrite(PIN_GREEN, 255);\n    analogWrite(PIN_BLUE, 0);\n  } else if (cm >= 20 && cm < 50) {\n    // Оранжевый (20–50 см)\n    analogWrite(PIN_RED, 255);\n    analogWrite(PIN_GREEN, 100);\n    analogWrite(PIN_BLUE, 0);\n  } else {\n    // Красный (< 20 см)\n    analogWrite(PIN_RED, 255);\n    analogWrite(PIN_GREEN, 0);\n    analogWrite(PIN_BLUE, 0);\n  }\n}\n// Управление звуковым сигналом без задержек основного цикла\nvoid handleBuzzer(unsigned long currentMillis, float cm) {\n  static unsigned long lastBeepTime = 0;\n  static bool buzzerState = false;\n  if (cm >= 100) {\n    noTone(PIN_BUZZER);\n    buzzerState = false;\n    return;\n  }\n  // Непрерывный тон при расстоянии менее 10 см\n  if (cm < 10) {\n    tone(PIN_BUZZER, 1000);\n    buzzerState = true;\n    return;\n  }\n  // Расчёт интервала между сигналами: чем ближе, тем меньше пауза (от 800 до 60 мс)\n  unsigned long beepInterval = map(constrain((long)cm, 10, 100), 10, 100, 60, 800);\n  if (buzzerState) {\n    if (currentMillis - lastBeepTime >= 40) {\n      noTone(PIN_BUZZER);\n      buzzerState = false;\n      lastBeepTime = currentMillis;\n    }\n  } else {\n    if (currentMillis - lastBeepTime >= beepInterval) {\n      tone(PIN_BUZZER, 1000);\n      buzzerState = true;\n      lastBeepTime = currentMillis;\n    }\n  }\n}\n// Обновление информации на LCD-дисплее\nvoid updateDisplay(float cm) {\n  // Первая строка: численное значение расстояния\n  lcd.setCursor(0, 0);\n  lcd.print(\"Dist: \");\n  if (isInch) {\n    float inch = cm / 2.54;\n    lcd.print(inch, 1);\n    lcd.print(\" in  \");\n  } else {\n    lcd.print(cm, 1);\n    lcd.print(\" cm  \");\n  }\n  // Вторая строка: графическая шкала приближения или предупреждение STOP!\n  lcd.setCursor(0, 1);\n  if (cm < 10) {\n    if (stopBlinkState) {\n      lcd.print(\"   STOP!    \");\n    } else {\n      lcd.print(\"                \");\n    }\n  } else {\n    int numChars = map(constrain((long)cm, 10, 80), 10, 80, 16, 0);\n    for (int i = 0; i < 16; i++) {\n      if (i < numChars) {\n        lcd.write((uint8_t)255); // Закрашенный сегмент шкалы\n      } else {\n        lcd.print(\" \");          // Пустой сегмент\n      }\n    }\n  }\n}"
  },
  {
    "id": "2-4",
    "part": 2,
    "label": "2.4",
    "slug": "clash",
    "title": "Бинарная схватка",
    "tagline": "Игра: перевести двоичное число с четырёх светодиодов в десятичное и ввести ответ на клавиатуре 4×4.",
    "goal": "Создать на базе микроконтроллера Arduino Uno интерактивную игру  «Бинарная схватка», в которой игрок должен перевести число, показанное четырьмя  светодиодами в двоичном виде, в десятичную систему счисления и ввести ответ с  помощью мембранной клавиатуры.",
    "wiring": [
      "Сдвиговый регистр 74HC595: данные (SER) на A2, такт (SRCLK) на A3, защёлка (RCLK) на A4",
      "Четыре красных светодиода через резисторы 220 Ом на выходах QA–QD регистра",
      "Пьезодинамик: пин A5",
      "LCD 16×2 в 4-битном режиме: RS на D8, E на D9, DB4–DB7 на D4–D7, R/W на землю; контрастность регулируется потенциометром 10 кОм",
      "Клавиатура 4×4: строки на D2, D3, D10, D11, столбцы на D12, D13, A0, A1"
    ],
    "algorithm": [
      "Инициализация: настройка режимов работы выводов регистра и пьезодинамика, запуск генератора случайных чисел, инициализация дисплея 16×2 и вывод приглашения Vash otvet:.",
      "Генерация задания: формирование случайного целого числа от 1 до 15 функцией random(1, 16).",
      "Отображение числа: отправка значения на светодиоды через сдвиговый регистр (LATCH → LOW, shiftOut, LATCH → HIGH).",
      "Ожидание ввода: опрос матричной клавиатуры в цикле while (flag).",
      "Ввод цифр: при нажатии клавиш 0–9 очередная цифра дописывается к ответу (answer = answer * 10 + цифра, но не более двух разрядов), звучит короткий сигнал 500 Гц, обновлённое значение выводится на экран.",
      "Сброс ответа: при нажатии клавиши * переменная ответа обнуляется, а экран возвращается к исходному приглашению.",
      "Проверка ответа: при нажатии # введённое значение сравнивается с загаданным числом; при совпадении проигрывается мелодия победы, при ошибке — мелодия поражения, после чего ответ обнуляется и программа переходит к новому раунду (шаг 2)."
    ],
    "components": [
      [
        "Плата Arduino Uno",
        "1"
      ],
      [
        "Макетная плата",
        "1"
      ],
      [
        "Светодиоды красные",
        "4"
      ],
      [
        "Резисторы 220 Ом",
        "4"
      ],
      [
        "Сдвиговый регистр 74HC595",
        "1"
      ],
      [
        "Пьезодинамик",
        "1"
      ],
      [
        "LCD-дисплей 16×2",
        "1"
      ],
      [
        "Потенциометр 10 кОм (регулировка контрастности)",
        "1"
      ],
      [
        "Мембранная клавиатура 4×4",
        "1"
      ],
      [
        "Соединительные провода (папа-папа, папа-мама)",
        "по необходимости"
      ]
    ],
    "videos": {
      "build": "videos/clash-build.mp4",
      "tinkercad": "videos/clash-tinkercad.mp4"
    },
    "posters": {
      "build": "posters/clash-build.jpg",
      "tinkercad": "posters/clash-tinkercad.jpg"
    },
    "report": "reports/clash.pdf",
    "code": "#include <Keypad.h>\n#include <LiquidCrystal.h>\n// Pin assignments match the current circuit wiring.\nconst byte DATA_PIN = A2;   // 74HC595 SER\nconst byte CLOCK_PIN = A3;  // 74HC595 SRCLK\nconst byte LATCH_PIN = A4;  // 74HC595 RCLK\nconst byte BUZZER_PIN = A5;\n// LCD: RS=D8, E=D9, DB4..DB7=D4..D7; R/W is grounded.\nLiquidCrystal lcd(8, 9, 4, 5, 6, 7);\nconst byte ROWS = 4;\nconst byte COLS = 4;\nchar keys[ROWS][COLS] = {\n  {'1', '2', '3', 'A'},\n  {'4', '5', '6', 'B'},\n  {'7', '8', '9', 'C'},\n  {'*', '0', '#', 'D'}\n};\n// Rows: D2,D3,D10,D11; columns: D12,D13,A0,A1.\nbyte rowPins[ROWS] = {2, 3, 10, 11};\nbyte colPins[COLS] = {12, 13, A0, A1};\nKeypad keypad = Keypad(makeKeymap(keys), rowPins, colPins, ROWS, COLS);\nint targetNumber = 0;\nint answer = 0;\nbyte enteredDigits = 0;\n// The LEDs are connected QA..QD as bit 3..bit 0. shiftOut(LSBFIRST)\n// sends byte bits 0..3 to QA..QD, so reverse the low four bits here.\nbyte mapBitsForLeds(byte value) {\n  byte output = 0;\n  for (byte bitIndex = 0; bitIndex < 4; bitIndex++) {\n    if (value & (1 << bitIndex)) {\n      output |= (1 << (3 - bitIndex));\n    }\n  }\n  return output;\n}\nvoid showTarget() {\n  byte ledPattern = mapBitsForLeds((byte)targetNumber);\n  digitalWrite(LATCH_PIN, LOW);\n  shiftOut(DATA_PIN, CLOCK_PIN, LSBFIRST, ledPattern);\n  digitalWrite(LATCH_PIN, HIGH);\n  lcd.clear();\n  lcd.setCursor(0, 0);\n  lcd.print(\"Convert to dec:\");\n  showAnswer();\n}\nvoid showAnswer() {\n  lcd.setCursor(0, 1);\n  lcd.print(\"Answer: \");\n  if (enteredDigits > 0) {\n    lcd.print(answer);\n  }\n  lcd.print(\"        \"); // clear any leftover characters\n  lcd.setCursor(8, 1);\n  lcd.blink();\n}\nvoid startRound() {\n  targetNumber = random(0, 16); // includes 0000 through 1111\n  answer = 0;\n  enteredDigits = 0;\n  showTarget();\n}\nvoid playResult(bool correct) {\n  lcd.noBlink();\n  lcd.clear();\n  if (correct) {\n    lcd.setCursor(0, 0);\n    lcd.print(\"Correct!\");\n    tone(BUZZER_PIN, 988, 180);\n    delay(220);\n    tone(BUZZER_PIN, 1319, 260);\n    delay(300);\n  } else {\n    lcd.setCursor(0, 0);\n    lcd.print(\"Not quite\");\n    lcd.setCursor(0, 1);\n    lcd.print(\"Answer: \");\n    lcd.print(targetNumber);\n    tone(BUZZER_PIN, 330, 220);\n    delay(260);\n    tone(BUZZER_PIN, 262, 300);\n    delay(340);\n  }\n  noTone(BUZZER_PIN);\n  delay(900);\n  startRound();\n}\nvoid setup() {\n  pinMode(DATA_PIN, OUTPUT);\n  pinMode(LATCH_PIN, OUTPUT);\n  pinMode(CLOCK_PIN, OUTPUT);\n  pinMode(BUZZER_PIN, OUTPUT);\n  randomSeed(analogRead(A0) + micros());\n  lcd.begin(16, 2);\n  startRound();\n}\nvoid loop() {\n  char key = keypad.getKey();\n  if (!key) return;\n  if (key == '*') {\n    answer = 0;\n    enteredDigits = 0;\n    showAnswer();\n    return;\n  }\n  if (key == '#') {\n    playResult(answer == targetNumber);\n    return;\n  }\n  if (key >= '0' && key <= '9' && enteredDigits < 2) {\n    answer = answer * 10 + (key - '0');\n    enteredDigits++;\n    tone(BUZZER_PIN, 500, 70);\n    showAnswer();\n  }\n}"
  }
];
