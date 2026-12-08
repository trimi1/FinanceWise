import React, {useEffect, useState} from "react";
import {getLogsPaginated, getUserLogs} from "../store/logStore.js";
import LogDTO from "../dto/logDTO.js";
import { useObservableState } from "../store/observableStore.jsx";

function Logs() {
    const [logs, setLogs] = useState([]);
    const [filter, setFilter] = useState("TOUS");
    const [page, setPage] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState("")
    const [error, setError] = useState("")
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

    // Cette méthode permet de prendre en compte les changements effectués dans nos composants.
    useEffect(() => {
        if (page) { /* Synchronization */ }
    }, [page]);

    useEffect(() => {
        getLogsPaginated(page, 30)
            .then(response => {
                let newLogs = response.content.map((log) =>
                    log.user === null
                        ? new LogDTO({ date: log.date, action: log.action, level: log.level })
                        : new LogDTO(log)
                );
                setLogs(newLogs)
                setIsLoading(false);
            })
    }, []);

    function loadMoreLogs() {
        setIsLoading(true);
        const nextPage = page + 1;
        setPage(nextPage);
        setError("")
        if(user === "") {
            getLogsPaginated(nextPage, 30)
                .then(response => {
                    let newLogs = response.content.map((log) =>
                        log.user === null
                            ? new LogDTO({ date: log.date, action: log.action, level: log.level })
                            : new LogDTO(log)
                    );
                    setLogs(prevLogs => [...prevLogs, ...newLogs]);
                    setIsLoading(false);
                })
        } else {
            getUserLogs(nextPage, 30, user)
                .then(reponse => {
                    let newLogs = reponse.content.map(log => new LogDTO(log))
                    setLogs(prevLogs => [...prevLogs, ...newLogs]);
                    setIsLoading(false)
                })
                .catch(error => setError(error.message))
        }
    }

    function filterLogUser() {
        setIsLoading(true)
        setPage(0)
        setError("")
        if(user === "") {
            getLogsPaginated(0, 30)
                .then(response => {
                    let newLogs = response.content.map((log) =>
                        log.user === null
                            ? new LogDTO({ date: log.date, action: log.action, level: log.level })
                            : new LogDTO(log)
                    );
                    setLogs(newLogs)
                    setIsLoading(false);
                })
        } else {
            getUserLogs(0, 30, user)
                .then(reponse => {
                    let newLogs = reponse.content.map(log => new LogDTO(log))
                    setLogs(newLogs)
                    setIsLoading(false)
                })
                .catch(error => {
                    setError(error.message)
                    setIsLoading(false)
                })
        }
    }




    const filteredLogs = filter === "TOUS" ? logs : logs.filter(l => l.level === filter)

    function printLog() {
        return filteredLogs.map((log, index) => (
            <div
                key={index}
                className="flexRow rounded2vh is-justify-content-space-between is-align-items-center marginL1 marginR1"
            >
                <div
                    className="rounded2vh"
                    style={{
                        display: "flex",
                        flexDirection: "row",
                        backgroundColor: "white",
                        width: "100%",
                    }}
                >
                    <div
                        className="marginR1 width80"
                        style={{
                            color: log.level === "ERROR" || log.level === "WARN" ? "red" : "black",
                        }}
                    >
                        {log.format()}
                    </div>
                </div>
            </div>
        ));
    }

    return (
        <section className={`${isSectionHidden ? "" : "responsive-hidden"}`}>
            <article className="box-parameter bg-blue-heavy">
                <div className="box-navigation-parameter">
                    <h2 className={`text-end marginR1`}>Logs</h2>
                    <i className='bx bx-info-square'></i>
                </div>
                <label htmlFor="filter">Filtrer par type :
                    <select id="filter" value={filter} disabled={isLoading} onChange={(e) => {
                        setFilter(e.target.value);
                    }}
                    className={`selector ${isLoading ? "no-interaction" : ""}`}>
                        <option value="TOUS">Tous</option>
                        <option value="TRACE">TRACE</option>
                        <option value="INFO">INFO</option>
                        <option value="WARN">WARN</option>
                        <option value="ERROR">ERROR</option>
                    </select>
                </label>
                <div>
                    <label>Rechercher une personne : 
                        <div className="is-flex is-flex-direction-row container-reaserch">
                            <input type="text" placeholder="Email" onChange={(e) => setUser(e.target.value)}/>
                            <button onClick={filterLogUser} disabled={isLoading} className={`research-button ${isLoading ? "no-interaction" : ""}`}>
                                Rechercher
                                <i className='bx bx-search-alt-2'></i>
                            </button>
                        </div>
                    </label>
                </div>
                {error !== "" && <p className="error-message">{error}</p>}
                <button onClick={filterLogUser} disabled={isLoading}  className={`research-button ${isLoading ? "no-interaction" : ""}`}>
                    Refresh
                    <i className='bx bx-refresh'></i>
                </button>
            </article>
            <div
                className="box-logs borderBlack scroll rounded2vh"
                style={{overflowY: "scroll"}}
            >
                {printLog()}
                <button
                    onClick={loadMoreLogs}
                    disabled={isLoading}

                >
                    {isLoading ? "Chargement..." : "Générer les 30 logs suivantes"}
                </button>
            </div>
        </section>
    );
}

export default Logs;
