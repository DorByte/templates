// ===============================
// TEXTOS Y DATOS
// ===============================

document.getElementById("nameTitle").innerText = CONFIG.businessName2 || CONFIG.businessName
document.getElementById("nameFront").innerText = CONFIG.businessName
document.getElementById("footerPhone").innerText = CONFIG.phoneText
document.getElementById("address").innerText = CONFIG.address
document.getElementById("hours").innerText = CONFIG.hours
if (CONFIG.businessName2) {
    document.getElementById("footerName").innerText = CONFIG.businessName2
}

// Hero
document.getElementById("heroTitle").innerText = CONFIG.heroTitle || ""
document.getElementById("heroSubtitle").innerText = CONFIG.heroSubtitle || ""
if (CONFIG.heroCta) {
    document.getElementById("whatsappHero").innerText = CONFIG.heroCta
}

// CTA final
if (CONFIG.ctaTitle) {
    document.querySelector(".cta h2").innerText = CONFIG.ctaTitle
}
if (CONFIG.ctaSubtitle) {
    document.querySelector(".cta p").innerText = CONFIG.ctaSubtitle
}
if (CONFIG.ctaButton) {
    document.getElementById("whatsappCta").innerText = CONFIG.ctaButton
}

// Categorías
document.getElementById("categoriesList").innerHTML = (CONFIG.categories || []).map(cat =>
    `<span class="cat">${cat}</span>`
).join("")

// Hero badges
document.getElementById("heroBadges").innerHTML = (CONFIG.heroBadges || [])
    .map(b => `<span style="background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);color:#fff;font-size:12px;font-weight:600;padding:6px 14px;border-radius:20px">${b}</span>`)
    .join("")

// Stats
if (CONFIG.stats && CONFIG.stats.length) {
    document.getElementById("statsSection").classList.remove("hidden")
    document.getElementById("statsGrid").innerHTML = CONFIG.stats.map(s => `
    <div>
      <p class="text-4xl font-bold" style="color:#00c853">${s.num}</p>
      <p class="text-sm text-gray-500 mt-1">${s.label}</p>
    </div>`).join("")
}

// Redes sociales
document.getElementById("instagramLink").href = CONFIG.instagram
    document.getElementById("facebookLink").href = CONFIG.facebook
if (CONFIG.socialText) {
    document.getElementById("socialText").innerText = CONFIG.socialText
}
if (!CONFIG.instagram && !CONFIG.facebook) {
    document.querySelector(".social").style.display = "none"
}

// ===============================
// WHATSAPP
// ===============================

const message = CONFIG.whatsappMessage || `Hola, estoy interesado en los productos de ${CONFIG.businessName}`
const whatsapp = `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(message)}`

;["whatsappNav", "whatsappHero", "whatsappCta", "whatsappFloat"].forEach(id => {
    const el = document.getElementById(id)
    if (el) el.href = whatsapp
})

const badgeMsg = `Hola, me interesa una página web como esta demo`
document.getElementById("demoBadge").href =
    `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(badgeMsg)}`

// ===============================
// PRODUCTOS
// ===============================

const container = document.getElementById("productList")

CONFIG.products.forEach(product => {

    const productMessage = `Hola, estoy interesado en ${product.name}`
    const whatsappLink = `https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(productMessage)}`

const card = `
<div class="card">

<img src="${product.image}" alt="${product.name}" loading="lazy">

<h3>${product.name}</h3>

<p class="price colorInv">${product.price}</p>

<a target="_blank" class="btn colorComp" href="${whatsappLink}">Comprar</a>

</div>
`

container.innerHTML += card

})

// ===============================
// PULIDO: ANIMACIONES + FEATURES + FAQ
// ===============================

const BRAND = CONFIG.color || "#111827"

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
document.querySelectorAll("section:not(.hero):not(.cta)").forEach(s => s.classList.add("reveal"))
document.querySelectorAll("#productList > *, #categoriesList > *").forEach(el => el.classList.add("reveal"))

const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target) }
    })
}, { threshold: 0.1 })
document.querySelectorAll(".reveal").forEach(el => io.observe(el))
