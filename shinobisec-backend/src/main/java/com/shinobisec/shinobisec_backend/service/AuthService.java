package com.shinobisec.shinobisec_backend.service;

import com.shinobisec.shinobisec_backend.dto.AuthResponse;
import com.shinobisec.shinobisec_backend.dto.LoginRequest;
import com.shinobisec.shinobisec_backend.dto.RegisterRequest;

public interface AuthService {

    void register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}
