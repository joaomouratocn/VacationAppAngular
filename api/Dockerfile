FROM node:current-alpine3.23

WORKDIR /app

RUN npm install -g json-server

COPY ./db.production.json .

EXPOSE 4000

ENTRYPOINT json-server --watch db.production.json --host 0.0.0.0 --port 4000