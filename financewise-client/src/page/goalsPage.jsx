import Header from "../component/header.jsx";
import Aside from "../component/aside.jsx";
import Goals from "../component/goals.jsx";
import { CopyRight } from "../component/copyRight.jsx";

function GoalsPage() {
    return (<>
        <Header />
        <main>
            <Aside />
            <Goals />
        </main>
        <CopyRight />
    </>);
}

export { GoalsPage };