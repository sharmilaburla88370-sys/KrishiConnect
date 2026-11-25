package com.krishiconnect.api;

import java.util.*;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    private final AppUserRepository users;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    private static final Set<String> ROLES = Set.of("Farmer", "Buyer", "Transporter", "Admin");
    public AuthController(AppUserRepository users) { this.users = users; }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String,String> body) {
        String name = clean(body.get("name"));
        String email = clean(body.get("email")).toLowerCase(Locale.ROOT);
        String password = body.getOrDefault("password", "");
        String role = clean(body.get("role"));
        if (name.isBlank() || email.isBlank() || !email.contains("@") || password.length() < 6 || !ROLES.contains(role))
            return ResponseEntity.badRequest().body(Map.of("message", "Enter a name, valid email, password (at least 6 characters), and account type."));
        if (users.existsByEmailIgnoreCase(email)) return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", "An account with this email already exists. Please log in."));
        AppUser user = new AppUser(); user.setName(name); user.setEmail(email); user.setPasswordHash(encoder.encode(password)); user.setRole(role);
        return ResponseEntity.status(HttpStatus.CREATED).body(publicUser(users.save(user)));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String,String> body) {
        String email = clean(body.get("email")).toLowerCase(Locale.ROOT);
        String password = body.getOrDefault("password", "");
        Optional<AppUser> found = users.findByEmailIgnoreCase(email);
        if (found.isEmpty() || !encoder.matches(password, found.get().getPasswordHash()))
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Incorrect email or password."));
        return ResponseEntity.ok(publicUser(found.get()));
    }
    private Map<String,Object> publicUser(AppUser u) { return Map.of("id",u.getId(),"name",u.getName(),"email",u.getEmail(),"role",u.getRole()); }
    private String clean(String s) { return s == null ? "" : s.trim(); }
}
