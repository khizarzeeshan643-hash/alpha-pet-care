// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Showcase Category Filter
const tabButtons = document.querySelectorAll('.tab-btn');
const showcaseCards = document.querySelectorAll('.showcase-card');

tabButtons.forEach(button => {
  button.addEventListener('click', () => {
    tabButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.getAttribute('data-filter');

    showcaseCards.forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Copy Phone Number
const copyBtn = document.getElementById('copyPhoneBtn');

copyBtn.addEventListener('click', () => {
  const phone = copyBtn.getAttribute('data-phone');
  navigator.clipboard.writeText(phone).then(() => {
    const original = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyBtn.textContent = original;
    }, 2000);
  });
});

// WhatsApp Contact Form Handler
const whatsappForm = document.getElementById('whatsappForm');

whatsappForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('ownerName').value.trim();
  const petType = document.getElementById('petType').value;
  const service = document.getElementById('serviceType').value;
  const message = document.getElementById('petMessage').value.trim();

  const text =
    `Assalam-o-Alaikum Alpha Pet Care,%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Pet Type:* ${encodeURIComponent(petType)}%0A` +
    `*Service:* ${encodeURIComponent(service)}%0A` +
    `*Details:* ${encodeURIComponent(message || 'Please share available timings.')}`;

  const waUrl = `https://wa.me/923064567154?text=${text}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
});

// Dynamic Year
document.getElementById('year').textContent = new Date().getFullYear();