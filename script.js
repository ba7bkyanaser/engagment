/* EmailJS configuration — replace these values with your own EmailJS dashboard details. */
const PUBLIC_KEY = 'C7a7bZ3tE9IH4_Sll';
const SERVICE_ID = 'service_68ucayq';
const TEMPLATE_ID = 'template_9y508q5';
const DEBUG_EMAILJS = true; // Set to false after the first successful test.

const envelopeScreen = document.getElementById('envelopeScreen');
const openInvitation = document.getElementById('openInvitation');
const invitation = document.getElementById('invitation');
const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');

function startInvitation() {
  openInvitation.classList.add('is-opening');
  envelopeScreen.classList.add('blooming');
  document.body.classList.add('invitation-open');
  setTimeout(() => {
    envelopeScreen.classList.add('opened');
    invitation.classList.add('is-visible');
    invitation.setAttribute('aria-hidden', 'false');
    if (window.AOS) AOS.refreshHard();
    playMusic();
    setTimeout(() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }), 350);
  }, 800);
}

openInvitation?.addEventListener('click', startInvitation);

async function playMusic() {
  try {
    await music.play();
    musicToggle.classList.add('is-playing');
    musicToggle.setAttribute('aria-pressed', 'true');
    musicToggle.setAttribute('aria-label', 'Pause background music');
  } catch (error) {
    musicToggle.classList.remove('is-playing');
    musicToggle.setAttribute('aria-label', 'Play background music');
  }
}

musicToggle?.addEventListener('click', async () => {
  if (music.paused) await playMusic();
  else {
    music.pause();
    musicToggle.classList.remove('is-playing');
    musicToggle.setAttribute('aria-pressed', 'false');
    musicToggle.setAttribute('aria-label', 'Play background music');
  }
});

const eventDate = new Date('2027-03-10T00:00:00');
const countdownEls = {
  days: document.querySelector('[data-unit="days"]'),
  hours: document.querySelector('[data-unit="hours"]'),
  minutes: document.querySelector('[data-unit="minutes"]'),
  seconds: document.querySelector('[data-unit="seconds"]')
};

function updateCountdown() {
  const distance = eventDate.getTime() - Date.now();
  const values = distance > 0 ? {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance / 3600000) % 24),
    minutes: Math.floor((distance / 60000) % 60),
    seconds: Math.floor((distance / 1000) % 60)
  } : { days: 0, hours: 0, minutes: 0, seconds: 0 };
  Object.entries(values).forEach(([key, value]) => { if (countdownEls[key]) countdownEls[key].textContent = String(value).padStart(2, '0'); });
  const note = document.getElementById('countdownNote');
  if (note && distance <= 0) note.textContent = 'Today is our beautiful beginning';
}
updateCountdown();
setInterval(updateCountdown, 1000);

if (window.AOS) AOS.init({ duration: 850, easing: 'ease-out-cubic', once: true, offset: 70 });

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
function closeLightbox() { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden', 'true'); lightboxImage.src = ''; }
document.querySelectorAll('[data-lightbox-src]').forEach((item) => item.addEventListener('click', () => {
  lightboxImage.src = item.dataset.lightboxSrc;
  lightboxImage.alt = item.dataset.lightboxAlt || '';
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
}));
document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLightbox(); });

const rsvpForm = document.getElementById('rsvpForm');
const formStatus = document.getElementById('formStatus');
rsvpForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  formStatus.className = 'form-status';
  const name = document.getElementById('guestName');
  const email = document.getElementById('guestEmail');
  if (!name.value.trim() || !email.value.trim() || !email.checkValidity()) {
    formStatus.textContent = 'Please add your name and a valid email address.';
    formStatus.classList.add('error');
    return;
  }
  if (!PUBLIC_KEY || !SERVICE_ID || !TEMPLATE_ID || !window.emailjs) {
    formStatus.textContent = 'RSVP is ready — add your EmailJS keys in script.js to enable sending.';
    formStatus.classList.add('error');
    return;
  }
  const submitButton = rsvpForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.innerHTML = 'Sending <i class="fa-solid fa-spinner fa-spin"></i>';
  try {
    emailjs.init(PUBLIC_KEY);
    await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, rsvpForm);
    formStatus.textContent = 'Thank you — your confirmation has been sent with love.';
    formStatus.classList.add('success');
    rsvpForm.reset();
  } catch (error) {
    console.error('EmailJS send failed:', error);
    const detail = error?.text || error?.message || `status ${error?.status || 'unknown'}`;
    formStatus.textContent = DEBUG_EMAILJS
      ? `EmailJS error: ${detail}`
      : 'We could not send that just yet. Please try again or email shrooka971@gmail.com.';
    formStatus.classList.add('error');
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send your confirmation <i class="fa-regular fa-paper-plane"></i>';
  }
});
