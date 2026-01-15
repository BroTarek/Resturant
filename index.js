const menuCategories = [
  'Breakfast',
  'Roll pie',
  'Bakeries',
  'Appetizers',
  'Salads',
  'Hawawshi Etoile',
  'Pasta',
  'Pizza',
  'Italian Hawawshi',
  'Egyptian Savory Fetter',
  'Crepe',
  'Wrap Sandwich & Man\'oucheh',
  'Egyptian Sweet Fetter',
  'Additions',
  'Desserts',
  'Smoothie & Shake',
  'Etoile Cocktail',
  'Hot Drinks',
  'Ice Drinks'
];

const categoriesList = document.querySelector(".categories-list");

// Helper to create safe IDs for scroll targeting
const getSlug = (text) => text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

// 1. DYNAMICALLY GENERATE CATEGORY BUTTONS
menuCategories.forEach((category) => {
  const btn = document.createElement('button');
  btn.className = 'category-btn';
  btn.textContent = category;
  btn.dataset.target = getSlug(category);
  categoriesList.appendChild(btn);
});

const categoryButtons = document.querySelectorAll('.category-btn');
const sections = document.querySelectorAll('.menu-section');

// 2. INTERSECTION OBSERVER LOGIC
const observerOptions = {
  root: null,
  // Adjust margin to account for sticky headers (nav + category bar)
  rootMargin: '-150px 0px -70% 0px',
  threshold: 0
};

let lastActiveBtn = null;

const observerCallback = (entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const activeId = entry.target.id;
      const activeBtn = Array.from(categoryButtons).find(btn => btn.dataset.target === activeId);

      if (activeBtn && activeBtn !== lastActiveBtn) {
        // Update UI
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
        lastActiveBtn = activeBtn;

        // Center the active button in the horizontal scrollbar
        activeBtn.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest'
        });
      }
    }
  });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);
sections.forEach(section => observer.observe(section));

// 3. CLICK TO SCROLL
categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    const targetId = button.dataset.target;
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      // Calculate scroll position considering sticky headers
      const navTotalHeight = 130; // approx height of nav + categories
      const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navTotalHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// 4. PREVENT OVER-SCROLL ISSUES IN HORIZONTAL LIST
categoriesList.addEventListener('wheel', (evt) => {
  evt.preventDefault();
  categoriesList.scrollLeft += evt.deltaY;
}, { passive: false });
