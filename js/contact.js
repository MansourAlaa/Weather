document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".mobile-navigation");

  // نخلي القائمة الموبايل مخفية في البداية
  mobileNav.style.display = "none";

  // عند الضغط على الزر
  menuToggle.addEventListener("click", function () {
    if (mobileNav.style.display === "none" || mobileNav.style.display === "") {
      mobileNav.style.display = "block";
    } else {
      mobileNav.style.display = "none";
    }
  });

  // (اختياري) لما المستخدم يضغط على أي لينك من القائمة، نقفلها تلقائيًا
  const navLinks = mobileNav.querySelectorAll("a");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileNav.style.display = "none";
    });
  });
});
