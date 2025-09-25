package com.altiusacademy.service;

import com.altiusacademy.model.dto.request.CreateUserRequest;
import com.altiusacademy.model.dto.request.LoginRequest;
import com.altiusacademy.model.dto.response.AuthResponse;
import com.altiusacademy.model.entity.School;
import com.altiusacademy.model.entity.User;
import com.altiusacademy.repository.SchoolRepository;
import com.altiusacademy.repository.UserRepository;
import com.altiusacademy.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SchoolRepository schoolRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    public AuthResponse login(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        loginRequest.getEmail(),
                        loginRequest.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt = tokenProvider.generateToken(authentication);

        User user = userRepository.findByEmail(loginRequest.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        AuthResponse response = new AuthResponse(jwt, user.getId(), user.getEmail(), 
                user.getFirstName(), user.getLastName(), user.getRole());

        if (user.getSchool() != null) {
            response.setSchoolId(user.getSchool().getId());
            response.setSchoolName(user.getSchool().getName());
        }

        return response;
    }

    public AuthResponse register(CreateUserRequest signUpRequest) {
        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            throw new RuntimeException("Email is already taken!");
        }

        User user = new User();
        user.setEmail(signUpRequest.getEmail());
        user.setPassword(passwordEncoder.encode(signUpRequest.getPassword()));
        user.setFirstName(signUpRequest.getFirstName());
        user.setLastName(signUpRequest.getLastName());
        user.setRole(signUpRequest.getRole());
        user.setPhone(signUpRequest.getPhone());

        if (signUpRequest.getSchoolId() != null) {
            School school = schoolRepository.findById(signUpRequest.getSchoolId())
                    .orElseThrow(() -> new RuntimeException("School not found"));
            user.setSchool(school);
        }

        User result = userRepository.save(user);

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        signUpRequest.getEmail(),
                        signUpRequest.getPassword()
                )
        );

        String jwt = tokenProvider.generateToken(authentication);

        AuthResponse response = new AuthResponse(jwt, result.getId(), result.getEmail(),
                result.getFirstName(), result.getLastName(), result.getRole());

        if (result.getSchool() != null) {
            response.setSchoolId(result.getSchool().getId());
            response.setSchoolName(result.getSchool().getName());
        }

        return response;
    }
}