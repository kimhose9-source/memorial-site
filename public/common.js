// ============================================================
// common.js - 모든 페이지에서 공통으로 쓰는 데이터와 도우미 함수
// (index.html, life.html 이 함께 불러옵니다)
// ============================================================

// ---------- 고인 · 장례 정보 (예시 데이터, 실제 정보로 바꿔 쓰세요) ----------
const MEMORIAL = {
  name: "김영수",
  hanja: "金永洙",
  birth: "1948-03-15",
  death: "2026-09-14",
  age: 78,
  epitaph: "언제나 조용히 곁을 지켜 주시던 분, 이제 편히 쉬소서.",
  portrait: "assets/img/portrait.svg",
  funeral: {
    type: "무빈소 · 직장례 (가족장)",
    notice:
      "고인과 가족의 뜻에 따라 빈소를 마련하지 않고 가까운 가족끼리 조용히 모십니다. " +
      "별도의 방문 조문은 받지 않습니다. 사진과 생애를 돌아보며 이곳에 추억과 위로를 남겨 주세요. 가족이 함께 읽겠습니다.",
    departure: "2026년 9월 17일 (목) 오전 9시",
    place: "경기 남양주 ○○추모공원 봉안당",
    placeCoords: { lat: 37.636, lon: 127.216 }, // 장지 위치 (날씨 위젯용)
    departureDate: "2026-09-17", // 발인 날짜 (YYYY-MM-DD)
    contact: "010-1234-5678 (상주 김철수)",
  },
  family: [
    { relation: "아들", name: "김철수" },
    { relation: "딸", name: "김민지" },
    { relation: "며느리", name: "이수진" },
    { relation: "사위", name: "박준호" },
    { relation: "손자", name: "김도윤" },
    { relation: "손녀", name: "박서연" },
  ],
  // 상주 조의금 계좌 (예시)
  accounts: [
    { bank: "국민은행", number: "123456-78-901234", holder: "김철수 (아들)" },
    { bank: "신한은행", number: "110-123-456789", holder: "김민지 (딸)" },
  ],
};

// ---------- 생전 사진 ----------
const PHOTOS = [
  { src: "assets/img/photo6.svg", caption: "젊은 시절, 첫 직장에 출근하던 날", year: 1972 },
  { src: "assets/img/photo1.svg", caption: "온 가족이 함께한 집 앞에서", year: 1985 },
  { src: "assets/img/photo2.svg", caption: "제주 여행, 한라산 아래에서", year: 2003 },
  { src: "assets/img/photo3.svg", caption: "정성껏 가꾸시던 뒤뜰 정원", year: 2015 },
  { src: "assets/img/photo4.svg", caption: "칠순 잔치, 가족과 함께", year: 2018 },
  { src: "assets/img/photo5.svg", caption: "손주들과 보낸 마지막 여름", year: 2021 },
];

// ---------- 생전 영상 ----------
const VIDEOS = [
  {
    title: "가족이 기억하는 아버지의 모습",
    desc: "영상은 준비 중입니다. 먼저 사진과 생애에서 고인의 이야기를 만나 보세요.",
    poster: "assets/img/video-poster.svg",
    src: "assets/video/memorial.mp4", // 이 경로에 영상 파일을 넣으면 재생됩니다
    duration: "준비 중",
  },
];

// ---------- 생애 연보 (이력) ----------
const TIMELINE = [
  { year: "1948", highlight: true, title: "출생", desc: "경상북도 안동에서 3남 2녀 중 장남으로 태어남." },
  { year: "1967", title: "고등학교 졸업", desc: "안동고등학교 졸업 후 서울로 상경." },
  { year: "1972", highlight: true, title: "첫 직장 입사", desc: "대한전기공업 생산부 입사, 이후 32년간 근속." },
  { year: "1976", highlight: true, title: "결혼", desc: "평생의 반려 이순자 여사와 결혼." },
  { year: "1978", title: "장남 출생", desc: "아들 철수 출생. 1981년 딸 민지 출생." },
  { year: "1995", title: "생산부장 승진", desc: "성실함을 인정받아 생산부장으로 승진." },
  { year: "2004", highlight: true, title: "정년 퇴직", desc: "32년의 직장 생활을 마치고 정년 퇴직." },
  { year: "2005", title: "귀촌", desc: "경기 양평으로 이주, 텃밭과 정원을 가꾸며 지냄." },
  { year: "2018", title: "칠순", desc: "온 가족이 모여 칠순 잔치를 엶." },
  { year: "2026", highlight: true, title: "별세", desc: "2026년 9월 14일, 가족이 지켜보는 가운데 평안히 영면." },
];


