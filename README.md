# Русский–English Erik

Web-app (Android + iPhone, te installeren vanaf de link) om **Engels** te leren voor **Russischtaligen**: uitleg in het Russisch, Brits Engels met Britse stemmen, en alles over Engeland en Groot-Brittannië. De mannelijke hoofdpersoon is Erik, een Londenaar.

- Drie niveaus (Начальный, Средний, Продвинутый), 42 onderdelen, 672 woorden en zinnen, 42 gesprekken, 126 verhaaltjes (karaoke), 7 Britse recepten met bewegende plaatjes, 101 weetjes.
- Luisteren, nazeggen met uitspraakcontrole (spraakherkenning en-GB), typen, zinnen bouwen, woordenrace, medailles, gesprekken naspelen.

## Bestanden
- Lesstof wordt gemaakt uit de bronbestanden in `re-src/units/` met `node re-src/bouw.js` → `www/content.js` (lessen + gesprekken) en `www/stories.js` (verhaaltjes). Die controleert ook op dubbele woorden en ontbrekende verhaaltjes.
- `www/facts.js` weetjes · `www/woorden.js` betekenis van elk woord in de verhaaltjes · `www/recept.js` recepten.
- `tools/gen_audio.py` en `tools/gen_stories.py` maken de Britse stemmen (Sonia, Ryan = Erik, Libby, Thomas) via edge-tts. `tools/get_photos.py` haalt foto's van Wikimedia Commons. Dat gebeurt automatisch in GitHub Actions bij elke push.
- Cloudflare Pages zet de map `www` online (bouwopdracht `node tools/make_sw.mjs` voor de offline-werking).

## Geluid
Muziek bij "les klaar" (publiek domein, via Wikimedia Commons): God Save the King (U.S. Navy Band), Rule, Britannia! (U.S. Army Strings), Pomp and Circumstance nr. 1 / Land of Hope and Glory (U.S. Army Band).
