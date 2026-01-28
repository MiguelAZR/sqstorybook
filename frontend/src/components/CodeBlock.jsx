import { useState } from "react";
import "./codeblock.css"; // estilos de abajo

export default function CodeBlock({ code = "", language = "jsx", title = "Example" }) {
    const [copied, setCopied] = useState(false);

    const onCopy = async () => {
        try {
            await navigator.clipboard.writeText(code);
        } catch {
            const ta = document.createElement("textarea");
            ta.value = code;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="cb-card">
            <div className="cb-header">
                <span className="cb-title">{title}</span>
                <button className="cb-copy" onClick={onCopy}>{copied ? "¡Copiado!" : "Copiar"}</button>
            </div>
            <pre className="cb-pre"><code className={`language-${language}`}>{code}</code></pre>
        </div>
    );
}
