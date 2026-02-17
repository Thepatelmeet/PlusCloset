/**
 * Filename: CustomOAuth2UserService.java
 * Purpose: Custom OAuth2 user service for handling user authentication and registration
 * 
 * Author: Qinghua
 * Date: 2025-11-30
 * Version: 1.0
 */

package com.plusclosetdev.backend.Service;

import com.plusclosetdev.backend.Repository.RoleRepository;
import com.plusclosetdev.backend.Repository.UserRepository;
import com.plusclosetdev.backend.Model.User;
import com.plusclosetdev.backend.Model.Role;

import java.util.HashMap;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import jakarta.transaction.Transactional;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.DefaultOAuth2User;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

@Service
public class CustomOAuth2UserService extends DefaultOAuth2UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public CustomOAuth2UserService(UserRepository userRepository, RoleRepository roleRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;

    }

    @Override
    @Transactional
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
        OAuth2User oAuth2User = super.loadUser(userRequest);

        String email = oAuth2User.getAttribute("email");
        String givenName = oAuth2User.getAttribute("given_name");
        String familyName = oAuth2User.getAttribute("family_name");
        String fullName = oAuth2User.getAttribute("name");

        // Create user if not exists
        User user = userRepository.findByEmail(email).orElseGet(() -> {
            User newUser = new User();
            newUser.setEmail(email);
            String baseUsername = email.split("@")[0];
            String username = baseUsername;
            int counter = 1;
            while (userRepository.findByUsername(username).isPresent()) {
                username = baseUsername + counter++;
            }
            newUser.setUsername(username);
            newUser.setPassword(passwordEncoder.encode("OAUTH2_USER"));
            newUser.setFirstName(givenName != null ? givenName : (fullName != null ? fullName.split(" ")[0] : ""));
            newUser.setLastName(familyName != null ? familyName
                    : (fullName != null && fullName.contains(" ") ? fullName.split(" ")[1] : ""));
            newUser.setTelephone("555-555-5555");

            Role defaultRole = roleRepository.findByName("ROLE_RESELLER")
                    .orElseThrow(() -> new RuntimeException("ROLE_RESELLER not found"));
            newUser.getRoles().add(defaultRole);
            return userRepository.save(newUser);
        });

        // return OAuth2User with authorities
        Set<GrantedAuthority> authorities = user.getRoles().stream()
                .map(role -> new SimpleGrantedAuthority(role.getName()))
                .collect(Collectors.toSet());

        // return new DefaultOAuth2User(authorities, attributes, "email");
        Map<String, Object> attributes = new HashMap<>(oAuth2User.getAttributes());
        attributes.put("id", user.getId());
        attributes.put("username", user.getUsername());
        attributes.put("email", user.getEmail());
        attributes.put("firstName", user.getFirstName());
        attributes.put("lastName", user.getLastName());

        return new DefaultOAuth2User(

                authorities,
                attributes,
                "email" // key used as authentication.getName()
        );
    }
}
