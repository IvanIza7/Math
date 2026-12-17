import { ArenaQuestion } from './arenaChallengesData';

export const DESAFIO_1_EXTRA: ArenaQuestion[] = [
  {
    "id": "d1-51",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{-[-(-4)]\\}",
    "options": [
      {
        "key": "A",
        "text": "4",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−4",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "6",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "2",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "Cuatro signos negativos (par) -> positivo: +4"
  },
  {
    "id": "d1-52",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{+[-(+9)]\\}",
    "options": [
      {
        "key": "A",
        "text": "7",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "9",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "−9",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "11",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "Dos signos negativos -> positivo: +9"
  },
  {
    "id": "d1-53",
    "question": "¿Cuál es el resultado?",
    "latex": "-[(-3)(+4)]",
    "options": [
      {
        "key": "A",
        "text": "14",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "10",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "12",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "−12",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "(-3)(+4) = -12; el menos exterior cambia a +12"
  },
  {
    "id": "d1-54",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{[(-5)(-2)]\\}",
    "options": [
      {
        "key": "A",
        "text": "10",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−8",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−12",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−10",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "(-5)(-2) = +10; el menos exterior cambia a -10"
  },
  {
    "id": "d1-55",
    "question": "¿Cuál es el resultado?",
    "latex": "-2[(-3)(+4)]",
    "options": [
      {
        "key": "A",
        "text": "24",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−24",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "26",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "22",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "(-3)(+4) = -12; (-2)(-12) = +24"
  },
  {
    "id": "d1-56",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{3[(-2)(-4)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−26",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−24",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "24",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−22",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "(-2)(-4) = +8; 3(8) = 24; menos exterior -> -24"
  },
  {
    "id": "d1-57",
    "question": "¿Cuál es el resultado?",
    "latex": "[(-2)(+3)][(-1)(-5)]",
    "options": [
      {
        "key": "A",
        "text": "−28",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−32",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−30",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "30",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "(-6)(+5) = -30"
  },
  {
    "id": "d1-58",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{(+4)[-(-3)(+2)]\\}",
    "options": [
      {
        "key": "A",
        "text": "24",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−22",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−26",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−24",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "-(-3) = +3 -> 3·2 = 6 -> 4·6 = 24; menos exterior -> -24"
  },
  {
    "id": "d1-59",
    "question": "¿Cuál es el resultado?",
    "latex": "(-2)\\{[(-3)(+2)](-1)\\}",
    "options": [
      {
        "key": "A",
        "text": "−12",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "12",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−10",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−14",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "(-3)(+2) = -6 -> (-6)(-1) = +6 -> (-2)(6) = -12"
  },
  {
    "id": "d1-60",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{2[(-3)(+5)]\\}",
    "options": [
      {
        "key": "A",
        "text": "28",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "30",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "−30",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "32",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "(-3)(+5) = -15 -> 2(-15) = -30 -> menos exterior -> +30"
  },
  {
    "id": "d1-61",
    "question": "¿Cuál es el resultado?",
    "latex": "-[(-4)(+2)(-3)]",
    "options": [
      {
        "key": "A",
        "text": "−22",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−26",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−24",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "24",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "(-4)(2)(-3) = +24 -> menos exterior -> -24"
  },
  {
    "id": "d1-62",
    "question": "¿Cuál es el resultado?",
    "latex": "\\{[(-2)(-2)][-(-3)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−12",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "14",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "10",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "12",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "(+4)(+3) = 12"
  },
  {
    "id": "d1-63",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{-[-(-2)(-5)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−10",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "10",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−8",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−12",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "(-2)(-5) = +10; tres signos negativos delante -> -10"
  },
  {
    "id": "d1-64",
    "question": "¿Cuál es el resultado?",
    "latex": "-3\\{-[(-2)(+4)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−26",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−24",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "24",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−22",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "(-2)(+4) = -8 -> -(-8) = +8 -> (-3)(8) = -24"
  },
  {
    "id": "d1-65",
    "question": "¿Cuál es el resultado?",
    "latex": "\\{+2[-(-5)(-1)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−8",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−12",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−10",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "10",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "-(-5) = +5 -> (+5)(-1) = -5 -> 2(-5) = -10"
  },
  {
    "id": "d1-66",
    "question": "¿Cuál es el resultado?",
    "latex": "-[(-1)(-1)(-1)(-6)]",
    "options": [
      {
        "key": "A",
        "text": "6",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−4",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−8",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−6",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "Cuatro negativos multiplicados dan +6; menos exterior -> -6"
  },
  {
    "id": "d1-67",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{[(-3)(+3)](-2)\\}",
    "options": [
      {
        "key": "A",
        "text": "−18",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "18",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−16",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−20",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "(-9)(-2) = +18; menos exterior -> -18"
  },
  {
    "id": "d1-68",
    "question": "¿Cuál es el resultado?",
    "latex": "[-(+4)][-(-5)]",
    "options": [
      {
        "key": "A",
        "text": "−22",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−20",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "20",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−18",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "(-4)(+5) = -20"
  },
  {
    "id": "d1-69",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{(-2)[-(+7)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−12",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−16",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−14",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "14",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "(-2)(-7) = +14; menos exterior -> -14"
  },
  {
    "id": "d1-70",
    "question": "¿Cuál es el resultado?",
    "latex": "(-3)\\{[(-2)(-2)](-2)\\}",
    "options": [
      {
        "key": "A",
        "text": "−24",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "26",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "22",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "24",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "(+4)(-2) = -8 -> (-3)(-8) = +24"
  },
  {
    "id": "d1-71",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{-[-(-15)]\\}",
    "options": [
      {
        "key": "A",
        "text": "15",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−15",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "17",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "13",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "Cuatro negativos -> +15"
  },
  {
    "id": "d1-72",
    "question": "¿Cuál es el resultado?",
    "latex": "-[(-5)(+2)][-(-3)]",
    "options": [
      {
        "key": "A",
        "text": "28",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "30",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "−30",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "32",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "-(-10) = +10; (+10)(+3) = 30"
  },
  {
    "id": "d1-73",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{4[-(+2)(-3)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−22",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−26",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−24",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "24",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "-(+2)(-3) = +6; 4·6 = 24; menos exterior -> -24"
  },
  {
    "id": "d1-74",
    "question": "¿Cuál es el resultado?",
    "latex": "\\{+3[(-4)(-2)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−24",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "26",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "22",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "24",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "(-4)(-2) = +8; 3·8 = 24"
  },
  {
    "id": "d1-75",
    "question": "¿Cuál es el resultado?",
    "latex": "-[(-6)(-2)(-1)]",
    "options": [
      {
        "key": "A",
        "text": "12",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−12",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "14",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "10",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "(-6)(-2)(-1) = -12; menos exterior -> +12"
  },
  {
    "id": "d1-76",
    "question": "¿Cuál es el resultado?",
    "latex": "(-1)\\{-[(-7)(+3)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−23",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−21",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "21",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−19",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "(-7)(3) = -21 -> -(-21) = +21 -> (-1)(21) = -21"
  },
  {
    "id": "d1-77",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{[(-2)(+5)][-(+2)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−18",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−22",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−20",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "20",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "(-10)(-2) = +20; menos exterior -> -20"
  },
  {
    "id": "d1-78",
    "question": "¿Cuál es el resultado?",
    "latex": "-[-(+8)][+(-3)]",
    "options": [
      {
        "key": "A",
        "text": "−24",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "26",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "22",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "24",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "-(-8) = +8; (+8)(+3) = 24"
  },
  {
    "id": "d1-79",
    "question": "¿Cuál es el resultado?",
    "latex": "\\{-[(-3)(-3)](+2)\\}",
    "options": [
      {
        "key": "A",
        "text": "−18",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "18",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−16",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−20",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "-9 · (+2) = -18"
  },
  {
    "id": "d1-80",
    "question": "¿Cuál es el resultado?",
    "latex": "-2\\{-[-(-4)]\\}",
    "options": [
      {
        "key": "A",
        "text": "6",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "8",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "−8",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "10",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "-(-(-4)) = -4; (-2)(-4) = +8"
  },
  {
    "id": "d1-81",
    "question": "¿Cuál es el resultado?",
    "latex": "[(-3)(-4)][-(-2)]",
    "options": [
      {
        "key": "A",
        "text": "26",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "22",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "24",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "−24",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "(+12)(+2) = 24"
  },
  {
    "id": "d1-82",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{(-5)[-(+2)(+3)]\\}",
    "options": [
      {
        "key": "A",
        "text": "30",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−28",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−32",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−30",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "-(+2)(+3) = -6; (-5)(-6) = +30; menos exterior -> -30"
  },
  {
    "id": "d1-83",
    "question": "¿Cuál es el resultado?",
    "latex": "(-4)\\{[(-1)(+6)]\\}",
    "options": [
      {
        "key": "A",
        "text": "24",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−24",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "26",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "22",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "(-4)(-6) = 24"
  },
  {
    "id": "d1-84",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{2[(-2)(-2)(-2)]\\}",
    "options": [
      {
        "key": "A",
        "text": "14",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "16",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "−16",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "18",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "(-2)^3 = -8; 2(-8) = -16; menos exterior -> +16"
  },
  {
    "id": "d1-85",
    "question": "¿Cuál es el resultado?",
    "latex": "-[(-7)(-2)] + 0",
    "options": [
      {
        "key": "A",
        "text": "−12",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−16",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−14",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "14",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "(-7)(-2) = +14; menos exterior -> -14"
  },
  {
    "id": "d1-86",
    "question": "¿Cuál es el resultado?",
    "latex": "\\{[(-5)(-3)][-(+1)]\\}",
    "options": [
      {
        "key": "A",
        "text": "15",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−13",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−17",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−15",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "(+15)(-1) = -15"
  },
  {
    "id": "d1-87",
    "question": "¿Cuál es el resultado?",
    "latex": "-3\\{-[(-2)(-5)]\\}",
    "options": [
      {
        "key": "A",
        "text": "30",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−30",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "32",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "28",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "(-2)(-5) = +10 -> -(+10) = -10 -> (-3)(-10) = +30"
  },
  {
    "id": "d1-88",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{(-1)[(-4)(+9)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−38",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−36",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "36",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−34",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "(-4)(9) = -36 -> (-1)(-36) = +36 -> menos exterior -> -36"
  },
  {
    "id": "d1-89",
    "question": "¿Cuál es el resultado?",
    "latex": "[-(+6)][-(-4)]",
    "options": [
      {
        "key": "A",
        "text": "−22",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−26",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−24",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "24",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "(-6)(+4) = -24"
  },
  {
    "id": "d1-90",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{-[-(-2)(-3)(-4)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−24",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "26",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "22",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "24",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "(-2)(-3)(-4) = -24; tres negativos delante -> +24"
  }
];

export const DESAFIO_2_EXTRA: ArenaQuestion[] = [
  {
    "id": "d2-51",
    "question": "¿Cuál es el resultado?",
    "latex": "5 - [3 - (4 - 7)]",
    "options": [
      {
        "key": "A",
        "text": "−1",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "1",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−3",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "3",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "4 - 7 = -3 -> 3 - (-3) = 6 -> 5 - 6 = -1"
  },
  {
    "id": "d2-52",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{4 + [2 - (8 - 3)]\\}",
    "options": [
      {
        "key": "A",
        "text": "3",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−1",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "1",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−3",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "8 - 3 = 5 -> 2 - 5 = -3 -> 4 + (-3) = 1 -> menos exterior -> -1"
  },
  {
    "id": "d2-53",
    "question": "¿Cuál es el resultado?",
    "latex": "10 - \\{6 - [4 - (2 - 5)]\\}",
    "options": [
      {
        "key": "A",
        "text": "13",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "9",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "11",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "−11",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "2 - 5 = -3 -> 4 - (-3) = 7 -> 6 - 7 = -1 -> 10 - (-1) = 11"
  },
  {
    "id": "d2-54",
    "question": "¿Cuál es el resultado?",
    "latex": "-3 + \\{5 - [2 + (-4 + 7)]\\}",
    "options": [
      {
        "key": "A",
        "text": "3",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−1",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−5",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−3",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "-4 + 7 = 3 -> 2 + 3 = 5 -> 5 - 5 = 0 -> -3 + 0 = -3"
  },
  {
    "id": "d2-55",
    "question": "¿Cuál es el resultado?",
    "latex": "-[(-6 + 2) - (5 - 9)]",
    "options": [
      {
        "key": "A",
        "text": "0",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "2",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−2",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "4",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "(-4) - (-4) = 0 -> -0 = 0"
  },
  {
    "id": "d2-56",
    "question": "¿Cuál es el resultado?",
    "latex": "\\{-[8 - (3 - 10)]\\} - 4",
    "options": [
      {
        "key": "A",
        "text": "−21",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−19",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "19",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−17",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "3 - 10 = -7 -> 8 - (-7) = 15 -> -15 - 4 = -19"
  },
  {
    "id": "d2-57",
    "question": "¿Cuál es el resultado?",
    "latex": "12 - [8 - (5 + 6)]",
    "options": [
      {
        "key": "A",
        "text": "17",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "13",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "15",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "−15",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "5 + 6 = 11 -> 8 - 11 = -3 -> 12 - (-3) = 15"
  },
  {
    "id": "d2-58",
    "question": "¿Cuál es el resultado?",
    "latex": "-7 - \\{3 - [9 - (4 + 2)]\\}",
    "options": [
      {
        "key": "A",
        "text": "7",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−5",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−9",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−7",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "4 + 2 = 6 -> 9 - 6 = 3 -> 3 - 3 = 0 -> -7 - 0 = -7"
  },
  {
    "id": "d2-59",
    "question": "¿Cuál es el resultado?",
    "latex": "[(4 - 9) + (7 - 12)] - (-3)",
    "options": [
      {
        "key": "A",
        "text": "−7",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "7",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−5",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−9",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "(-5) + (-5) = -10 -> -10 + 3 = -7"
  },
  {
    "id": "d2-60",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{2 - [7 - (10 - 4)]\\}",
    "options": [
      {
        "key": "A",
        "text": "3",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−1",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "1",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−3",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "10 - 4 = 6 -> 7 - 6 = 1 -> 2 - 1 = 1 -> menos exterior -> -1"
  },
  {
    "id": "d2-61",
    "question": "¿Cuál es el resultado?",
    "latex": "8 + \\{-[6 - (2 + 9)]\\}",
    "options": [
      {
        "key": "A",
        "text": "15",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "11",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "13",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "−13",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "2 + 9 = 11 -> 6 - 11 = -5 -> -(-5) = +5 -> 8 + 5 = 13"
  },
  {
    "id": "d2-62",
    "question": "¿Cuál es el resultado?",
    "latex": "-[15 - (8 - 3)] + 4",
    "options": [
      {
        "key": "A",
        "text": "6",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−4",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−8",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−6",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "8 - 3 = 5 -> 15 - 5 = 10 -> -10 + 4 = -6"
  },
  {
    "id": "d2-63",
    "question": "¿Cuál es el resultado?",
    "latex": "20 - \\{12 + [5 - (9 - 2)]\\}",
    "options": [
      {
        "key": "A",
        "text": "10",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−10",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "12",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "8",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "9 - 2 = 7 -> 5 - 7 = -2 -> 12 + (-2) = 10 -> 20 - 10 = 10"
  },
  {
    "id": "d2-64",
    "question": "¿Cuál es el resultado?",
    "latex": "-5 + \\{-[3 - (-8 + 4)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−14",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−12",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "12",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−10",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "-8 + 4 = -4 -> 3 - (-4) = 7 -> -5 + (-7) = -12"
  },
  {
    "id": "d2-65",
    "question": "¿Cuál es el resultado?",
    "latex": "[(10 - 14) - (-6)] + \\{2 - 9\\}",
    "options": [
      {
        "key": "A",
        "text": "−3",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−7",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−5",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "5",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "(-4 + 6) + (-7) = 2 - 7 = -5"
  },
  {
    "id": "d2-66",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{-[4 - (11 - 6)]\\}",
    "options": [
      {
        "key": "A",
        "text": "1",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−3",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "3",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−1",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "11 - 6 = 5 -> 4 - 5 = -1 -> -(-(-1)) = -1"
  },
  {
    "id": "d2-67",
    "question": "¿Cuál es el resultado?",
    "latex": "15 - [6 + (3 - 10)]",
    "options": [
      {
        "key": "A",
        "text": "16",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−16",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "18",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "14",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "3 - 10 = -7 -> 6 + (-7) = -1 -> 15 - (-1) = 16"
  },
  {
    "id": "d2-68",
    "question": "¿Cuál es el resultado?",
    "latex": "-9 + \\{4 - [7 - (12 - 5)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−7",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−5",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "5",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−3",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "12 - 5 = 7 -> 7 - 7 = 0 -> 4 - 0 = 4 -> -9 + 4 = -5"
  },
  {
    "id": "d2-69",
    "question": "¿Cuál es el resultado?",
    "latex": "\\{5 - [8 - (1 - 6)]\\} + 2",
    "options": [
      {
        "key": "A",
        "text": "−4",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−8",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−6",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "6",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "1 - 6 = -5 -> 8 - (-5) = 13 -> 5 - 13 = -8 -> -8 + 2 = -6"
  },
  {
    "id": "d2-70",
    "question": "¿Cuál es el resultado?",
    "latex": "-[(-3 - 5) + (10 - 4)]",
    "options": [
      {
        "key": "A",
        "text": "−2",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "4",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "0",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "2",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "(-8) + (6) = -2 -> -(-2) = 2"
  },
  {
    "id": "d2-71",
    "question": "¿Cuál es el resultado?",
    "latex": "30 - \\{18 - [9 - (4 - 8)]\\}",
    "options": [
      {
        "key": "A",
        "text": "25",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−25",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "27",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "23",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "4 - 8 = -4 -> 9 - (-4) = 13 -> 18 - 13 = 5 -> 30 - 5 = 25"
  },
  {
    "id": "d2-72",
    "question": "¿Cuál es el resultado?",
    "latex": "-4 - \\{-[6 + (2 - 9)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−7",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−5",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "5",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−3",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "2 - 9 = -7 -> 6 - 7 = -1 -> -(-1) = +1 -> -4 - 1 = -5"
  },
  {
    "id": "d2-73",
    "question": "¿Cuál es el resultado?",
    "latex": "[7 - (12 - 5)] - \\{3 - (8 - 2)\\}",
    "options": [
      {
        "key": "A",
        "text": "5",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "1",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "3",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "−3",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "(7 - 7) - (3 - 6) = 0 - (-3) = 3"
  },
  {
    "id": "d2-74",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{9 + [3 - (7 + 5)]\\}",
    "options": [
      {
        "key": "A",
        "text": "2",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−2",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "4",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "0",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "7 + 5 = 12 -> 3 - 12 = -9 -> 9 + (-9) = 0 -> -0 = 0"
  },
  {
    "id": "d2-75",
    "question": "¿Cuál es el resultado?",
    "latex": "6 - \\{4 - [2 - (1 - 3)]\\}",
    "options": [
      {
        "key": "A",
        "text": "6",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−6",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "8",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "4",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "1 - 3 = -2 -> 2 - (-2) = 4 -> 4 - 4 = 0 -> 6 - 0 = 6"
  },
  {
    "id": "d2-76",
    "question": "¿Cuál es el resultado?",
    "latex": "-11 + [5 - (-4 + 10)]",
    "options": [
      {
        "key": "A",
        "text": "−14",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−12",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "12",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−10",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "-4 + 10 = 6 -> 5 - 6 = -1 -> -11 + (-1) = -12"
  },
  {
    "id": "d2-77",
    "question": "¿Cuál es el resultado?",
    "latex": "\\{8 - [12 - (6 - 9)]\\} - 5",
    "options": [
      {
        "key": "A",
        "text": "−10",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−14",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−12",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "12",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "6 - 9 = -3 -> 12 - (-3) = 15 -> 8 - 15 = -7 -> -7 - 5 = -12"
  },
  {
    "id": "d2-78",
    "question": "¿Cuál es el resultado?",
    "latex": "-[3 - (9 - 14)] + 7",
    "options": [
      {
        "key": "A",
        "text": "1",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−3",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "3",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−1",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "9 - 14 = -5 -> 3 - (-5) = 8 -> -8 + 7 = -1"
  },
  {
    "id": "d2-79",
    "question": "¿Cuál es el resultado?",
    "latex": "14 - \\{7 + [4 - (-2 - 3)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−2",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "2",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "0",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−4",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "-2 - 3 = -5 -> 4 - (-5) = 9 -> 7 + 9 = 16 -> 14 - 16 = -2"
  },
  {
    "id": "d2-80",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{10 - [5 + (8 - 12)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−11",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−9",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "9",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−7",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "8 - 12 = -4 -> 5 + (-4) = 1 -> 10 - 1 = 9 -> -9"
  },
  {
    "id": "d2-81",
    "question": "¿Cuál es el resultado?",
    "latex": "[(-8 + 3) - (2 - 7)] + 10",
    "options": [
      {
        "key": "A",
        "text": "12",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "8",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "10",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "−10",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "(-5) - (-5) = 0 -> 0 + 10 = 10"
  },
  {
    "id": "d2-82",
    "question": "¿Cuál es el resultado?",
    "latex": "-2 - \\{8 - [4 + (6 - 11)]\\}",
    "options": [
      {
        "key": "A",
        "text": "11",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−9",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−13",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−11",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "6 - 11 = -5 -> 4 + (-5) = -1 -> 8 - (-1) = 9 -> -2 - 9 = -11"
  },
  {
    "id": "d2-83",
    "question": "¿Cuál es el resultado?",
    "latex": "25 - \\{15 - [10 - (5 - 10)]\\}",
    "options": [
      {
        "key": "A",
        "text": "25",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−25",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "27",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "23",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "5 - 10 = -5 -> 10 - (-5) = 15 -> 15 - 15 = 0 -> 25 - 0 = 25"
  },
  {
    "id": "d2-84",
    "question": "¿Cuál es el resultado?",
    "latex": "-\\{-[(-5 + 8) - (9 - 4)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−4",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−2",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "2",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "0",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "3 - 5 = -2 -> -(-(-2)) = -2"
  },
  {
    "id": "d2-85",
    "question": "¿Cuál es el resultado?",
    "latex": "7 + \\{-[9 - (4 - 11)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−7",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−11",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "−9",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "9",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "4 - 11 = -7 -> 9 - (-7) = 16 -> 7 - 16 = -9"
  },
  {
    "id": "d2-86",
    "question": "¿Cuál es el resultado?",
    "latex": "-[(-4 - 6) + (3 - 8)]",
    "options": [
      {
        "key": "A",
        "text": "−15",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "17",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "13",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "15",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "(-10) + (-5) = -15 -> -(-15) = 15"
  },
  {
    "id": "d2-87",
    "question": "¿Cuál es el resultado?",
    "latex": "18 - [10 - (6 - 12)]",
    "options": [
      {
        "key": "A",
        "text": "2",
        "isCorrect": true
      },
      {
        "key": "B",
        "text": "−2",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "4",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "0",
        "isCorrect": false
      }
    ],
    "correctKey": "A",
    "explanation": "6 - 12 = -6 -> 10 - (-6) = 16 -> 18 - 16 = 2"
  },
  {
    "id": "d2-88",
    "question": "¿Cuál es el resultado?",
    "latex": "-6 + \\{12 - [8 - (3 - 7)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−8",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "−6",
        "isCorrect": true
      },
      {
        "key": "C",
        "text": "6",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "−4",
        "isCorrect": false
      }
    ],
    "correctKey": "B",
    "explanation": "3 - 7 = -4 -> 8 - (-4) = 12 -> 12 - 12 = 0 -> -6 + 0 = -6"
  },
  {
    "id": "d2-89",
    "question": "¿Cuál es el resultado?",
    "latex": "\\{-[4 - (9 + 2)]\\} - 3",
    "options": [
      {
        "key": "A",
        "text": "6",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "2",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "4",
        "isCorrect": true
      },
      {
        "key": "D",
        "text": "−4",
        "isCorrect": false
      }
    ],
    "correctKey": "C",
    "explanation": "9 + 2 = 11 -> 4 - 11 = -7 -> -(-7) = 7 -> 7 - 3 = 4"
  },
  {
    "id": "d2-90",
    "question": "¿Cuál es el resultado?",
    "latex": "1 - \\{2 - [3 - (4 - 5)]\\}",
    "options": [
      {
        "key": "A",
        "text": "−3",
        "isCorrect": false
      },
      {
        "key": "B",
        "text": "5",
        "isCorrect": false
      },
      {
        "key": "C",
        "text": "1",
        "isCorrect": false
      },
      {
        "key": "D",
        "text": "3",
        "isCorrect": true
      }
    ],
    "correctKey": "D",
    "explanation": "4 - 5 = -1 -> 3 - (-1) = 4 -> 2 - 4 = -2 -> 1 - (-2) = 3"
  }
];
