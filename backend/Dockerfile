# Image de DÉVELOPPEMENT (hot-reload via tsx watch).
# TODO: À implémenter par le développeur (GLAN-020) — créer une image de production multi-stage.
FROM node:20-alpine

# Prisma a besoin d'OpenSSL sur Alpine
RUN apk add --no-cache openssl

WORKDIR /app

# On copie d'abord les manifestes pour profiter du cache Docker
COPY package*.json ./
COPY prisma ./prisma
RUN npm install && npx prisma generate

COPY . .

EXPOSE 4000
CMD ["npm", "run", "dev"]
