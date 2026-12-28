package com.swiftride.swiftride_backend.Model;

import org.springframework.scheduling.annotation.Scheduled;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "routes")
public class Route {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String departure;
    private String destination;

    private Double distance;

    @OneToMany
    @JoinColumn ( name = "schedule_id")
    private Scheduled schedule;
    
    // Getters and Setters
    public Long getId(){
        return id;
    }
    public void setId( Long id) {
        this.id = id;
    }

    public String getDeparture(){
        return departure;
    }
    public void setDeparture( String departure){
        this.departure = departure;
    }

    public String getdestination(){
        return destination;
    }
    public void setdestination( String destination){
        this.destination = destination;
    }

    public Double getdistance(){
        return distance;
    }
    public void setdistance( Double distance){
        this.distance = distance;
    }

    public Schedule getSchedule(){
        return schedule;
    }
    public void setSchedule( Schedule schedule){
        this.schedule = schedule;
    }
}