import Header from "../component/header.jsx";
import Aside from "../component/aside.jsx";
import Categories from "../component/categories.jsx";
import { CopyRight } from "../component/copyRight.jsx";

function CategoriesPage() {
    return (<>
        <Header />
        <main>
            <Aside />
            <Categories />
        </main>
        <CopyRight />
    </>);
}

export { CategoriesPage };