package be.helmo.api.infrastructure.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "UE25_26_GOAL")
public class Goal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idGoal;

    @Column(length = 250, nullable = false)
    private String name;

    @Column(nullable = false)
    private double amount;

    private LocalDateTime deadline;

    @ManyToOne
    @JoinColumn(name = "idCurrency", nullable = false, referencedColumnName = "idCurrency")
    private Currency currency;

    @Column(length = 500)
    private String recommendation;

    @ManyToOne
    @JoinColumn(name = "idUser", nullable = false, referencedColumnName = "idUser")
    private User user;

    protected Goal() {
    }

    public Goal(String name, double amount, LocalDateTime deadline, Currency currency, String recommendation, User user) {
        this.name = name;
        this.amount = amount;
        this.deadline = deadline;
        this.currency = currency;
        this.recommendation = recommendation;
        this.user = user;
    }

    public String getName() {
        return name;
    }

    public void setName(String nom) {
        this.name = nom;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double montant) {
        this.amount = montant;
    }

    public LocalDateTime getDeadline() {
        return deadline;
    }

    public void setDeadline(LocalDateTime dateLimite) {
        this.deadline = dateLimite;
    }

    public Currency getCurrency() {
        return currency;
    }

    public void setCurrency(Currency currency) {
        this.currency = currency;
    }

    public String getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(String recommandation) {
        this.recommendation = recommandation;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public int getId() {
        return idGoal;
    }
}
