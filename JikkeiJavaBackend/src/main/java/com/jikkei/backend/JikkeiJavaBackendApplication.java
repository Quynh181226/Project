package com.jikkei.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class JikkeiJavaBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(JikkeiJavaBackendApplication.class, args);
	}

}
