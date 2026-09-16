// ============================================================
// script.js - 첫 화면(index.html) 동작
// 데이터와 공통 함수는 common.js 에 있습니다.
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  fillCommonHeader();
  renderHero();
  renderNotice();
  renderGallery(document.getElementById("photo-grid"), PHOTOS);
  renderVideos(document.getElementById("video-list"), VIDEOS);
  renderTimeline(document.getElementById("timeline"), TIMELINE.filter((t) => t.highlight));
  renderAccounts();
  setupGuestbook();
  setupLightbox(PHOTOS);
  setupVideoModal();
  highlightNavOnScroll();
});

// ---------- 첫 화면 ----------
function renderHero() {
  document.getElementById("portrait").src = MEMORIAL.portrait;
  document.getElementById("hanja").textContent = MEMORIAL.hanja;
  document.getElementById("hero-dates").textContent =
    `${formatKoreanDate(MEMORIAL.birth)} – ${formatKoreanDate(MEMORIAL.death)} · 향년 ${MEMORIAL.age}세`;
  document.getElementById("epitaph").textContent = MEMORIAL.epitaph;
}

// ---------- 부고 · 장례 안내 ----------
function renderNotice() {
  const f = MEMORIAL.funeral;
  document.getElementById("funeral-type").textContent = f.type;
  document.getElementById("funeral-notice").textContent = f.notice;
  document.getElementById("funeral-departure").textContent = f.departure;
  document.getElementById("funeral-place").textContent = f.place;
  document.getElementById("funeral-contact").textContent = f.contact;
  document.getElementById("funeral-family").innerHTML =
    `<div class="family-list">` +
    MEMORIAL.family
      .map((m) => `<span><em>${escapeHtml(m.relation)}</em>${escapeHtml(m.name)}</span>`)
      .join("") +
    `</div>`;
}

// ---------- 조의금 계좌 ----------
function renderAccounts() {
  const list = document.getElementById("account-list");
  list.innerHTML = MEMORIAL.accounts
    .map(
      (a) => `
      <div class="account-card">
        <div>
          <div class="bank">${escapeHtml(a.bank)}</div>
          <div class="number">${escapeHtml(a.number)}</div>
          <div class="holder">예금주 ${escapeHtml(a.holder)}</div>
        </div>
        <button type="button" class="btn btn-outline btn-small" data-copy="${escapeHtml(a.number)}">계좌번호 복사</button>
      </div>`
    )
    .join("");

  list.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const ok = await copyText(btn.dataset.copy);
    showToast(ok ? "계좌번호가 복사되었습니다." : "복사에 실패했습니다. 직접 입력해 주세요.");
  });
}

// ---------- 추모 글 게시판 ----------
async function setupGuestbook() {
  const form = document.getElementById("guestbook-form");
  const nameInput = document.getElementById("gb-name");
  const relationInput = document.getElementById("gb-relation");
  const messageInput = document.getElementById("gb-message");
  const countEl = document.getElementById("gb-count");
  const submitBtn = form.querySelector("button[type=submit]");

  const writingPrompts = {
    memory: "함께 웃었던 날이나 지금도 떠오르는 장면이 있나요? 그때의 이야기를 들려주세요.",
    thanks: "고인에게 받았던 도움이나 오래 마음에 남은 말 한마디를 떠올려 보세요.",
    comfort: "가족에게 전하고 싶은 안부를 적어 주세요. 짧은 한 줄도 따뜻한 위로가 됩니다.",
  };
  document.querySelectorAll("[data-memory-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      const hint = writingPrompts[button.dataset.memoryPrompt];
      document.querySelectorAll("[data-memory-prompt]").forEach((option) => {
        option.setAttribute("aria-pressed", String(option === button));
      });
      document.getElementById("gb-prompt-hint").textContent = hint;
      messageInput.placeholder = hint;
      messageInput.focus();
    });
  });

  let messages = [];
  try {
    messages = await fetchMessages();
  } catch (e) {
    showToast(e.message);
  }
  renderMessages(messages);

  messageInput.addEventListener("input", () => {
    countEl.textContent = messageInput.value.length;
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const relation = relationInput.value.trim();
    const message = messageInput.value.trim();

    if (!name) {
      showToast("이름을 입력해 주세요.");
      nameInput.focus();
      return;
    }
    if (message.length < 2) {
      showToast("추모 메시지를 조금 더 적어 주세요.");
      messageInput.focus();
      return;
    }

    submitBtn.disabled = true;
    try {
      await createMessage({ name, relation, message });
      messages = await fetchMessages();
    } catch (err) {
      showToast(err.message);
      return;
    } finally {
      submitBtn.disabled = false;
    }

    renderMessages(messages);
    form.reset();
    countEl.textContent = "0";
    showToast("소중한 추모 글이 남겨졌습니다.");
    document.getElementById("message-list").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // 내가 쓴 글 삭제
  document.getElementById("message-list").addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-delete]");
    if (!btn) return;
    if (!confirm("이 추모 글을 삭제할까요?")) return;
    try {
      await deleteMessage(btn.dataset.delete);
      messages = await fetchMessages();
    } catch (err) {
      showToast(err.message);
      return;
    }
    renderMessages(messages);
    showToast("추모 글이 삭제되었습니다.");
  });
}

function renderMessages(messages) {
  const list = document.getElementById("message-list");
  const empty = document.getElementById("gb-empty");
  const total = document.getElementById("gb-total");

  total.textContent = messages.length;
  empty.classList.toggle("hidden", messages.length > 0);

  // 최신 글이 위로 오도록 정렬
  const sorted = messages.slice().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  list.innerHTML = sorted
    .map(
      (m) => `
      <li class="message-card">
        <div class="message-head">
          <span class="message-author">${escapeHtml(m.name)}${
            m.relation ? `<small>${escapeHtml(m.relation)}</small>` : ""
          }</span>
          <span class="message-date">${formatDate(m.createdAt)}</span>
        </div>
        <p class="message-body">${escapeHtml(m.message)}</p>
        ${
          isMyMessage(m.id)
            ? `<div class="message-actions"><button type="button" data-delete="${m.id}">삭제</button></div>`
            : ""
        }
      </li>`
    )
    .join("");
}

// ---------- 스크롤 위치에 따라 메뉴 강조 ----------
function highlightNavOnScroll() {
  const links = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (!("IntersectionObserver" in window) || sections.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}
