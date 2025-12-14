// ===== Product Image Gallery =====
// const productImages = [
//   'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
//   'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=400&fit=crop',
//   'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=400&fit=crop',
//   'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&h=400&fit=crop'
// ];

// let currentImageIndex = 0;

// function selectImage(index) {
//   currentImageIndex = index;
//   updateMainImage();
//   updateThumbnails();
// }

// function prevImage() {
//   currentImageIndex = currentImageIndex === 0 ? productImages.length - 1 : currentImageIndex - 1;
//   updateMainImage();
//   updateThumbnails();
// }

// function nextImage() {
//   currentImageIndex = currentImageIndex === productImages.length - 1 ? 0 : currentImageIndex + 1;
//   updateMainImage();
//   updateThumbnails();
// }

// function updateMainImage() {
//   const mainImage = document.getElementById('mainProductImage');
//   mainImage.src = productImages[currentImageIndex];
// }

// function updateThumbnails() {
//   const thumbnails = document.querySelectorAll('.thumbnail');
//   thumbnails.forEach((thumb, index) => {
//     if (index === currentImageIndex) {
//       thumb.classList.add('active');
//     } else {
//       thumb.classList.remove('active');
//     }
//   });
// }

// // ===== Subscription Selection =====
// // function selectSubscription(type) {
// //   const singleCard = document.getElementById('singleCard');
// //   const doubleCard = document.getElementById('doubleCard');
// //   const singleRadio = document.getElementById('singleRadio');
// //   const doubleRadio = document.getElementById('doubleRadio');
// //   const singleContent = document.getElementById('singleContent');
// //   const doubleContent = document.getElementById('doubleContent');

// //   if (type === 'single') {
// //     // Activate single subscription
// //     singleCard.classList.add('active');
// //     doubleCard.classList.remove('active');
// //     singleRadio.classList.add('checked');
// //     doubleRadio.classList.remove('checked');
// //     singleContent.classList.remove('hidden');
// //     doubleContent.classList.add('hidden');
// //   } else {
// //     // Activate double subscription
// //     doubleCard.classList.add('active');
// //     singleCard.classList.remove('active');
// //     doubleRadio.classList.add('checked');
// //     singleRadio.classList.remove('checked');
// //     doubleContent.classList.remove('hidden');
// //     singleContent.classList.add('hidden');
// //   }
// // }
// function toggleSub(type) {
//   document.querySelectorAll('.subscription').forEach(s => {
//     s.classList.remove('active');
//   });

//   if (type === 'single') {
//     document.querySelectorAll('.subscription')[0].classList.add('active');
//   } else {
//     document.querySelectorAll('.subscription')[1].classList.add('active');
//   }
// }



// // ===== Fragrance Selection =====
// function selectFragrance(element, group, fragrance) {
//   // Prevent event from bubbling up to subscription card
//   event.stopPropagation();

//   // Determine which grid to update based on the group
//   let grid;
//   if (group === 'single') {
//     grid = element.closest('.fragrance-grid');
//   } else if (group === 'double1') {
//     grid = document.getElementById('fragrance1Grid');
//   } else if (group === 'double2') {
//     grid = document.getElementById('fragrance2Grid');
//   } else {
//     grid = element.closest('.fragrance-grid');
//   }

//   // Remove selected state from all options in this grid
//   const options = grid.querySelectorAll('.fragrance-option');
//   options.forEach(option => {
//     option.classList.remove('selected');
//     const radio = option.querySelector('.radio');
//     const name = option.querySelector('.fragrance-name');
//     if (radio) radio.classList.remove('checked');
//     if (name) name.classList.remove('selected');
//   });

//   // Add selected state to clicked option
//   element.classList.add('selected');
//   const radio = element.querySelector('.radio');
//   const name = element.querySelector('.fragrance-name');
//   if (radio) radio.classList.add('checked');
//   if (name) name.classList.add('selected');
// }

// // ===== Accordion =====
// function toggleAccordion(header) {
//   const item = header.parentElement;
//   const icon = header.querySelector('.accordion-icon');
//   const isOpen = item.classList.contains('open');

//   // Close all accordion items
//   const allItems = document.querySelectorAll('.accordion-item');
//   allItems.forEach(accItem => {
//     accItem.classList.remove('open');
//     const accIcon = accItem.querySelector('.accordion-icon');
//     if (accIcon) accIcon.textContent = '+';
//   });

//   // Open clicked item if it was closed
//   if (!isOpen) {
//     item.classList.add('open');
//     icon.textContent = '−';
//   }
// }

// // ===== Initialize on page load =====
// document.addEventListener('DOMContentLoaded', function() {
//   // Set initial state
//   selectSubscription('single');
  
