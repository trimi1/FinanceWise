package be.helmo.api.infrastructure.model;

import jakarta.persistence.*;

@Entity
@Table(name = "UE25_26_LEVEL")
public class Level {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idLevel;

    @Column
    private String description;

    protected Level() {
    }

    public Level(String description) {
        this.description = description;
    }

    public int getIdLevel() {
        return idLevel;
    }

    public String getDescription() {
        return description;
    }

}
