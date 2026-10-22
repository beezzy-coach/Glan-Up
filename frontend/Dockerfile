# Image de DÉVELOPPEMENT (hot-reload via next dev).
# TODO: À implémenter par le développeur (GLAN-020) — image de production (next build + output standalone).
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000
CMD ["npm", "run", "dev"]
