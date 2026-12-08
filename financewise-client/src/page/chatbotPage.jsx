import React from 'react';
import Header from "../component/header.jsx";
import Aside from "../component/aside.jsx";
import Chatbot from "../component/chatbot.jsx";
import { CopyRight } from '../component/copyRight.jsx';

function ChatbotPage() {
    return (<>
        <Header />
        <main>
            <Aside />
            <Chatbot />
        </main>
        <CopyRight />
    </>);
}

export { ChatbotPage };