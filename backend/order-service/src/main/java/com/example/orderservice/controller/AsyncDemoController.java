package com.example.orderservice.controller;

import com.example.orderservice.dto.EmailMessage;
import com.example.orderservice.messaging.EmailProducer;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/demo")
public class AsyncDemoController {

    private final EmailProducer emailProducer;

    public AsyncDemoController(EmailProducer emailProducer) {
        this.emailProducer = emailProducer;
    }

    @PostMapping("/order")
    public String createOrder(@Valid @RequestBody EmailMessage request) {
        System.out.println("Bắt đầu đặt hàng.");
        System.out.println("Request Thread: " + Thread.currentThread().getName());

        try {
            Thread.sleep(1000); // Mô phỏng xử lý đơn hàng
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("Xử lý đơn hàng demo bị gián đoạn.", exception);
        }

        System.out.println("Lưu đơn hàng thành công.");
        // emailService.sendEmail(); // comment không được xóa
        emailProducer.sendMessage(request);
        System.out.println("Trả Response cho Client.");

        return "Đặt hàng thành công";
    }
}
