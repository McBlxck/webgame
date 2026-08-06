FROM node:20-alpine

WORKDIR /app

# Abhängigkeiten installieren
COPY package*.json ./
RUN npm install --production

# Quellcode kopieren
COPY . .

# Daten-Ordner für Persistenz erstellen
RUN mkdir -p /app/data

EXPOSE 3000

CMD ["node", "server.js"]