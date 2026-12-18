/* CoreRobot Technic Interactive Scripts */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Drawer
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.innerHTML = isOpen ? "&#10005;" : "&#9776;";
    });
  }

  // 2. Home Image Carousel
  const carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    const track = carousel.querySelector(".carousel-track");
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const prevBtn = carousel.querySelector(".carousel-btn.prev");
    const nextBtn = carousel.querySelector(".carousel-btn.next");
    const dotsWrap = carousel.parentElement.querySelector(".carousel-dots");
    let current = 0;
    let timer = null;

    const dots = [];
    if (dotsWrap) {
      slides.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.className = "carousel-dot" + (idx === 0 ? " active" : "");
        dot.setAttribute("aria-label", `${idx + 1}번 슬라이드`);
        dot.addEventListener("click", () => goTo(idx));
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(() => goTo(current + 1), 4000);
    }

    function stopAuto() {
      if (timer) clearInterval(timer);
    }

    if (prevBtn) prevBtn.addEventListener("click", () => { goTo(current - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { goTo(current + 1); startAuto(); });

    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
    startAuto();
  }

  // 3. Lightbox Image Zoom
  const zoomable = document.querySelectorAll("[data-zoom]");
  if (zoomable.length > 0) {
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.innerHTML = `
      <button class="lightbox-close" aria-label="닫기">&times;</button>
      <div class="lightbox-content">
        <img class="lightbox-img" src="" alt="" />
        <p class="lightbox-caption"></p>
      </div>
    `;
    document.body.appendChild(lb);

    const lbImg = lb.querySelector(".lightbox-img");
    const lbCap = lb.querySelector(".lightbox-caption");
    const lbClose = lb.querySelector(".lightbox-close");

    function closeLb() {
      lb.classList.remove("open");
      document.body.style.overflow = "";
    }

    zoomable.forEach((el) => {
      el.addEventListener("click", () => {
        const img = el.tagName === "IMG" ? el : el.querySelector("img");
        if (!img) return;
        lbImg.src = img.src;
        lbImg.alt = img.alt || "";
        lbCap.textContent = img.getAttribute("data-caption") || img.alt || "";
        lb.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    lbClose.addEventListener("click", closeLb);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLb();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lb.classList.contains("open")) closeLb();
    });
  }

  // 4. Event Gallery Filter
  const filterBtns = document.querySelectorAll("[data-filter]");
  const eventGroups = document.querySelectorAll("[data-event-group]");
  if (filterBtns.length > 0 && eventGroups.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        eventGroups.forEach((group) => {
          const id = group.getAttribute("data-event-group");
          group.classList.toggle("hidden", target !== "all" && target !== id);
        });
      });
    });
  }

  // 5. Copy to Clipboard Buttons (Order Guide)
  const copyBtns = document.querySelectorAll("[data-copy]");
  copyBtns.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "복사 완료!";
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        btn.textContent = "복사 완료!";
      }
      setTimeout(() => {
        btn.textContent = orig;
      }, 1800);
    });
  });

  // 6. 8in1 Kit Real Photo / 3D Model View Toggle
  const viewToggleBtns = document.querySelectorAll("[data-kit8-view]");
  const kit8Imgs = document.querySelectorAll("img[data-photo-src][data-model-src]");
  if (viewToggleBtns.length > 0 && kit8Imgs.length > 0) {
    viewToggleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-kit8-view");
        viewToggleBtns.forEach((b) => b.classList.toggle("active", b === btn));
        kit8Imgs.forEach((img) => {
          img.src = mode === "model"
            ? img.getAttribute("data-model-src")
            : img.getAttribute("data-photo-src");
        });
      });
    });
  }
});
