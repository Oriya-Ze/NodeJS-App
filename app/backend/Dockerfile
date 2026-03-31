FROM node:25-slim

WORKDIR /app

COPY package.json ./

RUN npm install

COPY . .

RUN echo "MONGO_URL='mongodb://localhost:27017/?directConnection=true'\nPORT=8080" > .env

EXPOSE 8080

CMD [ "node", "index.js" ]
