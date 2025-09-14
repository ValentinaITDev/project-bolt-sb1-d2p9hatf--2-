package com.altiusacademy.config;

import com.altiusacademy.security.JwtAuthenticationEntryPoint;
import com.altiusacademy.security.JwtAuthenticationFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationEntryPoint jwtAuthenticationEntryPoint;

    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http.cors().and().csrf().disable()
            .exceptionHandling()
                .authenticationEntryPoint(jwtAuthenticationEntryPoint)
            .and()
            .sessionManagement()
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            .and()
            .authorizeHttpRequests(authz -> authz
                // Public endpoints
                .requestMatchers("/auth/**").permitAll()
                .requestMatchers("/public/**").permitAll()
                .requestMatchers("/swagger-ui/**", "/v3/api-docs/**", "/swagger-ui.html").permitAll()
                .requestMatchers("/actuator/health", "/actuator/info").permitAll()
                
                // Admin only endpoints
                .requestMatchers("/admin/**").hasRole("ADMIN")
                .requestMatchers(HttpMethod.DELETE, "/users/**").hasRole("ADMIN")
                
                // Coordinator and Admin endpoints
                .requestMatchers("/coordinator/**").hasAnyRole("COORDINATOR", "ADMIN")
                .requestMatchers("/reports/**").hasAnyRole("COORDINATOR", "SECRETARY", "ADMIN")
                
                // Teacher, Coordinator and Admin endpoints
                .requestMatchers("/teacher/**").hasAnyRole("TEACHER", "COORDINATOR", "ADMIN")
                .requestMatchers(HttpMethod.POST, "/assignments/**").hasAnyRole("TEACHER", "COORDINATOR", "ADMIN")
                .requestMatchers(HttpMethod.PUT, "/assignments/**").hasAnyRole("TEACHER", "COORDINATOR", "ADMIN")
                
                // Student endpoints
                .requestMatchers(HttpMethod.POST, "/assignments/*/submit").hasRole("STUDENT")
                .requestMatchers("/student/**").hasRole("STUDENT")
                
                // Parent endpoints
                .requestMatchers("/parent/**").hasRole("PARENT")
                
                // Secretary endpoints
                .requestMatchers("/secretary/**").hasRole("SECRETARY")
                
                // All other requests need authentication
                .anyRequest().authenticated()
            );

        http.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}