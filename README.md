# Evvove!

Un gioco per il gruppo: si apre dal browser e si installa sul telefono.

- **iPhone e iPad**: apri la pagina con Safari, Condividi, Aggiungi alla schermata Home.
- **Android**: apri la pagina con Chrome e installa, oppure scarica `evvove.apk`.

Dove mettere le mani:

- `js/data.js`: amici, frasi, luoghi e quali minigiochi escono in ogni livello.
- `js/spiega.js`: il testo che spiega ogni minigioco.
- `js/sala.js`: sala giochi, record da battere e sfide.
- `js/minis*.js`: i minigiochi.

Dopo ogni modifica va aumentata `VERSIONE` in `sw.js`: i telefoni si aggiornano da soli alla riapertura.
Per avvisare chi usa l'app Android va aumentato anche il numero in `versione.json`.
