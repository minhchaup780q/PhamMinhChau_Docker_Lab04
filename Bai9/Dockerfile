FROM redis:latest

# Thiết lập thư mục làm việc (Redis mặc định lưu data ở /data)
WORKDIR /usr/local/etc/redis

# YÊU CẦU ĐỀ BÀI: Copy file cấu hình vào container
COPY redis.conf .

# Chạy Redis server với file cấu hình vừa copy vào
# Lệnh khởi chạy phải chỉ rõ đường dẫn đến file .conf
CMD [ "redis-server", "/usr/local/etc/redis/redis.conf" ]

EXPOSE 6379