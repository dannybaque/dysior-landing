document.addEventListener('DOMContentLoaded', () => {

  // Nav
  document.getElementById('nav-logo').textContent = CONFIG.company
  document.getElementById('nav-cta').textContent = CONFIG.hero.cta
  document.getElementById('nav-cta').href = CONFIG.appUrl

  // Hero
  document.getElementById('hero-title').textContent = CONFIG.hero.title
  document.getElementById('hero-subtitle').textContent = CONFIG.hero.subtitle
  document.getElementById('hero-cta').textContent = CONFIG.hero.cta
  document.getElementById('hero-cta').href = CONFIG.appUrl
  document.getElementById('hero-cta2').textContent = CONFIG.hero.ctaSecondary

  // Problemas
  const problems = document.getElementById('problems')
  CONFIG.problems.forEach(p => {
    problems.innerHTML += `
      <div class="card">
        <div class="card-icon">${p.icon}</div>
        <h3>${p.title}</h3>
        <p>${p.description}</p>
      </div>
    `
  })

  // Funciones
  const features = document.getElementById('features')
  CONFIG.features.forEach(f => {
    features.innerHTML += `
      <div class="card">
        <div class="card-icon">${f.icon}</div>
        <h3>${f.title}</h3>
        <p>${f.description}</p>
      </div>
    `
  })

  // Pasos
  const steps = document.getElementById('steps')
  CONFIG.steps.forEach(s => {
    steps.innerHTML += `
      <div class="step">
        <div class="step-number">${s.number}</div>
        <h3>${s.title}</h3>
        <p>${s.description}</p>
      </div>
    `
  })

  // Planes
  const plans = document.getElementById('plans')
  CONFIG.plans.forEach(p => {
    plans.innerHTML += `
      <div class="plan ${p.highlighted ? 'highlighted' : ''}">
        ${p.highlighted ? '<div class="plan-badge">MÁS POPULAR</div>' : ''}
        <div class="plan-name">${p.name}</div>
        <div class="plan-price">$${p.price}<span>/mes</span></div>
        <div class="plan-users">Hasta ${p.users} usuarios</div>
        <ul class="plan-features">
          ${p.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
        <a href="${CONFIG.appUrl}" class="btn ${p.highlighted ? 'btn-primary' : 'btn-ghost'}">${p.cta}</a>
      </div>
    `
  })

  // CTA Final
  document.getElementById('closing-title').textContent = CONFIG.closing.title
  document.getElementById('closing-subtitle').textContent = CONFIG.closing.subtitle
  document.getElementById('closing-cta').textContent = CONFIG.closing.cta
  document.getElementById('closing-cta').href = CONFIG.appUrl

  // Footer
  document.getElementById('footer-company').textContent = `© ${new Date().getFullYear()} ${CONFIG.company}`
  document.getElementById('footer-email').textContent = CONFIG.email

})
