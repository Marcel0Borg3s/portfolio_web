#!/bin/sh
# Publica o build em /usr/share/nginx/html/<APP_PREFIX> via symlink, para que o
# nginx sirva tanto na raiz quanto em subcaminho sem precisar de outro build.
set -e

: "${APP_PREFIX:=}"

if [ -n "$APP_PREFIX" ]; then
    dir=$(printf '%s' "$APP_PREFIX" | sed 's|^/*||; s|/*$||')
    if [ -n "$dir" ]; then
        ln -sfn /usr/share/nginx/html/app "/usr/share/nginx/html/${dir}"
    fi
fi
