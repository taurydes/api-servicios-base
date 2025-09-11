# # Etapa 1: Build
# FROM node:22-alpine3.22 AS builder
# WORKDIR /app
# COPY package.json package-lock.json ./
# RUN npm ci
# COPY . .
# RUN npm run build

# # Etapa 2: Producción
# FROM node:22-alpine3.22 AS prod
# WORKDIR /app
# COPY package.json package-lock.json ./
# RUN npm ci --only=production
# COPY --from=builder /app/dist ./dist
# EXPOSE 7080
# ENV NODE_ENV=production
# CMD ["node", "dist/main.js"]

# # Etapa 3: Desarrollo
# FROM node:22-alpine3.22 AS dev
# WORKDIR /app
# COPY package.json package-lock.json ./
# RUN npm install
# COPY . .
# EXPOSE 7080
# ENV NODE_ENV=development
# CMD ["npm", "run", "start:dev"]

# Etapa 1: Build
FROM node:22-alpine3.22 AS builder
WORKDIR /app

# Copia solo los archivos necesarios para instalar dependencias
COPY package.json package-lock.json ./
RUN npm ci

# Copia solo los archivos fuente necesarios (excluyendo node_modules, dist, etc.)
COPY src/ src/
COPY tsconfig.json tsconfig.build.json nest-cli.json ./

RUN npm run build

# Etapa 2: Producción
FROM node:22-alpine3.22 AS prod
WORKDIR /app

# Copia package files
COPY package.json package-lock.json ./

# Instala SOLO dependencias de producción
RUN npm ci --only=production

# Copia el código compilado
COPY --from=builder /app/dist ./dist

EXPOSE 7080
ENV NODE_ENV=production
CMD ["node", "dist/main.js"]