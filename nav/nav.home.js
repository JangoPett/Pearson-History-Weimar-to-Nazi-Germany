(function () {
    const HOME_URL = "https://sites.google.com/view/YOUR-SITE-NAME/home";

    const style = document.createElement("style");
    style.textContent = `
        .floating-home-btn {
            position: fixed; bottom: 20px; right: 20px; z-index: 9999;
            display: inline-flex; align-items: center; gap: 0.45rem;
            background: #181715; color: #FAF7F2; border: 2px solid #C88A2E;
            border-radius: 999px; padding: 0.6rem 1.05rem;
            font-family: 'JetBrains Mono', monospace; font-size: 0.74rem;
            font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em;
            text-decoration: none; box-shadow: 0 8px 20px rgba(24,23,21,0.28);
            transition: transform 0.18s ease, background 0.18s ease;
        }
        .floating-home-btn:hover { background: #9E2A2B; transform: translateY(-2px); }
    `;
    document.head.appendChild(style);

    const btn = document.createElement("a");
    btn.href = HOME_URL;
    btn.target = "_top";
    btn.className = "floating-home-btn";
    btn.setAttribute("aria-label", "Return to Home Page");
    btn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#C88A2E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg><span>Home</span>`;
    document.body.appendChild(btn);
})();