//   // Add smooth scroll behavior
//   document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//     anchor.addEventListener('click', function(e) {
//       e.preventDefault();
//       const target = document.querySelector(this.getAttribute('href'));
//       if (target) {
//         target.scrollIntoView({
//           behavior: 'smooth'
//         });
//       }
//     });
//   });
// });
// document.addEventListener('DOMContentLoaded', function() {
//   // State
//   let currentSlide = 0;
//   const totalSlides = 4;
//   let selectedSubscription = 'single';
//   let singleFragrance = 'original';
//   let doubleFragrance1 = 'original';
//   let doubleFragrance2 = 'original';

//   // Elements
//   const prevBtn = document.getElementById('prevBtn');
//   const nextBtn = document.getElementById('nextBtn');
//   const dots = document.querySelectorAll('.dot');
//   const singleSubscription = document.getElementById('singleSubscription');
//   const doubleSubscription = document.getElementById('doubleSubscription');
//   const doubleContent = document.getElementById('doubleContent');
//   const singleFragranceSelector = document.getElementById('singleFragranceSelector');
//   const fragrance1Options = document.getElementById('fragrance1Options');
//   const fragrance2Options = document.getElementById('fragrance2Options');

//   // Carousel Navigation
//   function updateDots() {
//     dots.forEach((dot, index) => {
//       dot.classList.toggle('active', index === currentSlide);
//     });
//   }

//   prevBtn.addEventListener('click', function(e) {
//     e.stopPropagation();
//     currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
//     updateDots();
//   });

//   nextBtn.addEventListener('click', function(e) {
//     e.stopPropagation();
//     currentSlide = (currentSlide + 1) % totalSlides;
//     updateDots();
//   });

//   dots.forEach((dot, index) => {
//     dot.addEventListener('click', function(e) {
//       e.stopPropagation();
//       currentSlide = index;
//       updateDots();
//     });
//   });

//   // Subscription Selection
//   function updateSubscriptionUI() {
//     if (selectedSubscription === 'single') {
//       singleSubscription.classList.add('active');
//       singleSubscription.classList.remove('collapsed');
//       singleSubscription.querySelector('.radio-button').classList.add('selected');
      
//       doubleSubscription.classList.remove('active');
//       doubleSubscription.classList.add('collapsed');
//       doubleSubscription.querySelector('.radio-button').classList.remove('selected');
//     } else {
//       doubleSubscription.classList.add('active');
//       doubleSubscription.classList.remove('collapsed');
//       doubleSubscription.querySelector('.radio-button').classList.add('selected');
      
//       singleSubscription.classList.remove('active');
//       singleSubscription.classList.add('collapsed');
//       singleSubscription.querySelector('.radio-button').classList.remove('selected');
//     }
//   }

//   singleSubscription.addEventListener('click', function() {
//     selectedSubscription = 'single';
//     updateSubscriptionUI();
//   });

//   doubleSubscription.addEventListener('click', function() {
//     selectedSubscription = 'double';
//     updateSubscriptionUI();
//   });

//   // Fragrance Selection Helper
//   function setupFragranceSelector(container, onSelect) {
//     const options = container.querySelectorAll('.fragrance-option');
    
//     options.forEach(option => {
//       option.addEventListener('click', function(e) {
//         e.stopPropagation();
//         const fragrance = this.dataset.fragrance;
        
//         // Update UI
//         options.forEach(opt => {
//           opt.classList.remove('selected');
//           opt.querySelector('.option-radio').classList.remove('selected');
//           opt.querySelector('.option-name').classList.remove('selected');
//         });
        
//         this.classList.add('selected');
//         this.querySelector('.option-radio').classList.add('selected');
//         this.querySelector('.option-name').classList.add('selected');
        
//         // Callback
//         onSelect(fragrance);
//       });
//     });
//   }

//   // Single Subscription Fragrance
//   setupFragranceSelector(singleFragranceSelector, function(fragrance) {
//     singleFragrance = fragrance;
//     // Update monthly bottle image if needed
//   });

//   // Double Subscription Fragrance 1
//   if (fragrance1Options) {
//     setupFragranceSelector(fragrance1Options, function(fragrance) {
//       doubleFragrance1 = fragrance;
//     });
//   }

//   // Double Subscription Fragrance 2
//   if (fragrance2Options) {
//     setupFragranceSelector(fragrance2Options, function(fragrance) {
//       doubleFragrance2 = fragrance;
//     });
//   }

//   // Thumbnail Click
//   const thumbnails = document.querySelectorAll('.thumbnail');
//   thumbnails.forEach((thumb, index) => {
//     thumb.addEventListener('click', function() {
//       currentSlide = index % totalSlides;
//       updateDots();
//     });
//   });

