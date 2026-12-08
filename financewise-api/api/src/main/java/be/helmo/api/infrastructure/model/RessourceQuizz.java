package be.helmo.api.infrastructure.model;

import jakarta.persistence.*;

import java.util.List;

@Entity
@Table(name = "UE25_26_RESSOURCEQUIZZ")
public class RessourceQuizz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idRessourceQuizz;

    @Column(length = 250, nullable = false, unique = true)
    private String question;

    @OneToMany(mappedBy = "ressourceQuizz")
    private List<QuizzAnswer> answers;

    @ManyToOne
    @JoinColumn(name = "idQuizz", nullable = false, referencedColumnName = "idQuizz")
    private Quizz quizz;

    protected RessourceQuizz() {
    }

    public RessourceQuizz(String question, List<QuizzAnswer> answers, Quizz quizz) {
        this.question = question;
        this.answers = answers;
        this.quizz = quizz;
    }

    public String getQuestion() {
        return this.question;
    }

    public List<QuizzAnswer> getAnswers() {
        return this.answers;
    }

    public Quizz getQuizz() {
        return quizz;
    }
}
