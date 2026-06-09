 document.addEventListener("DOMContentLoaded", async () => {
   window.scrollTo(0, 0);

   const container = document.querySelector(".cards-container");
   const loadMoreBtn = document.querySelector(".load-more");
   const searchInput = document.querySelector(".search-box input");

   const res = await fetch("./data.json");
   const cards = await res.json();

   const PAGE_SIZE = 9;

   let currentIndex = 0;
   let currentFilter = "All";
   let filteredCards = [...cards];

   function updateCounters() {
     document.querySelectorAll(".filter-btn").forEach((btn) => {
       const type = btn.dataset.type;

       const count =
         type === "All"
           ? cards.length
           : cards.filter((card) => card.type === type).length;

       btn.querySelector(".count").textContent = count;
     });
   }

   function toggleButton() {
     loadMoreBtn.style.display =
       currentIndex >= filteredCards.length ? "none" : "flex";
   }

   function renderCards() {
     const slice = filteredCards.slice(currentIndex, currentIndex + PAGE_SIZE);

     const html = slice
       .map(
         (card) => `
        <div class="card new-card">
          <img src="${card.img}" alt="${card.title}">

          <div class="card-text">
            <p
              class="card-type"
              style="background-color:${card.color}"
            >
              ${card.type}
            </p>

            <h2 class="card-title">${card.title}</h2>

            <div class="card-footer">
              <p class="card-price">$${card.price}</p>
              <p class="card-creator"> | by ${card.creator}</p>
            </div>
          </div>
        </div>
      `,
       )
       .join("");

     container.insertAdjacentHTML("beforeend", html);

     const newCards = container.querySelectorAll(".new-card");

     newCards.forEach((card, i) => {
       card.style.animation = "none";
       card.offsetHeight;
       card.style.animation = "Fly-cards 0.5s ease forwards";
       card.style.animationDelay = `${i * 0.05}s`;
       card.classList.remove("new-card");
     });

     currentIndex += PAGE_SIZE;

     toggleButton();
   }

   function applyFilters() {
     const searchValue = searchInput.value.trim().toLowerCase();

     filteredCards = cards.filter((card) => {
       const matchesType =
         currentFilter === "All" || card.type === currentFilter;

       const matchesSearch = card.title.toLowerCase().includes(searchValue);

       return matchesType && matchesSearch;
     });

     container.innerHTML = "";
     currentIndex = 0;

     renderCards();
   }

   updateCounters();
   renderCards();

   document.querySelectorAll(".filter-btn").forEach((btn) => {
     btn.addEventListener("click", () => {
       document.querySelector(".filter-btn.active")?.classList.remove("active");

       btn.classList.add("active");

       currentFilter = btn.dataset.type;

       applyFilters();
     });
   });

   searchInput.addEventListener("input", () => {
     applyFilters();
   });

   loadMoreBtn.addEventListener("click", () => {
     renderCards();

     setTimeout(() => {
       window.scrollBy({
         top: 400,
         behavior: "smooth",
       });
     }, 150);
   });
 });