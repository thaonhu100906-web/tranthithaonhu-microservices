# Lab 04 - Câu B: Cài đặt và tìm hiểu RabbitMQ

Hướng dẫn cài RabbitMQ Server trực tiếp trên macOS bằng Homebrew, không dùng Docker.
Homebrew sẽ cài Erlang/OTP như một dependency của RabbitMQ nếu máy chưa có.

## Cài đặt

```bash
brew install rabbitmq
```

Kiểm tra Erlang và RabbitMQ đã được cài:

```bash
brew list --versions erlang rabbitmq
erl -noshell -eval 'io:format("Erlang/OTP ~s~n", [erlang:system_info(otp_release)]), halt().'
```

## Bật giao diện quản trị và khởi động server

```bash
"$(brew --prefix rabbitmq)/sbin/rabbitmq-plugins" enable rabbitmq_management
brew services start rabbitmq
```

Kiểm tra service và node:

```bash
brew services list
"$(brew --prefix rabbitmq)/sbin/rabbitmq-diagnostics" -q ping
"$(brew --prefix rabbitmq)/sbin/rabbitmqctl" status
"$(brew --prefix rabbitmq)/sbin/rabbitmq-plugins" list -e | grep rabbitmq_management
```

Node hoạt động khi `rabbitmq-diagnostics -q ping` trả về `Ping succeeded`.
Management plugin phải xuất hiện trong danh sách plugin đang enable.

## Mở giao diện quản trị

Mở `http://localhost:15672` trong trình duyệt, hoặc chạy:

```bash
open http://localhost:15672
```

Đăng nhập lần đầu trên máy local bằng tài khoản mặc định:

- Username: `guest`
- Password: `guest`

Có thể kiểm tra Management API bằng lệnh:

```bash
curl --user guest:guest http://localhost:15672/api/whoami
```

RabbitMQ AMQP lắng nghe trên cổng `5672`; Management UI/API dùng cổng `15672`.
