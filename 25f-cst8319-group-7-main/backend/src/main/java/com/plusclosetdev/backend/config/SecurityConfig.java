/**
 * Filename: SecurityConfig.java
 * Purpose: Configures security settings including authentication, authorization, CORS, and OAuth2 login.
 * 
 * Author: Minh, Qinghua, Wenjuan, Jeff
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.config;

import com.plusclosetdev.backend.Service.CustomUserDetailsService;
import com.plusclosetdev.backend.Service.CustomOAuth2UserService;
//import com.plusclosetdev.backend.config.PasswordEncoder;

import org.springframework.boot.web.servlet.ServletContextInitializer;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserRequest;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserService;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.oidc.user.DefaultOidcUser;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
public class SecurityConfig {

    private final CustomUserDetailsService userDetailsService;
    private final CustomOAuth2UserService oAuth2UserService;
    private final OAuth2LoginSuccessHandler oAuth2SuccessHandler;
    private final PasswordEncoder passwordEncoder;
    private final String frontendUrl;
    private final List<String> allowedOrigins;

    public SecurityConfig(CustomUserDetailsService userDetailsService,
            CustomOAuth2UserService oAuth2UserService,
            OAuth2LoginSuccessHandler oAuth2SuccessHandler,
            PasswordEncoder passwordEncoder,
            @Value("${app.frontend.url:http://localhost:5173}") String frontendUrl,
            @Value("${app.cors.allowed-origins:http://localhost:5173,http://localhost:5174,http://localhost:5175,http://localhost:5176,http://localhost:5177,http://localhost:5178,http://localhost:5179,http://localhost:5180,http://127.0.0.1:5173,http://127.0.0.1:5174,http://127.0.0.1:5175,http://127.0.0.1:5176,http://127.0.0.1:5177,http://127.0.0.1:5178}") String allowedOriginsCsv) {
        this.userDetailsService = userDetailsService;
        this.oAuth2UserService = oAuth2UserService;
        this.oAuth2SuccessHandler = oAuth2SuccessHandler;
        this.passwordEncoder = passwordEncoder;
        this.frontendUrl = frontendUrl;
        this.allowedOrigins = Arrays.stream(allowedOriginsCsv.split(","))
                .map(String::trim)
                .filter(origin -> !origin.isBlank())
                .toList();
    }

    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(userDetailsService);
        provider.setPasswordEncoder(this.passwordEncoder);
        return provider;
    }

    // ---------------- AuthenticationManager ----------------
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    // ---------------- Security Filter Chain ----------------
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                // Disable CSRF (if using REST APIs)
                .csrf(csrf -> csrf.disable())

                // Enable CORS
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                .authorizeHttpRequests(auth -> auth

                        // Public endpoints - no authentication required
                        .requestMatchers("/api/register", "/api/login", "/api/logout", "/oauth2/**", "/login/**")
                        .permitAll()
                        .requestMatchers("/api/lookups/**").permitAll()
                        .requestMatchers("/api/listings", "/api/listings/**").permitAll()
                        .requestMatchers("/api/files/**").permitAll()
                        .requestMatchers("/api/verify-email", "/api/resend-verification").permitAll()
                        // Admin endpoints - require authentication
                        .requestMatchers("/api/admin/**").authenticated()
                        // All other endpoints - allow for development (change to authenticated() for production)
                        .anyRequest().permitAll())
                .httpBasic(httpBasic -> httpBasic
                        .realmName("PlusCloset")
                        .and())

                // .sessionManagement(session -> session
                // .sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED)
                // .maximumSessions(1)
                // .maxSessionsPreventsLogin(false))

                // Disable default form login and HTTP Basic
                .formLogin(form -> form.disable())
                .httpBasic(basic -> basic.disable())

                // Session management
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.ALWAYS))

                // Logout configuration

                .logout(logout -> logout
                        .logoutUrl("/api/logout")
                        .logoutSuccessHandler((req, res, auth) -> {
                            res.setStatus(200);
                            res.getWriter().write("{\"message\":\"Logged out successfully\"}");
                        })
                        .deleteCookies("JSESSIONID")
                        .invalidateHttpSession(true))

                .oauth2Login(oauth2 -> oauth2
                        .loginPage(frontendUrl + "/login")
                        .userInfoEndpoint(userInfo -> userInfo
                                .oidcUserService(customOidcUserService()) // 👈 our new OIDC service
                                .userService(oAuth2UserService)) // still handles non-OIDC providers
                        .successHandler(oAuth2SuccessHandler));

        return http.build();
    }

    // ---------------- CORS Configuration ----------------
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(allowedOrigins);
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Authorization", "Content-Type"));
        config.addAllowedHeader("*");
        config.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public OidcUserService customOidcUserService() {
        OidcUserService delegate = new OidcUserService();

        return new OidcUserService() {
            @Override
            public OidcUser loadUser(OidcUserRequest userRequest) throws OAuth2AuthenticationException {
                // Let the default loader get the OIDC user info from Google
                OidcUser oidcUser = delegate.loadUser(userRequest);

                // Use your existing service to register or update the user in DB
                OAuth2User oAuth2User = oAuth2UserService.loadUser(userRequest);

                // Build a principal that preserves your authorities
                return new DefaultOidcUser(
                        oAuth2User.getAuthorities(),
                        oidcUser.getIdToken(),
                        oidcUser.getUserInfo(),
                        "email" // use "email" as the key for name
                );
            }
        };
    }

}
