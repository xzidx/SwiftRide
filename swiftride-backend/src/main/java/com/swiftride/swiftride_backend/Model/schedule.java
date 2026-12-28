package com.swiftride.swiftride_backend.Model;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "schedule")
public class schedule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate travelDate;
    private LocalDate departureTime;
    private LocalDate arrivalTime;

    private BigDecimal price;

    private String status;

    @ManyToOne
    @JoinColumn(name = "bus_id")
    private Bus bus;

    @ManyToOne
    @JoinColumn(name = "route_id")
    private Route route;

    // Getters and Setters
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate gettravelDate() {
        return travelDate;
    }
    public void settravelDate( LocalDate travelDate ){
        this.travelDate = travelDate;
    }

    public LocalDate getdepartureTime(){
        return departureTime;
    }
    public void setdepartureTime( LocalDate departureTime){
        this.departureTime = departureTime;
    }

    public LocalDate getarriveTime(){
        return arrivalTime;
    }
    public void setarriveTime( LocalDate arrivetTime) {
        this.arrivalTime = arrivetTime;
    }

    public BigDecimal getPrice(){
        return price;
    }
    public void setPrice( BigDecimal price){
        this.price = price;
    }

    public String getStatus(){
        return status;
    }
    public void setStatus( String status){
        this.status = status;
    }

    public Bus getBus(){
        return bus;
    }
    public void getBus( Bus bus){
        this.bus = bus;
    }

    public Route getRoute(){
        return route;
    }
    public void setRoute( Route route){
        this.route = route;
    }
}