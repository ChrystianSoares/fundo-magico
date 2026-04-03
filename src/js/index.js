document.addEventListener('DOMContentLoaded', function () {

    function setLoading(isLoading) {
        const buttomSpan = document.querySelector(".btn-magic span");
        if (!buttomSpan) return;

        buttomSpan.innerHTML = isLoading
            ? "Gerando Background ..."
            : "Gerar Background Mágico";
    }

    function applyGeneratedPreview(html, css) {
        const preview = document.getElementById("preview-section");

        preview.style.display = "block";
        preview.innerHTML = html;

        const previousStyle = document.getElementById("dynamic-style");
        if (previousStyle) previousStyle.remove();

        if (css) {
            const styleElement = document.createElement("style");
            styleElement.id = "dynamic-style";
            styleElement.textContent = css;
            document.head.appendChild(styleElement);
        }
    }

    const form = document.querySelector(".form-group");
    const textarea = document.getElementById("description");

    if (!form) return;

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const description = textarea.value.trim();
        if (!description) return;

        setLoading(true);

        try {
            const response = await fetch("https://hagnarafonso.app.n8n.cloud/webhook/589aead1-2870-4b9b-bdb9-e16428bfccad", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ description })
            });

            if (!response.ok) {
                throw new Error("Erro na requisição");
            }

            const data = await response.json();

            const htmlcode = document.getElementById("html-code");
            const csscode = document.getElementById("css-code");

            htmlcode.textContent = data.html || "";
            csscode.textContent = data.css || "";

            applyGeneratedPreview(data.html, data.css);

        } catch (error) {
            console.log("Erro ao gerar background:", error);

            document.getElementById("html-code").textContent =
                "Não consegui gerar o HTML. Tente novamente.";

            document.getElementById("css-code").textContent =
                "Não consegui gerar o CSS. Tente novamente.";

            document.getElementById("preview-section").innerHTML = "";
        } finally {
            setLoading(false);
        }
    });
});