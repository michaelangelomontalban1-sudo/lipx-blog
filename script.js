
document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION
  const menuButton = document.querySelector(".menu-button");
  const navigation = document.querySelector(".navigation");

  if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", isOpen);
    });

    // Close menu after clicking a navigation link
    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
      if (
        !menuButton.contains(event.target) &&
        !navigation.contains(event.target)
      ) {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });

  }

  // CATEGORY FILTERING
  const categoryLinks = document.querySelectorAll(".categories a");
  const latestCards = document.querySelectorAll(".latest-card");

  categoryLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {
      const category = link.textContent.trim().toLowerCase();

      latestCards.forEach(function (card) {
        const cardCategory = card
          .querySelector(".eyebrow")
          .textContent.trim()
          .toLowerCase();

        if (
          category === "everyday moments" &&
          cardCategory === "everyday moments"
        ) {
          card.style.display = "";
        } else if (
          category === "lifestyle" &&
          cardCategory === "lifestyle"
        ) {
          card.style.display = "";
        } else if (
          category === "tech" &&
          cardCategory.includes("tech")
        ) {
          card.style.display = "";
        } else if (
          category === "gaming" &&
          cardCategory.includes("gaming")
        ) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });

      document.querySelector("#latest").scrollIntoView({
        behavior: "smooth"
      });

    });

  });

});
