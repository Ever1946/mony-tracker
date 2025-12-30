FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

# Initialize database on build
RUN node db/seed.js

EXPOSE 3000

CMD ["node", "server.js"]
