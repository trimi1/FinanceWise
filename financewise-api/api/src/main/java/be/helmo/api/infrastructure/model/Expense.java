package be.helmo.api.infrastructure.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "UE25_26_EXPENSE")
public class Expense {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idExpense;

    @Column(length = 100, nullable = false)
    private String name;

    @Column(nullable = false)
    private double amount;

    @ManyToOne
    @JoinColumn(name = "idCurrency", nullable = false, referencedColumnName = "idCurrency")
    private Currency currency;

    private LocalDateTime date;

    @ManyToOne
    @JoinColumn(name = "idCategory", referencedColumnName = "idCategory", nullable = true)
    private Category category;

    @ManyToOne
    @JoinColumn(name = "idGoal", referencedColumnName = "idGoal", nullable = true)
    private Goal goal;

    @ManyToOne
    @JoinColumn(name = "idUser", nullable = false, referencedColumnName = "idUser")
    private User user;

    protected Expense() {
    }

    public Expense(String name, double amount, Currency currency, LocalDateTime date, Category category, Goal goal, User user) {
        this.name = name;
        this.amount = amount;
        this.currency = currency;
        this.date = date;
        this.category = category;
        this.goal = goal;
        this.user = user;
    }

    public String getName() {
        return name;
    }

    public void setName(String nom) {
        this.name = nom;
    }

    public double getAmount() {
        return this.amount;
    }

    public void setAmount(double montant) {
        this.amount = montant;
    }

    public Currency getCurrency() {
        return currency;
    }

    public void setCurrency(Currency currency) {
        this.currency = currency;
    }

    public LocalDateTime getDate() {
        return date;
    }

    public void setDate(LocalDateTime date) {
        this.date = date;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category categorie) {
        this.category = categorie;
    }

    public Goal getGoal() {
        return goal;
    }

    public void setGoal(Goal goal) {
        this.goal = goal;
    }

    public int getId() {
        return idExpense;
    }

    public User getUser() {
        return user;
    }
}
