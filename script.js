
document.addEventListener("DOMContentLoaded", () => {
    // 1. .ln (qator raqamlari) ni yangilash funksiyasi
    function renderLineNumbers(preId, lnId) {
        const pre = document.getElementById(preId);
        const ln = document.getElementById(lnId);
        if (!pre || !ln) return;

        const lines = pre.innerText.trim().split("\n").length;
        ln.innerHTML = Array.from({ length: lines }, (_, i) => `<div>${i + 1}</div>`).join("");
    }

    // Boshlanishida #ln2 va #ln3 qator raqamlarini chiqarib qo'yamiz
    renderLineNumbers("c2", "ln2");
    renderLineNumbers("c3", "ln3");

    // 2. Har bir .tabs bo'limi uchun matn va kodlar
    const tabContents = {
        t1: [
            { title: "File previews", desc: "Preview any media type, including video and audio." },
            { title: "Column view", desc: "Navigate deeply nested folders smoothly with a column layout." },
            { title: "List view", desc: "Sort and inspect file sizes, mime types, and modification dates." },
            { title: "Multi select actions", desc: "Select dozens of files at once to move, download, or delete." },
            { title: "Path navigator", desc: "Jump directly to any directory path using breadcrumb navigation." }
        ],
        t2: [
            `<span class="c">// Upload an image to the "avatars" bucket</span>\n<span class="k">const</span> spaceCat = event.target.files[0]\n<span class="k">const</span> { data, error } = <span class="k">await</span> supabase\n  .storage\n  .from(<span class="s">'avatars'</span>)\n  .upload(<span class="s">'space-cat.png'</span>, spaceCat)`,
            `<span class="c">// Download an image from the "avatars" bucket</span>\n<span class="k">const</span> { data, error } = <span class="k">await</span> supabase\n  .storage\n  .from(<span class="s">'avatars'</span>)\n  .download(<span class="s">'space-cat.png'</span>)`,
            `<span class="c">// List all files in the "avatars" bucket</span>\n<span class="k">const</span> { data, error } = <span class="k">await</span> supabase\n  .storage\n  .from(<span class="s">'avatars'</span>)\n  .list()`,
            `<span class="c">// Move and rename a file</span>\n<span class="k">const</span> { data, error } = <span class="k">await</span> supabase\n  .storage\n  .from(<span class="s">'avatars'</span>)\n  .move(<span class="s">'public/space-cat.png'</span>, <span class="s">'private/cat.png'</span>)`,
            `<span class="c">// Delete files from the bucket</span>\n<span class="k">const</span> { data, error } = <span class="k">await</span> supabase\n  .storage\n  .from(<span class="s">'avatars'</span>)\n  .remove([<span class="s">'space-cat.png'</span>])`
        ],
        t3: [
            {
                code: `<span class="k">create policy</span> <span class="s">"Public Access"</span>\n  <span class="k">on</span> storage.objects <span class="k">for all</span>\n  <span class="k">using</span> ( bucket_id = <span class="s">'avatars'</span> );`,
                h: "Allow public CRUD access to a bucket",
                p: "This will allow any user access to the bucket named 'avatars'"
            },
            {
                code: `<span class="k">create policy</span> <span class="s">"Folder Access"</span>\n  <span class="k">on</span> storage.objects <span class="k">for select</span>\n  <span class="k">using</span> ( bucket_id = <span class="s">'avatars'</span> <span class="k">and</span> (storage.foldername(name)) = <span class="s">'public'</span> );`,
                h: "Allow public read access to a specific folder",
                p: "Users can only view files located inside the 'public' folder."
            },
            {
                code: `<span class="k">create policy</span> <span class="s">"Authenticated Access"</span>\n  <span class="k">on</span> storage.objects <span class="k">for insert</span>\n  <span class="k">to</span> authenticated\n  <span class="k">with check</span> ( bucket_id = <span class="s">'avatars'</span> );`,
                h: "Restrict uploads to logged-in users only",
                p: "Only authenticated users can upload new files to this bucket."
            }
        ]
    };

    // 3. Barcha .tabs elementlarini topib, tugma bosilganda karuselni ishga tushirish
    document.querySelectorAll(".tabs").forEach((tabBox) => {
        const id = tabBox.id; // t1, t2 yoki t3
        const buttons = Array.from(tabBox.querySelectorAll("button"));
        let currentIndex = 0;
        let carouselTimer = null;

        function updateContent(index) {
            buttons.forEach((btn) => btn.classList.remove("on"));
            buttons[index].classList.add("on");
            currentIndex = index;

            if (id === "t1") {
                document.getElementById("t1h").innerText = tabContents.t1[index].title;
                document.getElementById("t1p").innerText = tabContents.t1[index].desc;
            } else if (id === "t2") {
                document.getElementById("c2").innerHTML = tabContents.t2[index];
                renderLineNumbers("c2", "ln2");
            } else if (id === "t3") {
                document.getElementById("c3").innerHTML = tabContents.t3[index].code;
                document.getElementById("n3h").innerText = tabContents.t3[index].h;
                document.getElementById("n3p").innerText = tabContents.t3[index].p;
                renderLineNumbers("c3", "ln3");
            }
        }

        // Tugma bosilganda ishga tushadi
        buttons.forEach((btn, idx) => {
            btn.addEventListener("click", () => {
                updateContent(idx);

                // Eski taymer bo'lsa tozalab, shu tugmadan avtomatik yurishni boshlaymiz
                if (carouselTimer) clearInterval(carouselTimer);
                carouselTimer = setInterval(() => {
                    const nextIndex = (currentIndex + 1) % buttons.length;
                    updateContent(nextIndex);
                }, 3000);
            });
        });
    });

    // Copy tugmasi
    document.querySelectorAll(".copy").forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = document.getElementById(btn.dataset.for);
            navigator.clipboard.writeText(target.innerText);
            btn.innerText = "Copied!";
            setTimeout(() => (btn.innerText = "Copy"), 1500);
        });
    });
});

