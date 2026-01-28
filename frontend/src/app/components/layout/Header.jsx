export default function Header({ onToggleDrawer, collapsed, setCollapsed }) {
    // URL de Storybook: usa .env si existe; si no, abre docs por defecto
    const STORYBOOK_URL =
        import.meta?.env?.VITE_STORYBOOK_URL ||
        "http://localhost:6006/?path=/docs/configure-your-project--docs";

    return (
        <header className="header">
            {/* móvil: hamburguesa (se oculta en desktop por CSS) */}
            <button
                className="iconbtn hamburger"
                aria-label="Abrir menú"
                onClick={onToggleDrawer}
            >
                ☰
            </button>

            {/* marca */}
            <div className="brand" aria-label="SQ Storybook">
                <span>SQ Storybook</span>
            </div>

            <div className="hsp" />

            {/* enlaces rápidos (React / Storybook) */}
            <nav className="quicklinks" aria-label="Enlaces rápidos">

                <a
                    className="ql"
                    href={STORYBOOK_URL}
                    target="_blank"
                    rel="noreferrer"
                    title="Abrir Storybook"
                >
                    <span className="ql-ic">📚</span>
                    <span className="ql-lbl">Storybook</span>
                </a>
            </nav>

            {/* desktop: colapsar */}
            <button
                className="iconbtn"
                aria-label={collapsed ? "Expandir menú" : "Colapsar menú"}
                onClick={() => setCollapsed((v) => !v)}
                title={collapsed ? "Expandir" : "Colapsar"}
            >
                {collapsed ? "⮞" : "⮜"}
            </button>
        </header>
    );
}
