import React from 'react';
import Header from "../component/header.jsx";
import Aside from "../component/aside.jsx";
import Expenses from '../component/expense.jsx';
import { CopyRight } from '../component/copyRight.jsx';

function DepensesPage() {
    return (<>
        <Header />
        <main>
            <Aside />
            <Expenses />
        </main>
        <CopyRight />
    </>);
}

export { DepensesPage };