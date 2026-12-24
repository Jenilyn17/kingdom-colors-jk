// Bible Coloring Pages Data
const PAGES = [
    {
        id: "noahs-ark",
        title: "Noah's Ark & The Rainbow",
        verse: "Genesis 9:13 — \"I have set my rainbow in the clouds...\"",
        palette: [
            { num: 1, color: "#ef4444", name: "Red" },
            { num: 2, color: "#f97316", name: "Orange" },
            { num: 3, color: "#facc15", name: "Yellow" },
            { num: 4, color: "#22c55e", name: "Green" },
            { num: 5, color: "#3b82f6", name: "Ocean Blue" },
            { num: 6, color: "#92400e", name: "Wood Brown" },
            { num: 7, color: "#bae6fd", name: "Sky Blue" }
        ],
        shapes: [
            // Sky Background
            { tag: "rect", attrs: { x: 10, y: 10, width: 280, height: 225, rx: 8 }, num: 7, labelPos: [35, 35] },
            // Rainbow Outer Band (Red)
            { tag: "path", attrs: { d: "M 30 190 A 120 120 0 0 1 270 190 L 252 190 A 102 102 0 0 0 48 190 Z" }, num: 1, labelPos: [150, 78] },
            // Rainbow Second Band (Orange)
            { tag: "path", attrs: { d: "M 48 190 A 102 102 0 0 1 252 190 L 234 190 A 84 84 0 0 0 66 190 Z" }, num: 2, labelPos: [150, 96] },
            // Rainbow Third Band (Yellow)
            { tag: "path", attrs: { d: "M 66 190 A 84 84 0 0 1 234 190 L 216 190 A 66 66 0 0 0 84 190 Z" }, num: 3, labelPos: [150, 114] },
            // Rainbow Inner Band (Green)
            { tag: "path", attrs: { d: "M 84 190 A 66 66 0 0 1 216 190 L 198 190 A 48 48 0 0 0 102 190 Z" }, num: 4, labelPos: [150, 132] },
            // Ark Cabin
            { tag: "rect", attrs: { x: 100, y: 155, width: 100, height: 35 }, num: 3, labelPos: [150, 173] },
            // Ark Roof
            { tag: "polygon", attrs: { points: "90,155 150,132 210,155" }, num: 6, labelPos: [150, 146] },
            // Ark Hull
            { tag: "path", attrs: { d: "M 65 190 L 235 190 L 210 238 L 90 238 Z" }, num: 6, labelPos: [150, 214] },
            // Ocean Waves
            { tag: "path", attrs: { d: "M 10 230 Q 45 220 80 230 T 150 230 T 220 230 T 290 230 L 290 290 L 10 290 Z" }, num: 5, labelPos: [150, 265] }
        ]
    },
    {
        id: "david-sling",
        title: "David's Sling & Five Smooth Stones",
        verse: "1 Samuel 17:40 — \"...and chose five smooth stones from the stream...\"",
        palette: [
            { num: 1, color: "#78350f", name: "Leather Brown" },
            { num: 2, color: "#9ca3af", name: "Stone Gray" },
            { num: 3, color: "#38bdf8", name: "Brook Blue" },
            { num: 4, color: "#4ade80", name: "Meadow Green" },
            { num: 5, color: "#fef08a", name: "Sunlight" }
        ],
        shapes: [
            // Sky
            { tag: "rect", attrs: { x: 10, y: 10, width: 280, height: 190, rx: 8 }, num: 5, labelPos: [40, 35] },
            // Grassy Bank
            { tag: "rect", attrs: { x: 10, y: 185, width: 280, height: 105, rx: 4 }, num: 4, labelPos: [45, 215] },
            // Stream Water
            { tag: "path", attrs: { d: "M 10 245 Q 90 230 160 248 T 290 245 L 290 290 L 10 290 Z" }, num: 3, labelPos: [150, 270] },
            // Sling Cords
            { tag: "path", attrs: { d: "M 95 45 Q 85 110 125 140 L 135 133 Q 102 105 108 45 Z" }, num: 1, labelPos: [98, 95] },
            { tag: "path", attrs: { d: "M 205 45 Q 215 110 175 140 L 165 133 Q 198 105 192 45 Z" }, num: 1, labelPos: [202, 95] },
            // Sling Pouch
            { tag: "ellipse", attrs: { cx: 150, cy: 142, rx: 32, ry: 18 }, num: 1, labelPos: [150, 142] },
            // Five Smooth Stones
            { tag: "ellipse", attrs: { cx: 80, cy: 235, rx: 16, ry: 11 }, num: 2, labelPos: [80, 235] },
            { tag: "ellipse", attrs: { cx: 118, cy: 242, rx: 15, ry: 10 }, num: 2, labelPos: [118, 242] },
            { tag: "ellipse", attrs: { cx: 155, cy: 236, rx: 17, ry: 11 }, num: 2, labelPos: [155, 236] },
            { tag: "ellipse", attrs: { cx: 192, cy: 244, rx: 15, ry: 10 }, num: 2, labelPos: [192, 244] },
            { tag: "ellipse", attrs: { cx: 228, cy: 235, rx: 16, ry: 11 }, num: 2, labelPos: [228, 235] }
        ]
    },
    {
        id: "jonah-fish",
        title: "Jonah & The Great Fish",
        verse: "Jonah 1:17 — \"Now the Lord provided a huge fish to swallow Jonah...\"",
        palette: [
            { num: 1, color: "#0284c7", name: "Deep Sea" },
            { num: 2, color: "#38bdf8", name: "Wave Blue" },
            { num: 3, color: "#6366f1", name: "Whale Indigo" },
            { num: 4, color: "#a5b4fc", name: "Belly Lavender" },
            { num: 5, color: "#fde047", name: "Sunbeam" }
        ],
        shapes: [
            // Sky
            { tag: "rect", attrs: { x: 10, y: 10, width: 280, height: 175, rx: 8 }, num: 5, labelPos: [40, 35] },
            // Water Spout
            { tag: "path", attrs: { d: "M 145 85 Q 130 45 105 55 Q 128 62 140 85 Z" }, num: 2, labelPos: [125, 62] },
            { tag: "path", attrs: { d: "M 155 85 Q 170 45 195 55 Q 172 62 160 85 Z" }, num: 2, labelPos: [175, 62] },
            // Great Fish Body
            { tag: "path", attrs: { d: "M 55 165 C 55 95, 200 85, 225 150 L 265 115 L 255 165 L 270 205 L 225 180 C 195 215, 55 210, 55 165 Z" }, num: 3, labelPos: [145, 130] },
            // Fish Belly
            { tag: "path", attrs: { d: "M 62 168 Q 140 162 210 175 Q 145 208 62 168 Z" }, num: 4, labelPos: [135, 182] },
            // Ocean Foreground
            { tag: "path", attrs: { d: "M 10 195 Q 55 180 100 195 T 190 195 T 290 195 L 290 290 L 10 290 Z" }, num: 1, labelPos: [150, 245] }
        ]
    }
];

