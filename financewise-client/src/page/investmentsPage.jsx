import React from 'react';
import Header from "../component/header.jsx";
import Aside from "../component/aside.jsx";
import Investments from "../component/investments.jsx";
import { CopyRight } from '../component/copyRight.jsx';

function InvestmentsPage() {
    return (<>
        <Header />
        <main>
            <Aside />
            <Investments />
        </main>
        <CopyRight />
    </>);
}

export { InvestmentsPage };