import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import {sendMessage} from "../store/chatbotStore.js";
import { useObservableState } from "../store/observableStore.jsx";

function Chatbot() {
    const [viewChatbot, setViewChatbot] = useState([
        { message: "Bonjour ! Je suis votre conseiller financier. N'hésitez pas à me poser vos questions ! 😁", sender: "bot" }
    ]);
    const [isPending, setIsPending] = useState(false); // To display loading icon
    const [userMessage, setUserMessage] = useState(""); // To store user input (and wipe it after sending)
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

    function handleInputMessage() {
        if (!userMessage) return;
        setIsPending(true);
        setViewChatbot(prevMessages => [...prevMessages, { message: userMessage, sender: "user" }]);// user message
        setUserMessage("");

        sendMessage(userMessage)
            .then(response => {
                if (!response.ok) {
                    if (response.status === 403) {
                        return <p style={{ color: '#d40000' }}>403 error: Something went wrong. Please try again later or contact support.</p>;
                    }
                    throw new Error('Erreur HTTP POST : ' + response.status + ' Message : ' + response.message);
                }
                return response.text();
            })
            .then(botMessage => {
                setViewChatbot(prevMessages => [...prevMessages, { message: botMessage, sender: "bot" }]);// bot message
                setIsPending(false);
            })
            .catch((error) => {
                console.error('Error:', error);
                setIsPending(false);
            });
    }

    /**
     * This function is used to display the right message in the chatbot (user or bot)
     * @returns a html block with the right message (user or bot)
     */
    function handleHtmlChatMessage() {
        return viewChatbot.map((line, index) => (
            <div key={index} className={`flexRow borderBlack margin-2 rounded2vh is-justify-content-space-between is-align-items-center marginL1 marginR1`}>
                {line.sender === "bot" ? (
                    <div className={`rounded2vh`} style={{ display: 'flex', flexDirection: 'row', backgroundColor: 'rgb(219,226,240)', width: '100%' }}>
                        <i className='bx bx-message-detail text-black padding-0-5EM' ></i>
                        <div className="marginR1 text-size-1-5 width80">
                            <ReactMarkdown>{line.message}</ReactMarkdown>
                        </div>
                    </div>
                ) : (
                    <>
                        <p className="marginL1 text-size-1-5">{line.message}</p>
                        <i className='bx bx-user-circle user-chat-i'></i>
                        
                    </>
                )}
            </div>
        ));
    }

    return (
        <section className={`text-style-arial-helvetica-sans-serif ${isSectionHidden ? "" : "responsive-hidden"}`}>
            <h1 className="marginT2 marginL5">Conseiller financier</h1>
            <div className="borderBlack scroll width85 height-70 marginT2 marginL5 marginR5 rounded2vh">
                {handleHtmlChatMessage()}
            </div>

            <div className="flexRow is-align-items-center border-top-black width85 marginL5 marginR5 inputButton">
                {isPending && <i className='bx bx-loader-circle text-black'></i>}
                <input
                    type="text"
                    id="id-input-advice"
                    className="margin-2 darkinput"
                    placeholder="Posez votre question ici..."
                    disabled={isPending}
                    value={userMessage}
                    onChange={(e) => setUserMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleInputMessage()}
                />
                <i className='bx bx-send bx-rotate-270 text-black font-size-6vh marginL1' onClick={handleInputMessage}></i>
            </div>
            <p className="text-center marginL5 marginR5 marginB0 color-light-grey"><b>Prenez en compte que ce conseiller financier est un chatbot et ne remplace pas un conseiller financier professionnel.</b></p>
        </section>
    );
}

export default Chatbot;