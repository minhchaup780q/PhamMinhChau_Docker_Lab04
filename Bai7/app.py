import os

# Đọc biến môi trường có tên là APP_ENV
# Nếu không tìm thấy, mặc định sẽ là 'not_set'
env_status = os.getenv('APP_ENV', 'not_set')

print(f"Gia tri cua APP_ENV la: {env_status}")