// App State
let currentPage = PAGES[0];
let mode = "freestyle"; // "freestyle" or "pbn"
let selectedSwatch = currentPage.palette[0];

// DOM Elements
const appEl = document.getElementById("app");
const pageSelect = document.getElementById("pageSelect");
const verseSubtitle = document.getElementById("verseSubtitle");
const canvas = document.getElementById("canvas");
const paletteEl = document.getElementById("palette");
const statusMsg = document.getElementById("statusMsg");
const btnFreestyle = document.getElementById("btnFreestyle");
const btnPBN = document.getElementById("btnPBN");

function init() {
    // Populate Page Dropdown
    PAGES.forEach((page, idx) => {
        const opt = document.createElement("option");
        opt.value = idx;
        opt.textContent = page.title;
        pageSelect.appendChild(opt);
    });

    pageSelect.addEventListener("change", (e) => {
        currentPage = PAGES[e.target.value];
        selectedSwatch = currentPage.palette[0];
        render();
    });

    btnFreestyle.addEventListener("click", () => setMode("freestyle"));
    btnPBN.addEventListener("click", () => setMode("pbn"));
    document.getElementById("btnReset").addEventListener("click", render);
    document.getElementById("btnDownload").addEventListener("click", downloadPNG);

    setMode("freestyle");
}

