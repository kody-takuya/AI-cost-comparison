FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY . .
ARG BASE_PATH=/
RUN BASE_PATH="$BASE_PATH" npm run build:pages

FROM nginx:1.27-alpine
ARG BASE_PATH=/
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/pages-dist /usr/share/nginx/html${BASE_PATH}
EXPOSE 8080
