package com.foodcourt.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class FoodCourtJavaBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(FoodCourtJavaBackendApplication.class, args);
    }

}
