FROM node:20-alpine

WORKDIR /app

# Copy file package terlebih dahulu
COPY package.json package-lock.json ./

# Instal dependency Node.js
RUN npm ci

# Copy seluruh isi folder frontend
COPY . .

EXPOSE 5173

# Jalankan Vite dev server dengan flag --host agar bisa diakses dari luar container
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
