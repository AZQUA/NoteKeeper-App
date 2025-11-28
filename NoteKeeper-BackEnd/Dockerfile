# Étape 1 : Build
FROM gradle:7-jdk17 AS build
WORKDIR /app
COPY . .
RUN gradle installDist --no-daemon -x test

# Étape 2 : Run (Correction ici : on utilise eclipse-temurin au lieu de openjdk)
FROM eclipse-temurin:17-jre
WORKDIR /app
# On récupère le résultat de l'étape 1
COPY --from=build /app/build/install/NoteKeeper-BackEnd/ .
# On expose le port 8080
EXPOSE 8080
# La commande de lancement
CMD ["./bin/NoteKeeper-BackEnd"]