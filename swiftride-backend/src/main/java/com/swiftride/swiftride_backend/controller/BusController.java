package com.swiftride.swiftride_backend.controller;

import org.springframework.web.bind.annotation.*;

import com.swiftride.swiftride_backend.Model.Bus;
import com.swiftride.swiftride_backend.service.BusService;

import java.util.List;

@RestController
@RequestMapping("/api/buses")
@CrossOrigin(origins = "http://localhost:3000")
public class BusController {

    private final BusService busService;

    public BusController(BusService busService) {
        this.busService = busService;
    }

    @GetMapping
    public List<Bus> searchBuses(

            @RequestParam(required = false) String from,

            @RequestParam(required = false) String to,

            @RequestParam(required = false) String date,

            @RequestParam(defaultValue = "1") int passengers

    ) {

        return busService.searchBuses(
                from,
                to,
                date,
                Math.max(1, passengers)
        );
    }
}
