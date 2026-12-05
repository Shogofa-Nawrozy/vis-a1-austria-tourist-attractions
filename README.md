# Top 10 Most Visited Places in Austria (2018)

A D3.js bar chart of Austria’s ten most visited tourist attractions in 2018.

This is coursework from **Visualization and Visual Data Analysis** (winter semester 2024), University of Vienna.

## What it shows

Places sit on the x-axis and visitor counts on the y-axis. The chart sorts attractions from most to least visited, rotates long labels so they stay readable, and prints the visitor total above each bar.

The data covers Schloss Schönbrunn, Tiergarten Schönbrunn, Kunsthistorisches Museum, Belvedere, Festung Hohensalzburg, Albertina, Grossglockner High Alpine Road, Grazer Schlossberg, Wiener Riesenrad, and the Hofburg.

## Demo

`video.mp4` is a short screen recording of the chart in the browser.

## Run it

`vis.js` loads `data.csv` with `d3.csv()`, so the page needs to be served over HTTP.

```bash
python -m http.server
```

Open [http://localhost:8000](http://localhost:8000).

## Stack

- D3.js v7, included locally as `d3.v7.min.js`
- HTML and CSS

## Files

| File | Role |
| --- | --- |
| `index.html` | Page shell and chart title |
| `vis.js` | Scales, axes, bars, and labels |
| `style.css` | Page layout |
| `data.csv` | Attraction name and visitor count |
| `video.mp4` | Demo recording |

## Author

Shogofa Nawrozy