// ---------- 소개 글 (생애 상세 페이지) ----------
const BIOGRAPHY = [
  "故 김영수 님은 1948년 경상북도 안동에서 태어나 어려운 시절에도 늘 웃음을 잃지 않는 소년으로 자랐습니다. 열아홉에 서울로 올라와 밤에는 공부하고 낮에는 일하며 스스로의 길을 열었습니다.",
  "1972년 대한전기공업에 입사한 뒤 32년 동안 한 회사에서 일하며 후배들에게 \"기계보다 사람이 먼저\"라는 말을 자주 하셨습니다. 부장이 된 뒤에도 매일 아침 가장 먼저 출근해 현장을 둘러보던 모습은 동료들의 기억 속에 오래 남아 있습니다.",
  "1976년 이순자 여사와 결혼하여 아들 철수, 딸 민지를 두었고, 정년 퇴직 후에는 양평으로 내려가 텃밭과 정원을 가꾸며 이웃과 나누는 삶을 사셨습니다. 손주들에게 낚시와 나무 심는 법을 가르쳐 주던 여름날들은 가족 모두의 소중한 추억입니다.",
  "2026년 9월 14일, 가족이 지켜보는 가운데 평안히 눈을 감으셨습니다. 고인의 뜻에 따라 빈소를 차리지 않고 조용히 모시며, 이 추모관에 남겨 주시는 한 줄의 마음이 가족에게는 큰 위로가 됩니다.",
];

// ---------- 추모 글 저장소 ----------
// 1) `node server.js` 로 실행하면 서버(/api/messages)에 저장되어 모든 방문자가 함께 봅니다.
// 2) index.html 을 파일로 직접 열거나 정적 호스팅이면 이 브라우저의 localStorage 에만 저장됩니다.
const STORAGE_KEY = "memorial-messages-v1";
const MY_KEY = "memorial-my-messages-v1"; // 내가 쓴 글 { id: 삭제 토큰 }
let storageMode = null; // "server" | "local"

// 처음 방문했을 때 보여줄 예시 추모 글 (로컬 모드)
const SAMPLE_MESSAGES = [
  {
    id: "sample-1",
    name: "박정희",
    relation: "직장 동료",
    message:
      "부장님, 늘 먼저 출근해서 공장을 둘러보시던 모습이 눈에 선합니다. 후배들에게 베풀어 주신 따뜻함 잊지 않겠습니다. 편히 쉬십시오.",
    createdAt: "2026-09-15T09:12:00",
  },
  {
    id: "sample-2",
    name: "최은영",
    relation: "이웃",
    message:
      "양평 오시고 나서 매년 텃밭에서 키운 상추와 고추를 나눠 주셨지요. 그 정 많은 마음, 오래 기억하겠습니다. 삼가 고인의 명복을 빕니다.",
    createdAt: "2026-09-15T14:30:00",
  },
  {
    id: "sample-3",
    name: "김도윤",
    relation: "손자",
    message: "할아버지, 낚시 가르쳐 주셔서 고마워요. 하늘에서도 저 지켜봐 주세요. 사랑해요.",
    createdAt: "2026-09-16T08:05:00",
  },
];

// 서버 API 가 있는지 한 번만 확인
async function detectStorageMode() {
  if (storageMode) return storageMode;
  storageMode = "local";
  if (location.protocol === "http:" || location.protocol === "https:") {
    try {
      const res = await fetch("/api/messages", { headers: { Accept: "application/json" } });
      const type = res.headers.get("content-type") || "";
      if (res.ok && type.includes("application/json")) storageMode = "server";
    } catch (e) {
      /* 서버 없음 → 로컬 모드 */
    }
  }
  return storageMode;
}

