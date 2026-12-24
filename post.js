// โพสต์พูดคุย + คอมเมนต์ (Firestore: posts/{postId}/comments/{commentId})
(function () {
    const $ = id => document.getElementById(id);
    const unavailable = () => { $("status").textContent = "ระบบโพสต์ยังไม่พร้อมใช้งาน (ตรวจสอบการตั้งค่า Firebase)"; };
    if (window.ZM_FAILED) return unavailable();
    document.addEventListener("zm-failed", unavailable, { once: true });
    if (window.ZM) start(window.ZM);
    else document.addEventListener("zm-ready", () => start(window.ZM), { once: true });

    function start({ auth, db }) {
        const posts = db.collection("posts");
        const list = $("postList");
        const open = new Map(); // postId -> ฟังก์ชันหยุดฟังคอมเมนต์
        let user = auth.currentUser;

        const fail = what => e => alert(what + "ไม่สำเร็จ: " + e.message);
        const login = () => auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(fail("เข้าสู่ระบบ"));
        const newItem = text => ({
            uid: user.uid, name: user.displayName || "ผู้ใช้", photo: user.photoURL || "",
            text, t: firebase.firestore.FieldValue.serverTimestamp(),
        });

        // ย่อรูปเป็น JPEG ให้เล็กพอเก็บในเอกสาร Firestore (จำกัด 1 MB ต่อเอกสาร)
        async function shrink(file) {
            const bmp = await createImageBitmap(file).catch(() => { throw new Error("อ่านไฟล์รูปไม่ได้"); });
            const canvas = document.createElement("canvas");
            for (const side of [1200, 900, 600]) {
                const k = Math.min(1, side / Math.max(bmp.width, bmp.height));
                canvas.width = Math.round(bmp.width * k);
                canvas.height = Math.round(bmp.height * k);
                const g = canvas.getContext("2d");
                g.fillStyle = "#fff";
                g.fillRect(0, 0, canvas.width, canvas.height);
                g.drawImage(bmp, 0, 0, canvas.width, canvas.height);
                const url = canvas.toDataURL("image/jpeg", 0.8);
                if (url.length <= 600000) return url;
            }
            throw new Error("รูปใหญ่เกินไป");
        }

        // ลิงก์ http/https ในข้อความ (ตำแหน่งคี่หลัง split คือลิงก์)
        const URL_RE = /(https?:\/\/[^\s<>"']+)/;
        const link = (url, inner) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer nofollow">${inner}</a>`;

        // ย่อลิงก์ที่แสดง (ปลายทางยังเป็นลิงก์เต็ม)
        const shortUrl = url => {
            const s = url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
            return s.length > 40 ? s.slice(0, 37) + "..." : s;
        };

        function bodyHTML(v) {
            const parts = String(v.text).split(new RegExp(URL_RE, "g"));
            const text = parts.map((p, i) => i % 2 ? link(p, esc(shortUrl(p))) : esc(p)).join("");
            const img = v.image ? `<img class="pic" src="${esc(v.image)}" alt="รูปที่แนบ" loading="lazy">` : "";
            // ถ้ามีลิงก์ในข้อความ กดที่รูปแล้วไปลิงก์แรก
            // มีรูป: แสดงรูปก่อน แล้วข้อความ/ลิงก์อยู่ข้างล่าง
            return (img && parts[1] ? link(parts[1], img) : img) + (v.text ? `<p class="body">${text}</p>` : "");
        }

        // ส่วนหัว + ข้อความ ใช้ร่วมกันทั้งโพสต์และคอมเมนต์
        function itemHTML(v, action, id) {
            const time = (v.t ? v.t.toDate() : new Date()).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" });
            const del = user && user.uid === v.uid
                ? `<button type="button" class="quiet" data-act="${action}" data-id="${esc(id)}">ลบ</button>` : "";
            const photo = v.photo ? `<img src="${esc(v.photo)}" alt="" referrerpolicy="no-referrer">` : "";
            return `<div class="who">${photo}<strong>${esc(v.name)}</strong><small>${time}</small>${del}</div>
                ${bodyHTML(v)}`;
        }

        const formHTML = (label, max, hint) => user
            ? `<div class="box"><textarea maxlength="${max}" rows="${max > 500 ? 3 : 2}" placeholder="${hint}" aria-label="${hint}"></textarea>
               <div class="tools"><label class="attach" title="แนบรูป"><input type="file" accept="image/*" aria-label="แนบรูป"><span class="icon" aria-hidden="true"></span></label> <small class="fname"></small></div></div>
               <button type="button" data-act="${label === "โพสต์" ? "post" : "comment"}">${label}</button>`
            : `<button type="button" data-act="login">เข้าสู่ระบบด้วย Google เพื่อ${label}</button>`;

        function paintPost(el) {
            el.querySelector(".content").innerHTML = itemHTML(el.data, "delPost", el.dataset.post);
            el.querySelector(".form").innerHTML = formHTML("คอมเมนต์", 500, "เขียนคอมเมนต์");
        }

        function paintComments(el) {
            el.querySelector(".comments").innerHTML = (el.comments || [])
                .map(d => `<div class="comment">${itemHTML(d.data(), "delComment", d.id)}</div>`).join("");
        }

        function toggle(el) {
            const id = el.dataset.post, panel = el.querySelector(".panel");
            panel.hidden = !panel.hidden;
            if (panel.hidden) { open.get(id)?.(); open.delete(id); return; }
            open.set(id, posts.doc(id).collection("comments").orderBy("t").limitToLast(100)
                .onSnapshot(s => { el.comments = s.docs; paintComments(el); }, fail("โหลดคอมเมนต์")));
        }

        document.querySelector(".board").addEventListener("click", async e => {
            const b = e.target.closest("button[data-act]");
            if (!b) return;
            const act = b.dataset.act, el = b.closest(".post");
            if (act === "login") return login();
            if (act === "toggle") return toggle(el);
            if (act === "delPost" && confirm("ลบโพสต์นี้?")) return posts.doc(el.dataset.post).delete().catch(fail("ลบ"));
            if (act === "delComment" && confirm("ลบคอมเมนต์นี้?"))
                return posts.doc(el.dataset.post).collection("comments").doc(b.dataset.id).delete().catch(fail("ลบ"));
            if (act !== "post" && act !== "comment") return;

            const form = b.parentElement, box = form.querySelector("textarea"), text = box.value.trim();
            const picker = form.querySelector("input[type=file]"), file = picker?.files[0];
            if (!text && !file) return;
            const col = act === "post" ? posts : posts.doc(el.dataset.post).collection("comments");
            b.disabled = true;
            try {
                const item = newItem(text);
                if (file) item.image = await shrink(file);
                await col.add(item);
                box.value = "";
                if (picker) { picker.value = ""; form.querySelector(".fname").textContent = ""; }
            }
            catch (err) { fail("ส่ง")(err); }
            b.disabled = false;
        });

        // อัปเดตทีละโพสต์ เพื่อไม่ให้ข้อความที่กำลังพิมพ์หาย
        posts.orderBy("t", "desc").limit(30).onSnapshot(snap => {
            snap.docChanges().forEach(c => {
                const id = c.doc.id;
                let el = [...list.children].find(x => x.dataset.post === id);
                if (c.type === "removed") { open.get(id)?.(); open.delete(id); el?.remove(); return; }
                if (!el) {
                    el = document.createElement("article");
                    el.className = "post"; el.dataset.post = id; el.data = c.doc.data();
                    el.innerHTML = `<div class="content"></div>
                        <button type="button" class="quiet" data-act="toggle">คอมเมนต์</button>
                        <div class="panel" hidden><div class="comments"></div><div class="form"></div></div>`;
                    paintPost(el);
                } else el.remove();
                list.insertBefore(el, list.children[c.newIndex] || null);
            });
            $("status").textContent = snap.empty ? "ยังไม่มีโพสต์ เริ่มคุยเป็นคนแรกได้เลย" : "";
        }, err => { $("status").textContent = "โหลดโพสต์ไม่สำเร็จ: " + err.message; });

        // แสดงชื่อไฟล์ที่เลือกข้างไอคอน
        document.querySelector(".board").addEventListener("change", e => {
            if (e.target.type === "file") e.target.closest(".box").querySelector(".fname").textContent = e.target.files[0]?.name || "";
        });

        auth.onAuthStateChanged(u => {
            user = u;
            $("postForm").innerHTML = formHTML("โพสต์", 1000, "อยากคุยเรื่องอะไร");
            [...list.children].forEach(el => { paintPost(el); paintComments(el); });
        });
    }
})();
