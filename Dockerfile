ARG NODE_BASE_IMAGE=node:22
FROM ${NODE_BASE_IMAGE} AS build
ARG BUILD_MODE=production

ARG VITE_FIREBASE_API_KEY
ARG VITE_FIREBASE_AUTH_DOMAIN
ARG VITE_FIREBASE_PROJECT_ID
ARG VITE_FIREBASE_APP_ID

WORKDIR /app

COPY *.npmrc /root/
COPY package*.json ./
RUN npm install

COPY tsconfig*.json ./
COPY vite.config.ts ./
COPY index.html ./
COPY public ./public
COPY src ./src
COPY db.json .
COPY instruments.json .

RUN npm run build -- --mode ${BUILD_MODE}

FROM nginx:1.28.0

COPY --from=build /app/dist /usr/share/nginx/html
COPY ./default.conf /etc/nginx/templates/default.conf.template