package be.helmo.api.infrastructure.model;

import jakarta.persistence.*;

@Entity
@Table(name = "UE25_26_QUIZZ_ANSWER")
public class QuizzAnswer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int idQuizzAnswer;

    @Column(length = 250, nullable = false)
    private String sentence;

    @Column
    private boolean isCorrect;

    @ManyToOne
    @JoinColumn(name = "idRessourceQuizz", nullable = false, referencedColumnName = "idRessourceQuizz")
    private RessourceQuizz ressourceQuizz;

    protected QuizzAnswer() {
    }

    public QuizzAnswer(String sentence, boolean isCorrect) {
        this.sentence = sentence;
        this.isCorrect = isCorrect;
    }

    public String getSentence() {
        return this.sentence;
    }

    public boolean getIsCorrect() {
        return this.isCorrect;
    }
}
