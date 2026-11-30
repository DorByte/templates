// ===============================
// TEXTOS Y DATOS
// ===============================

document.getElementById("nameTitle").innerText = CONFIG.businessName2
document.getElementById("nameFront").innerText = CONFIG.businessName

document.getElementById("address").innerText = CONFIG.address
document.getElementById("hours").innerText = CONFIG.hours

document.getElementById("footerName").innerText = "© "+new Date().getFullYear()+" "+CONFIG.businessName2
document.getElementById("footerPhone").innerText = CONFIG.phoneText

// Hero
document.getElementById("heroTitle").innerText = CONFIG.heroTitle || ""
document.getElementById("heroSubtitle").innerText = CONFIG.heroSubtitle || ""
if (CONFIG.heroCta) {
    document.getElementById("btnR").innerText = CONFIG.heroCta
}
if (CONFIG.contactCta) {
    document.getElementById("btnC").innerText = CONFIG.contactCta
}

// Hero badges
document.getElementById("heroBadges").innerHTML = (CONFIG.heroBadges || [])
    .map(b => `<span>${b}</span>`)
    .join("")

// Stats
document.documentElement.style.setProperty("--brand", CONFIG.color)
if (CONFIG.stats && CONFIG.stats.length) {
    document.getElementById("statsSection").classList.remove("hidden")
    document.getElementById("statsGrid").innerHTML = CONFIG.stats.map(s => `
    <div>
      <p class="stat-num">${s.num}</p>
      <p class="stat-label">${s.label}</p>
    </div>`).join("")
}

// Redes sociales
document.getElementById("instagramLink").href = CONFIG.instagram
document.getElementById("facebookLink").href = CONFIG.facebook
if (CONFIG.socialText) {
    document.getElementById("socialText").innerText = CONFIG.socialText
}

// Mapa
if (CONFIG.mapQuery) {
    const q = CONFIG.mapQuery || CONFIG.address.replace(/^[^A-Za-zÀ-ÿ0-9]+/, "")
    document.getElementById("mapFrame").src =
        `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=16&ie=UTF8&iwloc=&output=embed`
}

// ===============================
// WHATSAPP
// ===============================

const message = CONFIG.whatsappMessage || `Hola, quiero información sobre ${CONFIG.businessName}`
const whatsapp = `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(message)}`

;["btnR", "btnC", "whatsappFloat"].forEach(id => {
    const el = document.getElementById(id)
    if (el) {
        el.href = whatsapp
        el.style.backgroundColor = CONFIG.color
        el.style.color = CONFIG.contrast
    }
})

const badgeMsg = `Hola, me interesa una página web como esta demo`
document.getElementById("demoBadge").href =
    `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(badgeMsg)}`

// ===============================
// SERVICIOS DINÁMICOS
// ===============================

const grid = document.getElementById("servicesGrid")

if (grid && CONFIG.services && CONFIG.services.length) {
    grid.innerHTML = CONFIG.services.map(service => `
    <div class="service">
      ${service.icon ? `<p style="font-size:2rem;margin-bottom:10px">${service.icon}</p>` : ""}
      <h3>${service.name || service.title}</h3>
      <p>${service.description || service.detail || ""}</p>
    </div>
    `).join("")
}

// ===============================
// PULIDO: ANIMACIONES + FEATURES + FAQ
// ===============================

const BRAND = CONFIG.color || "#ff4d6d"

function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16)
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}

if (CONFIG.features && CONFIG.features.length) {
    document.getElementById("featuresSection").classList.remove("hidden")
    document.getElementById("featuresGrid").innerHTML = CONFIG.features.map(f => `
    <div class="reveal p-6 bg-white rounded-2xl shadow-sm border hover:shadow-md hover:-translate-y-1 transition duration-300">
      <div class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4" style="background:${hexA(BRAND, .12)}">${f.icon}</div>
      <h4 class="font-semibold mb-2">${f.title}</h4>
      <p class="text-sm text-gray-500">${f.desc}</p>
    </div>`).join("")
}

if (CONFIG.faq && CONFIG.faq.length) {
    document.getElementById("faqSection").classList.remove("hidden")
    document.getElementById("faqList").innerHTML = CONFIG.faq.map(f => `
    <div class="faq-item reveal bg-white rounded-2xl shadow-sm overflow-hidden">
      <button class="faq-q w-full flex justify-between items-center gap-4 p-5 font-semibold text-left">
        <span>${f.q}</span>
        <span class="faq-icon text-xl text-gray-400 flex-shrink-0">+</span>
      </button>
      <div class="faq-a"><p class="px-5 pb-5 text-sm text-gray-500">${f.a}</p></div>
    </div>`).join("")
    document.querySelectorAll(".faq-q").forEach(btn =>
        btn.addEventListener("click", () => btn.closest(".faq-item").classList.toggle("open"))
    )
}

// Reveal on scroll
document.querySelectorAll("section:not(.hero)").forEach(s => s.classList.add("reveal"))
document.querySelectorAll("#servicesGrid > *, .gallery-grid img").forEach(el => el.classList.add("reveal"))

const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target) }
    })
}, { threshold: 0.1 })
document.querySelectorAll(".reveal").forEach(el => io.observe(el))
