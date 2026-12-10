# Frontend em produção: build do Vite servido pelo nginx, com a API na mesma origem.
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# VITE_BASE: subcaminho onde o site é publicado (padrão: raiz).
# VITE_API_URL: base da API na mesma origem (vazio = raiz do domínio).
ARG VITE_BASE=/
ARG VITE_API_URL=""
ENV VITE_BASE=$VITE_BASE \
    VITE_API_URL=$VITE_API_URL

RUN npm run build

FROM nginx:1.27-alpine

# O template é renderizado pelo entrypoint oficial do nginx com APP_PREFIX,
# API_UPSTREAM e APP_REDIRECT vindos do ambiente do container.
COPY deploy/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY deploy/40-link-app.sh /docker-entrypoint.d/40-link-app.sh
RUN chmod +x /docker-entrypoint.d/40-link-app.sh

COPY --from=build /app/dist /usr/share/nginx/html/app

EXPOSE 80
