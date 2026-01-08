package com.shinobisec.shinobisec_backend.service;

import com.shinobisec.shinobisec_backend.dto.AuthResponse;

public interface UserService {

    AuthResponse getUserProfile(String email);

}
