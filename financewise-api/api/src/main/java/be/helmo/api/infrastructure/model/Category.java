package be.helmo.api.infrastructure.model;

import jakarta.persistence.*;

@Entity
@Table(name = "UE25_26_CATEGORY")
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idCategory;

    @Column(length = 50, nullable = false)
    private String name;

    @Column(nullable = false)
    private Double maximumAmount;

    @ManyToOne
    @JoinColumn(name = "idCurrency", nullable = false, referencedColumnName = "idCurrency")
    private Currency currency;

    @ManyToOne
    @JoinColumn(name = "idUser", nullable = false, referencedColumnName = "idUser")
    private User user;

    protected Category() {
    }

    public Category(String name, Double montantMax, Currency currency, User user) {
        this.name = name;
        this.maximumAmount = montantMax;
        this.currency = currency;
        this.user = user;
    }

    public String getName() {
        return name;
    }

    public void setName(String categorie) {
        this.name = categorie;
    }

    public Double getMaximumAmount() {
        return maximumAmount;
    }

    public void setMaximumAmount(double montantMax) {
        this.maximumAmount = montantMax;
    }

    public Currency getCurrency() {
        return currency;
    }

    public void setCurrency(Currency currency) {
        this.currency = currency;
    }

    public User getUser() {
        return this.user;
    }

    public int getId() {
        return this.idCategory;
    }
}
