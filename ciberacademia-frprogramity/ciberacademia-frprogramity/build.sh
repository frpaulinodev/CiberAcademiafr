#!/usr/bin/env bash
# Une las piezas de src/ en index.html. Uso: bash build.sh
set -e
cd "$(dirname "$0")"
ORDER="content.js bank14.js deep14.js levels56.js level7.js merge.js app.js diag56.js term.js labs2.js extras.js sched.js desk.js app2.js"
{
  printf '<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%%}[hidden]{display:none!important}</style>\n</head>\n<body>\n'
  cat src/head.html
  echo "<script>"
  for f in $ORDER; do cat "src/$f"; done
  printf '\n</body>\n</html>\n'
} > index.html
echo "index.html generado"
