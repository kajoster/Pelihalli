# Pierupoikien Pelihalli

Sivu, josta pääsee Pierupoikien omiin peleihin: https://kajoster.github.io/Pelihalli/

- [Pierupeli](https://kajoster.github.io/pierupeli/) ([repo](https://github.com/kajoster/pierupeli))
- [Kick Boxing Pixel](https://kajoster.github.io/Kickboxing/) ([repo](https://github.com/kajoster/Kickboxing))
- [Pierushakki](https://kajoster.github.io/pierushakki/) ([repo](https://github.com/kajoster/pierushakki))
- [Juhlapeli](https://kajoster.github.io/juhlapeli/) ([repo](https://github.com/kajoster/juhlapeli))

Osoitteessa on iso P. Hallin vanha osoite oli https://kajoster.github.io/pierupeli/pelihalli/.

## Muuttaminen

Käännösvaihetta ei ole. Kokeile omalla koneella: `python3 -m http.server` tässä kansiossa.

- Koneet ovat `index.html`-tiedostossa. Koneen ruudussa pyörivä video ja kansikuva on kuvattu oikeasta pelistä.
- Lattian hahmot piirretään pelien omalla grafiikalla. `kickbox-sprites.js` on kopio Kickboxing-repon tiedostosta `sprites.js`, ja `pierupeli/` on kopio Pierupelin tiedostoista `js/art.js` ja `js/bossart.js`.
- Kosketusnäytöllä peli avataan hallin päälle kehykseen, jotta se saa koko ruudun. Se toimii vain, kun peli on samassa osoitteessa kajoster.github.io.
- `qr.svg` on QR-koodi hallin osoitteeseen.
