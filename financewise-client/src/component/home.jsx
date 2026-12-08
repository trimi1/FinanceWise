import React, { useEffect, useState } from 'react';
import {getUser, getUserStat} from "../store/userStore.js";
import HomeBlock from "./homeBlock.jsx";
import {getAllCurrency} from "../store/currencyStore.js";
import StatDTO from "../dto/statDTO.js";
import { useObservableState } from "../store/observableStore.jsx";

function Home() {
    const [fullname, setFullname] = useState("");
    const [currency, setCurrency] = useState([]);
    const [selectedCurrency, setSelectedCurrency] = useState("Euro");
    const [stat, setStat] = useState(new StatDTO());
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
        getUser(localStorage.getItem("IDUSER"))
            .then(data => {
                setFullname(data.firstName);
            })
            .catch(error => {
                console.log(error.message);
            });
    }, []);

    useEffect(() => {
        getAllCurrency()
        .then(array => setCurrency(array));

        getUserStat(localStorage.getItem("IDUSER"), selectedCurrency)
        .then(array => {
            setStat(new StatDTO(array))
        });   

    }, []);

    function handleChangeCurrency(value) {
        setSelectedCurrency(value)
        getUserStat(localStorage.getItem("IDUSER"), value)
            .then(array => {
                setStat(new StatDTO(array))
            })
    }

    return (
        <section className={`${isSectionHidden ? "" : "responsive-hidden"}`}>
            <article className="box-parameter bg-blue-heavy">
                <div className="box-navigation-parameter">
                    <h2 className="marginL5">Bienvenue {fullname},</h2>
                </div>
                <label htmlFor="currencySelect">Filtrer par devise :
                    <select id="currencySelect" value={selectedCurrency}
                            onChange={(e) => handleChangeCurrency(e.target.value)} className={"selector"}>
                        {currency.map(curr => (
                            <option key={curr.name} value={curr.name}>{curr.name}</option>
                        ))}
                    </select>
                </label>
            </article>
            <div id="container-grid-2E-2L">
                <HomeBlock
                    content={
                        <>
                            <h3>- Vous avez fait {stat.depenseCount} dépense(s) en {selectedCurrency}</h3>
                            {stat.depenseCount > 0 && (
                                <h3>- Vous avez dépensé {stat.depenseAmount.toFixed(2)} {selectedCurrency}</h3>
                            )}
                        </>
                    }
                />
                <HomeBlock
                    content={
                        <>
                            <h3>- Vous avez réalisé {stat.investCount} investissements en {selectedCurrency}</h3>
                            {stat.investCount > 0 && (
                                <h3>
                                    - Vous avez investi {stat.investAmount.toFixed(2)} {selectedCurrency}, ce qui
                                    représente {((stat.investAmount / stat.depenseAmount) * 100).toFixed(2)}% de vos dépenses
                                </h3>
                            )}
                        </>
                    }
                />
                <HomeBlock
                    content={
                        stat.ecoCount > 0 ? (
                            <h3>
                                - Vous avez économisé {stat.ecoAmount.toFixed(2)} {selectedCurrency}, ce qui représente {((stat.ecoAmount / stat.depenseAmount) * 100).toFixed(2)}% de vos dépenses
                            </h3>
                        ) : (
                            <h3>- Vous n'avez pas économisé ce mois-ci</h3>
                        )
                    }
                />
                <HomeBlock
                    content={
                        stat.goalCount > 0 ? (
                            <>
                                <h3>- Vous avez associé {stat.goalCount} objectif(s) en {selectedCurrency} à vos dépense(s),
                                ce qui représente {stat.goalPourcent} {selectedCurrency}</h3>
                            </>
                        ) : (
                            <h3>Vous n'avez pas validé d'objectif ce mois-ci</h3>
                        )
                    }
                />
            </div>
        </section>
    );
}

export default Home;