function loadLocalMessages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("추모 글을 불러오지 못했습니다:", e);
  }
  return SAMPLE_MESSAGES.slice();
}

function saveLocalMessages(messages) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (e) {
    console.warn("추모 글을 저장하지 못했습니다:", e);
  }
}

function loadMyMap() {
  try {
    return JSON.parse(localStorage.getItem(MY_KEY) || "{}");
  } catch (e) {
    return {};
  }
}

function saveMyMap(map) {
  try {
    localStorage.setItem(MY_KEY, JSON.stringify(map));
  } catch (e) {
    /* 저장 실패는 무시 */
  }
}

function isMyMessage(id) {
  return Object.prototype.hasOwnProperty.call(loadMyMap(), id);
}

// 추모 글 목록 가져오기
async function fetchMessages() {
  if ((await detectStorageMode()) === "server") {
    const res = await fetch("/api/messages");
    if (!res.ok) throw new Error("서버에서 추모 글을 불러오지 못했습니다.");
    return await res.json();
  }
  return loadLocalMessages();
}

// 추모 글 남기기
async function createMessage({ name, relation, message }) {
  const my = loadMyMap();
  if ((await detectStorageMode()) === "server") {
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, relation, message }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || "추모 글을 저장하지 못했습니다.");
    }
    const data = await res.json();
    my[data.message.id] = data.token; // 내 글 삭제용 토큰 보관
    saveMyMap(my);
    return data.message;
  }
  const entry = {
    id: "m-" + Date.now(),
    name,
    relation,
    message,
    createdAt: new Date().toISOString(),
  };
  const list = loadLocalMessages();
  list.push(entry);
  saveLocalMessages(list);
  my[entry.id] = true;
  saveMyMap(my);
  return entry;
}

