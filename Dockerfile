# web/Dockerfile
FROM node:21-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json* ./ 

COPY . .
RUN npm run build

FROM node:21-alpine
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app ./

EXPOSE 3000

CMD ["npm", "start"]
