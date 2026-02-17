package com.mx.svc_responsables;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class SvcResponsablesApplication {
    public static void main(String[] args) {
        SpringApplication.run(SvcResponsablesApplication.class, args);
    }
}
