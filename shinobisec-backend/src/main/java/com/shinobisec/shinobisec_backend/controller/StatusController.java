package com.shinobisec.shinobisec_backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
public class StatusController {

    @GetMapping("/api/status")
    public Map<String, Object> status() {

        Map<String, Object> response = new HashMap<>();
        response.put("project", "ShinobiSec AI");
        response.put("status", "Backend running");
        response.put("port", 8080);
        response.put("security", "Spring Security enabled");

        return response;
    }
}
