package com.shinobisec.shinobisec_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponse {

    private Long id;
    private String token;
    private String email;
    private String role;
}
