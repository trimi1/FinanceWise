export const CopyRight = ({style}) => {
    let styleCSS = "";
    if(style !== null && style !== undefined) {
        styleCSS = styleCSS + style;
    }

    return (
    <footer className={styleCSS}>
        <h2>© 2024-2025 StudentFinancialWise (Projet scolaire). Tous droits réservés.</h2>
    </footer>
    )
}