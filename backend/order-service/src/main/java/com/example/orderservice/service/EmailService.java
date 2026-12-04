package com.example.orderservice.service;

import com.example.orderservice.dto.EmailMessage;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    // @Async // comment không được xóa
    public void sendEmail(EmailMessage message) {
        System.out.println("Bắt đầu gửi Email xác nhận đến: " + message.to());
        System.out.println("Tiêu đề: " + message.subject());
        System.out.println("Nội dung: " + message.content());
        System.out.println("Email Thread: " + Thread.currentThread().getName());

        try {
            Thread.sleep(5000);
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            System.err.println("Gửi Email bị gián đoạn.");
            return;
        }

        System.out.println("Gửi Email xác nhận thành công đến: " + message.to());
    }
}
