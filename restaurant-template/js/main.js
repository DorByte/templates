// ===============================
// TEXTOS Y DATOS
// ===============================

document.getElementById("businessName").innerText = CONFIG.businessName
document.getElementById("title").innerText = CONFIG.businessName

document.getElementById("address").innerText = CONFIG.address
document.getElementById("hours").innerText = CONFIG.hours

document.getElementById("footerName").innerText = CONFIG.businessName
document.getElementById("footerPhone").innerText = CONFIG.phoneText

// Hero
document.getElementById("heroTitle").innerText = CONFIG.heroTitle || ""
document.getElementById("heroSubtitle").innerText = CONFIG.heroSubtitle || ""
if (CONFIG.heroImage) {
    document.getElementById("heroImage").src = CONFIG.heroImage
}
if (CONFIG.heroCta) {
    document.getElementById("whatsappHero").innerText = CONFIG.heroCta
}
if (CONFIG.menuTitle) {
    document.getElementById("menuTitle").innerText = CONFIG.menuTitle
}

// Hero badges
document.getElementById("heroBadges").innerHTML = (CONFIG.heroBadges || [])
    .map(b => `<span class="bg-white/10 border border-white/25 text-white text-xs font-medium px-4 py-1.5 rounded-full backdrop-blur-sm">${b}</span>`)
    .join("")

// Stats
if (CONFIG.stats && CONFIG.stats.length) {
    document.getElementById("statsSection").classList.remove("hidden")
    document.getElementById("statsGrid").innerHTML = CONFIG.stats.map(s => `
    <div>
      <p class="text-4xl font-bold" style="color:${CONFIG.color}">${s.num}</p>
      <p class="text-sm text-gray-500 mt-1">${s.label}</p>
    </div>`).join("")
}

// Menú descargable
if (CONFIG.download) {
    const btn = document.getElementById("downloadButton")
    btn.href = CONFIG.download
    btn.innerText = CONFIG.downloadLabel || "Ver menú completo"
    btn.classList.remove("hidden")
}

// Mapa
if (CONFIG.mapQuery) {
    const q = CONFIG.mapQuery || CONFIG.address.replace(/^[^A-Za-zÀ-ÿ0-9]+/, "")
    document.getElementById("mapFrame").src =
        `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=16&ie=UTF8&iwloc=&output=embed`
}

// Redes sociales
document.getElementById("instagramLink").href = CONFIG.instagram
document.getElementById("facebookLink").href = CONFIG.facebook
if (CONFIG.socialText) {
    document.getElementById("socialText").innerText = CONFIG.socialText
}

// ===============================
// WHATSAPP
// ===============================

const message = CONFIG.whatsappMessage || `Hola, quiero hacer un pedido en ${CONFIG.businessName}`
const whatsapp = `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(message)}`

;["whatsappNav", "whatsappHero", "whatsappFinal", "whatsappFloat"].forEach(id => {
    const el = document.getElementById(id)
    if (el) el.href = whatsapp
})

const badgeMsg = `Hola, me interesa una página web como esta demo`
document.getElementById("demoBadge").href =
    `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(badgeMsg)}`

// Colores de marca
document.getElementById("section_footer").style.backgroundColor = CONFIG.color
document.getElementById("section_footer").style.color = CONFIG.contrast

const whatsappFinal = document.getElementById("whatsappFinal")
whatsappFinal.style.backgroundColor = CONFIG.contrast
whatsappFinal.style.color = CONFIG.color

const whatsappNav = document.getElementById("whatsappNav")
whatsappNav.style.backgroundColor = CONFIG.color
whatsappNav.style.color = CONFIG.contrast

const whatsappHeroBtn = document.getElementById("whatsappHero")
whatsappHeroBtn.style.backgroundColor = CONFIG.color
whatsappHeroBtn.style.color = CONFIG.contrast

// ===============================
// MENÚ DESTACADO
// ===============================

const menuGrid = document.getElementById("menuGrid")

if (menuGrid && CONFIG.menu && CONFIG.menu.length) {
    menuGrid.innerHTML = CONFIG.menu.map(item => `
    <div class="bg-white rounded-xl shadow overflow-hidden">
      <img src="${item.image}" alt="${item.name}" class="w-full h-48 object-cover" loading="lazy" />
      <div class="p-4">
        <h4 class="font-semibold text-lg">${item.name}</h4>
        <p class="text-gray-600 text-sm">${item.description || ""}</p>
        <p class="mt-2 font-bold">${item.price || ""}</p>
      </div>
    </div>
    `).join("")
}

// ===============================
// PULIDO: ANIMACIONES + FEATURES + FAQ
// ===============================

const BRAND = CONFIG.color || "#dc2626"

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
document.querySelectorAll("section:not(.relative)").forEach(s => s.classList.add("reveal"))
document.querySelectorAll("#menuGrid > *, #statsGrid > div").forEach(el => el.classList.add("reveal"))

const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target) }
    })
}, { threshold: 0.1 })
document.querySelectorAll(".reveal").forEach(el => io.observe(el))
