#!/usr/bin/env bash
#
# Holt die beiden Open-Sans-Dateien nach public/fonts/.
#
# Warum es dieses Skript gibt: Die Schriften werden bewusst selbst ausgeliefert
# und nicht von fonts.googleapis.com geladen (siehe src/index.css). Die beiden
# woff2-Dateien gehören deshalb eigentlich ins Repo. Solange sie dort fehlen,
# holt dieses Skript sie beim Bauen.
#
# Wichtig: Das läuft auf dem Bau-Rechner, nicht im Browser der Besucherin. Beim
# Aufruf der fertigen Anwendung geht keine Anfrage an Google.
#
# Sind die Dateien schon da, passiert nichts.

set -euo pipefail

ZIEL="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/public/fonts"
UA="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"

mkdir -p "$ZIEL"

if [ -s "$ZIEL/open-sans-latin.woff2" ] && [ -s "$ZIEL/open-sans-latin-ext.woff2" ]; then
  echo "Schriften liegen bereits in public/fonts/ — nichts zu tun."
  exit 0
fi

echo "Hole Open Sans (Subsets latin und latin-ext) …"

# Die konkreten Dateinamen bei Google ändern sich mit der Schriftversion.
# Deshalb wird das Stylesheet abgefragt und die passende URL herausgelesen,
# statt eine feste Adresse zu hinterlegen.
CSS="$(curl -fsS -A "$UA" 'https://fonts.googleapis.com/css2?family=Open+Sans:wght@300..700&display=swap')"

hole_subset() {
  local subset="$1" datei="$2"
  local url
  # Die URL steht einige Zeilen nach dem Subset-Kommentar, nicht in derselben
  # Zeile. Deshalb ab dem Kommentar lesen und die erste woff2-Adresse nehmen.
  url="$(printf '%s' "$CSS" | awk -v marke="/* $subset */" '
    index($0, marke) { gefunden = 1 }
    gefunden && match($0, /https:\/\/[^)]+\.woff2/) {
      print substr($0, RSTART, RLENGTH); exit
    }')"

  if [ -z "$url" ]; then
    echo "Subset $subset nicht gefunden — Aufbau des Stylesheets hat sich geändert." >&2
    exit 1
  fi

  curl -fsS -A "$UA" "$url" -o "$ZIEL/$datei"
  echo "  $datei  ($(wc -c < "$ZIEL/$datei") Bytes)"
}

hole_subset 'latin'     'open-sans-latin.woff2'
hole_subset 'latin-ext' 'open-sans-latin-ext.woff2'

echo "Fertig. Bitte die beiden Dateien einchecken, dann wird dieses Skript überflüssig."
