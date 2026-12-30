# Чувај се преваре

React + Vite.

## Покретање

1. Инсталирај Node.js (LTS) са https://nodejs.org
2. У VS Code-у: File > Open Folder и изабери фасциклу `chuvaj-se-prevare`
3. Terminal > New Terminal, па:

```
npm install
npm run dev
```

Сајт се отвара у прегледачу и освежава се сам чим сачуваш измену.

## Где се шта мења

- `src/podaci.js`: знаци у провери и измишљена преписка
- `src/procena.js`: када се појављује „Опрез“, „Стани“ и „Зови 192“
- `src/components/`: остали делови сајта, по један фајл за сваки
- `src/index.css`: боје и изглед
- `src/assets/suma.jpg`: позадина, `src/assets/logo.svg`: лого
- `public/`: иконе за прегледач и телефон

## Објављивање

`npm run build` прави фасциклу `dist`, коју постављаш на било који хостинг.
