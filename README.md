# Odd Hours

Noćna smena u gradu gde se žale i zmajevi.

Radiš u noćnoj centrali izmišljenog balkanskog gradića. Telefon zvoni: koza je na krovu pijace, lift ide na sprat koji ne postoji, u kabinetu istorije sedi duh. Ti biraš koga šalješ. U timu su bića iz naših priča, propali junaci i jedan bivši negativac.

*You run the night desk of a made-up Balkan town and send creatures, fallen heroes and a former villain out on calls. The game is fully playable in English and Serbian.*

**[Igraj u pregledaču](https://djurke23.github.io/dispatch/www/)**, na telefonu ili računaru. Posle prvog otvaranja radi i bez interneta, a dugme „Instaliraj“ je dodaje na početni ekran telefona.

**Verzija 0.102.1 (probna).** Šta je novo piše u [CHANGELOG.md](CHANGELOG.md).

## Kako se igra
1. Zazvoni poziv na mapi. Pročitaj opis, jer on otkriva koje su osobine potrebne.
2. Izaberi koga šalješ. Svako ima pet osobina: Snagu, Brzinu, Jezik, Znanje i Živce, i još jednu prednost i jednu manu.
3. Gledaj kako tim radi u 3D gradu. Ponekad traže pomoć, moraš da odlučiš umesto njih ili da popraviš vezu.
4. Neuspesi i propušteni pozivi troše strpljenje grada. Kad ga nestane, smena je izgubljena.
5. Između smena jačaš tim, sređuješ bazu, kupuješ na trafici i pričaš sa ekipom.

Prva smena te vodi korak po korak, a ostalo se otvara postepeno. Igra počinje na engleskom, a jezik menjaš dugmetom na početnom ekranu.

## Šta sve ima
**Priča**
- 42 smene u četiri sveta: Tmurovac (na engleskom Gloomford), gradić iz kog je otišlo more, planina nad kojom nebo visi nakrivo i varoš pod zemljom
- Zamah za rešene pozive zaredom, špic jednom u noći i snimak cele noći na kraju smene
- Izbor 30, 60, 120 ili neograničeno slika u sekundi i štednja baterije
- Dosije protivnika u albumu: dvanaest velikih protivnika na 3D postolju, zaključani dok ih ne sretneš
- četiri različita kraja glavne priče, a i ostali svetovi se završavaju zavisno od tvojih odluka
- filmske scene, razgovori između smena i jutarnje novine koje pišu o tvojoj noći

**Tim**
- 17 likova, svako sa svojim glasom, moćima, talentima i ličnom misijom
- poverenje: ko ti ne veruje, može i da ode
- izlasci posle smene i jedna osoba koja ti postane najbliža
- 3D baza sa dvorištem i terasom, u kojoj ekipa živi, čuva trofeje i slavi velike pobede

**Smena**
- preko 250 poziva, svaki sa svojom 3D scenom
- veliki protivnici sa svojim trikovima i svojom muzikom
- razgovor sa onim ko zove: neko preteruje, a neko se samo šali
- istraga kroz više noći: šest osumnjičenih, tragovi i moguća laž
- grad pamti: spomenici posle uspeha, šteta posle neuspeha
- magla, sneg, bura, nestanak struje i noćni događaji

**Posebne noći**
- **Dnevna smena:** ista za sve igrače tog dana
- **Beskrajna noć:** talas za talasom, dok grad ne izgubi strpljenje
- **Krizna noć:** zove ceo grad odjednom, u tri stepena
- **Nedeljni izazov:** svake nedelje novo neobično pravilo i pečat za nagradu
- **Napravi svoju noć:** složiš pozive, vreme, protivnika i tim, pa drugaru pošalješ kod

**I još**
- garderoba: kape, šalovi i boje odela za ceo tim
- foto-režim: izabereš mesto, ekipu, poze i svetlo, pa sliku pošalješ drugarima
- 64 dostignuća u vitrini, trafika sa opremom i nova igra plus sa težim pravilima
- tri težine, veličina slova, paleta za daltoniste, manje pokreta i igra bez vremenskog pritiska
- radi bez interneta, bez naloga i bez reklama
- napredak se čuva sam, pa i usred smene

## Ako probaš igru
Dodirni „Utisak“ na početnom ekranu ili napiši poruku. Najviše pomaže da javiš:
- gde ti nije bilo jasno šta treba da uradiš
- koja smena ti je bila preteška ili dosadna
- šta je kočilo, izgledalo čudno ili puklo, i na kom telefonu

---

## Pokretanje na računaru
Potreban je Node.js 22 ili noviji.

```
npm install
npm start
```

Otvara se u pregledaču na adresi http://localhost:5173. Potreban je pregledač sa podrškom za WebGL2, što imaju svi noviji.

## iPhone
Potrebni su Mac, Xcode i Apple nalog prijavljen u Xcode-u. Telefon mora da bude uparen sa Mac-om, kablom ili preko istog Wi-Fi-ja.

```
npm install
npm run iphone
```

## Android
Potreban je Android Studio. Verzija za Android još nije isprobana na telefonu.

```
npx cap add android
npm run android
```

Prvu komandu pokrećeš samo jednom.

## Provera
`npm run check` i `npm test`. Test proverava sadržaj i pušta automatske igrače kroz sve smene. Pregledač nije potreban.

## Slike za prodavnicu
`node scripts/prodavnica.mjs` pravi slike za App Store na oba jezika, a `node scripts/prodavnica.mjs <folder> video` kratak video. Potrebni su Playwright-ov Chromium i ffmpeg.

## Privatnost
Igra ne prikuplja podatke. Ceo tekst je na strani [privatnost.html](https://djurke23.github.io/dispatch/www/privatnost.html).

## Fontovi
Zilla Slab, Figtree i Courier Prime, pod licencama koje su u folderu `www/fonts`.

## Zvuci
Kratki isečci u `www/snd`, svi pod licencom CC0 (slobodni za korišćenje):
- kiša: [Rain (loopable)](https://opengameart.org/content/rain-loopable), OpenGameArt
- grmljavina: [Rain + Long Thunder](https://opengameart.org/content/rain-long-thunder), OpenGameArt
- telefon: BigSoundBank, snimak [0142](https://bigsoundbank.com/socotel-phone-s0142.html)

Ostale zvukove, muziku i glasove pravi sama igra.
