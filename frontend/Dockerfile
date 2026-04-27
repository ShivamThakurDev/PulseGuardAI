FROM node:20-alpine

WORKDIR /app

COPY package.json .
RUN npm install

COPY App.tsx .
COPY src ./src
COPY tsconfig.json ./

CMD ["npm", "run", "start"]
