FROM node:24-alpine3.22

WORKDIR /app

# source files
COPY src /app/src
COPY drizzle /app/drizzle

# configuration files
COPY drizzle.config.ts /app/drizzle.config.ts
COPY next.config.ts /app/next.config.ts
COPY eslint.config.mjs /app/eslint.config.mjs
COPY postcss.config.mjs /app/postcss.config.mjs
COPY tsconfig.json /app/tsconfig.json
COPY package.json /app/package.json
COPY package-lock.json /app/package-lock.json

RUN npm install

EXPOSE 3000