"use strict";
const { useState, useEffect, useMemo, useRef, useCallback } = React;
/* ============================== 아이콘 (외부 의존성 없는 인라인 SVG) ============================== */
function Icon({ name, size = 16, color = "currentColor", style }) {
    const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", style };
    switch (name) {
        case "camera":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M4 8h3l2-3h6l2 3h3v11H4z" }),
                React.createElement("circle", { cx: "12", cy: "13.5", r: "3.5" }));
        case "plus":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M12 5v14M5 12h14" }));
        case "x":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M6 6l12 12M18 6L6 18" }));
        case "chevron-left":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M15 6l-6 6 6 6" }));
        case "chevron-right":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M9 6l6 6-6 6" }));
        case "clock":
            return React.createElement("svg", { ...common },
                React.createElement("circle", { cx: "12", cy: "12", r: "9" }),
                React.createElement("path", { d: "M12 7v5l3.5 2" }));
        case "calendar-days":
            return React.createElement("svg", { ...common },
                React.createElement("rect", { x: "3.5", y: "5", width: "17", height: "15.5", rx: "2" }),
                React.createElement("path", { d: "M3.5 10h17M8 3v4M16 3v4" }),
                React.createElement("circle", { cx: "8", cy: "14.2", r: "1", fill: color, stroke: "none" }),
                React.createElement("circle", { cx: "12", cy: "14.2", r: "1", fill: color, stroke: "none" }),
                React.createElement("circle", { cx: "16", cy: "14.2", r: "1", fill: color, stroke: "none" }));
        case "calendar-range":
            return React.createElement("svg", { ...common },
                React.createElement("rect", { x: "3.5", y: "5", width: "17", height: "15.5", rx: "2" }),
                React.createElement("path", { d: "M3.5 10h17M8 3v4M16 3v4M8 15h4" }));
        case "sparkles":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M12 3l1.8 4.9L18.5 9l-4.7 1.9L12 15.8l-1.8-4.9L5.5 9l4.7-1.9L12 3z" }),
                React.createElement("path", { d: "M19 16l.9 2.2L22 19l-2.1.8L19 22l-.9-2.2L16 19l2.1-.8L19 16z" }));
        case "palette":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M12 3a9 8 0 100 16c1.1 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.2 0-.9.8-1.7 1.8-1.7H16a5 5 0 005-5c0-3.3-4-6-9-6z" }),
                React.createElement("circle", { cx: "7.5", cy: "11", r: "1.1", fill: color, stroke: "none" }),
                React.createElement("circle", { cx: "10.5", cy: "8", r: "1.1", fill: color, stroke: "none" }),
                React.createElement("circle", { cx: "14.5", cy: "8", r: "1.1", fill: color, stroke: "none" }));
        case "sticky-note":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M5 4h11l3 3v13H5z" }),
                React.createElement("path", { d: "M16 4v3h3" }));
        case "book-open":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M12 6c-1.7-1.3-4-2-7-2v13c3 0 5.3.7 7 2 1.7-1.3 4-2 7-2V4c-3 0-5.3.7-7 2z" }),
                React.createElement("path", { d: "M12 6v13" }));
        case "bell":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M6 10a6 6 0 1112 0c0 4 1.5 5.5 1.5 5.5H4.5S6 14 6 10z" }),
                React.createElement("path", { d: "M10 19a2 2 0 004 0" }));
        case "bell-off":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M4 4l16 16" }),
                React.createElement("path", { d: "M6 10a6 6 0 019.9-4.5M17.9 12.3c.4 1.6 1.1 2.5 1.6 3.2H8" }),
                React.createElement("path", { d: "M10 19a2 2 0 004 0" }));
        case "list-checks":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M9 6h11M9 12h11M9 18h11" }),
                React.createElement("path", { d: "M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" }));
        case "download":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M12 3v12M7 10l5 5 5-5" }),
                React.createElement("path", { d: "M4 19h16" }));
        case "upload":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M12 21V9M7 14l5-5 5 5" }),
                React.createElement("path", { d: "M4 19h16" }));
        case "trash":
            return React.createElement("svg", { ...common },
                React.createElement("path", { d: "M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" }));
        case "search":
            return React.createElement("svg", { ...common },
                React.createElement("circle", { cx: "10.5", cy: "10.5", r: "6.5" }),
                React.createElement("path", { d: "M20 20l-5-5" }));
        case "settings":
            return React.createElement("svg", { ...common },
                React.createElement("circle", { cx: "12", cy: "12", r: "3.2" }),
                React.createElement("path", { d: "M12 3v2.5M12 18.5V21M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M3 12h2.5M18.5 12H21M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" }));
        default:
            return null;
    }
}
/* ============================== 상수 ============================== */
const PALETTE = [
    { hex: "#1B3A6B", name: "별밤 블루" },
    { hex: "#35618C", name: "론강 나이트" },
    { hex: "#F2C94C", name: "해바라기 옐로우" },
    { hex: "#C1652F", name: "아를의 테라코타" },
    { hex: "#5B4B8A", name: "아이리스 퍼플" },
    { hex: "#3F6B4E", name: "사이프러스 그린" },
    { hex: "#C1440E", name: "포피 레드" },
    { hex: "#E8B4C0", name: "아몬드 블로썸" },
];
// 같은 8색을 훨씬 연하게 — "파스텔" 팔레트 (흰색 쪽으로 55% 섞음)
const PALETTE_PASTEL = [
    { hex: "#A9BEDD", name: "별밤 블루 파스텔" },
    { hex: "#B7CEDE", name: "론강 나이트 파스텔" },
    { hex: "#FBE4A9", name: "해바라기 옐로우 파스텔" },
    { hex: "#E8BFA0", name: "아를의 테라코타 파스텔" },
    { hex: "#C9BFDD", name: "아이리스 퍼플 파스텔" },
    { hex: "#AFCBB7", name: "사이프러스 그린 파스텔" },
    { hex: "#E8AA96", name: "포피 레드 파스텔" },
    { hex: "#F4DAE0", name: "아몬드 블로썸 파스텔" },
];
// 같은 8색에 옅은 물빛을 섞어 "물방울"처럼 촉촉하고 투명한 느낌으로 — 파스텔보다 살짝 더 진하고 서늘한 톤
const PALETTE_WATER = PALETTE.map((c) => ({ hex: washColor(c.hex, "#CFE8F5", 0.64), name: c.name + " 윤슬" }));
// 무료 구글 폰트 — 설정에서 사용자가 고를 수 있는 글씨체 목록 (본문 한글까지 실제로 바뀌는 폰트 위주)
const FONT_OPTIONS = [
    { id: "default", label: "기본 (프란시스 + 맨로프)", display: "'Fraunces', serif", body: "'Manrope', sans-serif" },
    { id: "gowun-dodum", label: "고운돋움 (깔끔한 한글 고딕)", display: "'Gowun Dodum', sans-serif", body: "'Gowun Dodum', sans-serif" },
    { id: "gowun-batang", label: "고운바탕 (한글 명조체)", display: "'Gowun Batang', serif", body: "'Gowun Batang', serif" },
    { id: "nanum-pen", label: "나눔손글씨 펜 (손글씨 다이어리 느낌)", display: "'Nanum Pen Script', cursive", body: "'Nanum Pen Script', cursive" },
    { id: "gaegu", label: "개구체 (동글동글 손글씨)", display: "'Gaegu', cursive", body: "'Gaegu', cursive" },
    { id: "nanum-gothic", label: "나눔고딕 (표준 고딕)", display: "'Nanum Gothic', sans-serif", body: "'Nanum Gothic', sans-serif" },
];
const THEMES = {
    dark: {
        label: "다크", swatch: "#12213B",
        canvas: "#0B1526", surface: "#152340", surface2: "#1C2C4C",
        ink: "#F1EAD9", inkSoft: "#B9C3DE", accent: "#F2C94C",
        border: "rgba(241,234,217,0.12)", nebula: true,
    },
    gray: {
        label: "그레이", swatch: "#B9BCC2",
        canvas: "#E9EAEC", surface: "#F5F5F6", surface2: "#FFFFFF",
        ink: "#22242A", inkSoft: "#6B6E76", accent: "#5B4B8A",
        border: "rgba(34,36,42,0.10)", nebula: false,
    },
    goldpink: {
        label: "골드핑크", swatch: "#E7B7A6",
        canvas: "#FBF1E7", surface: "#FFF9F1", surface2: "#FFFFFF",
        ink: "#3B2A22", inkSoft: "#8C6F60", accent: "#C1652F",
        border: "rgba(59,42,34,0.10)", nebula: false,
    },
    beige: {
        label: "베이지", swatch: "#D8C6A8",
        canvas: "#EFE6D3", surface: "#F7F1E4", surface2: "#FFFCF4",
        ink: "#3A3227", inkSoft: "#847A63", accent: "#3F6B4E",
        border: "rgba(58,50,39,0.12)", nebula: false,
    },
    white: {
        label: "화이트", swatch: "#FFFFFF",
        canvas: "#FFFFFF", surface: "#F7F7F8", surface2: "#FFFFFF",
        ink: "#1B1C20", inkSoft: "#6B6E76", accent: "#1B3A6B",
        border: "rgba(27,28,32,0.10)", nebula: false,
    },
};
const SPECIES = ["cat", "dragon", "phoenix", "tiger"];
const SPECIES_LABEL = { cat: "고양이", dragon: "용", phoenix: "봉황", tiger: "호랑이" };
const SPECIES_THEME = { cat: "#F2C94C", dragon: "#3F6B4E", phoenix: "#C1440E", tiger: "#C1652F" };
const PERSONALITIES = ["느긋함", "장난꾸러기", "새침함", "다정함", "겁쟁이", "호기심쟁이", "고집불통", "애교쟁이"];
const SPECIALTIES = ["낮잠 자기", "숨바꼭질", "그림 그리기", "노래 부르기", "간식 냄새 맡기", "그림자 밟기", "구름 세기", "제자리에서 폴짝 뛰기", "꼬리로 박자 맞추기", "별 세기"];
const TASTES = ["달콤한 간식", "비 오는 날 창밖 보기", "포근한 담요", "산들바람", "반짝이는 것들", "조용한 오후", "따뜻한 햇살", "말랑한 쿠션", "은은한 음악", "새로운 냄새 탐험"];
const MBTI_TYPES = ["INFP", "ENFP", "INFJ", "ENFJ", "INTJ", "ENTJ", "INTP", "ENTP", "ISFP", "ESFP", "ISFJ", "ESFJ", "ISTP", "ESTP", "ISTJ", "ESTJ"];
const STAGE_INFO = [
    { stage: 1, days: 0, entries: 2, name: "신생아기", sub: "알" },
    { stage: 2, days: 14, entries: 4, name: "이행기", sub: "해치" },
    { stage: 3, days: 35, entries: 6, name: "사회화기", sub: "성장기" },
    { stage: 4, days: 70, entries: 8, name: "청소년기", sub: "성장기" },
    { stage: 5, days: 150, entries: 10, name: "성년기", sub: "성체" },
    { stage: 6, days: 365, entries: 12, name: "환원기", sub: "성체/신화" },
];
const BODY_SIZE = { 1: "아주 작음", 2: "작음", 3: "아담함", 4: "제법 큼", 5: "당당함", 6: "위풍당당함" };
const MOOD_META = {
    glow: { label: "반짝반짝", eyes: "반짝이는 눈" },
    happy: { label: "행복함", eyes: "동그란 눈" },
    okay: { label: "무난함", eyes: "살짝 처진 눈" },
    sleepy: { label: "나른함", eyes: "게슴츠레한 눈" },
    sad: { label: "서운함", eyes: "그렁그렁한 눈" },
};
/* ============================== 색 유틸 ============================== */
function hexToRgb(hex) {
    const h = hex.replace("#", "");
    return {
        r: parseInt(h.substring(0, 2), 16),
        g: parseInt(h.substring(2, 4), 16),
        b: parseInt(h.substring(4, 6), 16),
    };
}
function rgbToHex({ r, g, b }) {
    const c = (v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0");
    return `#${c(r)}${c(g)}${c(b)}`;
}
// weighted average blend — pairs of [hex, weight]
function blendWeighted(pairs) {
    const valid = pairs.filter((p) => p[0] && p[1] > 0);
    if (valid.length === 0)
        return null;
    let totalW = 0, r = 0, g = 0, b = 0;
    for (const [hex, w] of valid) {
        const c = hexToRgb(hex);
        r += c.r * w;
        g += c.g * w;
        b += c.b * w;
        totalW += w;
    }
    if (totalW === 0)
        return null;
    return rgbToHex({ r: r / totalW, g: g / totalW, b: b / totalW });
}
// mix hex toward surface hex by amt (0-1) — for "wash" backgrounds
function washColor(hex, surfaceHex, amt) {
    const c1 = hexToRgb(hex), c2 = hexToRgb(surfaceHex);
    return rgbToHex({
        r: c2.r + (c1.r - c2.r) * amt,
        g: c2.g + (c1.g - c2.g) * amt,
        b: c2.b + (c1.b - c2.b) * amt,
    });
}
function lighten(hex, amt) { return washColor("#ffffff", hex, amt) === hex ? hex : washColor(hex, "#ffffff", 1 - amt); }
function darken(hex, amt) { return washColor(hex, "#000000", 1 - amt); }
// 같은 hex끼리 가중치를 합쳐 "이 기간에 실제로 쓰인 색들"만 남김 — 평균이 아니라 각 색의 존재감을 보여주기 위함
function groupColorWeights(pairs) {
    const map = new Map();
    for (const [hex, w] of pairs) {
        if (!hex || w <= 0)
            continue;
        map.set(hex, (map.get(hex) || 0) + w);
    }
    return [...map.entries()].map(([hex, weight]) => ({ hex, weight })).sort((a, b) => b.weight - a.weight);
}
// 문자열을 시드로 한 결정적(고정된) 랜덤 — 같은 달/같은 날이면 방울 위치가 매번 안 바뀌도록
function hashStr(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++)
        h = (h * 31 + str.charCodeAt(i)) % 2147483647;
    return h || 1;
}
function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0)
        s += 2147483646;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
