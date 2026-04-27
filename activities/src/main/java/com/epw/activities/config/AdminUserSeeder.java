package com.epw.activities.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.epw.activities.entity.AppUser;
import com.epw.activities.entity.Role;
import com.epw.activities.repository.AppUserRepository;

@Component
public class AdminUserSeeder implements CommandLineRunner {

    private final AppUserRepository userRepo;
    private final PasswordEncoder encoder;

    public AdminUserSeeder(AppUserRepository userRepo, PasswordEncoder encoder) {
        this.userRepo = userRepo;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        AppUser admin = userRepo.findByUsername("admin").orElseGet(AppUser::new);
        admin.setUsername("admin");

        if (!encoder.matches("admin123", admin.getPassword() == null ? "" : admin.getPassword())) {
            admin.setPassword(encoder.encode("admin123"));
        }

        admin.setRole(Role.ADMIN);
        userRepo.save(admin);
    }
}
