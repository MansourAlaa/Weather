const apiKey = "f0b6cfc311ac40feb10140848252506";
const searchInput = document.getElementById("search");
const submitBtn = document.getElementById("submit");
const forecastContainer = document.getElementById("forecast");
let typingTimer;
const typingDelay = 600;

// دالة تجيب الطقس لمدينة معينة
async function getWeather(city = "Cairo") {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`
    );
    const data = await response.json();

    if (data.error) return;

    displayWeather(data);
  } catch (err) {
    console.error("Error fetching data:", err);
  }
}

// دالة لعرض الطقس في الصفحة
function displayWeather(data) {
  const today = data.forecast.forecastday[0];
  const nextDays = data.forecast.forecastday.slice(1);

  // اليوم الحالي
  const todayHTML = `
    <div class="today forecast">
      <div class="forecast-header" id="today">
        <div class="day">${new Date(today.date).toLocaleDateString("en-US", {
          weekday: "long",
        })}</div>
        <div class="date">${new Date(today.date).getDate()} ${new Date(
    today.date
  ).toLocaleString("en-US", { month: "long" })}</div>
      </div>
      <div class="forecast-content" id="current">
        <div class="location">${data.location.name}</div>
        <div class="degree">
          <div class="num">${data.current.temp_c}<sup>o</sup>C</div>
          <div class="forecast-icon">
            <img src="https:${data.current.condition.icon}" alt="" width="90">
          </div>
        </div>
        <div class="custom">${data.current.condition.text}</div>
        <span><i class="fa-solid fa-umbrella fs-5"></i> ${data.current.humidity}%</span>
        <span><img src="https://routeweather.netlify.app/images/icon-wind@2x.png" alt="" width="23" height="21">${data.current.wind_kph}km/h</span>
        <span><i class="fa-solid fa-compass fs-5"></i> ${data.current.wind_dir}</span>
      </div>
    </div>
  `;



  // اليومين الجايين
  const nextHTML = nextDays
    .map(
      (day) => `
    <div class="forecast">
      <div class="forecast-header">
        <div class="day">${new Date(day.date).toLocaleDateString("en-US", {
          weekday: "long",
        })}</div>
      </div>
      <div class="forecast-content">
        <div class="forecast-icon">
          <img src="https:${day.day.condition.icon}" alt="" width="48">
        </div>
        <div class="degree">${day.day.maxtemp_c}<sup>o</sup>C</div>
        <small>${day.day.mintemp_c}<sup>o</sup></small>
        <div class="custom">${day.day.condition.text}</div>
      </div>
    </div>
  `
    )
    .join("");

  forecastContainer.innerHTML = todayHTML + nextHTML;

  // تغيير خلفية البانر حسب الطقس
//   changeBackground(data.current.condition.text);
}

// دالة لتغيير خلفية الهيدر حسب حالة الطقس
function changeBackground(condition) {
  const hero = document.querySelector(".hero");
  let img = "";

  if (condition.includes("rainy") || condition.toLowerCase().includes("rain")) {
    img =
      "https://images.unsplash.com/photo-1504386106331-3e4e71712b38?auto=format&fit=crop&w=1920&q=80";
  } else if (condition.includes("cloudy") || condition.toLowerCase().includes("cloud")) {
    img =
      "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&w=1920&q=80";
  } else if (condition.includes("sunny") || condition.toLowerCase().includes("sun")) {
    img =
      "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1920&q=80";
  } else {
    img =
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1920&q=80";
  }

  hero.style.backgroundImage = `url('${img}')`;
}

// دالة لتخمين المدينة تلقائيًا
async function guessCity(partialName) {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/search.json?key=${apiKey}&q=${partialName}`
    );
    const cities = await response.json();

    if (cities.length > 0) {
      const firstMatch = cities[0].name;
      getWeather(firstMatch);
    }
  } catch (err) {
    console.error("Search error:", err);
  }
}

// عند الكتابة
searchInput.addEventListener("input", () => {
  clearTimeout(typingTimer);
  const value = searchInput.value.trim();
  if (value.length >= 2) {
    typingTimer = setTimeout(() => guessCity(value), typingDelay);
  }
});

// عند الضغط على زر البحث
submitBtn.addEventListener("click", () => {
  const value = searchInput.value.trim();
  if (value) guessCity(value);
});

// تحميل افتراضي عند الفتح
window.onload = () => getWeather();


// تأكد إن الصفحة اتحملت بالكامل
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".mobile-navigation");

  // في البداية نخلي القائمة الموبايل مخفية
  mobileNav.style.display = "none";

  // عند الضغط على الزر
  menuToggle.addEventListener("click", function () {
    if (mobileNav.style.display === "none" || mobileNav.style.display === "") {
      mobileNav.style.display = "block";
    } else {
      mobileNav.style.display = "none";
    }
  });
});



