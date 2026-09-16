// ============================================================
// life.js - 생애 상세 페이지(life.html) 동작
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
  fillCommonHeader();
  document.title = `故 ${MEMORIAL.name} 님의 생애 - 온라인 추모관`;
  document.getElementById("life-dates").textContent =
    `${formatKoreanDate(MEMORIAL.birth)} – ${formatKoreanDate(MEMORIAL.death)} · 향년 ${MEMORIAL.age}세`;

  document.getElementById("bio-text").innerHTML = BIOGRAPHY.map((p) => `<p>${escapeHtml(p)}</p>`).join("");

  renderTimeline(document.getElementById("timeline-full"), TIMELINE);
  renderGallery(document.getElementById("photo-grid"), PHOTOS);
  renderVideos(document.getElementById("video-list"), VIDEOS);
  setupLightbox(PHOTOS);
  setupVideoModal();
});
