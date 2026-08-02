FROM node:20-alpine AS dependencies
WORKDIR /app
COPY package.json package-lock.json* ./
COPY apps/api/package.json apps/api/package.json
RUN npm install

FROM dependencies AS build
COPY tsconfig.base.json tsconfig.base.json
COPY apps/api apps/api
RUN npm run build --workspace @comida-de-mimi/api

FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json* ./
COPY apps/api/package.json apps/api/package.json
RUN npm install --omit=dev
COPY --from=build /app/apps/api/dist apps/api/dist
CMD ["npm", "run", "start", "--workspace", "@comida-de-mimi/api"]

