FROM node:22-slim

WORKDIR /five-forks-backend-api

COPY package.json /five-forks-backend-api/

ADD dist /five-forks-backend-api/dist/

ADD node_modules /five-forks-backend-api/node_modules

EXPOSE 3000

CMD ["node", "dist/main"]
