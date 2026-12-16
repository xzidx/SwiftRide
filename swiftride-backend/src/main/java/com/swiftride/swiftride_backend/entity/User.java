package com.swiftride.swiftride_backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "users")
@Data

public class User {
        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        @Column(name = "user_id")
        private Long userId;    

        @Column(name = "full_name", nullable = false)
        private String fullName;
        
        @Column( name = "email", nullable = false, unique = true)
        private String email;

        @Column(name = "password", nullable = false)
        private String password;

        @Column(name = "phone", nullable = false )
        private String phone;

        @Column (name = "role", nullable = false)
        private String role;
}
