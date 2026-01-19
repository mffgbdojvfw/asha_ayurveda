
      function playVideo(element, videoId) {
            const container = element.parentElement;
            container.innerHTML = `<iframe loading="lazy" 
            src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0" 
            class="absolute inset-0 w-full h-full" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
            </iframe>`;
        }
        
      document.addEventListener("DOMContentLoaded", function () {
        const scrollToTopBtn = document.getElementById("scrollToTopBtn");

        // Add click event listener
        if (scrollToTopBtn) {
          scrollToTopBtn.addEventListener("click", function () {
            // Smooth scroll to top
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });

            // Alternative method for better browser compatibility
            // document.documentElement.scrollTo({
            //   top: 0,
            //   behavior: 'smooth'
            // });
          });
        }

        // Testimonials Slider
        const testimonialsSlider =
          document.getElementById("testimonialsSlider");
        const prevBtn = document.getElementById("prevBtn");
        const nextBtn = document.getElementById("nextBtn");
        const dots = document.querySelectorAll(".slider-dot");

        if (testimonialsSlider && prevBtn && nextBtn) {
          let currentSlide = 0;
          const cards =
            testimonialsSlider.querySelectorAll(".testimonial-card");

          function getCardsPerView() {
            if (window.innerWidth >= 1024) return 4; // lg
            if (window.innerWidth >= 768) return 2; // md
            if (window.innerWidth >= 640) return 2; // sm
            return 1; // xs
          }

          function updateSlider() {
            const cardWidth = cards[0].offsetWidth;
            const gap = window.innerWidth >= 768 ? 24 : 16;
            const scrollPosition = currentSlide * (cardWidth + gap);
            testimonialsSlider.scrollLeft = scrollPosition;

            // Update dots
            dots.forEach((dot, index) => {
              if (index === currentSlide) {
                dot.classList.add("active");
                dot.classList.remove("bg-gray-300", "hover:bg-gray-400");
                dot.classList.add("bg-[#1B202180]");
                dot.style.width = "28px";
                dot.style.borderRadius = "6px";
              } else {
                dot.classList.remove("active");
                dot.classList.remove("bg-[#1B202180]");
                dot.classList.add("bg-gray-300", "hover:bg-gray-400");
                dot.style.width = "12px";
                dot.style.borderRadius = "50%";
              }
            });

            // Update button states
            const cardsPerView = getCardsPerView();
            const maxSlide = Math.max(0, cards.length - cardsPerView);
            prevBtn.disabled = currentSlide === 0;
            nextBtn.disabled = currentSlide >= maxSlide;
          }

          // Dot click handlers
          dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
              currentSlide = index;
              updateSlider();
            });
          });

          // Previous button
          prevBtn.addEventListener("click", () => {
            if (currentSlide > 0) {
              currentSlide--;
              updateSlider();
            }
          });

          // Next button
          nextBtn.addEventListener("click", () => {
            const cardsPerView = getCardsPerView();
            const maxSlide = Math.max(0, cards.length - cardsPerView);
            if (currentSlide < maxSlide) {
              currentSlide++;
              updateSlider();
            }
          });

          // Touch swipe support for mobile
          let touchStartX = 0;
          let touchEndX = 0;

          testimonialsSlider.addEventListener("touchstart", (e) => {
            touchStartX = e.changedTouches[0].screenX;
          });

          testimonialsSlider.addEventListener("touchend", (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
          });

          function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
              if (diff > 0) {
                // Swipe left - next
                nextBtn.click();
              } else {
                // Swipe right - previous
                prevBtn.click();
              }
            }
          }

          // Keyboard navigation
          document.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft") prevBtn.click();
            if (e.key === "ArrowRight") nextBtn.click();
          });

          // Initialize
          updateSlider();

          // Responsive update on resize
          let resizeTimer;
          window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
              updateSlider();
            }, 150);
          });
        }

        // Pause/Resume marquee animation on hover
        const newsSlider = document.querySelector(".news-channels-slider");
        if (newsSlider) {
          const marquee = newsSlider.querySelector(".animate-marquee");

          newsSlider.addEventListener("mouseenter", () => {
            marquee.style.animationPlayState = "paused";
          });

          newsSlider.addEventListener("mouseleave", () => {
            marquee.style.animationPlayState = "running";
          });
        }

        // FAQ Accordion
        const buttons = document.querySelectorAll(".faq-btn");

        buttons.forEach((btn) => {
          btn.addEventListener("click", () => {
            const content = btn.nextElementSibling;
            const icon = btn.querySelector(".faq-icon");
            const title = btn.querySelector(".faq-title"); // Get the title span

            // Toggle the current item
            content.classList.toggle("hidden");

            // Toggle font-semibold class based on content visibility
            title.classList.toggle(
              "font-semibold",
              !content.classList.contains("hidden")
            );

            // Update the icon
            icon.textContent = content.classList.contains("hidden") ? "+" : "−";

            // Optional: Smooth height transition (if not using Tailwind)
            if (!content.classList.contains("hidden")) {
              content.style.maxHeight = content.scrollHeight + "px";
            } else {
              content.style.maxHeight = null;
            }
          });

          // Initialize font-semibold based on initial state
          const content = btn.nextElementSibling;
          const title = btn.querySelector(".faq-title");

          // Set initial font-semibold state
          title.classList.toggle(
            "font-semibold",
            !content.classList.contains("hidden")
          );

          // Optional: Initialize max-height if using smooth transitions
          if (!content.classList.contains("hidden")) {
            content.style.maxHeight = content.scrollHeight + "px";
          }
        });
      });
      
      // Doctor Slider functionality with Drag
          const doctorSlides = document.querySelectorAll('.doctor-slide');
          const sliderContainer = document.getElementById('doctorSliderContainer');

          if (doctorSlides.length > 0 && sliderContainer) {
            let currentDoctorSlide = 0;
            const doctorSlideIntervalTime = 4000; // 4 seconds
            let doctorSlideInterval;

            function showSlide(index) {
                // Determine direction for smooth transition if needed, or just fade
                doctorSlides.forEach((slide, i) => {
                    if (i === index) {
                        slide.classList.remove('opacity-0', 'z-0', 'pointer-events-none');
                        slide.classList.add('opacity-100', 'z-10');
                    } else {
                        slide.classList.remove('opacity-100', 'z-10');
                        slide.classList.add('opacity-0', 'z-0', 'pointer-events-none');
                    }
                });
                
                // Update Dots removed since we only use arrows now per design request (implied by "same color" referring to buttons usually)
                // Actually user said "place in this manner" - keeping simple arrows is cleaner if mimics View All button area.
                // But I will keep dots logic just in case, but Hidden in HTML above.
                // Wait, if I removed dots from HTML, I should remove logic updates to avoid errors?
                // Or just keep logic and let it fail silently (selectors won't find elements).
                // Better: Remove Dots Logic to be clean.
                
                // Update Dots
                const dots = document.querySelectorAll('.doctor-dot');
                dots.forEach((dot, i) => {
                    if (i === index) {
                        dot.classList.add('active', 'bg-[#EE1258]');
                        dot.classList.remove('bg-[#1B20211F]');
                         dot.style.width = "28px";
                         dot.style.borderRadius = "6px";
                    } else {
                        dot.classList.remove('active', 'bg-[#EE1258]');
                        dot.classList.add('bg-[#1B20211F]');
                         dot.style.width = "12px";
                         dot.style.borderRadius = "50%";
                    }
                });
                
                currentDoctorSlide = index;
            }

            function nextSlide() {
                let nextIndex = (currentDoctorSlide + 1) % doctorSlides.length;
                showSlide(nextIndex);
            }

            function prevSlide() {
                let prevIndex = (currentDoctorSlide - 1 + doctorSlides.length) % doctorSlides.length;
                showSlide(prevIndex);
            }

            function startAutoSlide() {
                clearInterval(doctorSlideInterval);
                doctorSlideInterval = setInterval(nextSlide, doctorSlideIntervalTime);
            }

            startAutoSlide(); // Start initially
            
            // Event Listeners for Controls
            const docPrevBtn = document.getElementById('docPrevBtn');
            const docNextBtn = document.getElementById('docNextBtn');
            const docDots = document.querySelectorAll('.doctor-dot');
            
            if(docPrevBtn) docPrevBtn.addEventListener('click', () => {
                prevSlide();
                startAutoSlide();
            });
            
            if(docNextBtn) docNextBtn.addEventListener('click', () => {
                nextSlide();
                startAutoSlide();
            });
            
            docDots.forEach(dot => {
                dot.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    showSlide(index);
                    startAutoSlide();
                });
            });

            // Drag Functionality
            let isDragging = false;
            let startPos = 0;
            let currentTranslate = 0;
            let prevTranslate = 0;
            let animationID;
            
            // Touch events
            sliderContainer.addEventListener('touchstart', touchStart);
            sliderContainer.addEventListener('touchend', touchEnd);
            sliderContainer.addEventListener('touchmove', touchMove);

            // Mouse events
            sliderContainer.addEventListener('mousedown', touchStart);
            sliderContainer.addEventListener('mouseup', touchEnd);
            sliderContainer.addEventListener('mouseleave', () => {
                 if (isDragging) touchEnd();
            });
            sliderContainer.addEventListener('mousemove', touchMove);

            // // Prevent context menu
            // window.oncontextmenu = function(event) {
            //     event.preventDefault();
            //     event.stopPropagation();
            //     return false;
            // }

            function touchStart(index) {
                return function(event) {
                    isDragging = true;
                    clearInterval(doctorSlideInterval); // Stop auto slide on interaction
                    startPos = getPositionX(event);
                    sliderContainer.style.cursor = 'grabbing';
                }
            }

            function touchEnd() {
                isDragging = false;
                const movedBy = currentTranslate - startPos;
                
                // Threshold to change slide
                if (movedBy < -50) {
                     nextSlide();
                } else if (movedBy > 50) {
                     prevSlide();
                }

                sliderContainer.style.cursor = 'grab';
                startAutoSlide(); // Restart auto slide
            }

            function touchMove(event) {
                if (isDragging) {
                    currentTranslate = getPositionX(event);
                }
            }

            function getPositionX(event) {
                return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX;
            }

            // Set initial cursor
            sliderContainer.style.cursor = 'grab';
          }

      // model js ---------------------------------------------------

      const modalOverlay = document.getElementById("modalOverlay");
      const closeModalBtn = document.getElementById("closeModalBtn");

      // Function to show modal
      function showModal() {
        modalOverlay.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent scrolling
      }

      // Function to hide modal
      function hideModal() {
        modalOverlay.classList.remove("active");
        document.body.style.overflow = "auto"; // Restore scrolling
      }

      // Show modal after 12 seconds
      setTimeout(showModal, 12000);

      // Close modal when clicking outside
      modalOverlay.addEventListener("click", function (e) {
        if (e.target === modalOverlay) {
          hideModal();
        }
      });

      // Close modal when clicking close button
      if (closeModalBtn) {
        closeModalBtn.addEventListener("click", hideModal);
      }

      // Close modal with Escape key
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
          hideModal();
        }
      });

      // Prevent form submission from closing modal (optional)
      const form = modalOverlay.querySelector("form");
      if (form) {
        form.addEventListener("click", function (e) {
          e.stopPropagation();
        });
      }

      //Form submission
      document.addEventListener("DOMContentLoaded", function () {
        // Handle all appointment forms
        const appointmentForms = document.querySelectorAll(".appointment-form");

        appointmentForms.forEach((form) => {
          // Form submit event
          form.addEventListener("submit", async function (e) {
            e.preventDefault();

            // Reset previous messages
            resetFormMessages(form);

            // Get form data
            const formData = new FormData(form);
            const name = formData.get("full_name").trim();
            const phone = formData.get("phone_number").trim();
            const csrf_token = formData.get("csrf_token").trim();
            
            const privacyAgreed = form.querySelector(
              '[name="privacy_agreement"]'
            ).checked;

            let isValid = true;

            // Name validation
            if (!name || name.length < 3) {
              showFieldError(
                form,
                "name",
                "Please enter a valid name (minimum 3 characters)"
              );
              isValid = false;
            }

            // Phone validation
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phone || !phoneRegex.test(phone)) {
              showFieldError(
                form,
                "phone",
                "Please enter a valid 10-digit Indian phone number"
              );
              isValid = false;
            }

            // Checkbox validation
            if (!privacyAgreed) {
              showFieldError(
                form,
                "checkbox",
                "You must agree to the privacy policy"
              );
              isValid = false;
            }

            if (isValid) {
              // Disable submit button
              const submitBtn = form.querySelector('button[type="submit"]');
              const originalText = submitBtn.innerHTML;
              const originalBg = submitBtn.style.backgroundColor;

              submitBtn.innerHTML = "Processing...";
              submitBtn.disabled = true;
              submitBtn.style.backgroundColor = "#9a9a9a";

              try {
                // Check if running via file:// protocol (local file)
                if (window.location.protocol === 'file:') {
                  showFormMessage(
                    form,
                    "❌ This form requires a web server to function. Please use a local server (e.g., XAMPP, WAMP, or run 'php -S localhost:8000' in this directory).",
                    "error"
                  );
                  submitBtn.innerHTML = originalText;
                  submitBtn.disabled = false;
                  submitBtn.style.backgroundColor = originalBg;
                  return;
                }

                // Send data to backend
                const response = await fetch("https://www.aashaayurveda.com/landing-page-12-2026/mail.php", {
                  method: "POST",
                  credentials: "same-origin",
                  body: new URLSearchParams(formData)
                });

                // Check if response is JSON
                const contentType = response.headers.get("content-type");
                if (contentType && contentType.includes("application/json")) {
                  const result = await response.json();

                  if (result.success) {
                    showFormMessage(
                      form,
                      "✅ Thank you! Your appointment request has been submitted successfully.",
                      "success"
                    );
                    form.reset();
                  } else {
                    showFormMessage(
                      form,
                      `❌ ${
                        result.message ||
                        "Something went wrong. Please try again."
                      }`,
                      "error"
                    );
                  }
                } else {
                  // Handle non-JSON response (PHP error)
                  const text = await response.text();
                  console.error("Non-JSON response:", text);
                  showFormMessage(
                    form,
                    "❌ Server error. Please contact support.",
                    "error"
                  );
                }
              } catch (error) {
                console.error("Submission error:", error);
                
                // Detect CORS errors specifically
                let errorMessage = "❌ Network error. Please check your internet connection and try again.";
                
                if (error.message && error.message.includes("Failed to fetch")) {
                  if (window.location.protocol === 'file:') {
                    errorMessage = "❌ This form requires a web server. Please use a local server (e.g., XAMPP, WAMP, or run 'php -S localhost:8000' in this directory).";
                  } else if (error.message.includes("CORS") || error.message.includes("Cross origin")) {
                    errorMessage = "❌ CORS error: Please ensure the form is served through a web server (not file://).";
                  } else {
                    errorMessage = "❌ Unable to connect to server. Please ensure mail.php is accessible and try again.";
                  }
                }
                
                showFormMessage(
                  form,
                  errorMessage,
                  "error"
                );
              } finally {
                // Re-enable submit button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.backgroundColor = originalBg;
              }
            }
          });

          // Real-time validation
          setupLiveValidation(form);
        });

        // Helper functions
        function resetFormMessages(form) {
          // Clear field errors - handle both class-based and ID-based
          const fieldErrors = form.querySelectorAll(".error-message");
          fieldErrors.forEach((error) => {
            error.textContent = "";
            error.classList.add("hidden");
          });
          
          // Also clear ID-based error elements (for popup form)
          const idErrors = form.querySelectorAll("#nameError, #phoneError, #checkboxError");
          idErrors.forEach((error) => {
            error.textContent = "";
            error.classList.add("hidden");
          });

          // Clear form message - handle both class-based and ID-based
          let formMessage = form.querySelector(".form-message");
          if (!formMessage) {
            // Try ID-based selectors for popup form
            formMessage = form.querySelector("#successMessage, #errorMessage");
          }
          if (formMessage) {
            formMessage.textContent = "";
            formMessage.classList.add("hidden");
            if (formMessage.classList.contains("form-message")) {
              formMessage.className = "form-message mt-4 p-3 rounded-lg hidden";
            }
          }
        }

        function showFieldError(form, fieldType, message) {
          // Try class-based selector first (for footer form), then ID-based (for popup form)
          let errorElement = form.querySelector(`.${fieldType}-error`);
          if (!errorElement) {
            // Fallback to ID-based selector for popup form
            const idMap = {
              name: "nameError",
              phone: "phoneError",
              checkbox: "checkboxError"
            };
            errorElement = form.querySelector(`#${idMap[fieldType]}`);
          }
          
          if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.remove("hidden");

            // Highlight the input field
            const inputField = form.querySelector(
              `[name="${
                fieldType === "name"
                  ? "full_name"
                  : fieldType === "phone"
                  ? "phone_number"
                  : "privacy_agreement"
              }"]`
            );
            if (inputField) {
              inputField.classList.add("border-red-500");
              inputField.classList.remove("border-[#1616161F]");

              // Remove red border on focus
              inputField.addEventListener(
                "focus",
                function () {
                  this.classList.remove("border-red-500");
                  this.classList.add("border-[#1616161F]");
                },
                { once: true }
              );
            }
          }
        }

        function showFormMessage(form, message, type) {
          // Try class-based selector first (for footer form), then ID-based (for popup form)
          let messageElement = form.querySelector(".form-message");
          if (!messageElement) {
            // Fallback to ID-based selector for popup form
            const messageId = type === "success" ? "successMessage" : "errorMessage";
            messageElement = form.querySelector(`#${messageId}`);
            
            // Hide the other message div if it exists (for popup form)
            const otherMessageId = type === "success" ? "errorMessage" : "successMessage";
            const otherMessageElement = form.querySelector(`#${otherMessageId}`);
            if (otherMessageElement) {
              otherMessageElement.classList.add("hidden");
            }
          }
          
          if (messageElement) {
            messageElement.textContent = message;
            messageElement.classList.remove("hidden");

            // Set styling based on type
            if (type === "success") {
              if (messageElement.classList.contains("form-message")) {
                messageElement.className =
                  "form-message mt-4 p-3 rounded-lg bg-green-100 text-green-700 border border-green-300";
              } else {
                // For popup form with ID-based selectors
                messageElement.className =
                  "p-4 mb-4 text-sm text-green-700 bg-green-100 rounded-lg";
              }
              // Auto-hide success after 5 seconds
              setTimeout(() => {
                messageElement.classList.add("hidden");
              }, 5000);
            } else {
              if (messageElement.classList.contains("form-message")) {
                messageElement.className =
                  "form-message mt-4 p-3 rounded-lg bg-red-100 text-red-700 border border-red-300";
              } else {
                // For popup form with ID-based selectors
                messageElement.className =
                  "p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg";
              }
            }

            // Scroll to message
            messageElement.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
            });
          }
        }

        function setupLiveValidation(form) {
          const nameInput = form.querySelector('[name="full_name"]');
          const phoneInput = form.querySelector('[name="phone_number"]');
          const checkbox = form.querySelector('[name="privacy_agreement"]');

          // Name validation on input
          nameInput?.addEventListener("input", function () {
            if (this.value.trim().length >= 3) {
              let errorElement = form.querySelector(".name-error");
              if (!errorElement) {
                errorElement = form.querySelector("#nameError");
              }
              if (errorElement) {
                errorElement.classList.add("hidden");
              }
              this.classList.remove("border-red-500");
              this.classList.add("border-[#1616161F]");
            }
          });

          // Phone validation on input
          phoneInput?.addEventListener("input", function () {
            const phoneRegex = /^[6-9]\d{9}$/;
            if (phoneRegex.test(this.value.trim())) {
              let errorElement = form.querySelector(".phone-error");
              if (!errorElement) {
                errorElement = form.querySelector("#phoneError");
              }
              if (errorElement) {
                errorElement.classList.add("hidden");
              }
              this.classList.remove("border-red-500");
              this.classList.add("border-[#1616161F]");
            }
          });

          // Checkbox validation on change
          checkbox?.addEventListener("change", function () {
            if (this.checked) {
              let errorElement = form.querySelector(".checkbox-error");
              if (!errorElement) {
                errorElement = form.querySelector("#checkboxError");
              }
              if (errorElement) {
                errorElement.classList.add("hidden");
              }
            }
          });
        }
      });