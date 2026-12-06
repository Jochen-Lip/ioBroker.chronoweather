# ChronoWeather

![ChronoWeather](admin/chronoweather-view.png)

## Deutsch

ChronoWeather ist ein Uhr- und Wetter-Widget für ioBroker VIS und VIS-2.

Die Ansicht zeigt:

- die Uhrzeit in großen Ziffern
- Wochentag und Datum
- Temperatur und Luftdruck mit farbigem Balken
- Tendenzpfeile für Temperatur und Luftdruck
- die Vorhersage für fünf Tage mit Symbol, Höchst- und Tiefstwert

Der Vergleichswert der Pfeile wird erst nach der eingestellten Abfragezeit plus 50 % überschrieben. Bei 10 Minuten Einstellung wird der Vergleichswert alle 15 Minuten aktualisiert.

## English

ChronoWeather is a clock and weather widget for ioBroker VIS and VIS-2.

The view shows:

- the time in large digits
- weekday and date
- temperature and air pressure on a coloured bar
- trend arrows for temperature and air pressure
- a five-day forecast with icon, high and low

The comparison value behind the arrows is replaced only after the chosen query interval plus 50 %. A 10-minute setting updates that value every 15 minutes.

## Installation von GitHub / Install from GitHub

Im ioBroker-Verzeichnis auf dem Rechner, auf dem ioBroker läuft:

```bash
iobroker url https://github.com/Jochen-Lip/ioBroker.chronoweather/tarball/main --name chronoweather
```

Danach eine Instanz anlegen. Beim Start trägt der Adapter das Widget in VIS und VIS-2 ein.

Create an instance afterwards. On start, the adapter registers the widget in VIS and VIS-2.

## Installation von npm / Install from npm

```bash
iobroker url https://registry.npmjs.org/iobroker.chronoweather/-/iobroker.chronoweather-0.1.0.tgz --name chronoweather
```

## Widget

Im VIS-2-Editor liegt das Widget in der Gruppe **chronoweather** unter dem Namen **ChronoWeather** (`tplChronoWeather`).

In the VIS-2 editor the widget is in the **chronoweather** group, named **ChronoWeather** (`tplChronoWeather`).

Die Abfragezeit für die Tendenzpfeile steht in den Widget-Einstellungen:

- Abfragezeit Temperatur-Tendenz (Minuten)
- Abfragezeit Luftdruck-Tendenz (Minuten)

The query interval for the trend arrows is in the widget settings:

- temperature trend query time (minutes)
- air-pressure trend query time (minutes)

## Lizenz / License

MIT
