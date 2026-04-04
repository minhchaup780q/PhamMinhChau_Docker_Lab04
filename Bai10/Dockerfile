FROM php:8.2-apache

# Thiết lập thư mục làm việc mặc định của Apache
WORKDIR /var/www/html

# Copy mã nguồn vào (để Image vẫn chạy được độc lập)
COPY index.php .

EXPOSE 80