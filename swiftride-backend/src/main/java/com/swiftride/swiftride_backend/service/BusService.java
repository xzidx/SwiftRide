package com.swiftride.swiftride_backend.service;
import org.springframework.stereotype.Service;

import com.swiftride.swiftride_backend.Model.Bus;

import java.util.List;

@Service
public class BusService {

    private final List<Bus> buses = List.of(

        new Bus(
                1L,
                "SwiftRide Platinum",
                "Luxury Coach",
                "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80",
                "06:30",
                "09:15",
                "2h 45m",
                39,
                "CHF",
                "Zurich",
                "Geneva",
                "2026-12-08",
                48,
                List.of("Wi-Fi", "Bluetooth", "Power", "Luggage")
        ),

        new Bus(
                2L,
                "SwiftRide Panorama",
                "Panorama Coach",
                "",
                "08:15",
                "11:00",
                "2h 45m",
                39,
                "CHF",
                "Zurich",
                "Geneva",
                "2026-12-08",
                47,
                List.of("Wi-Fi", "Bluetooth", "Power", "Luggage")
        ),

        new Bus(
                3L,
                "SwiftRide Executive",
                "Executive",
                "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=80",
                "09:45",
                "12:30",
                "2h 45m",
                39,
                "CHF",
                "Zurich",
                "Geneva",
                "2026-12-08",
                26,
                List.of("Wi-Fi", "Bluetooth", "Power", "Luggage")
        )

    );

    public List<Bus> searchBuses(
            String from,
            String to,
            String date,
            int passengers
    ) {

        return buses.stream()

                .filter(bus ->
                        from == null ||
                        bus.from().equalsIgnoreCase(from)
                )

                .filter(bus ->
                        to == null ||
                        bus.to().equalsIgnoreCase(to)
                )

                .filter(bus ->
                        date == null ||
                        bus.date().equals(date)
                )

                .filter(bus ->
                        bus.seatsAvailable() >= passengers
                )

                .toList();
    }
}