//   // Add to Cart
//   const addToCartBtn = document.querySelector('.add-to-cart-btn');
//   addToCartBtn.addEventListener('click', function() {
//     const subscription = selectedSubscription === 'single' ? 'Single' : 'Double';
//     let message = `Added ${subscription} Subscription to cart!\n`;
    
//     if (selectedSubscription === 'single') {
//       message += `Fragrance: ${singleFragrance}`;
//     } else {
//       message += `Fragrance 1: ${doubleFragrance1}\nFragrance 2: ${doubleFragrance2}`;
//     }
    
//     alert(message);
//   });

//   // Initialize
//   updateSubscriptionUI();
// });
document.addEventListener('DOMContentLoaded', function() {
      // Image data
      const productImages = [
        'assets/image_fx14.png',
  'assets/image_fx14.png',
  'assets/image_fx14.png',
  'assets/image_fx14.png'
      ];

      let currentSlide = 0;
      let selectedSubscription = 'single';
      let singleFragrance = 'original';
      let doubleFragrance1 = 'original';
      let doubleFragrance2 = 'original';

      // Elements
      const mainImage = document.getElementById('mainImage');
      const prevBtn = document.getElementById('prevBtn');
      const nextBtn = document.getElementById('nextBtn');
      const dots = document.querySelectorAll('.dot');
      const thumbnails = document.querySelectorAll('.thumbnail');
      const singleSubscription = document.getElementById('singleSubscription');
      const doubleSubscription = document.getElementById('doubleSubscription');
      const addToCartBtn = document.getElementById('addToCartBtn');

      // Update carousel
      function updateCarousel() {
        mainImage.src = productImages[currentSlide];
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
        thumbnails.forEach((thumb, i) => thumb.classList.toggle('active', i % 4 === currentSlide));
      }

      prevBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        currentSlide = (currentSlide - 1 + productImages.length) % productImages.length;
        updateCarousel();
      });

      nextBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        currentSlide = (currentSlide + 1) % productImages.length;
        updateCarousel();
      });

      dots.forEach((dot, i) => {
        dot.addEventListener('click', function(e) {
          e.stopPropagation();
          currentSlide = i;
          updateCarousel();
        });
      });

      thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
          currentSlide = parseInt(this.dataset.index);
          updateCarousel();
        });
      });

      // Subscription selection
      function updateSubscriptionUI() {
        if (selectedSubscription === 'single') {
          singleSubscription.classList.add('active');
          singleSubscription.querySelector('.radio-button').classList.add('selected');
          doubleSubscription.classList.remove('active');
          doubleSubscription.querySelector('.radio-button').classList.remove('selected');
        } else {
          doubleSubscription.classList.add('active');
          doubleSubscription.querySelector('.radio-button').classList.add('selected');
          singleSubscription.classList.remove('active');
          singleSubscription.querySelector('.radio-button').classList.remove('selected');
        }
      }

      singleSubscription.addEventListener('click', function() {
        selectedSubscription = 'single';
        updateSubscriptionUI();
      });

      doubleSubscription.addEventListener('click', function() {
        selectedSubscription = 'double';
        updateSubscriptionUI();
      });

      // Fragrance selection
      function setupFragranceSelector(containerId, callback) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        const options = container.querySelectorAll('.fragrance-option');
        options.forEach(option => {
          option.addEventListener('click', function(e) {
            e.stopPropagation();
            const fragrance = this.dataset.fragrance;
            
            options.forEach(opt => {
              opt.classList.remove('selected');
              opt.querySelector('.option-radio').classList.remove('selected');
              opt.querySelector('.option-name').classList.remove('selected');
            });
            
            this.classList.add('selected');
            this.querySelector('.option-radio').classList.add('selected');
            this.querySelector('.option-name').classList.add('selected');
            
            callback(fragrance);
          });
        });
      }

      setupFragranceSelector('singleFragranceOptions', function(fragrance) {
        singleFragrance = fragrance;
      });

      setupFragranceSelector('doubleFragrance1Options', function(fragrance) {
        doubleFragrance1 = fragrance;
      });

      setupFragranceSelector('doubleFragrance2Options', function(fragrance) {
        doubleFragrance2 = fragrance;
      });

      // Add to cart
      addToCartBtn.addEventListener('click', function() {
        const subscription = selectedSubscription === 'single' ? 'Single' : 'Double';
        let message = 'Added ' + subscription + ' Subscription to cart!\n';
        
        if (selectedSubscription === 'single') {
          message += 'Fragrance: ' + singleFragrance;
        } else {
          message += 'Fragrance 1: ' + doubleFragrance1 + '\nFragrance 2: ' + doubleFragrance2;
        }
        
        alert(message);
      });
    });