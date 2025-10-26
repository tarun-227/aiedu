FROM node:20.11.1-alpine

ENV PORT=9002

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

EXPOSE 9002

CMD ["npm", "run", "start"]