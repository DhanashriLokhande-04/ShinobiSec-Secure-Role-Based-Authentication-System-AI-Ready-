package com.shinobisec.shinobisec_backend.service;

import com.shinobisec.shinobisec_backend.entity.User;

public interface JwtService {

    String generateToken(User user);

}