function setMode(newMode) {
    mode = newMode;
    btnFreestyle.classList.toggle("active", mode === "freestyle");
    btnPBN.classList.toggle("active", mode === "pbn");
    appEl.classList.toggle("freestyle-mode", mode === "freestyle");

    statusMsg.textContent = mode === "freestyle"
        ? "Freestyle Mode: Color the scene however you like!"
        : "Paint by Numbers: Match the swatch number to the numbered area.";

    render();
}

function render() {
    verseSubtitle.textContent = currentPage.verse;
    renderPalette();
    renderCanvas();
}

function renderPalette() {
    paletteEl.innerHTML = "";
    currentPage.palette.forEach((swatch) => {
        const btn = document.createElement("button");
        btn.className = "swatch" + (swatch.num === selectedSwatch.num ? " selected" : "");
        btn.style.backgroundColor = swatch.color;
        btn.title = swatch.name;
        btn.innerHTML = `<span>${swatch.num}</span>`;

        btn.addEventListener("click", () => {
            selectedSwatch = swatch;
            document.querySelectorAll(".swatch").forEach(el => el.classList.remove("selected"));
            btn.classList.add("selected");
        });

        paletteEl.appendChild(btn);
    });
}

function renderCanvas() {
    canvas.innerHTML = "";
    const svgNS = "http://w3.org";

    currentPage.shapes.forEach((shape) => {
        // Create SVG Shape
        const el = document.createElementNS(svgNS, shape.tag);
        for (const [key, val] of Object.entries(shape.attrs)) {
            el.setAttribute(key, val);
        }
        el.setAttribute("fill", "#ffffff");
        el.setAttribute("stroke", "#1f2937");
        el.setAttribute("stroke-width", "2.5");
        el.classList.add("colorable");

        // Create Number Label
        const text = document.createElementNS(svgNS, "text");
        text.setAttribute("x", shape.labelPos[0]);
        text.setAttribute("y", shape.labelPos[1]);
        text.classList.add("number-label");
        text.textContent = shape.num;

        // Handle Click / Tap
        el.addEventListener("click", () => {
            if (mode === "pbn" && selectedSwatch.num !== shape.num) {
                statusMsg.textContent = `That area is #${shape.num} (${getColorName(shape.num)}). Select color #${shape.num} first!`;
                return;
            }

            el.setAttribute("fill", selectedSwatch.color);
            if (mode === "pbn") {
                text.style.display = "none";
                statusMsg.textContent = "Great job!";
                checkCompletion();
            }
        });

        canvas.appendChild(el);
        canvas.appendChild(text);
    });
}

function getColorName(num) {
    const found = currentPage.palette.find(s => s.num === num);
    return found ? found.name : "";
}

function checkCompletion() {
    const remaining = Array.from(canvas.querySelectorAll(".number-label"))
        .filter(t => t.style.display !== "none");
    if (remaining.length === 0) {
        statusMsg.textContent = "🎉 Beautiful work! You finished the page!";
    }
}

function downloadPNG() {
    const serializer = new XMLSerializer();
    const svgClone = canvas.cloneNode(true);
    // Remove any uncolored numbers from the saved image
    svgClone.querySelectorAll(".number-label").forEach(el => el.remove());

    const svgData = serializer.serializeToString(svgClone);
    const img = new Image();
    const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = 600;
        tempCanvas.height = 600;
        const ctx = tempCanvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, 600, 600);
        ctx.drawImage(img, 0, 0, 600, 600);
        URL.revokeObjectURL(url);

        const link = document.createElement("a");
        link.download = `kingdom-colors-${currentPage.id}.png`;
        link.href = tempCanvas.toDataURL("image/png");
        link.click();
    };
    img.src = url;
}

init();
