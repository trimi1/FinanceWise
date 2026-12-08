import { useEffect, useState } from "react";
import { getAllQuizz, getQuizzById, getBestScoresOfUser, saveResult } from "../store/quizzStore";
import quizzDTO from "../dto/quizzDTO";
import AnswerDTO from "../dto/answerDTO";
import { useObservableState } from "../store/observableStore.jsx";

function Quizz () {
    const [allQuizz, setAllQuizz] = useState(new Map());
    const [highestScoresByQuiz, setHighestScoresByQuiz] = useState([])
    const [isTryMode, setTryMode] = useState(false);
    const [isShowResult, setChowResult] = useState(false); 
    const [currentQuizz, setCurrentQuizz] = useState(new quizzDTO({}));
    const [answersUser, setAnswersUsers] = useState(new Map()); 
    const [sentenceMap, setSentenceMap] = useState(new Map());
    const [isSectionHidden, setSectionHidden] = useState(false);
    
    let isHidden = useObservableState((state) => state.isSectionHidden);
    useEffect(() =>
    {
        if(isHidden === true) {
            setSectionHidden(true);
        }

        if(isHidden === false) {
            setSectionHidden(false);
        }
    });

    useEffect(() => {
        if(allQuizz) {/* Synchro */}
        if(currentQuizz) {/* Synchro */}
        if(answersUser) {/* Synchro */}
        if(highestScoresByQuiz) {/* Synchro */}
        if(sentenceMap) {/* Synchro */}
    }, [allQuizz, currentQuizz, answersUser, highestScoresByQuiz, sentenceMap]);

    useEffect(() => {
        getAllQuizz().then(response => setAllQuizz(response));
        getBestScoresOfUser().then(response => setHighestScoresByQuiz(response));
    }, []);

    useEffect(() => {
        const updatedSentenceMap = new Map(); 
        Object.entries(allQuizz).map(([key, quizz]) => {
            let result = highestScoresByQuiz.find(h => h.idQuizz == key);
            let sentence = result === undefined
                ? "Vous n'avez pas encore passé ce questionnaire."
                : `Votre meilleur score est de ${result.score} / ${quizz.maxScore}`;
            updatedSentenceMap.set(key, <h3>{sentence}</h3>);
        });

        setSentenceMap(updatedSentenceMap);
    }, [allQuizz, highestScoresByQuiz]);


    function handleTryMode(id) {
        setTryMode(!isTryMode);
        getQuizzById(id).then(response => {
            let quizz = new quizzDTO(response)
            setCurrentQuizz(quizz)
        });
    }

    function handleClickByKeybord(e, id) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleTryMode(id)
        }
    }

    function exclusif(i, answers, id) {
        let answerSelected;
        answers.forEach((a, index) => {
            let checkbox = document.getElementById(`Q${i}-answer-${index}`);
            checkbox.id !== id ? checkbox.checked = false : answerSelected = a;
        });

        let result = answersUser;
        if(result.has(i)) {
            result.get(i).id === id ? result.delete(i) : result.set(i, new AnswerDTO({id: id, answer: answerSelected.answer, isCorrect: answerSelected.isCorrect}));
        } else {
            result.set(i, new AnswerDTO({id: id, answer: answerSelected.answer, isCorrect: answerSelected.isCorrect}));
        }

        setAnswersUsers(result);
    }

    function handleShowResult() {
        setChowResult(true);
        setTryMode(false);
        let id = currentQuizz.id;
        let score = Array.from(answersUser.values()).filter(answer => answer.isCorrect).length;
        saveResult(id, score).then(response => setHighestScoresByQuiz(response))
    }

    function reset() {
        setChowResult(false);
        setTryMode(false);
        setAnswersUsers(new Map());
    }

    function shuffleAnswers(answers) {
        return answers.sort(() => Math.random() - 0.5);
    }

    return (
        <section className={`${isSectionHidden ? "" : "responsive-hidden"}`}>
            {!isTryMode && !isShowResult && (
                <>
                    <article className="box-parameter bg-blue-heavy">
                        <div className="box-navigation-parameter">
                            <h2 className={`text-end marginR1`}>Nos questionnaires</h2>
                            <i className='bx bx-joystick'></i>
                        </div>
                    </article>
                    <div id="container-grid-2E-2L"> {
                        Object.entries(allQuizz).map(([id, quizz]) => (
                            <article key={id} className="bg-blue-heavy box text-White" onClick={()=> handleTryMode(id)} onKeyDown={(e) => {handleClickByKeybord(e, id)}} tabIndex="0">
                                <h2>{quizz.title}</h2>
                                {sentenceMap.get(id)}
                            </article>
                        )) 
                    } </div>           
                </>
            )}
            {isTryMode && !isShowResult && (
                <>
                    <article className="box-parameter bg-blue-heavy">
                        <div className="box-navigation-parameter">
                            <h2 className={`text-end marginR1`}>{currentQuizz.title}</h2>
                            <i className='bx bxl-sketch'></i>
                        </div>
                    </article>
                    <div className="box-quizz-return-validate">
                        <button className="validate-box" tabIndex="0" onClick={() => {reset()}}>
                            <h2>Revenir au menu</h2>
                            <i className='bx bx-undo text-black'></i>
                        </button>
                        <button className="validate-box" tabIndex="0" onClick={() => {handleShowResult()}}>
                            <h2>Valider mes réponses </h2>
                            <i className='bx bx-badge-check text-green'></i>
                        </button>
                    </div>
                    <div id="container-grid-2E-2L"> {
                        currentQuizz.resources.map((q, i) => (
                            <article key={q.question} className="box"> 
                                <h2>{q.question}</h2>
                                {shuffleAnswers(q.answers).map((a, index) => (
                                    <label key={index} className="box-questions">
                                        <input type="checkbox" id={`Q${i}-answer-${index}`} onClick={() => exclusif(i, q.answers, `Q${i}-answer-${index}`)}/>
                                        <span>{a.answer}</span>
                                    </label>
                                ))}
                            </article>
                        ))
                    } </div>
                </>
            )}
            {!isTryMode && isShowResult && 
              <div className="box-result-action">
                    <div className="box-result">
                        <h2>Voici vos résultat</h2>
                        <h3>{`Vous avez répondu juste à ${Array.from(answersUser.values()).filter(answer => answer.isCorrect).length} questions`}</h3>
                        <h3>{`Votre score est de ${Array.from(answersUser.values()).filter(answer => answer.isCorrect).length}
                        / ${currentQuizz.resources.length}`}
                        </h3>
                    </div>
                    <button className="validate-box" tabIndex="0" onClick={() => {reset()}}>
                        <h2>Essayer un autre questionnaire</h2>
                        <i className='bx bx-badge-check text-green'></i>
                    </button>
                </div>
            } 
        </section>
    )
}

export default Quizz;