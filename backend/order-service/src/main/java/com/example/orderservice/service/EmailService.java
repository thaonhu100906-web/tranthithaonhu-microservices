package com.example.orderservice.service;

import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Async
    public void sendEmail() {
        System.out.println("Bắt đầu gửi Email xác nhận.");
        System.out.println("Email Thread: " + Thread.currentThread().getName());

        try {
            Thread.sleep(5000);
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            System.err.println("Gửi Email bị gián đoạn.");
            return;
        }

        System.out.println("Gửi Email xác nhận thành công.");
    }
}