// 내가 쓴 추모 글 삭제
async function deleteMessage(id) {
  const my = loadMyMap();
  if ((await detectStorageMode()) === "server") {
    const res = await fetch(`/api/messages/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "X-Delete-Token": my[id] || "" },
    });
    if (!res.ok) throw new Error("이 글을 삭제할 수 없습니다.");
  } else {
    saveLocalMessages(loadLocalMessages().filter((m) => m.id !== id));
  }
  delete my[id];
  saveMyMap(my);
}

// ---------- 표시용 도우미 ----------
function formatDate(isoString) {
  const d = new Date(isoString);
  if (isNaN(d)) return isoString;
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function formatKoreanDate(isoDate) {
  const [y, m, d] = isoDate.split("-");
  return `${y}년 ${Number(m)}월 ${Number(d)}일`;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 텍스트를 클립보드에 복사 (계좌번호 복사 버튼에서 사용)
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    // 구형 브라우저 대비
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

// 페이지 공통 헤더 정보 채우기 (이름, 생몰년)
function fillCommonHeader() {
  document.querySelectorAll("[data-deceased-name]").forEach((el) => {
    el.textContent = MEMORIAL.name;
  });
  document.querySelectorAll("[data-deceased-dates]").forEach((el) => {
    el.textContent = `${MEMORIAL.birth.slice(0, 4)} – ${MEMORIAL.death.slice(0, 4)}`;
  });
  document.title = `故 ${MEMORIAL.name} 님${document.querySelector(".page-hero") ? "의 삶" : ""} | 무빈소·직장례 추모공간`;
}

// 간단한 토스트 알림
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}


// ============================================================
// 아래 함수들은 index.html 과 life.html 두 페이지에서 함께 사용합니다
// ============================================================

// ---------- 사진 갤러리 ----------
function renderGallery(container, photos) {
  if (!container) return;
  container.innerHTML = photos
    .map(
      (p, i) => `
      <figure class="photo-card" data-index="${i}" tabindex="0" role="button" aria-label="${escapeHtml(p.caption)} 크게 보기">
        <img src="${p.src}" alt="${escapeHtml(p.caption)}" loading="lazy" />
        <figcaption><span>${escapeHtml(p.caption)}</span><span class="year">${p.year}</span></figcaption>
      </figure>`
    )
    .join("");

  container.addEventListener("click", (e) => {
    const card = e.target.closest(".photo-card");
    if (card) openLightbox(Number(card.dataset.index));
  });
  container.addEventListener("keydown", (e) => {
    const card = e.target.closest(".photo-card");
    if (card && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openLightbox(Number(card.dataset.index));
    }
  });
}

// ---------- 라이트박스 (사진 크게 보기) ----------
let lightboxPhotos = [];
let lightboxIndex = 0;

function setupLightbox(photos) {
  lightboxPhotos = photos;
  const modal = document.getElementById("lightbox");
  if (!modal) return;
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => moveLightbox(-1));
  document.getElementById("lightbox-next").addEventListener("click", () => moveLightbox(1));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (modal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") moveLightbox(-1);
    if (e.key === "ArrowRight") moveLightbox(1);
  });
}

function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  document.getElementById("lightbox").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function moveLightbox(step) {
  const n = lightboxPhotos.length;
  lightboxIndex = (lightboxIndex + step + n) % n;
  updateLightbox();
}

function updateLightbox() {
  const p = lightboxPhotos[lightboxIndex];
  const img = document.getElementById("lightbox-img");
  img.src = p.src;
  img.alt = p.caption;
  document.getElementById("lightbox-caption").textContent = `${p.caption} (${p.year})`;
}

function closeLightbox() {
  document.getElementById("lightbox").classList.add("hidden");
  document.body.style.overflow = "";
}

// ---------- 영상 목록 + 재생 모달 ----------
function renderVideos(container, videos) {
  if (!container) return;
  container.innerHTML = videos
    .map(
      (v, i) => `
      <article class="video-card">
        <button type="button" class="video-thumb" data-video="${i}" aria-label="${escapeHtml(v.title)} 재생">
          <img src="${v.poster}" alt="${escapeHtml(v.title)} 미리보기" />
          <span class="duration">${v.duration}</span>
        </button>
        <div class="video-meta">
          <h3>${escapeHtml(v.title)}</h3>
          <p>${escapeHtml(v.desc)}</p>
        </div>
      </article>`
    )
    .join("");

  container.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-video]");
    if (btn) openVideo(videos[Number(btn.dataset.video)]);
  });
}

function setupVideoModal() {
  const modal = document.getElementById("video-modal");
  if (!modal) return;
  const player = document.getElementById("video-player");
  const fallback = document.getElementById("video-fallback");

  document.getElementById("video-close").addEventListener("click", closeVideo);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeVideo();
  });
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("hidden") && e.key === "Escape") closeVideo();
  });
  // 영상 파일이 없거나 재생할 수 없을 때 안내 문구 표시
  player.addEventListener("error", () => {
    fallback.textContent =
      "아직 등록된 영상이 없습니다. 사진과 생애에서 고인의 이야기를 함께 돌아봐 주세요.";
    fallback.classList.remove("hidden");
  });
}

function openVideo(video) {
  const modal = document.getElementById("video-modal");
  const player = document.getElementById("video-player");
  const fallback = document.getElementById("video-fallback");
  fallback.classList.add("hidden");
  player.poster = video.poster;
  player.src = video.src;
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  player.play().catch(() => {
    /* 자동 재생이 막히면 사용자가 직접 재생 버튼을 누르면 됩니다 */
  });
}

function closeVideo() {
  const modal = document.getElementById("video-modal");
  const player = document.getElementById("video-player");
  player.pause();
  player.removeAttribute("src");
  player.load();
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

// ---------- 생애 연보 ----------
function renderTimeline(container, items) {
  if (!container) return;
  container.innerHTML = items
    .map(
      (t) => `
      <li>
        <span class="year">${escapeHtml(t.year)}</span>
        <h3>${escapeHtml(t.title)}</h3>
        <p>${escapeHtml(t.desc)}</p>
      </li>`
    )
    .join("");
}
