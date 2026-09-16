// ============================================================
// weather.js - 장지(발인 장소) 날씨 위젯
// Open-Meteo 공개 API 사용 (무료, API 키 불필요)
// https://open-meteo.com/
// ============================================================

// WMO 날씨 코드 → 아이콘/설명
function describeWeather(code) {
  if (code === 0) return { icon: "☀️", text: "맑음" };
  if (code === 1) return { icon: "🌤️", text: "대체로 맑음" };
  if (code === 2) return { icon: "⛅", text: "구름 조금" };
  if (code === 3) return { icon: "☁️", text: "흐림" };
  if (code === 45 || code === 48) return { icon: "🌫️", text: "안개" };
  if (code >= 51 && code <= 57) return { icon: "🌦️", text: "이슬비" };
  if (code >= 61 && code <= 67) return { icon: "🌧️", text: "비" };
  if (code >= 71 && code <= 77) return { icon: "🌨️", text: "눈" };
  if (code >= 80 && code <= 82) return { icon: "🌧️", text: "소나기" };
  if (code === 85 || code === 86) return { icon: "🌨️", text: "소낙눈" };
  if (code >= 95) return { icon: "⛈️", text: "뇌우" };
  return { icon: "🌡️", text: "" };
}

async function loadWeather() {
  const box = document.getElementById("weather");
  if (!box) return;

  const { lat, lon } = MEMORIAL.funeral.placeCoords;
  const departureDate = MEMORIAL.funeral.departureDate; // "YYYY-MM-DD"

  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: "temperature_2m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    timezone: "Asia/Seoul",
    forecast_days: "16",
  });
  const url = `https://api.open-meteo.com/v1/forecast?${params}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const cur = describeWeather(data.current.weather_code);
    let html = `
      <div class="weather-now">
        <span class="weather-icon">${cur.icon}</span>
        <span class="weather-temp">${Math.round(data.current.temperature_2m)}°</span>
        <span class="weather-text">${cur.text} · 현재</span>
      </div>`;

    // 발인 당일 예보 (예보 범위 안에 있을 때만)
    const idx = data.daily.time.indexOf(departureDate);
    if (idx !== -1) {
      const d = describeWeather(data.daily.weather_code[idx]);
      html += `
      <div class="weather-day">
        <strong>발인 당일</strong>
        ${d.icon} ${d.text} ·
        최고 ${Math.round(data.daily.temperature_2m_max[idx])}° /
        최저 ${Math.round(data.daily.temperature_2m_min[idx])}° ·
        강수 확률 ${data.daily.precipitation_probability_max[idx]}%
      </div>`;
    }
    box.innerHTML = html;
  } catch (e) {
    console.warn("날씨 정보를 불러오지 못했습니다:", e);
    box.innerHTML = `<span class="weather-text">날씨 정보를 불러올 수 없습니다.</span>`;
  }
}

document.addEventListener("DOMContentLoaded", loadWeather);