// 팔레트 나이프로 찍은 듯한 불규칙한 방울 윤곽선 (완전한 원이 아니라 살짝 울퉁불퉁하게)
function blobPath(cx, cy, r, rand, points) {
    const n = points || 12;
    const pts = [];
    for (let i = 0; i < n; i++) {
        const angle = (i / n) * Math.PI * 2;
        const rr = r * (0.6 + rand() * 0.75); // 넉넉한 반지름 편차로 더 자유롭고 불규칙한 윤곽
        pts.push([cx + Math.cos(angle) * rr, cy + Math.sin(angle) * rr]);
    }
    let d = `M ${(pts[0][0] + pts[n - 1][0]) / 2} ${(pts[0][1] + pts[n - 1][1]) / 2} `;
    for (let i = 0; i < n; i++) {
        const p = pts[i];
        const next = pts[(i + 1) % n];
        const mid = [(p[0] + next[0]) / 2, (p[1] + next[1]) / 2];
        d += `Q ${p[0]} ${p[1]} ${mid[0]} ${mid[1]} `;
    }
    return d + "Z";
}
// 물감 방울이 어우러진 느낌 — 블러 대신 두꺼운 유화 붓자국처럼, 불규칙한 윤곽 + 하이라이트 그라디언트로 입체감 표현 (월별/연별)
// 방울을 크고 넉넉하게 겹쳐서 빈 여백 없이 서로 80% 안팎 겹치도록 배치
// 크레파스/색연필 느낌의 공용 렌더러 — 일별/월별/연별이 전부 같은 방식으로 그려지도록 통일
// 색끼리 광학적으로 "섞이지" 않게 blend-mode 없이 불투명하게 겹쳐 쌓고, 텍스처만 입힘
// 윤슬(물) 색은 반짝이는 물빛 질감, 그 외에는 파스텔로 눅인 알갱이 질감
function PaintTexture({ colors, seedKey }) {
    if (!colors || colors.length === 0)
        return null;
    const rand = seededRandom(hashStr(seedKey || "seed"));
    const totalW = colors.reduce((s, c) => s + c.weight, 0) || 1;
    const capped = colors.slice(0, 10);
    const filterId = "grain" + hashStr(seedKey || "seed");
    const shimmerId = "shimmer" + hashStr(seedKey || "seed");
    return (React.createElement("svg", { width: "100%", height: "100%", viewBox: "0 0 300 150", preserveAspectRatio: "xMidYMid slice", style: { position: "absolute", inset: 0 } },
        React.createElement("defs", null,
            React.createElement("filter", { id: filterId, x: "-30%", y: "-30%", width: "160%", height: "160%" },
                React.createElement("feTurbulence", { type: "fractalNoise", baseFrequency: "0.85", numOctaves: "2", seed: hashStr(seedKey || "seed") % 40, result: "noise" }),
                React.createElement("feColorMatrix", { in: "noise", type: "matrix", values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.45 0", result: "grain" }),
                React.createElement("feComposite", { in: "grain", in2: "SourceGraphic", operator: "in", result: "grainClip" }),
                React.createElement("feBlend", { in: "SourceGraphic", in2: "grainClip", mode: "multiply" })),
            React.createElement(ShimmerFilter, { filterId: shimmerId })),
        capped.map((c, i) => {
            const areaFrac = c.weight / totalW;
            const water = isWaterColor(c.hex);
            const fillColor = water ? c.hex : washColor(c.hex, "#ffffff", 0.68); // 물빛 색은 이미 은은하게 눅어 있어 그대로, 그 외엔 파스텔로 눅여서
            const r = 54 + Math.sqrt(areaFrac) * 92; // 크게 키워 방울끼리 넉넉히 겹치도록
            const cx = 8 + rand() * 284;
            const cy = 4 + rand() * 142;
            const path = blobPath(cx, cy, r, rand, 12); // 불규칙한 자유 곡선 윤곽
            return (React.createElement("path", { key: c.hex + i, d: path, fill: fillColor, filter: `url(#${water ? shimmerId : filterId})`, opacity: "0.94" }));
        })));
}
function ColorBloom({ colors, seedKey }) {
    return React.createElement(PaintTexture, { colors: colors, seedKey: seedKey });
}
// 색연필·크레파스 느낌 — 파스텔로 눅인 색 + 알갱이 질감(feTurbulence), 블러 없이 또렷한 획으로 흩뿌림 (일별)
// 단, 윤슬(물) 색은 크레파스 알갱이 대신 반짝이는 물빛 질감으로 표현
function CrayonStrokes({ segments, seedKey }) {
    const grouped = groupColorWeights((segments || []).map((s) => [s.color, s.weight]));
    return React.createElement(PaintTexture, { colors: grouped, seedKey: seedKey });
}
/* ============================== 날짜 유틸 ============================== */
const pad2 = (n) => String(n).padStart(2, "0");
const dateKey = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const monthKey = (y, m) => `${y}-${pad2(m + 1)}`;
function daysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
function fmtMin(min) {
    const h = Math.floor(min / 60), m = min % 60;
    const ampm = h < 12 ? "오전" : "오후";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${ampm} ${h12}:${pad2(m)}`;
}
function uid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }
/* ============================== 캘린더 연동 (.ics 내보내기 + 구글 캘린더 링크) ==============================
   구글/삼성 캘린더 모두와 "완전 자동 실시간 동기화"는 이 앱의 기술적 범위를 벗어남 (README 참고).
   대신 어떤 캘린더 앱이든 가져올 수 있는 표준 iCalendar(.ics) 파일 내보내기와,
   OAuth 없이 바로 여는 구글 캘린더 "일정 추가" 링크로 실질적인 연동을 제공함. */
function icsEscape(str) {
    return String(str || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}
function icsFold(line) {
    if (line.length <= 74)
        return line;
    let out = line.slice(0, 74), rest = line.slice(74);
    while (rest.length > 0) {
        out += "\r\n " + rest.slice(0, 73);
        rest = rest.slice(73);
    }
    return out;
}
function icsPad(n) { return String(n).padStart(2, "0"); }
function icsDateTime(dKey, min) {
    const [y, m, d] = dKey.split("-").map(Number);
    const hh = Math.floor(min / 60), mm = min % 60;
    return `${y}${icsPad(m)}${icsPad(d)}T${icsPad(hh)}${icsPad(mm)}00`;
}
function icsDateOnly(dKey) { return dKey.replace(/-/g, ""); }
function addOneDayKey(dKey) {
    const [y, m, d] = dKey.split("-").map(Number);
    return dateKey(new Date(y, m - 1, d + 1));
}
function nowICSStamp() {
    const d = new Date();
    return `${d.getUTCFullYear()}${icsPad(d.getUTCMonth() + 1)}${icsPad(d.getUTCDate())}T${icsPad(d.getUTCHours())}${icsPad(d.getUTCMinutes())}${icsPad(d.getUTCSeconds())}Z`;
}
function colorNameOf(hex) {
    if (!hex)
        return null;
    const found = [...PALETTE, ...PALETTE_PASTEL, ...PALETTE_WATER].find((c) => c.hex === hex);
    return found ? found.name : null;
}
function entryToVEvent(e) {
    const lines = ["BEGIN:VEVENT", icsFold(`UID:${e.id}@atelier-diary`), `DTSTAMP:${nowICSStamp()}`];
    const summary = e.text || (e.type === "diary" ? "일기" : "메모");
    lines.push(icsFold(`SUMMARY:${icsEscape(summary)}`));
    const cName = colorNameOf(e.color);
    const desc = `${e.type === "diary" ? "일기" : "메모"}${cName ? " · " + cName : ""} · 아뜰리에 다이어리에서 내보냄`;
    lines.push(icsFold(`DESCRIPTION:${icsEscape(desc)}`));
    if (e.timed) {
        lines.push(`DTSTART:${icsDateTime(e.dateKey, e.startMin)}`);
        lines.push(`DTEND:${icsDateTime(e.dateKey, e.endMin)}`);
    }
    else {
        lines.push(`DTSTART;VALUE=DATE:${icsDateOnly(e.dateKey)}`);
        lines.push(`DTEND;VALUE=DATE:${icsDateOnly(addOneDayKey(e.dateKey))}`);
    }
    lines.push("END:VEVENT");
    return lines;
}
function buildICS(entries) {
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Atelier Diary//KO", "CALSCALE:GREGORIAN"];
    for (const e of entries)
        lines.push(...entryToVEvent(e));
    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
}
function downloadICS(entries, filename) {
    const blob = new Blob([buildICS(entries)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || "atelier-diary.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
function googleCalendarAddUrl(entry) {
    const text = encodeURIComponent(entry.text || (entry.type === "diary" ? "일기" : "메모"));
    const dates = entry.timed
        ? `${icsDateTime(entry.dateKey, entry.startMin)}/${icsDateTime(entry.dateKey, entry.endMin)}`
        : `${icsDateOnly(entry.dateKey)}/${icsDateOnly(addOneDayKey(entry.dateKey))}`;
    const cName = colorNameOf(entry.color);
    const details = encodeURIComponent(`${entry.type === "diary" ? "일기" : "메모"}${cName ? " · " + cName : ""} · 아뜰리에 다이어리`);
    let ctz = "";
    try {
        ctz = "&ctz=" + encodeURIComponent(Intl.DateTimeFormat().resolvedOptions().timeZone);
    }
    catch (e) { /* ignore */ }
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${dates}&details=${details}${ctz}`;
}
/* ============================== 색 집계 로직 (스펙 3-3) ============================== */
function computeDayColor(entries, dKey) {
    const diaries = entries.filter((e) => e.type === "diary" && e.dateKey === dKey && e.color);
    const timed = diaries.filter((e) => e.timed);
    if (timed.length > 0) {
        const pairs = timed.map((e) => [e.color, Math.max(1, e.endMin - e.startMin)]);
        return blendWeighted(pairs);
    }
    const fullDay = diaries.filter((e) => !e.timed);
    if (fullDay.length > 0) {
        if (fullDay.length === 1)
            return fullDay[0].color;
        return blendWeighted(fullDay.map((e) => [e.color, 1]));
    }
    return null;
}
function dayWeight(entries, dKey) {
    // "그 날 색을 구성한 총 시간(분)" — 시간대 기록이 있으면 합산 분, 없으면(하루색만) 명목 가중치
    const diaries = entries.filter((e) => e.type === "diary" && e.dateKey === dKey && e.color);
    const timed = diaries.filter((e) => e.timed);
    if (timed.length > 0)
        return timed.reduce((s, e) => s + Math.max(1, e.endMin - e.startMin), 0);
    const fullDay = diaries.filter((e) => !e.timed);
    if (fullDay.length > 0)
        return 60; // 하루 전체 기록 명목 가중치
    return 0;
}
function computeMonthColor(entries, year, month) {
    const n = daysInMonth(year, month);
    const pairs = [];
    for (let d = 1; d <= n; d++) {
        const dKey = dateKey(new Date(year, month, d));
        const c = computeDayColor(entries, dKey);
        if (c)
            pairs.push([c, dayWeight(entries, dKey)]);
    }
    return blendWeighted(pairs);
}
function coloredDaysInMonth(entries, year, month) {
    const n = daysInMonth(year, month);
    let count = 0;
    for (let d = 1; d <= n; d++) {
        if (computeDayColor(entries, dateKey(new Date(year, month, d))))
            count++;
    }
    return count;
}
function computeYearColor(entries, year) {
    const pairs = [];
    for (let m = 0; m < 12; m++) {
        const c = computeMonthColor(entries, year, m);
        const w = coloredDaysInMonth(entries, year, m);
        if (c && w > 0)
            pairs.push([c, w]);
    }
    return blendWeighted(pairs);
}
/* ============================== 캐릭터 로직 ============================== */
function getStageInfo(ageDays, entryCount) {
    let s = STAGE_INFO[0];
    for (const info of STAGE_INFO) {
        if (ageDays >= info.days && entryCount >= info.entries)
            s = info;
    }
    return s;
}
function nextStageInfo(stage) {
    return STAGE_INFO.find((s) => s.stage === stage + 1) || null;
}
function getMaturity(ageDays, stage) {
    const cur = STAGE_INFO.find((s) => s.stage === stage);
    const nxt = nextStageInfo(stage);
    if (!nxt)
        return 1;
    const span = Math.max(1, nxt.days - cur.days);
    return Math.max(0, Math.min(1, (ageDays - cur.days) / span));
}
function getMood(daysSinceLastDiary) {
    if (daysSinceLastDiary === 0)
        return "glow";
    if (daysSinceLastDiary === 1)
        return "happy";
    if (daysSinceLastDiary === 2)
        return "okay";
    if (daysSinceLastDiary <= 4)
        return "sleepy";
    return "sad";
}
/* ============================== 스토리지 ============================== */
const K_ENTRIES = "atelier:entries";
const K_CHAR = "atelier:character";
const K_HISTORY = "atelier:character-history";
const K_THEME = "atelier:theme";
const K_FONT = "atelier:font";
const K_GCAL_CLIENT = "atelier:gcal-client-id";
async function storageGet(key, fallback) {
    try {
        const raw = window.localStorage.getItem(key);
        if (raw != null)
            return JSON.parse(raw);
    }
    catch (e) { /* not found or error */ }
    return fallback;
}
async function storageSet(key, value) {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    }
    catch (e) { /* best effort, e.g. storage full */ }
}
/* ============================== 캘린더 연동 (.ics 내보내기 + 구글 캘린더) ==============================
   참고: 이 앱은 별도 서버가 없는 순수 클라이언트 앱이라, "삼성 캘린더"를 위한 공개 개발자 API는
   실제로 존재하지 않습니다. 대신 어떤 캘린더 앱과도 통하는 표준 .ics 파일 내보내기를 기본으로 제공하고,
   구글 캘린더는 (사용자가 직접 발급한 OAuth 클라이언트 ID로) 실시간 연동을 지원합니다.
   삼성 캘린더는 기기에 등록된 구글 계정과 자동으로 동기화되므로, 구글 캘린더 연동이 곧 삼성 캘린더 반영으로 이어집니다. */
function icsEscape(text) {
    return String(text || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}
function icsDateTimeLocal(dateObj, minutes) {
    const d = new Date(dateObj);
    d.setHours(0, minutes, 0, 0);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
}
function icsDateOnly(dateObj, addDays = 0) {
    const d = new Date(dateObj);
    d.setDate(d.getDate() + addDays);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
}
function colorNameFor(hex) {
    const all = [...PALETTE, ...PALETTE_PASTEL, ...PALETTE_WATER];
    const found = all.find((c) => c.hex === hex);
    return found ? found.name : hex;
}
function generateICS(entries) {
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Atelier Diary//KO", "CALSCALE:GREGORIAN"];
    const stamp = icsDateTimeLocal(new Date(), new Date().getHours() * 60 + new Date().getMinutes());
    for (const e of entries) {
        const [y, m, d] = e.dateKey.split("-").map(Number);
        const dateObj = new Date(y, m - 1, d);
        const title = `${e.text || (e.type === "diary" ? "(제목 없는 일기)" : "(제목 없는 메모)")}`;
        const desc = e.color ? `색: ${colorNameFor(e.color)}` : "";
        lines.push("BEGIN:VEVENT");
        lines.push(`UID:${e.id}@atelier-diary`);
        lines.push(`DTSTAMP:${stamp}Z`);
        if (e.timed) {
            lines.push(`DTSTART:${icsDateTimeLocal(dateObj, e.startMin)}`);
            lines.push(`DTEND:${icsDateTimeLocal(dateObj, e.endMin)}`);
        }
        else {
            lines.push(`DTSTART;VALUE=DATE:${icsDateOnly(dateObj, 0)}`);
            lines.push(`DTEND;VALUE=DATE:${icsDateOnly(dateObj, 1)}`);
        }
        lines.push(`SUMMARY:${icsEscape((e.type === "diary" ? "🎨 " : "📝 ") + title)}`);
        if (desc)
            lines.push(`DESCRIPTION:${icsEscape(desc)}`);
        lines.push("END:VEVENT");
    }
    lines.push("END:VCALENDAR");
    return lines.join("\r\n");
}
// 구글 캘린더는 이벤트 색을 자유로운 hex가 아니라 정해진 11가지 colorId로만 지정할 수 있어,
// 우리 팔레트 색과 RGB 거리가 가장 가까운 colorId를 찾아 매핑함
const GOOGLE_EVENT_COLORS = { 1: "#7986cb", 2: "#33b679", 3: "#8e24aa", 4: "#e67c73", 5: "#f6bf26", 6: "#f4511e", 7: "#039be5", 8: "#616161", 9: "#3f51b5", 10: "#0b8043", 11: "#d60000" };
function nearestGoogleColorId(hex) {
    if (!hex)
        return undefined;
    const c1 = hexToRgb(hex);
    let best = null, bestDist = Infinity;
    for (const [id, gh] of Object.entries(GOOGLE_EVENT_COLORS)) {
        const c2 = hexToRgb(gh);
        const dist = (c1.r - c2.r) ** 2 + (c1.g - c2.g) ** 2 + (c1.b - c2.b) ** 2;
        if (dist < bestDist) {
            bestDist = dist;
            best = id;
        }
    }
    return best;
}
function loadGoogleIdentityServices() {
    return new Promise((resolve, reject) => {
        if (window.google && window.google.accounts && window.google.accounts.oauth2) {
            resolve();
            return;
        }
        const existing = document.getElementById("gis-script");
        if (existing) {
            existing.addEventListener("load", () => resolve());
            existing.addEventListener("error", reject);
            return;
        }
        const script = document.createElement("script");
        script.id = "gis-script";
        script.src = "https://accounts.google.com/gsi/client";
        script.async = true;
        script.onload = () => resolve();
        script.onerror = reject;
        document.head.appendChild(script);
    });
}
async function pushEntryToGoogleCalendar(entry, accessToken) {
    const [y, m, d] = entry.dateKey.split("-").map(Number);
    const dateObj = new Date(y, m - 1, d);
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const title = `${entry.type === "diary" ? "🎨" : "📝"} ${entry.text || (entry.type === "diary" ? "(제목 없는 일기)" : "(제목 없는 메모)")}`;
    const body = { summary: title };
    if (entry.color) {
        body.description = `색: ${colorNameFor(entry.color)}`;
        body.colorId = nearestGoogleColorId(entry.color);
    }
    if (entry.timed) {
        const startD = new Date(y, m - 1, d);
        startD.setHours(0, entry.startMin, 0, 0);
        const endD = new Date(y, m - 1, d);
        endD.setHours(0, entry.endMin, 0, 0);
        body.start = { dateTime: startD.toISOString(), timeZone: tz };
        body.end = { dateTime: endD.toISOString(), timeZone: tz };
    }
    else {
        const next = new Date(dateObj);
        next.setDate(next.getDate() + 1);
        body.start = { date: dateKey(dateObj) };
        body.end = { date: dateKey(next) };
    }
    const res = await fetch("https://www.googleapis.com/calendar/v3/calendars/primary/events", {
        method: "POST",
        headers: { "Authorization": `Bearer ${accessToken}`, "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    if (!res.ok)
        throw new Error(`HTTP ${res.status}`);
    return res.json();
}
function newCharacter(generation) {
    return {
        id: uid(),
        generation,
        species: SPECIES[Math.floor(Math.random() * SPECIES.length)],
        personality: PERSONALITIES[Math.floor(Math.random() * PERSONALITIES.length)],
        specialty: SPECIALTIES[Math.floor(Math.random() * SPECIALTIES.length)],
        taste: TASTES[Math.floor(Math.random() * TASTES.length)],
        mbti: MBTI_TYPES[Math.floor(Math.random() * MBTI_TYPES.length)],
        createdAt: new Date().toISOString(),
        tint: null, // 최근 기록 색으로 잠시 물듦
    };
}
// 예전 버전에서 저장된 캐릭터(특기/취향/MBTI 필드가 없음)를 불러올 때 빈 값을 채워줌
function migrateCharacter(c) {
    if (!c)
        return c;
    return {
        ...c,
        personality: c.personality || PERSONALITIES[Math.floor(Math.random() * PERSONALITIES.length)],
        specialty: c.specialty || SPECIALTIES[Math.floor(Math.random() * SPECIALTIES.length)],
        taste: c.taste || TASTES[Math.floor(Math.random() * TASTES.length)],
        mbti: c.mbti || MBTI_TYPES[Math.floor(Math.random() * MBTI_TYPES.length)],
    };
}
/* ============================== 말풍선 문구 생성기 ==============================
   실제 Claude API 호출 없이(정적 배포 앱이라 키를 넣을 수 없어) 성격·특기·취향·MBTI를
   조합해 매번 다른 자존감 문장을 만들어냅니다. MBTI의 E/I·T/F 축으로 말투 톤을 고르고,
   특기·취향 단어를 문장에 섞어 넣어 "그때그때 다르게" 느껴지도록 합니다. */
const ENC_OPENERS = {
    E: ["오늘도", "지금 이 순간", "너는", "있잖아,", "잘 들어봐,"],
    I: ["가만히 생각해보면", "조용히 말하자면", "속으로 늘 생각했어,", "천천히 말할게,", "너에게만 살짝 말하면,"],
};
const ENC_F_TEMPLATES = [
    (s, t) => `${s}를 할 때 네 마음이 제일 반짝이는 거 알아?`,
    (s, t) => `${t}를 좋아하는 네 마음, 그 자체로 참 예뻐.`,
    (s, t) => `누가 뭐래도 넌 있는 그대로 사랑스러운 존재야.`,
    (s, t) => `${t} 앞에서 웃는 네 모습이 나는 제일 좋아.`,
    (s, t) => `힘든 날에도 잘 버텨줘서 고마워, 넌 충분히 잘하고 있어.`,
];
const ENC_T_TEMPLATES = [
    (s, t) => `${s}, 그거 아무나 못 하는 거야. 넌 확실히 재능 있어.`,
    (s, t) => `데이터를 낼 것도 없이, 넌 매일 조금씩 나아지고 있어.`,
    (s, t) => `결론부터 말할게: 오늘도 넌 잘 해내고 있어.`,
    (s, t) => `${t}를 고르는 안목 하나만 봐도 넌 확실히 괜찮은 애야.`,
    (s, t) => `객관적으로 봐도, 너만큼 꾸준한 친구는 드물어.`,
];
const ENC_CLOSERS = {
    E: ["!", "! 오늘 하루도 파이팅이야!", "! 내가 응원할게!"],
    I: [".", ". 언제나 네 편이야.", ". 잊지 말아줘."],
};
function buildEncouragement(character) {
    if (!character)
        return "";
    const specialty = character.specialty || SPECIALTIES[0];
    const taste = character.taste || TASTES[0];
    const mbti = character.mbti || "INFP";
    const isE = mbti[0] === "E";
    const isF = mbti[2] === "F";
    const opener = (isE ? ENC_OPENERS.E : ENC_OPENERS.I)[Math.floor(Math.random() * 5)];
    const pool = isF ? ENC_F_TEMPLATES : ENC_T_TEMPLATES;
    const line = pool[Math.floor(Math.random() * pool.length)](specialty, taste);
    const closer = (isE ? ENC_CLOSERS.E : ENC_CLOSERS.I)[Math.floor(Math.random() * 3)];
    return `${opener} ${line}${closer}`;
}
/* ============================== SVG 캐릭터 렌더러 ============================== */
const IMAGE_SPECIES = ["cat", "dragon", "phoenix", "tiger"]; // 실제 업로드된 일러스트가 있는 종 — 4종 모두 완료
function characterImageSrc(species, stage) {
    if (!IMAGE_SPECIES.includes(species))
        return null;
    return `./characters/${species}_${stage}.png`;
}
function TamagotchiImage({ species, stage, maturity, mood, tint, size = 140, animate = true }) {
    const themeColor = SPECIES_THEME[species];
    const src = characterImageSrc(species, stage);
    const scale = 0.62 + (stage - 1) * 0.115; // 단계별 크기 — 손그림 버전과 동일한 성장 곡선
    const dim = Math.round(size * scale * 1.35);
    return (React.createElement("div", { style: { width: size, height: size, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" } },
        stage === 6 && (React.createElement("div", { className: animate ? "tama-aura" : "", style: {
                position: "absolute", width: dim * 1.5, height: dim * 1.5, borderRadius: "50%",
                background: `radial-gradient(circle, ${themeColor}55 0%, ${themeColor}22 45%, transparent 70%)`,
            } })),
        tint && (React.createElement("div", { className: "pulse-glow", style: {
                position: "absolute", width: dim * 1.3, height: dim * 1.3, borderRadius: "50%",
                background: `radial-gradient(circle, ${tint}66 0%, transparent 70%)`,
            } })),
        React.createElement("img", { src: src, alt: `${SPECIES_LABEL[species]} 캐릭터`, draggable: false, className: animate ? "tama-body" : "", style: { width: dim, height: dim, objectFit: "contain", position: "relative", imageRendering: "auto", filter: mood === "sad" ? "saturate(0.7) brightness(0.92)" : "none" } }),
        stage === 6 && (React.createElement("div", { className: animate ? "tama-sparkle" : "", style: { position: "absolute", inset: 0, pointerEvents: "none" } },
            React.createElement("svg", { width: "100%", height: "100%", viewBox: "0 0 100 100", style: { position: "absolute", inset: 0 } },
                React.createElement("circle", { cx: "14", cy: "26", r: "2", fill: "#FFF6D8" }),
                React.createElement("circle", { cx: "88", cy: "30", r: "1.6", fill: "#FFF6D8" }),
                React.createElement("circle", { cx: "20", cy: "78", r: "1.4", fill: "#FFF6D8" }),
                React.createElement("circle", { cx: "82", cy: "76", r: "1.8", fill: "#FFF6D8" }))))));
}
function TamagotchiSVG(props) {
    if (characterImageSrc(props.species, props.stage))
        return React.createElement(TamagotchiImage, { ...props });
    return React.createElement(TamagotchiSVGDrawn, { ...props });
}
function TamagotchiSVGDrawn({ species, stage, maturity, mood, tint, size = 140, animate = true }) {
    const themeColor = SPECIES_THEME[species];
    const pastelBody = lighten(themeColor, 0.55);
    const bodyColor = tint ? washColor(tint, pastelBody, 0.6) : pastelBody;
    const darkAccent = darken(themeColor, 0.4);
    const midAccent = darken(themeColor, 0.15);
    const eyeOpen = mood === "sleepy" ? 0.35 : mood === "sad" ? 0.55 : mood === "okay" ? 0.8 : 1;
    const scale = 0.62 + (stage - 1) * 0.115; // 단계별 스케일 — 더 크고 존재감 있게
    const earLen = 12 + maturity * 10;
    const patternOpacity = stage >= 3 ? 0.35 + maturity * 0.25 : 0;
    const showButterfly = stage >= 3 && (animate ? true : stage >= 3);
    // 종별 파츠 좌표 helper — 더 둥글고 귀엽게
    const earsPath = () => {
        if (species === "cat")
            return (React.createElement(React.Fragment, null,
                React.createElement("path", { d: `M70,${72 - earLen} L58,74 L84,76 Z`, fill: darkAccent }),
                React.createElement("path", { d: `M130,${72 - earLen} L142,74 L116,76 Z`, fill: darkAccent }),
                React.createElement("path", { d: `M72,${70 - earLen * 0.6} L66,72 L80,73 Z`, fill: "#F7C9D6", opacity: "0.8" }),
                React.createElement("path", { d: `M128,${70 - earLen * 0.6} L134,72 L120,73 Z`, fill: "#F7C9D6", opacity: "0.8" })));
        if (species === "tiger")
            return (React.createElement(React.Fragment, null,
                React.createElement("circle", { cx: "66", cy: 66 - earLen * 0.4, r: 11 + maturity * 3, fill: darkAccent }),
                React.createElement("circle", { cx: "134", cy: 66 - earLen * 0.4, r: 11 + maturity * 3, fill: darkAccent }),
                React.createElement("circle", { cx: "66", cy: 66 - earLen * 0.4, r: 5 + maturity * 1.4, fill: "#FDE7CE" }),
                React.createElement("circle", { cx: "134", cy: 66 - earLen * 0.4, r: 5 + maturity * 1.4, fill: "#FDE7CE" })));
        if (species === "dragon")
            return (React.createElement(React.Fragment, null,
                React.createElement("path", { d: `M74,68 Q66,${68 - earLen - 8} 80,${66 - earLen}`, stroke: darkAccent, strokeWidth: "6", fill: "none", strokeLinecap: "round" }),
                React.createElement("path", { d: `M126,68 Q134,${68 - earLen - 8} 120,${66 - earLen}`, stroke: darkAccent, strokeWidth: "6", fill: "none", strokeLinecap: "round" })));
        // phoenix — crest feathers
        return (React.createElement(React.Fragment, null,
            React.createElement("path", { d: `M100,62 Q90,${62 - earLen - 10} 80,${54 - earLen}`, stroke: darkAccent, strokeWidth: "5", fill: "none", strokeLinecap: "round" }),
            React.createElement("path", { d: `M100,62 Q100,${62 - earLen - 12} 100,${48 - earLen}`, stroke: darkAccent, strokeWidth: "5", fill: "none", strokeLinecap: "round" }),
            React.createElement("path", { d: `M100,62 Q110,${62 - earLen - 10} 120,${54 - earLen}`, stroke: darkAccent, strokeWidth: "5", fill: "none", strokeLinecap: "round" })));
    };
    const tailPath = () => {
        if (stage < 3)
            return null;
        if (species === "cat")
            return React.createElement("path", { d: "M136,120 Q168,110 162,76", stroke: darkAccent, strokeWidth: "9", fill: "none", strokeLinecap: "round" });
        if (species === "tiger")
            return React.createElement("path", { d: "M136,120 Q166,122 156,88", stroke: darkAccent, strokeWidth: "10", fill: "none", strokeLinecap: "round" });
        if (species === "dragon")
            return React.createElement("path", { d: "M136,120 Q174,128 164,94 Q178,98 180,80", stroke: darkAccent, strokeWidth: "9", fill: "none", strokeLinecap: "round" });
        return React.createElement("path", { d: "M134,122 Q168,144 156,98 Q178,110 178,82", stroke: "#F2994A", strokeWidth: "8", fill: "none", strokeLinecap: "round" });
    };
    const wings = stage >= 4 && (species === "dragon" || species === "phoenix");
    return (React.createElement("svg", { viewBox: "0 0 200 200", width: size, height: size, style: { overflow: "visible" } },
        React.createElement("g", { transform: `translate(100 112) scale(${scale}) translate(-100 -100)` },
            stage === 6 && (React.createElement("g", { className: animate ? "tama-aura" : "" },
                React.createElement("circle", { cx: "100", cy: "90", r: "94", fill: themeColor, opacity: "0.20" }),
                React.createElement("circle", { cx: "100", cy: "90", r: "74", fill: "#fff", opacity: "0.12" }))),
            React.createElement("ellipse", { cx: "100", cy: "170", rx: 42 + stage * 3, ry: "9", fill: "#000", opacity: "0.13" }),
            showButterfly && (React.createElement("g", { className: animate ? "tama-float" : "", transform: "translate(158,58) scale(0.8)", opacity: "0.9" },
                React.createElement("ellipse", { cx: "-4", cy: "0", rx: "7", ry: "5", fill: "#F0A8C6" }),
                React.createElement("ellipse", { cx: "4", cy: "0", rx: "7", ry: "5", fill: "#F7C9D6" }),
                React.createElement("line", { x1: "0", y1: "-4", x2: "0", y2: "5", stroke: darkAccent, strokeWidth: "1.4" }))),
            stage === 1 ? (React.createElement("g", null,
                React.createElement("ellipse", { cx: "100", cy: "112", rx: "50", ry: "58", fill: bodyColor, stroke: darkAccent, strokeWidth: "2.5" }),
                React.createElement("ellipse", { cx: "82", cy: "88", rx: "12", ry: "18", fill: "#fff", opacity: "0.4" }),
                [[80, 100], [118, 120], [95, 140], [120, 80]].map(([x, y], i) => (React.createElement("circle", { key: i, cx: x, cy: y, r: "4.5", fill: darkAccent, opacity: "0.4" }))))) : (React.createElement(React.Fragment, null,
                wings && (React.createElement(React.Fragment, null,
                    React.createElement("path", { d: species === "dragon" ? "M58,106 Q14,86 30,144 Q52,134 64,114" : "M58,102 Q8,82 22,146 Q48,130 64,110", fill: washColor(themeColor, "#000", 0.7), opacity: "0.88" }),
                    React.createElement("path", { d: species === "dragon" ? "M142,106 Q186,86 170,144 Q148,134 136,114" : "M142,102 Q192,82 178,146 Q152,130 136,110", fill: washColor(themeColor, "#000", 0.7), opacity: "0.88" }))),
                tailPath(),
                React.createElement("ellipse", { cx: "100", cy: "116", rx: "54", ry: "50", fill: bodyColor, stroke: darkAccent, strokeWidth: "3" }),
                React.createElement("ellipse", { cx: "100", cy: "132", rx: "30", ry: "20", fill: "#fff", opacity: "0.25" }),
                patternOpacity > 0 && species === "tiger" && (React.createElement("g", { opacity: patternOpacity, stroke: darkAccent, strokeWidth: "4.5", strokeLinecap: "round" },
                    React.createElement("path", { d: "M68,98 q7,11 0,22", fill: "none" }),
                    React.createElement("path", { d: "M84,90 q7,15 0,30", fill: "none" }),
                    React.createElement("path", { d: "M116,90 q-7,15 0,30", fill: "none" }),
                    React.createElement("path", { d: "M132,98 q-7,11 0,22", fill: "none" }))),
                patternOpacity > 0 && species === "dragon" && (React.createElement("g", { opacity: patternOpacity, fill: darkAccent }, [...Array(5)].map((_, i) => (React.createElement("circle", { key: i, cx: 78 + i * 11, cy: 98 + ((i % 2) * 9), r: "4" }))))),
                patternOpacity > 0 && species === "phoenix" && (React.createElement("g", { opacity: patternOpacity, stroke: "#F2994A", strokeWidth: "3.5", strokeLinecap: "round" },
                    React.createElement("path", { d: "M76,98 q11,22 0,40", fill: "none" }),
                    React.createElement("path", { d: "M124,98 q-11,22 0,40", fill: "none" }))),
                patternOpacity > 0 && species === "cat" && (React.createElement("g", { opacity: patternOpacity * 0.7, stroke: darkAccent, strokeWidth: "3.5", strokeLinecap: "round" },
                    React.createElement("path", { d: "M74,94 q9,5 0,11", fill: "none" }),
                    React.createElement("path", { d: "M126,94 q-9,5 0,11", fill: "none" }))),
                earsPath(),
                React.createElement("ellipse", { cx: "72", cy: "128", rx: "8", ry: "5", fill: "#F5A8B8", opacity: "0.6" }),
                React.createElement("ellipse", { cx: "128", cy: "128", rx: "8", ry: "5", fill: "#F5A8B8", opacity: "0.6" }),
                React.createElement("g", null,
                    React.createElement("ellipse", { cx: "82", cy: "114", rx: "8", ry: 8 * eyeOpen + 1.5, fill: "#2A2418" }),
                    React.createElement("ellipse", { cx: "118", cy: "114", rx: "8", ry: 8 * eyeOpen + 1.5, fill: "#2A2418" }),
                    React.createElement("circle", { cx: "85", cy: 110 - eyeOpen, r: "2.6", fill: "#fff" }),
                    React.createElement("circle", { cx: "121", cy: 110 - eyeOpen, r: "2.6", fill: "#fff" }),
                    React.createElement("circle", { cx: "80", cy: 117, r: "1.4", fill: "#fff", opacity: "0.85" }),
                    React.createElement("circle", { cx: "116", cy: 117, r: "1.4", fill: "#fff", opacity: "0.85" }),
                    mood === "glow" && (React.createElement(React.Fragment, null,
                        React.createElement("circle", { cx: "78", cy: "108", r: "1.6", fill: "#fff", opacity: "0.95" }),
                        React.createElement("circle", { cx: "122", cy: "108", r: "1.6", fill: "#fff", opacity: "0.95" })))),
                React.createElement("path", { d: mood === "sad" ? "M90,136 Q100,131 110,136" : "M90,133 Q100,141 110,133", stroke: "#2A2418", strokeWidth: "2.6", fill: "none", strokeLinecap: "round" }),
                stage >= 5 && (React.createElement("g", null,
                    React.createElement("path", { d: "M82,84 L92,98 L100,80 L108,98 L118,84 L113,102 L87,102 Z", fill: "#F2C94C", stroke: darken("#F2C94C", 0.3), strokeWidth: "1.5" }))),
                stage === 6 && (React.createElement("g", { className: animate ? "tama-sparkle" : "", fill: "#FFF6D8" },
                    React.createElement("circle", { cx: "42", cy: "76", r: "3.4" }),
                    React.createElement("circle", { cx: "160", cy: "88", r: "2.8" }),
                    React.createElement("circle", { cx: "56", cy: "154", r: "2.4" }),
                    React.createElement("circle", { cx: "148", cy: "154", r: "3" }),
                    React.createElement("circle", { cx: "100", cy: "30", r: "2.6" }))))))));
}
/* ============================== 작은 UI 조각들 ============================== */
const PALETTE_CATEGORIES = [
    { key: "vivid", label: "선명", list: PALETTE, shape: "circle" },
    { key: "pastel", label: "파스텔", list: PALETTE_PASTEL, shape: "circle" },
    { key: "water", label: "윤슬", list: PALETTE_WATER, shape: "shimmer" },
];
// 물결에 빛이 부서지는 "윤슬" 질감 — feSpecularLighting으로 잔물결 하이라이트를 만들어 색 위에 얹음
function ShimmerFilter({ filterId }) {
    return (React.createElement("filter", { id: filterId, x: "-50%", y: "-50%", width: "200%", height: "200%" },
        React.createElement("feTurbulence", { type: "fractalNoise", baseFrequency: "0.11 0.22", numOctaves: "3", seed: "7", result: "turb" }),
        React.createElement("feSpecularLighting", { in: "turb", surfaceScale: "2.4", specularConstant: "1.4", specularExponent: "22", lightingColor: "#ffffff", result: "spec" },
            React.createElement("fePointLight", { x: "8", y: "-14", z: "42" })),
        React.createElement("feComposite", { in: "spec", in2: "SourceGraphic", operator: "in", result: "specIn" }),
        React.createElement("feMerge", null,
            React.createElement("feMergeNode", { in: "SourceGraphic" }),
            React.createElement("feMergeNode", { in: "specIn" }))));
}
function ShimmerDefs({ filterId }) {
    return (React.createElement("svg", { width: "0", height: "0", style: { position: "absolute" }, "aria-hidden": "true" },
        React.createElement("defs", null,
            React.createElement(ShimmerFilter, { filterId: filterId }))));
}
function isWaterColor(hex) { return PALETTE_WATER.some((c) => c.hex === hex); }
function PaletteSwatchButton({ c, value, onChange, theme, shape, filterId }) {
    const active = value === c.hex;
    if (shape === "shimmer") {
        return (React.createElement("button", { onClick: () => onChange(c.hex), title: c.name, style: {
                width: 30, height: 30, padding: 0, borderRadius: "50%", cursor: "pointer", overflow: "hidden",
                border: active ? `3px solid ${theme.ink}` : `2px solid ${theme.border}`,
                boxShadow: active ? "0 0 0 2px " + theme.accent + "55" : "none",
                transform: active ? "scale(1.08)" : "scale(1)", transition: "all .15s",
            } },
            React.createElement("svg", { width: "30", height: "30", viewBox: "0 0 30 30" },
                React.createElement("circle", { cx: "15", cy: "15", r: "15", fill: c.hex, filter: `url(#${filterId})` }))));
    }
    return (React.createElement("button", { onClick: () => onChange(c.hex), title: c.name, style: {
            width: 30, height: 30, borderRadius: "50%", background: c.hex, cursor: "pointer",
            border: active ? `3px solid ${theme.ink}` : `2px solid ${theme.border}`,
            boxShadow: active ? "0 0 0 2px " + theme.accent + "55" : "none",
            transform: active ? "scale(1.08)" : "scale(1)", transition: "all .15s",
        } }));
}
function PaletteRow({ value, onChange, theme, allowNone, noneLabel = "색 없음" }) {
    const filterId = useRef("shimmer-" + Math.random().toString(36).slice(2)).current;
    const n = PALETTE_CATEGORIES.length;
    const initialIdx = PALETTE_CATEGORIES.findIndex((cat) => cat.list.some((c) => c.hex === value));
    const [activeIdx, setActiveIdx] = useState(initialIdx >= 0 ? initialIdx : 0); // 실제 카테고리 인덱스 (0..n-1, 탭 표시용)
    const scrollRef = useRef(null);
    const settleTimer = useRef(null);
    // 무한 스와이프: 맨 앞에 마지막 카테고리 복제본, 맨 뒤에 첫 카테고리 복제본을 붙여서
    // 끝에 닿으면 반대쪽 진짜 슬라이드로 위치만 순간 이동시켜 계속 넘어가는 것처럼 보이게 함
    const extended = [
        { ...PALETTE_CATEGORIES[n - 1], _cloneKey: "clone-start" },
        ...PALETTE_CATEGORIES,
        { ...PALETTE_CATEGORIES[0], _cloneKey: "clone-end" },
    ];
    useEffect(() => {
        const el = scrollRef.current;
        if (el)
            el.scrollLeft = (activeIdx + 1) * el.clientWidth; // extended 인덱스 기준 (실제 idx + 1)
    }, []);
    const goTo = (idx, smooth = true) => {
        setActiveIdx(idx);
        const el = scrollRef.current;
        if (el)
            el.scrollTo({ left: (idx + 1) * el.clientWidth, behavior: smooth ? "smooth" : "auto" });
    };
    const handleScroll = () => {
        const el = scrollRef.current;
        if (!el || el.clientWidth === 0)
            return;
        const extIdx = Math.round(el.scrollLeft / el.clientWidth);
        const realIdx = extIdx === 0 ? n - 1 : extIdx === n + 1 ? 0 : extIdx - 1;
        if (realIdx !== activeIdx)
            setActiveIdx(realIdx);
        // 스크롤이 멈춘 뒤(디바운스) 복제 슬라이드에 도달해 있으면 진짜 슬라이드 위치로 순간 이동
        if (settleTimer.current)
            clearTimeout(settleTimer.current);
        settleTimer.current = setTimeout(() => {
            const settledExtIdx = Math.round(el.scrollLeft / el.clientWidth);
            if (settledExtIdx === 0)
                el.scrollLeft = n * el.clientWidth;
            else if (settledExtIdx === n + 1)
                el.scrollLeft = 1 * el.clientWidth;
        }, 120);
    };
    return (React.createElement("div", null,
        React.createElement(ShimmerDefs, { filterId: filterId }),
        React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 8 } },
            allowNone && (React.createElement("button", { onClick: () => onChange(null), title: noneLabel, style: {
                    width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
                    border: `2px solid ${value === null ? theme.accent : theme.border}`,
                    background: theme.surface2, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                } },
                React.createElement(Icon, { name: "x", size: 12, color: theme.inkSoft }))),
            React.createElement("div", { style: { display: "flex", gap: 6 } }, PALETTE_CATEGORIES.map((cat, i) => (React.createElement("button", { key: cat.key, onClick: () => goTo(i), style: {
                    padding: "4px 11px", borderRadius: 999, fontSize: 11, cursor: "pointer",
                    border: `1px solid ${activeIdx === i ? theme.accent : theme.border}`,
                    background: activeIdx === i ? theme.accent + "22" : "transparent", color: theme.inkSoft,
                    fontFamily: "var(--font-body)",
                } }, cat.label))))),
        React.createElement("div", { ref: scrollRef, onScroll: handleScroll, className: "palette-scroll", style: {
                display: "flex", overflowX: "auto", scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch", scrollbarWidth: "none",
            } }, extended.map((cat, i) => (React.createElement("div", { key: cat._cloneKey || cat.key, style: { flex: "0 0 100%", scrollSnapAlign: "start", display: "flex", flexWrap: "wrap", gap: 8, paddingBottom: 2 } }, cat.list.map((c) => (React.createElement(PaletteSwatchButton, { key: c.hex, c: c, value: value, onChange: onChange, theme: theme, shape: cat.shape, filterId: filterId })))))))));
}
function SegmentBar({ segments, theme, height = 14, radius = 7 }) {
    const total = segments.reduce((s, x) => s + x.weight, 0);
    const shimmerId = useRef("segShimmer-" + Math.random().toString(36).slice(2)).current;
    if (total === 0)
        return (React.createElement("div", { style: { height, borderRadius: radius, background: theme.surface2, border: `1px solid ${theme.border}` } }));
    return (React.createElement(React.Fragment, null,
        React.createElement(ShimmerDefs, { filterId: shimmerId }),
        React.createElement("div", { style: { display: "flex", height, borderRadius: radius, overflow: "hidden", border: `1px solid ${theme.border}` } }, segments.map((s, i) => (React.createElement("div", { key: i, title: s.label, style: { width: `${(s.weight / total) * 100}%`, background: s.color, filter: isWaterColor(s.color) ? `url(#${shimmerId})` : undefined } }))))));
}
/* ============================== 뷰: 시간별 ============================== */
function HourView({ date, entries, theme, onCreate, onEdit }) {
    const dKey = dateKey(date);
    const dayEntries = entries.filter((e) => e.dateKey === dKey && e.timed).sort((a, b) => a.startMin - b.startMin);
    const isToday = dateKey(new Date()) === dKey;
    const nowMin = new Date().getHours() * 60 + new Date().getMinutes();
    const hourHeight = 44;
    const shimmerId = useRef("hourShimmer-" + Math.random().toString(36).slice(2)).current;
    return (React.createElement("div", null,
        React.createElement(ShimmerDefs, { filterId: shimmerId }),
        React.createElement("div", { style: { fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: theme.inkSoft, marginBottom: 10 } }, "\uBE48 \uC2DC\uAC04\uC744 \uB20C\uB7EC \uC2DC\uAC04\uB300\uB97C \uAE30\uB85D\uD558\uC138\uC694 \u00B7 24\uC2DC\uAC04 \uD0C0\uC784\uB77C\uC778"),
        React.createElement("div", { style: { position: "relative", border: `1px solid ${theme.border}`, borderRadius: 16, overflow: "hidden", background: theme.surface } },
            [...Array(24)].map((_, h) => {
                const blockEntries = dayEntries.filter((e) => e.startMin < (h + 1) * 60 && e.endMin > h * 60);
                return (React.createElement("div", { key: h, onClick: () => onCreate(h * 60, h * 60 + 60), style: {
                        height: hourHeight, borderBottom: `1px solid ${theme.border}`, display: "flex", cursor: "pointer",
                        position: "relative",
                    } },
                    React.createElement("div", { style: { width: 56, flexShrink: 0, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: theme.inkSoft, padding: "4px 8px", textAlign: "right" } },
                        pad2(h),
                        ":00"),
                    React.createElement("div", { style: { flex: 1, position: "relative", borderLeft: `1px solid ${theme.border}` } }, blockEntries.map((e) => {
                        const segStart = Math.max(e.startMin, h * 60);
                        const segEnd = Math.min(e.endMin, (h + 1) * 60);
                        const top = ((segStart - h * 60) / 60) * hourHeight;
                        const height = Math.max(6, ((segEnd - segStart) / 60) * hourHeight);
                        const water = e.color && isWaterColor(e.color);
                        return (React.createElement("div", { key: e.id, onClick: (ev) => { ev.stopPropagation(); onEdit(e); }, style: {
                                position: "absolute", left: 6, right: 6, top, height,
                                background: e.color ? e.color : theme.surface2,
                                filter: water ? `url(#${shimmerId})` : undefined,
                                border: e.type === "memo" ? `1.5px dashed ${theme.inkSoft}` : "none",
                                borderRadius: 6, padding: "2px 6px", overflow: "hidden",
                                color: e.color ? "#fff" : theme.ink, fontSize: 11, fontFamily: "var(--font-body)",
                                boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
                            } }, e.text || (e.type === "diary" ? "일기" : "메모")));
                    }))));
            }),
            isToday && (React.createElement("div", { style: { position: "absolute", left: 56, right: 0, top: (nowMin / 60) * hourHeight, height: 2, background: theme.accent, boxShadow: `0 0 6px ${theme.accent}` } })))));
}
/* ============================== 뷰: 일별 ============================== */
function DayView({ date, entries, theme, onQuickColor, onOpenHour, onCreateFullDay, onEdit, photo, onSetPhoto }) {
    const dKey = dateKey(date);
    const dayColor = computeDayColor(entries, dKey);
    const dayEntries = entries.filter((e) => e.dateKey === dKey).sort((a, b) => (a.timed ? a.startMin : -1) - (b.timed ? b.startMin : -1));
    const diaries = dayEntries.filter((e) => e.type === "diary" && e.color);
    const timed = diaries.filter((e) => e.timed);
    const segments = timed.length > 0
        ? timed.map((e) => ({ color: e.color, weight: Math.max(1, e.endMin - e.startMin), label: e.text || "일기" }))
        : diaries.map((e) => ({ color: e.color, weight: 1, label: e.text || "일기" }));
    const handlePhotoPick = (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = () => onSetPhoto(reader.result);
        reader.readAsDataURL(file);
        ev.target.value = ""; // 같은 파일 다시 선택해도 onChange가 발생하도록
    };
    return (React.createElement("div", null,
        React.createElement("div", { style: {
                borderRadius: 24, marginBottom: 20, background: theme.surface,
                border: `1px solid ${theme.border}`, position: "relative", overflow: "hidden",
                boxShadow: dayColor ? `0 8px 30px ${dayColor}22` : "none", minHeight: 118,
            } },
            React.createElement(CrayonStrokes, { segments: segments, theme: theme, seedKey: dKey }),
            React.createElement("div", { style: { position: "absolute", inset: 0, background: `linear-gradient(115deg, ${theme.surface}D9 30%, ${theme.surface}66 68%, transparent 100%)` } }),
            React.createElement("div", { style: { position: "relative", padding: "28px 24px" } },
                React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 26, color: theme.ink } },
                    date.getMonth() + 1,
                    "\uC6D4 ",
                    date.getDate(),
                    "\uC77C"),
                React.createElement("div", { style: { fontFamily: "var(--font-body)", fontSize: 13, color: theme.inkSoft, marginTop: 4 } }, dayColor ? "오늘 어우러진 색들" : "아직 색이 채워지지 않았어요")),
            React.createElement("input", { id: "day-photo-input", type: "file", accept: "image/*", capture: "environment", style: { display: "none" }, onChange: handlePhotoPick }),
            photo ? (React.createElement("img", { src: photo, alt: "\uC624\uB298\uC758 \uC0AC\uC9C4", onClick: () => { var _a; return (_a = document.getElementById("day-photo-input")) === null || _a === void 0 ? void 0 : _a.click(); }, style: { position: "absolute", top: 16, right: 16, width: 56, height: 56, borderRadius: 12, objectFit: "cover", cursor: "pointer", border: `2px solid ${theme.surface}`, boxShadow: "0 4px 14px rgba(0,0,0,0.25)" } })) : (React.createElement("button", { onClick: () => { var _a; return (_a = document.getElementById("day-photo-input")) === null || _a === void 0 ? void 0 : _a.click(); }, style: { position: "absolute", top: 20, right: 20, background: theme.nebula ? "rgba(255,255,255,0.18)" : `${theme.ink}14`, border: "none", borderRadius: 12, padding: 8, cursor: "pointer" } },
                React.createElement(Icon, { name: "camera", size: 18, color: theme.ink })))),
        React.createElement("div", { style: { marginBottom: 18 } },
            React.createElement("div", { style: { fontSize: 12, color: theme.inkSoft, marginBottom: 6, fontFamily: "'JetBrains Mono', monospace" } }, "\uC0C9 \uAD6C\uC131"),
            React.createElement(SegmentBar, { segments: segments, theme: theme }),
            segments.length > 0 && (React.createElement("div", { style: { display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 } }, segments.map((s, i) => (React.createElement("div", { key: i, style: { display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: theme.inkSoft, fontFamily: "var(--font-body)" } },
                React.createElement("span", { style: { width: 9, height: 9, borderRadius: "50%", background: s.color, display: "inline-block" } }),
                s.label)))))),
        React.createElement("div", { style: { marginBottom: 18 } },
            React.createElement("div", { style: { fontSize: 12, color: theme.inkSoft, marginBottom: 8, fontFamily: "'JetBrains Mono', monospace" } }, "\uC6D0\uD074\uB9AD \uD558\uB8E8\uC0C9 \uC9C0\uC815"),
            React.createElement(PaletteRow, { value: null, onChange: (c) => c && onCreateFullDay(c), theme: theme, allowNone: false })),
        React.createElement("button", { onClick: onOpenHour, style: {
                width: "100%", padding: "12px", borderRadius: 14, border: `1px dashed ${theme.border}`,
                background: "transparent", color: theme.inkSoft, fontFamily: "var(--font-body)", fontSize: 13,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6, cursor: "pointer", marginBottom: 20,
            } },
            React.createElement(Icon, { name: "clock", size: 15 }),
            " \uC2DC\uAC04\uB300\uBCC4\uB85C \uAE30\uB85D\uD558\uAE30"),
        React.createElement("div", { style: { fontSize: 12, color: theme.inkSoft, marginBottom: 8, fontFamily: "'JetBrains Mono', monospace" } }, "\uAE30\uB85D \uB9AC\uC2A4\uD2B8"),
        React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } },
            dayEntries.length === 0 && React.createElement("div", { style: { color: theme.inkSoft, fontSize: 13, fontFamily: "var(--font-body)" } }, "\uC544\uC9C1 \uAE30\uB85D\uC774 \uC5C6\uC5B4\uC694."),
            dayEntries.map((e) => (React.createElement("div", { key: e.id, onClick: () => onEdit(e), style: {
                    display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 12,
                    background: theme.surface, border: `1px solid ${theme.border}`, cursor: "pointer",
                } },
                e.color
                    ? React.createElement("span", { style: { width: 14, height: 14, borderRadius: "50%", background: e.color, flexShrink: 0 } })
                    : React.createElement("span", { style: { width: 14, height: 14, borderRadius: "50%", border: `1.5px dashed ${theme.inkSoft}`, flexShrink: 0 } }),
                React.createElement("div", { style: { flex: 1, minWidth: 0 } },
                    React.createElement("div", { style: { fontSize: 13, color: theme.ink, fontFamily: "var(--font-body)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, e.text || (e.type === "diary" ? "(제목 없는 일기)" : "(제목 없는 메모)")),
                    React.createElement("div", { style: { fontSize: 11, color: theme.inkSoft, fontFamily: "'JetBrains Mono', monospace" } },
                        e.type === "diary" ? "일기" : "메모",
                        " ",
                        e.timed ? `· ${fmtMin(e.startMin)}–${fmtMin(e.endMin)}` : "· 하루 전체"))))))));
}
/* ============================== 뷰: 월별 ============================== */
// 무한 스와이프 + 자동 슬라이드 사진 캐러셀 (월별 히어로 오른쪽에 그 달 사진들을 보여줌)
function PhotoCarousel({ photos, theme }) {
    const n = photos.length;
    const size = 60;
    const scrollRef = useRef(null);
    const settleTimer = useRef(null);
    const extended = n > 1 ? [photos[n - 1], ...photos, photos[0]] : photos;
    useEffect(() => {
        const el = scrollRef.current;
        if (el && n > 1)
            el.scrollLeft = el.clientWidth;
    }, [n]);
    useEffect(() => {
        if (n <= 1)
            return;
        const timer = setInterval(() => {
            const el = scrollRef.current;
            if (!el)
                return;
            el.scrollTo({ left: el.scrollLeft + el.clientWidth, behavior: "smooth" });
        }, 3200);
        return () => clearInterval(timer);
    }, [n]);
    const handleScroll = () => {
        const el = scrollRef.current;
        if (!el || el.clientWidth === 0 || n <= 1)
            return;
        if (settleTimer.current)
            clearTimeout(settleTimer.current);
        settleTimer.current = setTimeout(() => {
            const extIdx = Math.round(el.scrollLeft / el.clientWidth);
            if (extIdx === 0)
                el.scrollLeft = n * el.clientWidth;
            else if (extIdx === n + 1)
                el.scrollLeft = 1 * el.clientWidth;
        }, 120);
    };
    if (n === 0)
        return null; // 훅 호출을 전부 마친 뒤에 조건부 반환 (Rules of Hooks 준수)
    return (React.createElement("div", { style: {
            width: size, height: size, borderRadius: 14, overflow: "hidden", flexShrink: 0,
            border: `1px solid ${theme.border}`, boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
        } },
        React.createElement("div", { ref: scrollRef, onScroll: handleScroll, className: "palette-scroll", style: {
                display: "flex", width: "100%", height: "100%", overflowX: "auto", scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch",
            } }, extended.map((src, i) => (React.createElement("img", { key: i, src: src, alt: "\uC774 \uB2EC\uC758 \uC0AC\uC9C4", draggable: false, style: { width: size, height: size, objectFit: "cover", flexShrink: 0, scrollSnapAlign: "start" } }))))));
}
function MonthView({ year, month, entries, theme, onPickDay, dayPhotos }) {
    const n = daysInMonth(year, month);
    const firstDow = new Date(year, month, 1).getDay();
    const shimmerId = useRef("monthShimmer-" + Math.random().toString(36).slice(2)).current;
    const bloomColors = useMemo(() => {
        const pairs = [];
        for (let d = 1; d <= n; d++) {
            const dKey = dateKey(new Date(year, month, d));
            const c = computeDayColor(entries, dKey);
            if (c)
                pairs.push([c, dayWeight(entries, dKey)]);
        }
        return groupColorWeights(pairs);
    }, [entries, year, month, n]);
    const monthPhotos = useMemo(() => {
        const prefix = `${year}-${pad2(month + 1)}-`;
        return Object.keys(dayPhotos || {}).filter((k) => k.startsWith(prefix)).sort().map((k) => dayPhotos[k]);
    }, [dayPhotos, year, month]);
    const cells = [];
    for (let i = 0; i < firstDow; i++)
        cells.push(null);
    for (let d = 1; d <= n; d++)
        cells.push(d);
    return (React.createElement("div", null,
        React.createElement(ShimmerDefs, { filterId: shimmerId }),
        React.createElement("div", { style: { borderRadius: 20, marginBottom: 18, position: "relative", overflow: "hidden", border: `1px solid ${theme.border}`, background: theme.surface, minHeight: 108 } },
            React.createElement(ColorBloom, { colors: bloomColors, theme: theme, seedKey: `${year}-${month}` }),
            React.createElement("div", { style: { position: "absolute", inset: 0, background: `linear-gradient(115deg, ${theme.surface}D9 32%, ${theme.surface}66 66%, transparent 100%)` } }),
            React.createElement("div", { style: { position: "relative", padding: "22px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 } },
                React.createElement("div", null,
                    React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 22, color: theme.ink } },
                        year,
                        "\uB144 ",
                        month + 1,
                        "\uC6D4"),
                    React.createElement("div", { style: { fontSize: 12, color: theme.inkSoft, fontFamily: "var(--font-body)", marginTop: 10 } }, bloomColors.length > 0 ? "이 달에 어우러진 색들" : "아직 기록 없음")),
                React.createElement(PhotoCarousel, { photos: monthPhotos, theme: theme }))),
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6, marginBottom: 6 } }, ["일", "월", "화", "수", "목", "금", "토"].map((d) => (React.createElement("div", { key: d, style: { textAlign: "center", fontSize: 11, color: theme.inkSoft, fontFamily: "'JetBrains Mono', monospace" } }, d)))),
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6 } }, cells.map((d, i) => {
            if (d === null)
                return React.createElement("div", { key: i });
            const dKey = dateKey(new Date(year, month, d));
            const dayDiaries = entries.filter((e) => e.type === "diary" && e.dateKey === dKey && e.color);
            const timed = dayDiaries.filter((e) => e.timed);
            const memoColors = [...new Set(entries.filter((e) => e.type === "memo" && e.dateKey === dKey).map((e) => e.color || "#FDE68A"))].slice(0, 3);
            const photo = dayPhotos && dayPhotos[dKey];
            const isToday = dateKey(new Date()) === dKey;
            return (React.createElement("div", { key: i, onClick: () => onPickDay(d), style: {
                    aspectRatio: "1", borderRadius: 10, cursor: "pointer", position: "relative",
                    border: isToday ? `2px solid ${theme.accent}` : `1px solid ${theme.border}`,
                    background: theme.surface2,
                } },
                React.createElement("div", { style: { position: "absolute", inset: 0, borderRadius: 9, overflow: "hidden", display: "flex", flexDirection: "column" } }, timed.length > 0 ? (React.createElement("div", { style: { flex: 1, display: "flex", flexDirection: "column" } }, timed.sort((a, b) => a.startMin - b.startMin).map((e) => (React.createElement("div", { key: e.id, style: { flex: Math.max(1, e.endMin - e.startMin), background: e.color, filter: isWaterColor(e.color) ? `url(#${shimmerId})` : undefined } }))))) : dayDiaries.length > 0 ? (React.createElement("div", { style: { flex: 1, display: "flex", flexDirection: "column" } }, dayDiaries.map((e) => (React.createElement("div", { key: e.id, style: { flex: 1, background: e.color, filter: isWaterColor(e.color) ? `url(#${shimmerId})` : undefined } }))))) : React.createElement("div", { style: { flex: 1 } })),
                React.createElement("div", { style: {
                        position: "absolute", top: 3, left: 5, fontSize: 10, fontFamily: "'JetBrains Mono', monospace",
                        color: (timed.length > 0 || dayDiaries.length > 0) ? "#fff" : theme.inkSoft,
                        textShadow: (timed.length > 0 || dayDiaries.length > 0) ? "0 1px 2px rgba(0,0,0,0.4)" : "none",
                    } }, d),
                memoColors.map((mc, mi) => (React.createElement("div", { key: mi, title: "\uBA54\uBAA8 \uC788\uC74C", style: {
                        position: "absolute", top: 4 + mi * 5, right: -9, width: 30, height: 7,
                        background: mc, transform: "rotate(45deg)", boxShadow: "0 1px 2px rgba(0,0,0,0.3)", zIndex: 2,
                    } }))),
                photo && (React.createElement("div", { title: "\uC0AC\uC9C4 \uC788\uC74C", style: {
                        position: "absolute", bottom: -3, right: -3, width: 16, height: 16, borderRadius: 3,
                        overflow: "hidden", border: "1.5px solid #fff", boxShadow: "0 1px 3px rgba(0,0,0,0.35)",
                        transform: "rotate(-8deg)", zIndex: 2,
                    } },
                    React.createElement("img", { src: photo, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } })))));
        }))));
}
/* ============================== 뷰: 연별 ============================== */
function YearView({ year, entries, theme, onPickMonth, dayPhotos }) {
    const monthColors = [...Array(12)].map((_, m) => computeMonthColor(entries, year, m));
    const bloomColors = useMemo(() => groupColorWeights(monthColors.map((c, i) => [c, coloredDaysInMonth(entries, year, i)])), [entries, year]);
    const yearPhotos = useMemo(() => {
        const prefix = `${year}-`;
        return Object.keys(dayPhotos || {}).filter((k) => k.startsWith(prefix)).sort().map((k) => dayPhotos[k]);
    }, [dayPhotos, year]);
    return (React.createElement("div", null,
        React.createElement("div", { style: {
                borderRadius: 24, marginBottom: 20, position: "relative", overflow: "hidden",
                background: theme.nebula ? `radial-gradient(circle at 50% 40%, ${theme.surface2}, ${theme.canvas})` : theme.surface,
                border: `1px solid ${theme.border}`, minHeight: 150,
            } },
            React.createElement(ColorBloom, { colors: bloomColors, theme: theme, seedKey: `year-${year}` }),
            React.createElement("div", { style: { position: "relative", padding: "34px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 } },
                React.createElement("div", null,
                    React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 26, color: theme.ink } },
                        year,
                        "\uB144"),
                    React.createElement("div", { style: { fontSize: 12, color: theme.inkSoft, fontFamily: "var(--font-body)", marginTop: 10 } }, bloomColors.length > 0 ? "올해 어우러진 색들" : "아직 기록 없음")),
                React.createElement(PhotoCarousel, { photos: yearPhotos, theme: theme }))),
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 } }, monthColors.map((c, i) => {
            const memoColors = [...new Set(entries.filter((e) => e.type === "memo" && e.dateKey && e.dateKey.startsWith(`${year}-${pad2(i + 1)}-`)).map((e) => e.color || "#FDE68A"))].slice(0, 3);
            const monthPrefix = `${year}-${pad2(i + 1)}-`;
            const monthHasPhoto = Object.keys(dayPhotos || {}).some((k) => k.startsWith(monthPrefix));
            const firstPhotoKey = Object.keys(dayPhotos || {}).filter((k) => k.startsWith(monthPrefix)).sort()[0];
            return (React.createElement("div", { key: i, onClick: () => onPickMonth(i), style: {
                    borderRadius: 14, padding: "16px 12px", cursor: "pointer", border: `1px solid ${theme.border}`,
                    background: c ? washColor(c, theme.surface, 0.85) : theme.surface2, position: "relative",
                } },
                React.createElement("div", { style: { width: 20, height: 20, borderRadius: "50%", background: c || theme.surface2, marginBottom: 8, border: `1px solid ${theme.border}` } }),
                React.createElement("div", { style: { fontFamily: "var(--font-body)", fontSize: 13, color: theme.ink } },
                    i + 1,
                    "\uC6D4"),
                memoColors.map((mc, mi) => (React.createElement("div", { key: mi, title: "\uBA54\uBAA8 \uC788\uC74C", style: {
                        position: "absolute", top: 4 + mi * 5, right: -9, width: 30, height: 7,
                        background: mc, transform: "rotate(45deg)", boxShadow: "0 1px 2px rgba(0,0,0,0.3)", zIndex: 2,
                    } }))),
                monthHasPhoto && firstPhotoKey && (React.createElement("div", { title: "\uC0AC\uC9C4 \uC788\uC74C", style: {
                        position: "absolute", bottom: -3, right: -3, width: 18, height: 18, borderRadius: 3,
                        overflow: "hidden", border: "1.5px solid #fff", boxShadow: "0 1px 3px rgba(0,0,0,0.35)",
                        transform: "rotate(-8deg)", zIndex: 2,
                    } },
                    React.createElement("img", { src: dayPhotos[firstPhotoKey], alt: "", style: { width: "100%", height: "100%", objectFit: "cover" } })))));
        }))));
}
/* ============================== 기록 작성 모달 ============================== */
function EntryModal({ theme, draft, setDraft, onSave, onDelete, onClose }) {
    if (!draft)
        return null;
    const isDiary = draft.type === "diary";
    return (React.createElement("div", { style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 50 }, onClick: onClose },
        React.createElement("div", { onClick: (e) => e.stopPropagation(), style: {
                width: "100%", maxWidth: 440, background: theme.surface, borderRadius: "24px 24px 0 0", padding: 22,
                border: `1px solid ${theme.border}`, borderBottom: "none", maxHeight: "88vh", overflowY: "auto",
            } },
            React.createElement("div", { style: { width: 40, height: 4, borderRadius: 4, background: theme.border, margin: "0 auto 16px" } }),
            React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 16 } }, ["diary", "memo"].map((t) => (React.createElement("button", { key: t, onClick: () => setDraft({ ...draft, type: t, color: t === "diary" ? (draft.color || PALETTE[0].hex) : draft.color }), style: {
                    flex: 1, padding: "10px", borderRadius: 12, border: `1.5px solid ${draft.type === t ? theme.accent : theme.border}`,
                    background: draft.type === t ? theme.accent + "22" : "transparent", color: theme.ink, cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600,
                } },
                t === "diary" ? React.createElement(Icon, { name: "book-open", size: 15 }) : React.createElement(Icon, { name: "sticky-note", size: 15 }),
                " ",
                t === "diary" ? "일기" : "메모")))),
            React.createElement("textarea", { value: draft.text, onChange: (e) => setDraft({ ...draft, text: e.target.value }), placeholder: isDiary ? "오늘 하루는 어땠나요?" : "메모를 남겨보세요", style: {
                    width: "100%", minHeight: 84, borderRadius: 14, border: `1px solid ${theme.border}`, padding: 12,
                    background: theme.surface2, color: theme.ink, fontFamily: "var(--font-body)", fontSize: 14, resize: "vertical", marginBottom: 16, boxSizing: "border-box",
                } }),
            React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 } },
                React.createElement("div", { style: { fontSize: 12, color: theme.inkSoft, fontFamily: "'JetBrains Mono', monospace" } },
                    React.createElement(Icon, { name: "palette", size: 12, style: { verticalAlign: -2, marginRight: 4 } }),
                    isDiary ? "색 (필수)" : "색 (선택)")),
            React.createElement("div", { style: { marginBottom: 18 } },
                React.createElement(PaletteRow, { value: draft.color, onChange: (c) => setDraft({ ...draft, color: c }), theme: theme, allowNone: !isDiary })),
            React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 } },
                React.createElement("div", { style: { fontSize: 13, color: theme.ink, fontFamily: "var(--font-body)", display: "flex", alignItems: "center", gap: 6 } },
                    React.createElement(Icon, { name: "clock", size: 14 }),
                    " \uC2DC\uAC04\uB300 \uC9C0\uC815"),
                React.createElement("button", { onClick: () => { var _a, _b; return setDraft({ ...draft, timed: !draft.timed, startMin: (_a = draft.startMin) !== null && _a !== void 0 ? _a : 540, endMin: (_b = draft.endMin) !== null && _b !== void 0 ? _b : 600 }); }, style: {
                        width: 44, height: 26, borderRadius: 13, border: "none", cursor: "pointer",
                        background: draft.timed ? theme.accent : theme.border, position: "relative", transition: "background .15s",
                    } },
                    React.createElement("span", { style: { position: "absolute", top: 3, left: draft.timed ? 21 : 3, width: 20, height: 20, borderRadius: "50%", background: "#fff", transition: "left .15s" } }))),
            draft.timed && (React.createElement("div", { style: { display: "flex", gap: 10, marginBottom: 18 } },
                React.createElement("label", { style: { flex: 1, fontSize: 11, color: theme.inkSoft, fontFamily: "'JetBrains Mono', monospace" } },
                    "\uC2DC\uC791",
                    React.createElement("input", { type: "time", value: `${pad2(Math.floor(draft.startMin / 60))}:${pad2(draft.startMin % 60)}`, onChange: (e) => { const [h, m] = e.target.value.split(":").map(Number); setDraft({ ...draft, startMin: h * 60 + m }); }, style: { display: "block", width: "100%", marginTop: 4, padding: 8, borderRadius: 8, border: `1px solid ${theme.border}`, background: theme.surface2, color: theme.ink, boxSizing: "border-box" } })),
                React.createElement("label", { style: { flex: 1, fontSize: 11, color: theme.inkSoft, fontFamily: "'JetBrains Mono', monospace" } },
                    "\uC885\uB8CC",
                    React.createElement("input", { type: "time", value: `${pad2(Math.floor(draft.endMin / 60))}:${pad2(draft.endMin % 60)}`, onChange: (e) => { const [h, m] = e.target.value.split(":").map(Number); setDraft({ ...draft, endMin: h * 60 + m }); }, style: { display: "block", width: "100%", marginTop: 4, padding: 8, borderRadius: 8, border: `1px solid ${theme.border}`, background: theme.surface2, color: theme.ink, boxSizing: "border-box" } })))),
            React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 12 } },
                React.createElement("a", { href: googleCalendarAddUrl(draft), target: "_blank", rel: "noopener noreferrer", style: {
                        flex: 1, textAlign: "center", padding: "9px 10px", borderRadius: 10, border: `1px solid ${theme.border}`,
                        background: theme.surface2, color: theme.ink, fontFamily: "var(--font-body)", fontSize: 12, textDecoration: "none",
                        display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                    } },
                    React.createElement(Icon, { name: "upload", size: 13 }),
                    " Google \uCE98\uB9B0\uB354\uC5D0 \uCD94\uAC00"),
                React.createElement("button", { onClick: () => downloadICS([draft], `atelier-${draft.dateKey}.ics`), style: {
                        flex: 1, padding: "9px 10px", borderRadius: 10, border: `1px solid ${theme.border}`,
                        background: theme.surface2, color: theme.ink, fontFamily: "var(--font-body)", fontSize: 12, cursor: "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                    } },
                    React.createElement(Icon, { name: "download", size: 13 }),
                    " .ics\uB85C \uC800\uC7A5")),
            React.createElement("div", { style: { display: "flex", gap: 10 } },
                draft.id && (React.createElement("button", { onClick: () => onDelete(draft.id), style: {
                        padding: "12px 16px", borderRadius: 12, border: `1px solid ${theme.border}`, background: "transparent",
                        color: "#C1440E", fontFamily: "var(--font-body)", fontSize: 13, cursor: "pointer",
                    } }, "\uC0AD\uC81C")),
                React.createElement("button", { onClick: onSave, disabled: isDiary && !draft.color, style: {
                        flex: 1, padding: "12px 16px", borderRadius: 12, border: "none",
                        background: (isDiary && !draft.color) ? theme.border : theme.accent, color: "#fff",
                        fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 700, cursor: (isDiary && !draft.color) ? "not-allowed" : "pointer",
                    } }, "\uC800\uC7A5\uD558\uAE30")))));
}
/* ============================== 캐릭터 정보 모달 ============================== */
function CharacterModal({ theme, character, stageInfo, maturity, ageDays, mood, entryCount, history, onEnding, onClose }) {
    const next = nextStageInfo(stageInfo.stage);
    const progress = next ? Math.min(1, Math.max((ageDays - stageInfo.days) / Math.max(1, next.days - stageInfo.days), entryCount / Math.max(1, next.entries))) : 1;
    const weeks = Math.floor(ageDays / 7);
    const months = Math.floor(ageDays / 30);
    const [msg, setMsg] = useState(() => buildEncouragement(character));
    return (React.createElement("div", { style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 20 }, onClick: onClose },
        React.createElement("div", { onClick: (e) => e.stopPropagation(), style: {
                width: "100%", maxWidth: 400, background: theme.surface, borderRadius: 24, padding: 24,
                border: `1px solid ${theme.border}`, maxHeight: "86vh", overflowY: "auto",
            } },
            React.createElement("div", { style: { display: "flex", justifyContent: "flex-end" } },
                React.createElement("button", { onClick: onClose, style: { background: "none", border: "none", cursor: "pointer" } },
                    React.createElement(Icon, { name: "x", size: 18, color: theme.inkSoft }))),
            React.createElement("div", { style: { display: "flex", justifyContent: "center", marginBottom: 4 } },
                React.createElement(TamagotchiSVG, { species: character.species, stage: stageInfo.stage, maturity: maturity, mood: mood, tint: null, size: 220 })),
            React.createElement("div", { style: { display: "flex", justifyContent: "center", marginBottom: 8 } },
                React.createElement("div", { className: "speech-bubble", onClick: () => setMsg(buildEncouragement(character)), title: "\uD0ED\uD558\uBA74 \uB2E4\uB978 \uB9D0\uC744 \uD574\uC918\uC694", style: {
                        cursor: "pointer", maxWidth: 300, position: "relative", background: theme.surface2, border: `1px solid ${theme.border}`,
                        borderRadius: 16, padding: "10px 14px", fontFamily: "var(--font-body)", fontSize: 13, color: theme.ink, textAlign: "center",
                    } },
                    msg,
                    React.createElement("div", { style: { position: "absolute", top: -7, left: "50%", transform: "translateX(-50%) rotate(45deg)", width: 12, height: 12, background: theme.surface2, borderLeft: `1px solid ${theme.border}`, borderTop: `1px solid ${theme.border}` } }))),
            React.createElement("div", { style: { textAlign: "center", fontFamily: "var(--font-display)", fontSize: 20, color: theme.ink, marginTop: 10 } },
                SPECIES_LABEL[character.species],
                " \u00B7 ",
                character.generation,
                "\uC138\uB300"),
            React.createElement("div", { style: { textAlign: "center", fontSize: 12, color: theme.inkSoft, fontFamily: "var(--font-body)", marginBottom: 16 } },
                stageInfo.name,
                " (",
                stageInfo.sub,
                ") \u00B7 ",
                MOOD_META[mood].label),
            next && (React.createElement("div", { style: { marginBottom: 16 } },
                React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 11, color: theme.inkSoft, fontFamily: "'JetBrains Mono', monospace", marginBottom: 4 } },
                    React.createElement("span", null, "\uB2E4\uC74C \uB2E8\uACC4\uAE4C\uC9C0"),
                    React.createElement("span", null,
                        Math.round(progress * 100),
                        "%")),
                React.createElement("div", { style: { height: 8, borderRadius: 4, background: theme.surface2, overflow: "hidden" } },
                    React.createElement("div", { style: { width: `${progress * 100}%`, height: "100%", background: theme.accent } })))),
            React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontFamily: "var(--font-body)", fontSize: 12.5, color: theme.ink } }, [
                ["나이", `${ageDays}일 (${weeks}주 / ${months}개월)`],
                ["MBTI", character.mbti],
                ["성격", character.personality],
                ["특기", character.specialty],
                ["취향", character.taste],
                ["함께한 기록", `${entryCount}개`],
            ].map(([k, v]) => (React.createElement("div", { key: k, style: { background: theme.surface2, borderRadius: 10, padding: "8px 10px" } },
                React.createElement("div", { style: { color: theme.inkSoft, fontSize: 10.5, marginBottom: 2 } }, k),
                React.createElement("div", null, v))))),
            stageInfo.stage === 6 && (React.createElement("div", { style: { marginTop: 18 } },
                React.createElement("div", { style: { fontSize: 12, color: theme.inkSoft, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8 } }, "\uD658\uC6D0\uAE30 \uB3C4\uB2EC \u2014 \uC120\uD0DD\uD574\uC8FC\uC138\uC694"),
                React.createElement("div", { style: { display: "flex", gap: 8 } }, [["reincarnate", "환원"], ["rest", "영면"], ["elder", "노년"]].map(([k, label]) => (React.createElement("button", { key: k, onClick: () => onEnding(k), style: {
                        flex: 1, padding: "10px 6px", borderRadius: 10, border: `1px solid ${theme.border}`,
                        background: theme.surface2, color: theme.ink, fontSize: 12.5, cursor: "pointer", fontFamily: "var(--font-body)",
                    } }, label)))))),
            history.length > 0 && (React.createElement("div", { style: { marginTop: 18 } },
                React.createElement("div", { style: { fontSize: 12, color: theme.inkSoft, fontFamily: "'JetBrains Mono', monospace", marginBottom: 8 } }, "\uC774\uC804 \uC138\uB300"),
                React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, history.slice().reverse().map((h) => (React.createElement("div", { key: h.id, style: { fontSize: 12, color: theme.inkSoft, background: theme.surface2, borderRadius: 8, padding: "6px 10px", fontFamily: "var(--font-body)" } },
                    h.generation,
                    "\uC138\uB300 \u00B7 ",
                    SPECIES_LABEL[h.species],
                    " \u00B7 ",
                    h.personality,
                    " \u00B7 ",
                    h.ending === "reincarnate" ? "환원" : "영면")))))))));
}
/* ============================== 기록 관리 (전체/선택 삭제·편집, 검색, 백업) ============================== */
function ManageModal({ theme, entries, onClose, onEdit, onBulkDelete, onDeleteAll, onExport, onImport }) {
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState("all"); // all | diary | memo
    const [selected, setSelected] = useState(() => new Set());
    const filtered = entries
        .filter((e) => (filter === "all" ? true : e.type === filter))
        .filter((e) => !query.trim() || (e.text || "").toLowerCase().includes(query.trim().toLowerCase()) || e.dateKey.includes(query.trim()))
        .sort((a, b) => (a.dateKey < b.dateKey ? 1 : a.dateKey > b.dateKey ? -1 : 0));
    const toggle = (id) => setSelected((prev) => {
        const next = new Set(prev);
        next.has(id) ? next.delete(id) : next.add(id);
        return next;
    });
    const allChecked = filtered.length > 0 && filtered.every((e) => selected.has(e.id));
    const toggleAll = () => setSelected((prev) => {
        if (allChecked) {
            const next = new Set(prev);
            filtered.forEach((e) => next.delete(e.id));
            return next;
        }
        const next = new Set(prev);
        filtered.forEach((e) => next.add(e.id));
        return next;
    });
    const handleImportFile = (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = () => { try {
            onImport(JSON.parse(reader.result));
        }
        catch (e) {
            window.alert("파일을 읽을 수 없어요. 올바른 백업 파일인지 확인해주세요.");
        } };
        reader.readAsText(file);
        ev.target.value = "";
    };
    return (React.createElement("div", { style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 50 }, onClick: onClose },
        React.createElement("div", { onClick: (e) => e.stopPropagation(), style: {
                width: "100%", maxWidth: 440, background: theme.surface, borderRadius: "24px 24px 0 0", padding: 20,
                border: `1px solid ${theme.border}`, borderBottom: "none", maxHeight: "88vh", display: "flex", flexDirection: "column",
            } },
            React.createElement("div", { style: { width: 40, height: 4, borderRadius: 4, background: theme.border, margin: "0 auto 14px", flexShrink: 0 } }),
            React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12, flexShrink: 0 } },
                React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 18, color: theme.ink } }, "\uAE30\uB85D \uAD00\uB9AC"),
                React.createElement("button", { onClick: onClose, style: { background: "none", border: "none", cursor: "pointer" } },
                    React.createElement(Icon, { name: "x", size: 18, color: theme.inkSoft }))),
            React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 10, flexShrink: 0 } },
                React.createElement("button", { onClick: onExport, title: "\uBC31\uC5C5 \uD30C\uC77C(JSON)\uB85C \uB0B4\uBCF4\uB0B4\uAE30", style: {
                        flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "9px", borderRadius: 10,
                        border: `1px solid ${theme.border}`, background: theme.surface2, color: theme.inkSoft, fontSize: 12.5, cursor: "pointer", fontFamily: "var(--font-body)",
                    } },
                    React.createElement(Icon, { name: "download", size: 14 }),
                    " \uBC31\uC5C5 \uB0B4\uBCF4\uB0B4\uAE30"),
                React.createElement("label", { title: "\uBC31\uC5C5 \uD30C\uC77C\uC5D0\uC11C \uBCF5\uC6D0", style: {
                        flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "9px", borderRadius: 10,
                        border: `1px solid ${theme.border}`, background: theme.surface2, color: theme.inkSoft, fontSize: 12.5, cursor: "pointer", fontFamily: "var(--font-body)",
                    } },
                    React.createElement(Icon, { name: "upload", size: 14 }),
                    " \uBCF5\uC6D0\uD558\uAE30",
                    React.createElement("input", { type: "file", accept: "application/json", style: { display: "none" }, onChange: handleImportFile }))),
            React.createElement("button", { onClick: () => downloadICS(filtered.length > 0 ? filtered : entries, "atelier-diary.ics"), title: "\uAD6C\uAE00 \uCE98\uB9B0\uB354\u00B7\uC0BC\uC131 \uCE98\uB9B0\uB354 \uB4F1 \uC5B4\uB5A4 \uCE98\uB9B0\uB354 \uC571\uC5D0\uB3C4 \uAC00\uC838\uC62C \uC218 \uC788\uB294 \uD45C\uC900 \uD30C\uC77C\uB85C \uB0B4\uBCF4\uB0B4\uAE30", style: {
                    width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "9px", borderRadius: 10,
                    border: `1px solid ${theme.border}`, background: theme.surface2, color: theme.inkSoft, fontSize: 12.5, cursor: "pointer",
                    fontFamily: "var(--font-body)", marginBottom: 10, flexShrink: 0,
                } },
                React.createElement(Icon, { name: "calendar-days", size: 14 }),
                " \uCE98\uB9B0\uB354\uB85C \uB0B4\uBCF4\uB0B4\uAE30 (.ics \u00B7 \uC9C0\uAE08 \uBCF4\uC774\uB294 \uBAA9\uB85D)"),
            React.createElement("div", { style: { position: "relative", marginBottom: 10, flexShrink: 0 } },
                React.createElement(Icon, { name: "search", size: 14, color: theme.inkSoft, style: { position: "absolute", left: 10, top: 10 } }),
                React.createElement("input", { value: query, onChange: (e) => setQuery(e.target.value), placeholder: "\uB0B4\uC6A9\uC774\uB098 \uB0A0\uC9DC(YYYY-MM-DD)\uB85C \uAC80\uC0C9", style: {
                        width: "100%", padding: "8px 10px 8px 32px", borderRadius: 10, border: `1px solid ${theme.border}`,
                        background: theme.surface2, color: theme.ink, fontFamily: "var(--font-body)", fontSize: 12.5, boxSizing: "border-box",
                    } })),
            React.createElement("div", { style: { display: "flex", gap: 6, marginBottom: 10, flexShrink: 0 } }, [["all", "전체"], ["diary", "일기만"], ["memo", "메모만"]].map(([k, label]) => (React.createElement("button", { key: k, onClick: () => setFilter(k), style: {
                    padding: "5px 12px", borderRadius: 999, fontSize: 11.5, cursor: "pointer",
                    border: `1px solid ${filter === k ? theme.accent : theme.border}`,
                    background: filter === k ? theme.accent + "22" : "transparent", color: theme.inkSoft, fontFamily: "var(--font-body)",
                } }, label)))),
            React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, flexShrink: 0 } },
                React.createElement("button", { onClick: toggleAll, style: { background: "none", border: "none", cursor: "pointer", fontSize: 12, color: theme.inkSoft, fontFamily: "var(--font-body)" } }, allChecked ? "전체 선택 해제" : `전체 선택 (${filtered.length})`),
                React.createElement("div", { style: { display: "flex", gap: 8 } },
                    selected.size > 0 && (React.createElement("button", { onClick: () => { if (window.confirm(`선택한 ${selected.size}개 기록을 삭제할까요?`)) {
                            onBulkDelete(selected);
                            setSelected(new Set());
                        } }, style: { fontSize: 12, color: "#C1440E", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-body)" } },
                        "\uC120\uD0DD \uC0AD\uC81C (",
                        selected.size,
                        ")")),
                    React.createElement("button", { onClick: () => { if (window.confirm("모든 기록을 삭제할까요? 이 작업은 되돌릴 수 없어요."))
                            onDeleteAll(); }, style: { fontSize: 12, color: "#C1440E", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-body)" } }, "\uC804\uCCB4 \uC0AD\uC81C"))),
            React.createElement("div", { style: { overflowY: "auto", flex: 1, display: "flex", flexDirection: "column", gap: 6 } },
                filtered.length === 0 && React.createElement("div", { style: { color: theme.inkSoft, fontSize: 13, fontFamily: "var(--font-body)", padding: "20px 0", textAlign: "center" } }, "\uAE30\uB85D\uC774 \uC5C6\uC5B4\uC694."),
                filtered.map((e) => (React.createElement("div", { key: e.id, style: {
                        display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 10,
                        background: theme.surface2, border: `1px solid ${theme.border}`,
                    } },
                    React.createElement("input", { type: "checkbox", checked: selected.has(e.id), onChange: () => toggle(e.id), style: { flexShrink: 0, width: 15, height: 15, cursor: "pointer" } }),
                    e.color
                        ? React.createElement("span", { style: { width: 12, height: 12, borderRadius: "50%", background: e.color, flexShrink: 0 } })
                        : React.createElement("span", { style: { width: 12, height: 12, borderRadius: "50%", border: `1.5px dashed ${theme.inkSoft}`, flexShrink: 0 } }),
                    React.createElement("div", { onClick: () => onEdit(e), style: { flex: 1, minWidth: 0, cursor: "pointer" } },
                        React.createElement("div", { style: { fontSize: 12.5, color: theme.ink, fontFamily: "var(--font-body)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, e.text || (e.type === "diary" ? "(제목 없는 일기)" : "(제목 없는 메모)")),
                        React.createElement("div", { style: { fontSize: 10.5, color: theme.inkSoft, fontFamily: "'JetBrains Mono', monospace" } },
                            e.dateKey,
                            " \u00B7 ",
                            e.type === "diary" ? "일기" : "메모",
                            e.timed ? ` · ${fmtMin(e.startMin)}–${fmtMin(e.endMin)}` : "")))))))));
}
function DateJumpModal({ theme, level, cursorDate, onJump, onClose }) {
    const y = cursorDate.getFullYear(), m = cursorDate.getMonth() + 1, d = cursorDate.getDate();
    const [yearVal, setYearVal] = useState(y);
    const [monthVal, setMonthVal] = useState(m);
    const [dayVal, setDayVal] = useState(d);
    const inputStyle = { display: "block", width: "100%", marginTop: 4, padding: 8, borderRadius: 8, border: `1px solid ${theme.border}`, background: theme.surface2, color: theme.ink, boxSizing: "border-box", fontFamily: "'JetBrains Mono', monospace" };
    const handleSubmit = () => {
        const yy = Math.max(1, Math.min(9999, Number(yearVal) || y));
        if (level === "year") {
            onJump(new Date(yy, 0, 1));
            return;
        }
        const mm = Math.max(1, Math.min(12, Number(monthVal) || m));
        if (level === "month") {
            onJump(new Date(yy, mm - 1, 1));
            return;
        }
        const maxDay = daysInMonth(yy, mm - 1);
        const dd = Math.max(1, Math.min(maxDay, Number(dayVal) || d));
        onJump(new Date(yy, mm - 1, dd));
    };
    return (React.createElement("div", { style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 20 }, onClick: onClose },
        React.createElement("div", { onClick: (e) => e.stopPropagation(), style: { width: "100%", maxWidth: 320, background: theme.surface, borderRadius: 20, padding: 22, border: `1px solid ${theme.border}` } },
            React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 } },
                React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 17, color: theme.ink } }, "\uB0A0\uC9DC\uB85C \uC774\uB3D9"),
                React.createElement("button", { onClick: onClose, style: { background: "none", border: "none", cursor: "pointer" } },
                    React.createElement(Icon, { name: "x", size: 18, color: theme.inkSoft }))),
            React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 18 } },
                React.createElement("label", { style: { flex: 1.3, fontSize: 11, color: theme.inkSoft } },
                    "\uC5F0\uB3C4",
                    React.createElement("input", { type: "number", value: yearVal, onChange: (e) => setYearVal(e.target.value), style: inputStyle })),
                level !== "year" && (React.createElement("label", { style: { flex: 1, fontSize: 11, color: theme.inkSoft } },
                    "\uC6D4",
                    React.createElement("input", { type: "number", min: "1", max: "12", value: monthVal, onChange: (e) => setMonthVal(e.target.value), style: inputStyle }))),
                (level === "day" || level === "hour") && (React.createElement("label", { style: { flex: 1, fontSize: 11, color: theme.inkSoft } },
                    "\uC77C",
                    React.createElement("input", { type: "number", min: "1", max: "31", value: dayVal, onChange: (e) => setDayVal(e.target.value), style: inputStyle })))),
            React.createElement("button", { onClick: handleSubmit, style: { width: "100%", padding: "12px", borderRadius: 12, border: "none", background: theme.accent, color: "#fff", fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 700, cursor: "pointer" } }, "\uC774\uB3D9\uD558\uAE30"))));
}
function SettingsModal({ theme, fontChoice, onSetFont, onClose }) {
    return (React.createElement("div", { style: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 20 }, onClick: onClose },
        React.createElement("div", { onClick: (e) => e.stopPropagation(), style: { width: "100%", maxWidth: 380, background: theme.surface, borderRadius: 20, padding: 22, border: `1px solid ${theme.border}`, maxHeight: "80vh", overflowY: "auto" } },
            React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 } },
                React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 17, color: theme.ink } }, "\uC124\uC815"),
                React.createElement("button", { onClick: onClose, style: { background: "none", border: "none", cursor: "pointer" } },
                    React.createElement(Icon, { name: "x", size: 18, color: theme.inkSoft }))),
            React.createElement("div", { style: { fontSize: 12, color: theme.inkSoft, fontFamily: "'JetBrains Mono', monospace", marginBottom: 10 } }, "\uAE00\uC528\uCCB4"),
            React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, FONT_OPTIONS.map((f) => (React.createElement("button", { key: f.id, onClick: () => onSetFont(f.id), style: {
                    textAlign: "left", padding: "12px 14px", borderRadius: 14, cursor: "pointer",
                    border: `1.5px solid ${fontChoice === f.id ? theme.accent : theme.border}`,
                    background: fontChoice === f.id ? theme.accent + "18" : theme.surface2,
                } },
                React.createElement("div", { style: { fontFamily: f.display, fontSize: 17, color: theme.ink, marginBottom: 2 } }, "\uC544\uB730\uB9AC\uC5D0 \uB2E4\uC774\uC5B4\uB9AC \u2014 \uAC00\uB098\uB2E4\uB77C Aa"),
                React.createElement("div", { style: { fontSize: 11, color: theme.inkSoft, fontFamily: "var(--font-body)" } }, f.label))))))));
}
function AtelierDiary() {
    const [themeKey, setThemeKey] = useState("dark");
    const theme = THEMES[themeKey];
    const [fontChoice, setFontChoice] = useState("default");
    const fontDef = FONT_OPTIONS.find((f) => f.id === fontChoice) || FONT_OPTIONS[0];
    const [entries, setEntries] = useState([]);
    const [character, setCharacter] = useState(null);
    const [history, setHistory] = useState([]);
    const [loaded, setLoaded] = useState(false);
    const [level, setLevel] = useState("month"); // hour | day | month | year
    const [cursorDate, setCursorDate] = useState(new Date());
    const [draft, setDraft] = useState(null);
    const [showCharModal, setShowCharModal] = useState(false);
    const [showManageModal, setShowManageModal] = useState(false);
    const [showDateJump, setShowDateJump] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [tintPulse, setTintPulse] = useState(null);
    const [homeMsg, setHomeMsg] = useState(null);
    const [dayPhotos, setDayPhotos] = useState({}); // 세션 메모리에만 유지 (새로고침 시 소실 — 스펙 5장)
    useEffect(() => { if (character && !homeMsg)
        setHomeMsg(buildEncouragement(character)); }, [character]);
    const saveTimer = useRef(null);
    useEffect(() => {
        (async () => {
            const e = await storageGet(K_ENTRIES, []);
            const c = await storageGet(K_CHAR, null);
            const h = await storageGet(K_HISTORY, []);
            const t = await storageGet(K_THEME, "dark");
            const fo = await storageGet(K_FONT, "default");
            setEntries(e);
            setCharacter(migrateCharacter(c) || newCharacter(1));
            setHistory(h);
            setThemeKey(THEMES[t] ? t : "dark");
            setFontChoice(FONT_OPTIONS.some((f) => f.id === fo) ? fo : "default");
            setLoaded(true);
        })();
    }, []);
    useEffect(() => { if (loaded)
        storageSet(K_ENTRIES, entries); }, [entries, loaded]);
    useEffect(() => { if (loaded && character)
        storageSet(K_CHAR, character); }, [character, loaded]);
    useEffect(() => { if (loaded)
        storageSet(K_HISTORY, history); }, [history, loaded]);
    useEffect(() => { if (loaded)
        storageSet(K_THEME, themeKey); }, [themeKey, loaded]);
    useEffect(() => { if (loaded)
        storageSet(K_FONT, fontChoice); }, [fontChoice, loaded]);
    const lastDiaryDate = useMemo(() => {
        const diaries = entries.filter((e) => e.type === "diary" && e.color);
        if (diaries.length === 0)
            return null;
        const sorted = diaries.map((e) => e.dateKey).sort();
        return sorted[sorted.length - 1];
    }, [entries]);
    const daysSinceLastDiary = useMemo(() => {
        if (!lastDiaryDate)
            return 99;
        const [y, m, d] = lastDiaryDate.split("-").map(Number);
        const last = new Date(y, m - 1, d);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        last.setHours(0, 0, 0, 0);
        return Math.round((today - last) / 86400000);
    }, [lastDiaryDate]);
    const ageDays = useMemo(() => {
        if (!character)
            return 0;
        const created = new Date(character.createdAt);
        return Math.max(0, Math.floor((new Date() - created) / 86400000));
    }, [character]);
    const entryCount = entries.filter((e) => e.type === "diary").length;
    const stageInfo = useMemo(() => getStageInfo(ageDays, entryCount), [ageDays, entryCount]);
    const maturity = useMemo(() => getMaturity(ageDays, stageInfo.stage), [ageDays, stageInfo]);
    const mood = getMood(daysSinceLastDiary);
    /* ---- 캐릭터를 "계속 살아있게": 서비스워커 등록 + 동적 파비콘 + 앱 배지 + 알림 넛지 ----
       참고: 웹/PWA는 OS 상태표시줄의 배터리 아이콘 자리를 직접 그릴 수 없습니다(그 영역은 OS가 소유).
       대신 아래 3가지로 "항상 인지되는 존재감"을 최대한 구현합니다:
       1) 탭 파비콘을 기분 색으로 실시간 틴트 (앱을 열어둔 동안)
       2) 홈 화면에 설치된 앱 아이콘에 뱃지 숫자 표시 (지원 브라우저: Chrome/Edge 등)
       3) 알림 권한을 받으면, 오래 기록이 없을 때 리마인더 알림 (기기/브라우저의 백그라운드 동기화 지원 범위 내)
       캐릭터의 나이/성장/기분은 앱이 꺼져 있던 동안에도 "경과된 실제 시간"으로 계산되므로,
       다시 열면 그동안 자란 모습이 바로 반영됩니다 — 계속 실행 중이 아니어도 "살아있던 것처럼" 보이는 방식입니다. */
    const [notifEnabled, setNotifEnabled] = useState(() => (typeof Notification !== "undefined" && Notification.permission === "granted"));
    useEffect(() => {
        if ("serviceWorker" in navigator) {
            navigator.serviceWorker.register("./service-worker.js").then((reg) => {
                // 지원 브라우저에서만 동작 (Android Chrome 설치형 PWA 등). 미지원 시 조용히 무시됩니다.
                if ("periodicSync" in reg) {
                    reg.periodicSync.register("mood-check", { minInterval: 20 * 60 * 60 * 1000 }).catch(() => { });
                }
            }).catch(() => { });
        }
    }, []);
    // 동적 파비콘: 기분/캐릭터 색으로 탭 아이콘을 실시간 갱신
    useEffect(() => {
        if (!character)
            return;
        const color = tintPulse || SPECIES_THEME[character.species];
        const c = document.createElement("canvas");
        c.width = 64;
        c.height = 64;
        const ctx = c.getContext("2d");
        ctx.clearRect(0, 0, 64, 64);
        ctx.beginPath();
        ctx.arc(32, 32, 28, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        if (mood === "sad") {
            ctx.globalAlpha = 0.55;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
        let link = document.querySelector("link[rel='icon']");
        if (!link) {
            link = document.createElement("link");
            link.rel = "icon";
            document.head.appendChild(link);
        }
        link.href = c.toDataURL("image/png");
    }, [character, mood, tintPulse]);
    // 앱 배지: 설치된 PWA 아이콘에 "마지막 기록 후 경과일" 표시 (지원 브라우저 한정)
    useEffect(() => {
        if (!("setAppBadge" in navigator))
            return;
        try {
            if (daysSinceLastDiary > 0 && daysSinceLastDiary < 99)
                navigator.setAppBadge(daysSinceLastDiary);
            else
                navigator.clearAppBadge();
        }
        catch (e) { /* ignore */ }
    }, [daysSinceLastDiary]);
    const requestNotif = async () => {
        if (typeof Notification === "undefined")
            return;
        const perm = await Notification.requestPermission();
        setNotifEnabled(perm === "granted");
        if (perm === "granted") {
            new Notification("아뜰리에 다이어리", { body: `${SPECIES_LABEL[character.species]}가 인사해요! 오늘 하루를 색으로 남겨볼까요?` });
        }
    };
    /* ---- 기록 저장 ---- */
    const openNewEntry = (opts = {}) => {
        setDraft({
            id: null, type: "diary", text: "", color: PALETTE[0].hex,
            timed: false, startMin: 540, endMin: 600,
            dateKey: dateKey(cursorDate), ...opts,
        });
    };
    const openEditEntry = (e) => setDraft({ ...e });
    const saveDraft = () => {
        if (draft.type === "diary" && !draft.color)
            return;
        setEntries((prev) => {
            if (draft.id)
                return prev.map((e) => (e.id === draft.id ? draft : e));
            return [...prev, { ...draft, id: uid(), createdAt: new Date().toISOString() }];
        });
        if (draft.color) {
            setTintPulse(draft.color);
            setCharacter((c) => ({ ...c, tint: draft.color }));
            setTimeout(() => { setTintPulse(null); setCharacter((c) => c ? { ...c, tint: null } : c); }, 2400);
        }
        setDraft(null);
    };
    const deleteDraft = (id) => { setEntries((prev) => prev.filter((e) => e.id !== id)); setDraft(null); };
    /* ---- 기록 관리(전체/선택 삭제, 백업 내보내기·복원) ---- */
    const bulkDeleteEntries = (idSet) => setEntries((prev) => prev.filter((e) => !idSet.has(e.id)));
    const deleteAllEntries = () => setEntries([]);
    const exportBackup = () => {
        const payload = { version: 1, exportedAt: new Date().toISOString(), entries, character, history };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `atelier-diary-backup-${dateKey(new Date())}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    const importBackup = (data) => {
        if (!data || !Array.isArray(data.entries)) {
            window.alert("올바른 백업 파일이 아니에요.");
            return;
        }
        if (!window.confirm(`백업 파일의 기록 ${data.entries.length}개로 복원할까요? 현재 기록은 모두 대체됩니다.`))
            return;
        setEntries(data.entries);
        if (data.character)
            setCharacter(migrateCharacter(data.character));
        if (Array.isArray(data.history))
            setHistory(data.history);
    };
    const editFromManage = (entry) => { setShowManageModal(false); openEditEntry(entry); };
    const handleEnding = (choice) => {
        setHistory((h) => [...h, { ...character, ending: choice, endedAt: new Date().toISOString() }]);
        if (choice === "elder") {
            setShowCharModal(false);
            return;
        } // 같은 캐릭터 유지, 성장 정지는 stage 6 그대로
        setCharacter(newCharacter((character.generation || 1) + 1));
        setShowCharModal(false);
    };
    /* ---- 내비게이션 ---- */
    const goPrev = () => {
        const d = new Date(cursorDate);
        if (level === "hour" || level === "day")
            d.setDate(d.getDate() - 1);
        else if (level === "month")
            d.setMonth(d.getMonth() - 1);
        else
            d.setFullYear(d.getFullYear() - 1);
        setCursorDate(d);
    };
    const goNext = () => {
        const d = new Date(cursorDate);
        if (level === "hour" || level === "day")
            d.setDate(d.getDate() + 1);
        else if (level === "month")
            d.setMonth(d.getMonth() + 1);
        else
            d.setFullYear(d.getFullYear() + 1);
        setCursorDate(d);
    };
    const headerLabel = () => {
        const y = cursorDate.getFullYear(), m = cursorDate.getMonth() + 1, d = cursorDate.getDate();
        if (level === "year")
            return `${y}년`;
        if (level === "month")
            return `${y}년 ${m}월`;
        return `${y}.${pad2(m)}.${pad2(d)}`;
    };
    if (!loaded) {
        return React.createElement("div", { style: { minHeight: "100vh", background: THEMES.dark.canvas } });
    }
    return (React.createElement("div", { style: {
            minHeight: "100vh", background: theme.canvas, color: theme.ink,
            fontFamily: "var(--font-body)", position: "relative",
            "--font-display": fontDef.display, "--font-body": fontDef.body,
            backgroundImage: theme.nebula ? `radial-gradient(circle at 20% 10%, ${theme.surface2} 0%, transparent 40%), radial-gradient(circle at 80% 30%, #2A3A5C 0%, transparent 35%)` : "none",
        } },
        React.createElement("style", null, `
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,600;1,500&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Gowun+Dodum&family=Gowun+Batang&family=Nanum+Pen+Script&family=Gaegu:wght@400;700&family=Nanum+Gothic:wght@400;700;800&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        button { font-family: inherit; }
        input[type=time] { font-family: 'JetBrains Mono', monospace; }
        @keyframes tamaBreath { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
        @keyframes tamaAura { 0%,100% { opacity: 0.8; } 50% { opacity: 1; } }
        @keyframes tamaSparkle { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }
        @keyframes pulseTint { 0% { transform: scale(1); } 30% { transform: scale(1.35); } 100% { transform: scale(1); } }
        @keyframes tamaFloat { 0%,100% { transform: translate(158px,58px) scale(0.8) translateY(0) rotate(-4deg); } 50% { transform: translate(158px,66px) scale(0.8) translateY(-6px) rotate(4deg); } }
        @keyframes bubblePop { 0% { opacity: 0; transform: scale(0.85) translateY(4px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }
        .tama-body { animation: tamaBreath 2.6s ease-in-out infinite; }
        .tama-aura { animation: tamaAura 1.8s ease-in-out infinite; }
        .tama-sparkle { animation: tamaSparkle 1.2s ease-in-out infinite; }
        .tama-float { animation: tamaFloat 3s ease-in-out infinite; transform-origin: 0 0; }
        .speech-bubble { animation: bubblePop .25s ease-out; }
        @keyframes pulseGlow { 0% { opacity: 0; transform: scale(0.8); } 30% { opacity: 1; transform: scale(1.1); } 100% { opacity: 0; transform: scale(1.3); } }
        .pulse-glow { animation: pulseGlow 2.2s ease-out; }
        .palette-scroll::-webkit-scrollbar { display: none; }
      `),
        React.createElement("div", { style: {
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "10px 16px", fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: theme.inkSoft,
            } },
            React.createElement("span", null,
                pad2(new Date().getHours()),
                ":",
                pad2(new Date().getMinutes())),
            React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10 } },
                React.createElement("button", { onClick: () => setShowSettings(true), title: "\uC124\uC815 (\uAE00\uC528\uCCB4)", style: { background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex" } },
                    React.createElement(Icon, { name: "settings", size: 15, color: theme.inkSoft })),
                React.createElement("button", { onClick: () => setShowManageModal(true), title: "\uAE30\uB85D \uAD00\uB9AC (\uC120\uD0DD/\uC804\uCCB4 \uC0AD\uC81C, \uBC31\uC5C5)", style: { background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex" } },
                    React.createElement(Icon, { name: "list-checks", size: 15, color: theme.inkSoft })),
                React.createElement("button", { onClick: requestNotif, title: notifEnabled ? "리마인더 알림 켜짐" : "리마인더 알림 받기", style: { background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex" } },
                    React.createElement(Icon, { name: notifEnabled ? "bell" : "bell-off", size: 15, color: theme.inkSoft })),
                React.createElement("div", { onClick: () => setShowCharModal(true), style: {
                        cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
                        transform: tintPulse ? "scale(1.1)" : "scale(1)", animation: tintPulse ? "pulseTint .5s" : "none",
                    }, title: "\uCE90\uB9AD\uD130 \uBCF4\uAE30" },
                    React.createElement("div", { className: "tama-body", style: { width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center" } },
                        React.createElement(TamagotchiSVG, { species: character.species, stage: stageInfo.stage, maturity: maturity, mood: mood, tint: tintPulse, size: 44, animate: false }))))),
        React.createElement("div", { style: { maxWidth: 480, margin: "0 auto", padding: "8px 20px 100px" } },
            React.createElement("div", { style: { marginBottom: 18 } },
                React.createElement("div", { style: { fontFamily: "var(--font-display)", fontSize: 22, fontStyle: "italic" } }, "\uC544\uB730\uB9AC\uC5D0 \uB2E4\uC774\uC5B4\uB9AC"),
                React.createElement("div", { style: { fontSize: 11.5, color: theme.inkSoft, marginTop: 2 } }, "\uB9E4\uC77C\uC744 \uC0C9\uC73C\uB85C \uAE30\uB85D\uD574\uC694")),
            React.createElement("div", { style: {
                    display: "flex", alignItems: "center", gap: 14, marginBottom: 18,
                } },
                React.createElement("div", { onClick: () => setShowCharModal(true), className: "tama-body", style: { cursor: "pointer", flexShrink: 0, width: 84, height: 84, display: "flex", alignItems: "center", justifyContent: "center" }, title: "\uCE90\uB9AD\uD130 \uBCF4\uAE30" },
                    React.createElement(TamagotchiSVG, { species: character.species, stage: stageInfo.stage, maturity: maturity, mood: mood, tint: tintPulse, size: 84 })),
                React.createElement("div", { className: "speech-bubble", onClick: () => setHomeMsg(buildEncouragement(character)), title: "\uD0ED\uD558\uBA74 \uB2E4\uB978 \uB9D0\uC744 \uD574\uC918\uC694", style: {
                        cursor: "pointer", flex: 1, position: "relative", background: theme.surface2, border: `1px solid ${theme.border}`,
                        borderRadius: 14, padding: "10px 12px", fontFamily: "var(--font-body)", fontSize: 12.5, color: theme.ink, lineHeight: 1.5,
                    } },
                    homeMsg,
                    React.createElement("div", { style: { position: "absolute", left: -6, top: "50%", transform: "translateY(-50%) rotate(45deg)", width: 11, height: 11, background: theme.surface2, borderBottom: `1px solid ${theme.border}`, borderLeft: `1px solid ${theme.border}` } }))),
            React.createElement("div", { style: { display: "flex", gap: 8, marginBottom: 18 } }, Object.entries(THEMES).map(([k, v]) => (React.createElement("button", { key: k, onClick: () => setThemeKey(k), title: v.label, style: {
                    width: 26, height: 26, borderRadius: "50%", background: v.swatch, cursor: "pointer",
                    border: themeKey === k ? `2.5px solid ${theme.accent}` : `1px solid ${theme.border}`,
                } })))),
            React.createElement("div", { style: { display: "flex", gap: 6, marginBottom: 14, background: theme.surface, padding: 4, borderRadius: 14, border: `1px solid ${theme.border}` } }, [["hour", "clock"], ["day", "calendar-days"], ["month", "calendar-range"], ["year", "sparkles"]].map(([k, iconName]) => (React.createElement("button", { key: k, onClick: () => setLevel(k), style: {
                    flex: 1, padding: "8px 0", borderRadius: 10, border: "none", cursor: "pointer",
                    background: level === k ? theme.accent : "transparent", color: level === k ? "#fff" : theme.inkSoft,
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 4, fontSize: 12, fontWeight: 600,
                } },
                React.createElement(Icon, { name: iconName, size: 13 }),
                " ",
                { hour: "시간", day: "일", month: "월", year: "연" }[k])))),
            React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 } },
                React.createElement("button", { onClick: goPrev, style: { background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 10, padding: 8, cursor: "pointer" } },
                    React.createElement(Icon, { name: "chevron-left", size: 16, color: theme.ink })),
                React.createElement("button", { onClick: () => setShowDateJump(true), style: { background: "none", border: "none", cursor: "pointer", fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 600, color: theme.ink, padding: "4px 8px", borderRadius: 8 }, title: "\uB0A0\uC9DC\uB85C \uBC14\uB85C \uC774\uB3D9" }, headerLabel()),
                React.createElement("button", { onClick: goNext, style: { background: theme.surface, border: `1px solid ${theme.border}`, borderRadius: 10, padding: 8, cursor: "pointer" } },
                    React.createElement(Icon, { name: "chevron-right", size: 16, color: theme.ink }))),
            level === "hour" && (React.createElement(HourView, { date: cursorDate, entries: entries, theme: theme, onCreate: (s, en) => openNewEntry({ timed: true, startMin: s, endMin: en }), onEdit: openEditEntry })),
            level === "day" && (React.createElement(DayView, { date: cursorDate, entries: entries, theme: theme, onOpenHour: () => setLevel("hour"), onCreateFullDay: (c) => setEntries((prev) => [...prev, {
                        id: uid(), type: "diary", text: "", color: c, timed: false, startMin: 0, endMin: 0,
                        dateKey: dateKey(cursorDate), createdAt: new Date().toISOString(),
                    }]), onEdit: openEditEntry, photo: dayPhotos[dateKey(cursorDate)] || null, onSetPhoto: (url) => setDayPhotos((prev) => ({ ...prev, [dateKey(cursorDate)]: url })) })),
            level === "month" && (React.createElement(MonthView, { year: cursorDate.getFullYear(), month: cursorDate.getMonth(), entries: entries, theme: theme, dayPhotos: dayPhotos, onPickDay: (d) => { setCursorDate(new Date(cursorDate.getFullYear(), cursorDate.getMonth(), d)); setLevel("day"); } })),
            level === "year" && (React.createElement(YearView, { year: cursorDate.getFullYear(), entries: entries, theme: theme, dayPhotos: dayPhotos, onPickMonth: (m) => { setCursorDate(new Date(cursorDate.getFullYear(), m, 1)); setLevel("month"); } }))),
        React.createElement("button", { onClick: () => openNewEntry(), style: {
                position: "fixed", bottom: 26, right: 24,
                width: 56, height: 56, borderRadius: "50%", background: theme.accent, border: "none",
                boxShadow: "0 6px 20px rgba(0,0,0,0.3)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 40,
            } },
            React.createElement(Icon, { name: "plus", size: 26, color: "#fff" })),
        draft && (React.createElement(EntryModal, { theme: theme, draft: draft, setDraft: setDraft, onSave: saveDraft, onDelete: deleteDraft, onClose: () => setDraft(null) })),
        showCharModal && (React.createElement(CharacterModal, { theme: theme, character: character, stageInfo: stageInfo, maturity: maturity, ageDays: ageDays, mood: mood, entryCount: entryCount, history: history, onEnding: handleEnding, onClose: () => setShowCharModal(false) })),
        showManageModal && (React.createElement(ManageModal, { theme: theme, entries: entries, onClose: () => setShowManageModal(false), onEdit: editFromManage, onBulkDelete: bulkDeleteEntries, onDeleteAll: deleteAllEntries, onExport: exportBackup, onImport: importBackup })),
        showDateJump && (React.createElement(DateJumpModal, { theme: theme, level: level, cursorDate: cursorDate, onJump: (d) => { setCursorDate(d); setShowDateJump(false); }, onClose: () => setShowDateJump(false) })),
        showSettings && (React.createElement(SettingsModal, { theme: theme, fontChoice: fontChoice, onSetFont: setFontChoice, onClose: () => setShowSettings(false) }))));
}
const rootEl = document.getElementById("root");
ReactDOM.createRoot(rootEl).render(React.createElement(AtelierDiary, null));
