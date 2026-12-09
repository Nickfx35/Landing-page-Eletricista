
let btnMenu = document.getElementById('btn-menu')
let menu = document.getElementById('menu-mobile')
let overlay = document.getElementById('overlay-menu')
let btnFechar = document.querySelector('.btn-fechar')

// Abrir menu mobile
btnMenu.addEventListener('click', () => {
    menu.classList.add('abrir-menu')
    overlay.classList.add('ativo')
})

// Fechar menu pelo botão X
btnFechar.addEventListener('click', () => {
    menu.classList.remove('abrir-menu')
    overlay.classList.remove('ativo')
})

// Fechar menu pelo overlay
overlay.addEventListener('click', () => {
    menu.classList.remove('abrir-menu')
    overlay.classList.remove('ativo')
})

// Fechar menu ao selecionar uma opção
let linksMenu = menu.querySelectorAll('a')

linksMenu.forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('abrir-menu')
        overlay.classList.remove('ativo')
    })
})