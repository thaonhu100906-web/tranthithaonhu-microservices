package com.example.orderservice.controller;

import com.example.orderservice.service.EmailService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/demo")
public class AsyncDemoController {

    private final EmailService emailService;

    public AsyncDemoController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/order")
    public String demoOrder() {
        System.out.println("Bắt đầu đặt hàng.");
        System.out.println("Request Thread: " + Thread.currentThread().getName());

        try {
            Thread.sleep(1000);
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("Xử lý đơn hàng demo bị gián đoạn.", exception);
        }

        System.out.println("Lưu đơn hàng thành công.");
        emailService.sendEmail();
        System.out.println("Trả Response cho Client.");

        return "Đặt hàng thành công";
    }
}
