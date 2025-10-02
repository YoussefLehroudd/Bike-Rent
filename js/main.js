// ========== PRELOADER ==========
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  setTimeout(() => {
    preloader.classList.add('hide');
  }, 2000);
});

// ========== BIKE DATA ==========
const bikeData = [
  {
    name: "BMW R1300GS",
    type: "ADVENTURE",
    price: 17,
    image: "images/bike-1.png",
    tag: "Free Cancellation",
  },
  {
    name: "BMW R1300GS",
    type: "ADVENTURE",
    price: 17,
    image: "images/bike-2.png",
    tag: "Free Cancellation",
  },
  {
    name: "BMW R1300GS",
    type: "ADVENTURE",
    price: 17,
    image: "images/bike-3.png",
    tag: "Free Cancellation",
  },
  {
    name: "BMW R1300GS",
    type: "ADVENTURE",
    price: 17,
    image: "images/bike-4.png",
    tag: "Free Cancellation",
  },
  {
    name: "BMW R1300GS",
    type: "ADVENTURE",
    price: 17,
    image: "images/bike-5.png",
    tag: "Free Cancellation",
  },
  {
    name: "BMW R1300GS",
    type: "ADVENTURE",
    price: 17,
    image: "images/bike-6.png",
    tag: "Free Cancellation",
  },
  {
    name: "BMW R1300GS",
    type: "ADVENTURE",
    price: 17,
    image: "images/bike-7.png",
    tag: "Free Cancellation",
  },
  {
    name: "BMW R1300GS",
    type: "ADVENTURE",
    price: 17,
    image: "images/bike-8.png",
    tag: "Free Cancellation",
  },
];

// Function to create bike box element
const createBikeBox = (bike) => `
<div class="bike-box animate-on-scroll">
          <img src="${bike.image}" alt="" class="bike-img" />
          <div class="title-price">
            <div class="title-data">
              <h2>${bike.name}</h2>
              <p>${bike.type}</p>
            </div>
            <h3 class="bike-price">$${bike.price}<span>/hour</span></h3>
          </div>
          <a href="#" class="book-btn">Book Bike</a>
          <span class="tag">${bike.tag}</span>
        </div>
`;

const bikeContent = document.querySelector(".bikes-content");
// create bike box and show in bikecontent div
bikeData.forEach((bike) => {
  const bikeBoxHtml = createBikeBox(bike);
  bikeContent.insertAdjacentHTML("beforeend", bikeBoxHtml);
});

// ========== SWIPER ==========
var swiper = new Swiper(".destination-container", {
  slidesPerView: 1,
  spaceBetween: 10,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true,
    clickable: true,
  },
  breakpoints: {
    280: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
    320: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
    510: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    750: {
      slidesPerView: 3,
      spaceBetween: 15,
    },
    900: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
  },
});

// ========== MOBILE MENU ==========
let menu = document.querySelector(".menu-icon");
let navbar = document.querySelector(".navbar");

menu.onclick = () => {
  navbar.classList.toggle("open-menu");
  menu.classList.toggle("move");
};

// Close menu when clicking on nav links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove("open-menu");
    menu.classList.remove("move");
  });
});

// ========== SCROLL PROGRESS BAR ==========
window.addEventListener('scroll', () => {
  const scrollProgress = document.querySelector('.scroll-progress');
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercentage = (scrollTop / scrollHeight) * 100;
  scrollProgress.style.width = scrollPercentage + '%';
});

// ========== SCROLL TO TOP BUTTON ==========
const scrollTopBtn = document.querySelector('.scroll-top');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add('active');
  } else {
    scrollTopBtn.classList.remove('active');
  }
});

scrollTopBtn.addEventListener('click', (e) => {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with animate-on-scroll class
document.addEventListener('DOMContentLoaded', () => {
  const animateElements = document.querySelectorAll('.animate-on-scroll');
  animateElements.forEach(el => observer.observe(el));
  
  // Add animation class to sections
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.classList.add('animate-on-scroll');
    observer.observe(section);
  });
  
  // Add animation to headings
  const headings = document.querySelectorAll('.heading');
  headings.forEach(heading => {
    heading.classList.add('animate-on-scroll');
    observer.observe(heading);
  });
  
  // Add animation to work boxes
  const workBoxes = document.querySelectorAll('.work-box');
  workBoxes.forEach((box, index) => {
    box.classList.add('animate-on-scroll');
    box.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(box);
  });
  
  // Add animation to review boxes
  const reviewBoxes = document.querySelectorAll('.rev-box');
  reviewBoxes.forEach((box, index) => {
    box.classList.add('animate-on-scroll');
    box.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(box);
  });
});

// ========== SMOOTH SCROLL FOR NAVIGATION ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#home') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// ========== ENHANCED BUTTON INTERACTIONS ==========
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('book-btn')) {
    e.preventDefault();
    
    // Create ripple effect
    const button = e.target;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
    
    // Show booking notification
    showNotification('Bike booking initiated! 🏍️');
  }
});

// ========== NOTIFICATION SYSTEM ==========
function showNotification(message) {
  // Remove existing notification if any
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.innerHTML = `
    <i class="ri-checkbox-circle-line"></i>
    <span>${message}</span>
  `;
  
  // Add styles dynamically
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 30px;
    background: linear-gradient(135deg, #f77214, #ff4424);
    color: white;
    padding: 15px 25px;
    border-radius: 50px;
    box-shadow: 0 8px 20px rgba(247, 114, 20, 0.3);
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 500;
    z-index: 10000;
    animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 2.5s;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// ========== PARALLAX EFFECT FOR HOME SECTION ==========
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const homeImg = document.querySelector('.home-img');
  const homeTitle = document.querySelector('.home-title');
  
  if (homeImg && scrolled < 800) {
    homeImg.style.transform = `translateY(${scrolled * 0.3}px)`;
  }
  
  if (homeTitle && scrolled < 800) {
    homeTitle.style.transform = `translateY(${scrolled * 0.2}px)`;
    homeTitle.style.opacity = 1 - (scrolled * 0.002);
  }
});

// ========== LAZY LOADING IMAGES ==========
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });
  
  document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
  });
}

// ========== HEADER SCROLL EFFECT ==========
let lastScroll = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
  }
  
  lastScroll = currentScroll;
});

// ========== ADD RIPPLE EFFECT STYLES ==========
const style = document.createElement('style');
style.textContent = `
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple-animation 0.6s ease-out;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  @keyframes slideOutRight {
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

console.log('🏍️ Bike Rent Website Enhanced - All features loaded!');
