package com.swiftride.swiftride_backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table (name = "booking")
@Data

public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    
}
