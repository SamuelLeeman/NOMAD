#!/bin/sh
set -eu
# Run from the project root.
node_modules/.bin/esbuild art/deck.js --bundle --minify --outfile=preview/deck.min.js
