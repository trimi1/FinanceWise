package be.helmo.api.infrastructure.model;

import jakarta.persistence.*;

@Entity
@Table(name = "UE25_26_CURRENCY")
public class Currency {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idCurrency;

    @Column(length = 50, nullable = false, unique = true)
    private String name;

    protected Currency() {
    }

    public Currency(String name) {
        this.name = name;
    }

    public int getIdCurrency() {
        return this.idCurrency;
    }

    public String getName() {
        return this.name;
    }

    public void setName(String devise) {
        this.name = devise;
    }
}
