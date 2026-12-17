FROM node:22-slim
WORKDIR /usr/src/app
COPY . .
RUN npm install -g serve && npm ci && npm run build

EXPOSE 8080
CMD ["serve", "-s", "-l", "8080", "./build"]