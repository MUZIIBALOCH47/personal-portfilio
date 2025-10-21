// simple DOM helpers
const qs = s => document.querySelector(s)
const qsa = s => document.querySelectorAll(s)

// image upload preview
const fileInput = qs('#fileInput')
const profileImg = qs('#profileImg')
fileInput.addEventListener('change', (e) => {
  const f = e.target.files?.[0]
  if (!f) return
  const reader = new FileReader()
  reader.onload = () => { profileImg.src = reader.result }
  reader.readAsDataURL(f)
})

// reveal on scroll (soft fade-up)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible')
  })
}, { threshold: 0.15 })

qsa('.fade-up').forEach(el => observer.observe(el))

// contact form submit
const form = qs('#contactForm')
const status = qs('#status')

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  status.textContent = 'Sending...'

  const name = qs('#name').value.trim()
  const email = qs('#email').value.trim()
  const message = qs('#message').value.trim()
})

  // client-side validation simple
  if (!name || !email || !message) {
    status.textContent = 'Please fill all fields'
    return
  }

  // build formdata (if you later add backend to accept file, you can append)
  const data = { name, email, message }
const res = await fetch('http://localhost:5000/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
});
const result = await res.json();

if (result.success) {
  status.textContent = 'Message sent — shukriya!';
  form.reset();
} else {
  status.textContent = 'Failed: ' + result.msg;
}

app.use(express.static(__dirname));
