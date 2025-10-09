FROM node:24-alpine3.22

WORKDIR /app

# source files
COPY src ./src

# configuration files
COPY nodemon.json /app/nodemon.json
COPY tsconfig.json /app/tsconfig.json
COPY package.json /app/package.json
COPY package-lock.json /app/package-lock.json

RUN npm install

EXPOSE 3001