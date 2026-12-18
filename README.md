TipCalculator

Az **TipCalculator** egy React Native és Expo alapú borravaló-kalkulátor. Segítségével kiszámolható a borravaló összege, a végösszeg és az egy főre jutó fizetendő összeg több pénznemben.

## Funkciók

- Számlaösszeg, borravaló százalék és létszám megadása
- Borravaló-, végösszeg- és fejenkénti összeg számítása
- Nyolc választható pénznem
- Pénznemenkénti tizedesjegy-kerekítés
- Magyar nyelvű pénzösszeg-formázás
- Számbevitel tisztítása és tesztelt számítási logika

## Technológiák

- Expo
- Expo Router
- React Native
- React
- TypeScript
- Jest

## Rendszerkövetelmények

- Node.js 26 vagy újabb
- npm
- Android Studio és/vagy egy fizikai Android eszköz
- SDK 58
- iOS fejlesztéshez macOS, Xcode és/vagy fizikai iPhone szükséges

Windows rendszeren az Android használata a legegyszerűbb.

## Telepítés

1. Klónozd a projektet vagy töltsd le a forráskódot:

```bash
git clone https://github.com/dajkagabi/TipCalculator.git
cd TipCalculator
```

2. Telepítsd a függőségeket:

```bash
npm install
```

## Indítás

Indítsd el az Expo fejlesztői szervert:

```bash
npm start
```

Ezután választhatod az alábbi indítási módok egyikét:

```bash
npm run android
npm run ios
npm run web
```

Az Android módhoz indíts egy Android-emulátort, vagy csatlakoztass egy USB-n keresztül engedélyezett telefonos eszközt.

## Tesztelés

A kalkuláció tesztjeinek futtatása:

```bash
npm test
