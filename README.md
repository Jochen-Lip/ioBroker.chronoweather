# ChronoWeather

Uhr und Wetter als Widget für ioBroker VIS und VIS-2. Die Ansicht heißt **ChronoWeather**.

Enthalten sind Uhrzeit, Temperatur, Luftdruck mit Tendenzpfeilen, Mond und Vorhersage. Der Vergleichswert der Pfeile wird erst nach der eingestellten Abfragezeit plus 50 % überschrieben (10 Minuten Einstellung → Aktualisierung alle 15 Minuten).

## Installation von GitHub

Im ioBroker-Verzeichnis auf dem Rechner, auf dem ioBroker läuft:

```bash
iobroker url https://github.com/Jochen-Lip/ioBroker.chronoweather/tarball/main --name chronoweather
```

Danach eine Instanz anlegen. Beim Start trägt der Adapter das Widget in VIS und VIS-2 ein.

## Installation von npm

Nach der Veröffentlichung auf npm, im ioBroker-Verzeichnis:

```bash
iobroker url https://registry.npmjs.org/iobroker.chronoweather/-/iobroker.chronoweather-0.1.0.tgz --name chronoweather
```

Direkt aus dem Paketnamen, sobald es im npm-Registry liegt:

```bash
npm install iobroker.chronoweather
iobroker upload chronoweather
```

## Widget

Im VIS-2-Editor liegt das Widget in der Gruppe **chronoweather** unter dem Namen **ChronoWeather** (`tplChronoWeather`).

Die Abfragezeit für die Tendenzpfeile steht in den Widget-Einstellungen:

- Abfragezeit Temperatur-Tendenz (Minuten)
- Abfragezeit Luftdruck-Tendenz (Minuten)

## Lizenz

MIT
