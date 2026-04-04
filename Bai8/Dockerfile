FROM postgres:15

# Thiết lập các biến môi trường mặc định cho Database
ENV POSTGRES_USER=myuser
ENV POSTGRES_PASSWORD=mypassword
ENV POSTGRES_DB=mydb

# YÊU CẦU ĐỀ BÀI: Copy file SQL vào thư mục đặc biệt để tự động chạy
COPY init.sql /docker-entrypoint-initdb.d/

# Cổng mặc định của PostgreSQL là 5432
EXPOSE 5432