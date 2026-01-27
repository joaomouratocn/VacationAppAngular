#BUILD
FROM node:current-alpine3.23 AS build

WORKDIR /app

COPY ./package.json ./package.lock.json ./

RUN npm install

COPY . .

RUN npm run build --prod

#APP
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

COPY --from=build /app/dist/vacation-app/browser /usr/share/nginx/html

EXPOSE 80

ENTRYPOINT nginx -g 'deamon off;'