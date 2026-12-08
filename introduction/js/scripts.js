<script>
  document.addEventListener("DOMContentLoaded", () => {
    const hiTxt = document.getElementById("hi-text");
    if (hiTxt) {
      const hr = new Date().getHours();
      if (hr < 12) hiTxt.textContent = "Good morning! (˶ᵔ ᵕ ᵔ˶)";
      else if (hr < 18) hiTxt.textContent = "Good afternoon! (˶ᵔ ᵕ ᵔ˶)";
      else hiTxt.textContent = "Good evening! (˶ᵔ ᵕ ᵔ˶)";
    }

    const nextFactBtn = document.getElementById("next-fact-btn");
    const prevFactBtn = document.getElementById("prev-fact-btn");
    const factTxt = document.getElementById("fact-text");
    const factCounter = document.getElementById("fact-num");
    const factBar = document.getElementById("fact-bar");

    const randomFacts = [
      "1. I like swimming though I almost drowned once",
      "2. I have 24 moles",
      "3. I was bitten by a ratsnake",
      "4. I hate bikes so mush",
      "5. The youngest of 3 siblings (all girls!)",
      "6. From my schedule to my to-dos, everything has a neat list~",
      "7. I have two older sisters that I look up to (math wizz and debate pro)"
    ];

    let fIdx = 0;

    function updateFact() {
      if (!factTxt || !factCounter) return;
      factTxt.textContent = randomFacts[fIdx];
      factCounter.textContent = `${fIdx + 1} / ${randomFacts.length} facts`;
      if (factBar) {
        factBar.style.width = `${((fIdx + 1) / randomFacts.length) * 100}%`;
      }
    }

    if (nextFactBtn) {
      nextFactBtn.addEventListener("click", () => {
        fIdx = (fIdx + 1) % randomFacts.length;
        updateFact();
      });
    }

    if (prevFactBtn) {
      prevFactBtn.addEventListener("click", () => {
        fIdx = (fIdx - 1 + randomFacts.length) % randomFacts.length;
        updateFact();
      });
    }

    const filterBtns = document.querySelectorAll(".cat-btn");
    const projCards = document.querySelectorAll(".proj-card");

    filterBtns.forEach(forbtn => {
      forbtn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        forbtn.classList.add("active");
        const pick = forbtn.dataset.filter;

        projCards.forEach(card => {
          card.classList.toggle("d-none", pick !== "all" && card.dataset.cat !== pick);
        });
      });
    });

    const picStash = {
      milestones: {
        label: "Showing: Certs, Scholarships & Competitions",
        pics: [
          { src: "images/random pics/LGU_scholarship.jpg", cap: "LGU scholarship milestone" },
          { src: "images/random pics/certs.jpg", cap: "1st year grind certificates" },
          { src: "images/random pics/icsp2.jpg", cap: "International Computer Science Competition" },
          { src: "images/CREDLY/Screenshot 2026-11-07 092449.png", cap: "Credly badges vault" },
          { src: "images/random pics/quizbee.jpg", cap: "Quiz bee competition" },
          { src: "images/random pics/speech grad.jpg", cap: "Graduation speech @ STI Las Piñas" }
        ]
      },
      friends: {
        label: "Showing: Friends & Life",
        pics: [
          { src: "images/random pics/frens.jpeg", cap: "My friends since JHS/ELEM" },
          { src: "images/random pics/w anika.jpeg", cap: "With Anika!" },
          { src: "images/random pics/photobooth.jpg", cap: "Valentines with frens" },
          { src: "images/random pics/meaftercryingtosql.jpeg", cap: "Surviving SQL grind lol" },
          { src: "images/random pics/painting.jpg", cap: "Find my painting here lmao" },
          { src: "images/random pics/clarkroadtrip.jpg", cap: "Roadtrip memories" }
        ]
      },
      pets: {
        label: "Showing: Betty & Our Pet Birdies",
        pics: [
          { src: "images/random pics/betty.jpeg", cap: "Bettyaahh" },
          { src: "images/random pics/wbetty.jpg", cap: "Selfie with Betty" },
          { src: "images/random pics/betty2.jpeg", cap: "Betty close-up" },
          { src: "images/random pics/doggo.jpeg", cap: "Good doggo" },
          { src: "images/random pics/birdie.jpeg", cap: "Our pet birdie" },
          { src: "images/random pics/birdie (2).jpeg", cap: "Birdie snapshot" }
        ]
      },
      manhwa: {
        label: "Showing: My Top Manhwa Reads",
        pics: [
          { src: "images/Manhwa/flower w a sword.png", cap: "Flower with a Sword" },
          { src: "images/Manhwa/golden hair elementalist.png", cap: "The Golden Haired Elementalist" },
          { src: "images/Manhwa/fortune telling princess.png", cap: "The Fortune-Telling Princess" },
          { src: "images/Manhwa/transmigrators piv2.png", cap: "The Perks of Being an S-Class Heroine" },
          { src: "images/Manhwa/stepmothersmarchen.png", cap: "A Stepmother's Märchen" }
        ]
      },
      gaming: {
        label: "Showing: Games",
        pics: [
          { src: "images/valorant/my driver aceee.png", cap: "Valorant ace!" },
          { src: "images/valorant/my life as pocket sage.png", cap: "Life as Pocket Sage" },
          { src: "images/valorant/last player standing lmao.png", cap: "Last player standing lmao" },
          { src: "images/genshi/genshin.png", cap: "Genshin Impact" },
          { src: "images/genshi/silly mistake roblox.png", cap: "Silly Roblox moment" }
        ]
      }
    };

    const slideArea = document.getElementById("carousel-pics");
    const capTxt = document.getElementById("album-label");
    const minkBtns = document.querySelectorAll(".album-btn");

    function popAlbum(which) {
      const set = picStash[which];
      if (!set || !slideArea) return;

      slideArea.innerHTML = set.pics.map((item, idx) => `
        <div class="carousel-item ${idx === 0 ? "active" : ""}">
          <img src="${item.src}" alt="${item.cap}" class="d-block w-100 h-100 object-fit-cover">
          <div class="carousel-caption bg-dark bg-opacity-50 rounded-3 py-1 px-2">
            <span class="small fw-semibold">${item.cap}</span>
          </div>
        </div>
      `).join("");

      if (capTxt) capTxt.textContent = set.label;
    }

    minkBtns.forEach(minkbtn => {
      minkbtn.addEventListener("click", () => {
        minkBtns.forEach(t => t.classList.remove("active"));
        minkbtn.classList.add("active");
        popAlbum(minkbtn.dataset.album);
      });
    });

    popAlbum("milestones");
  });
