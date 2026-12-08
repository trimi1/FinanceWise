import Header from "../component/header";
import Aside from "../component/aside";
import Quizz from "../component/quizz";
import { CopyRight } from "../component/copyRight";

function QuizzPage() {
    return (<>
        <Header />
        <main>
            <Aside />
            <Quizz />
        </main>
        <CopyRight />
    </>
    );
}

export default QuizzPage;