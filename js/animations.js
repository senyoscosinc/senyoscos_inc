// Wait until DOM is ready
        document.addEventListener("DOMContentLoaded", () => {
            // Add fade-in class on load
            document.body.classList.add("fade-in");

            // Capture all internal links
            const links = document.querySelectorAll("a[href]");

            links.forEach(link => {
                const target = link.getAttribute("href");

                // Skip external links or anchors
                if (target.startsWith("http") || target.startsWith("#")) return;

                link.addEventListener("click", (e) => {
                    e.preventDefault();
                    const destination = link.href;

                    // Add fade-out animation
                    document.body.classList.add("fade-out");

                    // Navigate after animation ends
                    setTimeout(() => {
                        window.location.href = destination;
                    }, 400); // match CSS transition time
                });
            });

            // Optional: Remove fade-in after animation completes to allow fade-out to work on reloads
            setTimeout(() => {
                document.body.classList.remove("fade-in");
            }, 9000);
        });

        // Optional: For browser back/forward navigation, trigger fade-in again
        window.addEventListener("pageshow", (event) => {
            if (event.persisted) {
                document.body.classList.remove("fade-out");
                document.body.classList.add("fade-in");
            }
        });

const carousel = document.querySelector('.carousel');
  const cards = document.querySelectorAll('.carousel-card');
  const prevBtn = document.querySelector('.carousel-buttons button:first-child');
  const nextBtn = document.querySelector('.carousel-buttons button:last-child');
  const indicators = document.querySelectorAll('.carousel-indicators div');

  let currentIndex = 0;

  function updateCarousel(index) {
    if (index < 0) index = cards.length - 1;
    if (index >= cards.length) index = 0;

    const cardWidth = cards[0].offsetWidth + 50; // card width + gap
    carousel.scrollTo({
      left: cardWidth * index,
      behavior: 'smooth'
    });

    // Update indicators
    indicators.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });

    currentIndex = index;
  }

  // Button clicks
  nextBtn.addEventListener('click', () => {
    updateCarousel(currentIndex + 1);
  });

  prevBtn.addEventListener('click', () => {
    updateCarousel(currentIndex - 1);
  });

  // Optional: click indicator to jump to card
  indicators.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      updateCarousel(i);
    });
  });