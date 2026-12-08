import Header from "../component/header.jsx";
import Aside from "../component/aside.jsx";
import React from "react";
import Logs from "../component/logs.jsx";
import { CopyRight } from "../component/copyRight.jsx";

function LogPage() {
    return (
        <>
            <Header />
            <main>
                <Aside />
                <Logs />
            </main>
            <CopyRight />
        </>
    );
}

export default LogPage