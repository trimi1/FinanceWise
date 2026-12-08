import Header from "../component/header.jsx";
import Home from "../component/home.jsx";
import Aside from "../component/aside.jsx";
import { CopyRight } from "../component/copyRight.jsx";

function HomePage() {
    return (<>
        <Header />
        <main>
            <Aside />
            <Home />
        </main>
        <CopyRight />
    </>);
}

export { HomePage };