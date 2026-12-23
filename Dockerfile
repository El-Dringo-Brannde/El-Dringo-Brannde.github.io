FROM node:22-slim
WORKDIR /usr/src/app
COPY package.json package-lock.json ./
RUN npm install -g serve && npm ci
COPY . .
RUN npm run build

EXPOSE 8080
CMD ["serve", "-s", "-l", "8080", "./build"]
