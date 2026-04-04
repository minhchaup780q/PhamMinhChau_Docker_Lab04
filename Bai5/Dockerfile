# Dùng bản Go đầy đủ (nặng nhưng cái gì cũng có sẵn)
FROM golang:1.21

# Thiết lập thư mục làm việc
WORKDIR /app

# Copy toàn bộ file vào (bao gồm cả code nguồn)
COPY . .

# 4. Tự tạo file cấu hình dự án Go (go.mod) ngay trong Docker
RUN go mod init bai5

# Biên dịch ra file thực thi
RUN go build -o main .

# Mở cổng 8081
EXPOSE 8081

# Chạy file vừa build xong
CMD ["./main"]

