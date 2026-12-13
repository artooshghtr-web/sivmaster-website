#!/bin/sh
# ---------------------------------------------------------------
# Build the production zip archive for upload to hosting.com.tr.
#
# Pure POSIX shell + the `zip` binary that ships with macOS.
# NO node, npm, bundler, or build step of any kind — by design.
# See CLAUDE.md for the rules this script exists to enforce.
#
#   Usage:  ./package.sh
#   Output: build/sivmaster-site-<YYYYMMDD>.zip
# ---------------------------------------------------------------

set -eu

ROOT=$(cd "$(dirname "$0")" && pwd)
cd "$ROOT"

SITE="sivmaster-site"
STAGE="build/stage"
STAMP=$(date +%Y%m%d)
ARCHIVE="$ROOT/build/sivmaster-site-$STAMP.zip"

# Everything that must end up on the web server, relative to $SITE.
# Add new pages or asset directories here — nothing is picked up
# automatically, so an omission means the file never reaches the host.
#
# $SITE is now a PURE web root: every file in it is meant to be public.
# README-setup-notes.txt and php/ were moved to the repo root precisely so
# they can never be served. The PHP handlers are unused (the forms post to
# Formspree) and Cloudflare Pages cannot run PHP, so they are not deployed.
PAYLOAD="index.html courses.html manual.html about.html register.html contact.html 404.html sitemap.xml robots.txt css js images"

# --- 1. sanity check: every payload path must exist -------------
for item in $PAYLOAD; do
  if [ ! -e "$SITE/$item" ]; then
    echo "error: missing payload item '$SITE/$item'" >&2
    exit 1
  fi
done

# --- 2. stage a clean copy --------------------------------------
rm -rf "$STAGE"
mkdir -p "$STAGE"
for item in $PAYLOAD; do
  cp -R "$SITE/$item" "$STAGE/"
done

# Strip macOS metadata that would otherwise ride along.
find "$STAGE" -name '.DS_Store' -delete
find "$STAGE" -name '._*' -delete

# --- 3. zip with the site root at the archive root --------------
# The host unpacks this straight into public_html, so index.html must
# be at the top level of the zip — NOT nested inside a folder.
rm -f "$ARCHIVE"
( cd "$STAGE" && zip -r -q -X "$ARCHIVE" . -x '.*' )

rm -rf "$STAGE"

# --- 4. report ---------------------------------------------------
echo "Built: $ARCHIVE"
echo
unzip -l "$ARCHIVE"
