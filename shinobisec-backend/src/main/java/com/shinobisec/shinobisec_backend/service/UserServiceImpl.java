package com.shinobisec.shinobisec_backend.service;

import com.shinobisec.shinobisec_backend.dto.AuthResponse;
import com.shinobisec.shinobisec_backend.entity.User;
import com.shinobisec.shinobisec_backend.repository.UserRepository;
import com.shinobisec.shinobisec_backend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;

    @Override
    public AuthResponse getUserProfile(String email) {

        // ✅ 1. User fetch
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // ✅ 2. Token generate (ONLY USER OBJECT)
        String token = jwtUtil.generateToken(user);

        // ✅ 3. Response return
        return new AuthResponse(
                token,
                user.getEmail(),
                user.getRole().name()
        );
    }
}

