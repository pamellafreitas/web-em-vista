const config = window.PROPOSTA
const menu = document.querySelector('#menu')
const nav = document.querySelector('#links')
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false')
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') === 'false'))
})
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu()
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu()
    menu.focus()
  }
})

const progress = document.querySelector('.progress')
function updateProgress() {
  const distance = document.documentElement.scrollHeight - innerHeight
  progress.style.transform = 'scaleX(' + (distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0) + ')'
}
addEventListener('scroll', updateProgress, { passive: true })
addEventListener('resize', updateProgress)
new ResizeObserver(updateProgress).observe(document.body)
updateProgress()

function image(source, alt) {
  const node = document.createElement('img')
  node.src = source
  node.alt = alt
  return node
}
if (config.logo) {
  const logo = image(config.logo, 'Web em Vista')
  document.querySelector('.brand').replaceChildren(logo)
}

function element(tag, value, className) {
  const node = document.createElement(tag)
  node.textContent = value
  if (className) node.className = className
  return node
}
function projectUrl(input) {
  try {
    const url = new URL(input)
    return ['https:', 'http:'].includes(url.protocol) ? url.href : ''
  } catch {
    return ''
  }
}
config.projetos.slice(0, 3).forEach((project) => {
  const card = element('article', '', 'project')
  const preview = element('div', '', 'preview')
  if (project.imagem) {
    const picture = image(project.imagem, 'Captura do site ' + (project.nome || 'do projeto'))
    picture.loading = 'lazy'
    preview.append(picture)
  } else {
    preview.append(element('span', 'Imagem reservada'))
  }
  const body = element('div', '', 'project-body')
  body.append(
    element('p', project.segmento || '[SEGMENTO]', 'eyebrow'),
    element('h3', project.nome || '[NOME DO PROJETO]'),
    element('p', project.descricao || '[DESCRIÇÃO DO PROJETO]'),
  )
  const url = projectUrl(project.link)
  const link = element(url ? 'a' : 'span', 'Visualizar projeto', 'project-link')
  if (url) {
    link.href = url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
  } else {
    link.setAttribute('aria-disabled', 'true')
  }
  body.append(link)
  card.append(preview, body)
  document.querySelector('#projects').append(card)
})

