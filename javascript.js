// JavaScript kodini HTML faylda <script> ichiga qo'ying
document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      // Boshqa ochiq itemlarni yopish (agar bitta ochiq bo'lishini istasangiz)
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
        }
      });

      // Hozirgi itemni toggle qilish
      item.classList.toggle("active");
    });
  });
});
