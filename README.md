# Tmurovac Night Shift

## Pokretanje na računaru
Potreban je Node.js 22 ili noviji.

```
npm install
npm start
```

Otvara se u browseru na adresi http://localhost:5173.

## iPhone
Potrebni su Mac i Xcode.

```
npx cap add ios
npm run ios
```

U Xcode-u izaberi svoj Apple nalog pod Signing & Capabilities, poveži telefon i pritisni Run.

## Android
Potreban je Android Studio.

```
npx cap add android
npm run android
```

Prvu komandu (`cap add`) pokrećeš samo jednom. Posle svake izmene igre dovoljno je `npm run ios` ili `npm run android`.

## Mac, Windows i Linux
Još nisu podešeni kao posebne aplikacije. Predlog je Tauri ili Electron, sa istim folderom `www`.

## Test
`npm test` pušta tri automatska igrača kroz svih petnaest smena. Browser nije potreban.

## Fontovi
Zilla Slab, Figtree i Courier Prime, pod licencama koje su u folderu `www/fonts`.
