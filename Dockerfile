# 1. Usamos una imagen base de Node.js ligera
FROM node:20-alpine

# 2. Definimos la carpeta de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiamos los archivos de dependencias y las instalamos
COPY package*.json ./
RUN npm install

# 4. Copiamos el resto del código
COPY . .

# 5. Construimos la aplicación para producción
RUN npm run build

# 6. Abrimos el puerto 3000
EXPOSE 3000

# 7. Comando para iniciar la app
CMD ["npm", "start"]