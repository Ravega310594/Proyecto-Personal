FROM node:22.3.0-alpine AS builder

WORKDIR /app

# Actualizar paquetes de seguridad
RUN apk update && apk upgrade && rm -rf /var/cache/apk/*

# Copiar archivos de configuración
COPY src/package*.json ./
COPY src/tsconfig.json ./

# Instalar dependencias
RUN npm install

# Copiar código fuente
COPY src/ ./

# Compilar TypeScript
RUN npm run build

# Stage 2: Runtime distroless
FROM gcr.io/distroless/nodejs22-debian12

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./

EXPOSE 3000

CMD ["dist/app.js"]