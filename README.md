# ChronoWeather

![ChronoWeather](admin/chronoweather-view.png)

## Deutsch

ChronoWeather ist ein Uhr- und Wetter-Widget für ioBroker VIS und VIS-2. Datenquellen sind absichtlich frei wählbar, damit Temperatur, Luftdruck, Mond, Wetterbild und Vorhersage aus beliebigen Zuständen kommen können.

Die Ansicht zeigt:

- die Uhrzeit in großen Ziffern, mit Wochentag und Datum
- Temperatur und Luftdruck, jeweils mit eigener Tendenzanzeige
- auf Wunsch Mond, Wetterbild und eine Vorhersage für fünf Tage

Die Tendenzpfeile vergleichen den aktuellen Wert mit einem gespeicherten Vergleichswert. Steigt der Wert, zeigt der Pfeil nach oben, fällt er, nach unten, sonst bleibt er gleich. Der Vergleichswert wird erst nach der eingestellten Abfragezeit plus 50 % ersetzt. Bei 10 Minuten wird er alle 15 Minuten aktualisiert. Temperatur und Luftdruck haben dafür getrennte Zeiten von 1 bis 180 Minuten. Jede Richtung kann ein eigenes Bild bekommen. Die Pfeile lassen sich einzeln ausblenden.

Nach Geschmack einstellbar, jeweils nur dort, wo das Widget die Option hat:

- Uhrzeit: Schriftart, normal oder fett, Größe, Position von Stunden und Minuten, Breite und Höhe
- Doppelpunkt: ein oder aus, Größe und Position
- Sekunden: ein oder aus, Schriftart, Stil, Größe, Position, eigener Hintergrund ein oder aus
- Wochentag und Datum: Schriftart, Stil, Größe und Position
- Hintergrundfarbe, farbiger Hintergrund ein oder aus, Uhr-Hintergrund ein oder aus
- Zahlenfarbe hell oder dunkel
- Temperatur und Luftdruck: ein oder aus, eigene Datenquelle, Schriftart, Stil, Größe, Balkengröße und Position
- Mond: ein oder aus, eigene Datenquelle, Größe und Position
- Wetterbild: ein oder aus, getrennte Quellen für Tag und Nacht, Umschaltung nach Sonnenauf- und Untergang oder nach festen Uhrzeiten, Größe und Position
- Vorhersage: ein oder aus, für jeden der fünf Tage eigenes Symbol sowie Höchst- und Tiefstwert, Schriftart, Stil, Größe, Position, waagrecht oder senkrecht

## English

ChronoWeather is a clock and weather widget for ioBroker VIS and VIS-2. Data sources are deliberately free to choose, so temperature, air pressure, moon, weather icon and forecast can come from any states.

The view shows:

- the time in large digits, with weekday and date
- temperature and air pressure, each with its own trend display
- optionally the moon, a weather icon and a five-day forecast

The trend arrows compare the current value with a stored comparison value. A rising value points up, a falling value points down, otherwise the arrow stays level. The comparison value is replaced only after the chosen query interval plus 50 %. A 10-minute setting updates it every 15 minutes. Temperature and air pressure have separate intervals from 1 to 180 minutes. Each direction can use its own picture. Each arrow can be hidden.

Adjustable to taste, only where the widget actually offers the option:

- time: font, normal or bold, size, position of hours and minutes, width and height
- colon: on or off, size and position
- seconds: on or off, font, style, size, position, its own background on or off
- weekday and date: font, style, size and position
- background colour, coloured background on or off, clock background on or off
- digit colour light or dark
- temperature and air pressure: on or off, their own data source, font, style, size, bar size and position
- moon: on or off, its own data source, size and position
- weather icon: on or off, separate day and night sources, switch by sunrise and sunset or by fixed times, size and position
- forecast: on or off, its own icon plus high and low for each of five days, font, style, size, position, horizontal or vertical

## Installation / Install

Standard, sobald das Paket auf npm verfügbar ist:

```bash
iobroker url iobroker.chronoweather
```

Standard, once the package is available on npm:

```bash
iobroker url iobroker.chronoweather
```

Danach eine Instanz anlegen. Beim Start trägt der Adapter das Widget in VIS und VIS-2 ein und legt die Ansicht ChronoWeather an, falls sie noch fehlt. Der Knopf an der Instanz öffnet den VIS-2-Editor mit dieser Ansicht. Die Seite ist schwarz, damit die hellen Ziffern sichtbar sind. Temperatur, Luftdruck, Mond, Wetterbild und Vorhersage bleiben ohne Datenquelle, bis sie in der Ansicht gewählt werden. Eine schon gefüllte Ansicht wird nicht ersetzt.

Create an instance afterwards. On start, the adapter registers the widget in VIS and VIS-2 and creates the ChronoWeather view if it is missing. The button on the instance opens the VIS-2 editor with that view. The page is black so the light digits stay visible. Temperature, air pressure, moon, weather icon and forecast stay without a data source until one is chosen in the view. A view that already has data sources is left as it is.

## Widget

Im VIS-2-Editor liegt das Widget in der Gruppe **chronoweather** unter dem Namen **ChronoWeather** (`tplChronoWeather`).

In the VIS-2 editor the widget is in the **chronoweather** group, named **ChronoWeather** (`tplChronoWeather`).

## Lizenz / License

MIT
