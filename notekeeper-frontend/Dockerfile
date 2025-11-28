# Image de base Node.js
FROM node:20-alpine

# On installe libc6-compat pour que le compilateur Next.js fonctionne bien sur Alpine
RUN apk add --no-cache libc6-compat

# Dossier de travail
WORKDIR /app

# On installe les dépendances
COPY package.json package-lock.json ./
RUN npm ci

# On copie tout le reste
COPY . .

# On désactive la télémétrie Next.js (optionnel mais propre)
ENV NEXT_TELEMETRY_DISABLED 1

# On construit le site pour la production
RUN npm run build

# On expose le port 3000
EXPOSE 3000

# On lance le serveur
CMD ["npm", "start"]