// สไลด์เรื่องแนะนำหน้าแรก: ใส่ id ที่อยากให้ขึ้นใน FEATURED (เว้นว่าง = เลือกให้อัตโนมัติ)
(function () {
    const FEATURED = [];
    const root = document.getElementById("slider");
    if (!root) return;

    const readable = COMIC_LIST.filter(c => chapterNumbers(c).length);
    const picked = FEATURED.length
        ? FEATURED.map(getComic).filter(c => c && chapterNumbers(c).length)
        : [...readable].sort((a, b) => POPULAR_IDS.includes(b.id) - POPULAR_IDS.includes(a.id)).slice(0, 4);
    if (!picked.length) return root.remove();

    const img = (c, cls, alt) => `<img class="${cls}" src="${esc(c.cover)}" alt="${esc(alt)}" referrerpolicy="no-referrer">`;
    root.innerHTML = `<div class="slides">${picked.map(c => `
        <article class="slide">
            ${img(c, "slide-bg", "")}
            <div class="slide-text">
                <strong>ตอนที่: ${latestChapter(c)}</strong>
                <h3>${esc(c.name)}</h3>
                <p>${esc(c.synopsis)}</p>
                <div class="slide-tags">${(c.genres || []).slice(0, 4).map(g => `<span>${esc(g)}</span>`).join("")}</div>
                <a class="slide-btn" href="detail.html?title=${encodeURIComponent(c.id)}">ดูรายละเอียด →</a>
            </div>
            <a class="slide-link" href="detail.html?title=${encodeURIComponent(c.id)}">${img(c, "slide-cover", "ปก " + c.name)}</a>
        </article>`).join("")}</div>
        <style>.slide-link{position:relative;width:40%;margin-right:8%}.slide-link .slide-cover{display:block;width:100%;margin:0}</style>
        <div class="dots">${picked.map((c, i) => `<button type="button" aria-label="ไปเรื่องที่ ${i + 1}"></button>`).join("")}</div>`;

    const track = root.querySelector(".slides");
    const dots = [...root.querySelectorAll(".dots button")];
    const current = () => Math.round(track.scrollLeft / track.clientWidth) || 0;
    const go = i => track.scrollTo({ left: i * track.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    const paint = () => dots.forEach((d, i) => d.classList.toggle("on", i === current()));
    dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
    track.addEventListener("scroll", paint, { passive: true });
    paint();

    // ปุ่มลูกศร (เมาส์บนคอมปัดไม่ได้)
    [["‹", -1, "left", "เรื่องก่อนหน้า"], ["›", 1, "right", "เรื่องถัดไป"]].forEach(([text, step, side, label]) => {
        const b = document.createElement("button");
        b.type = "button"; b.textContent = text; b.className = "arrow " + side; b.setAttribute("aria-label", label);
        b.onclick = () => { go((current() + step + picked.length) % picked.length); b.blur(); };
        root.appendChild(b);
    });

    // เลื่อนเองทุก 4 วินาที หยุดชั่วคราวตอนชี้เมาส์ค้างไว้
    let paused = false;
    root.addEventListener("mouseenter", () => { paused = true; });
    root.addEventListener("mouseleave", () => { paused = false; });
    setInterval(() => { if (!paused) go((current() + 1) % picked.length); }, 4000);
})();
