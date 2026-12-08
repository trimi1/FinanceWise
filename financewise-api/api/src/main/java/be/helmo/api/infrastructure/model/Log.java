package be.helmo.api.infrastructure.model;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "UE25_26_LOG")
public class Log {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idLog;

    @Column
    private String action;

    @Column
    private LocalDateTime date;

    @ManyToOne
    @JoinColumn(name = "idUser", nullable = true, referencedColumnName = "idUser")
    private User user;

    @ManyToOne
    @JoinColumn(name = "idLevel", nullable = false, referencedColumnName = "idLevel")
    private Level level;

    protected Log() {
    }

    public Log(String action, User user, Level level, LocalDateTime date) {
        this.action = action;
        this.user = user;
        this.level = level;
        this.date = date;
    }

    public String getAction() {
        return action;
    }

    public User getUser() {
        return user;
    }

    public Level getLevel() {
        return level;
    }

    public LocalDateTime getDate() {
        return date;
    }
}
