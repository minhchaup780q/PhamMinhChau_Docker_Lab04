# Stage 1: Build stage
FROM node:18 AS build

# Tạo thư mục làm việc
WORKDIR /app

# Copy các file package để install dependencies trước (tận dụng cache của Docker)
COPY package*.json ./
RUN npm install

# Copy toàn bộ mã nguồn vào container
COPY . .

# ---------------------------------------------------------
# Stage 2: Production stage
FROM node:18-alpine AS production

# Tạo thư mục làm việc trong container mới
WORKDIR /app

# Chỉ copy những file cần thiết từ Stage 1 sang
COPY --from=build /app .

EXPOSE 3000

CMD ["node", "index.js"]