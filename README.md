# Pierupoikien Pelihalli

Sivu, josta pääsee Pierupoikien omiin peleihin: https://pierupojat.fi/

- [Pierupeli](https://pierupojat.fi/pierupeli/) ([repo](https://github.com/kajoster/pierupeli))
- [Kick Boxing Pixel](https://pierupojat.fi/Kickboxing/) ([repo](https://github.com/kajoster/Kickboxing))
- [Pierushakki](https://pierupojat.fi/pierushakki/) ([repo](https://github.com/kajoster/pierushakki))
- [Juhlapeli](https://pierupojat.fi/juhlapeli/) ([repo](https://github.com/kajoster/juhlapeli))
- [Urheilupelit](https://pierupojat.fi/urheilupelit/) ([repo](https://github.com/kajoster/urheilupelit))
- [Escape School](https://pierupojat.fi/escapeschool/) ([repo](https://github.com/kajoster/escapeschool))
- [Imagination Build](https://pierupojat.fi/imaginationbuild/) ([repo](https://github.com/kajoster/imaginationbuild))

Pelkkä `pierupojat.fi` ohjaa osoitteeseen `pierupojat.fi/Pelihalli/` (iso P). Ohjaus ja domain ovat repossa [kajoster.github.io](https://github.com/kajoster/kajoster.github.io), eikä tähän repoon saa laittaa omaa domainia. Vanhat osoitteet https://kajoster.github.io/Pelihalli/ ja https://kajoster.github.io/pierupeli/pelihalli/ ohjautuvat tänne.

## Muuttaminen

Käännösvaihetta ei ole. Kokeile omalla koneella: `python3 -m http.server` tässä kansiossa.

- Koneet ovat `index.html`-tiedostossa. Koneen ruudussa pyörivä video ja kansikuva on kuvattu oikeasta pelistä. Kun vaihdat videon tai kuvan, kasvata sen osoitteen perässä olevaa numeroa (`juhlapeli.mp4?v=2`). Muuten selain voi näyttää vanhaa muististaan.
- Lattian hahmot piirretään pelien omalla grafiikalla. `kickbox-sprites.js` on kopio Kickboxing-repon tiedostosta `sprites.js`, ja `pierupeli/` on kopio Pierupelin tiedostoista `js/art.js` ja `js/bossart.js`.
- Kosketusnäytöllä peli avataan hallin päälle kehykseen, jotta se saa koko ruudun. Se toimii vain, kun peli on samassa osoitteessa pierupojat.fi, joten linkit ovat muotoa `../pierupeli/`.
- `qr.svg` on QR-koodi hallin osoitteeseen.
