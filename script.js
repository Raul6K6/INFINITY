//SUBTITLE ANIMATION
const text = "Suelos de Madera Premium";
    const typingElement = document.getElementById("typing");
    let i = 0;
    let deleting = false;

    function type() {
    if (!deleting && i < text.length) {
        typingElement.textContent += text.charAt(i);
        i++;
        setTimeout(type, 120); // velocidad al escribir
    } else if (deleting && i > 0) {
        typingElement.textContent = text.substring(0, i - 1);
        i--;
        setTimeout(type, 80); // velocidad al borrar
    } else if (!deleting && i === text.length) {
        // pausa al terminar de escribir antes de borrar
        setTimeout(() => { deleting = true; type(); }, 10000);
    } else if (deleting && i === 0) {
        // pausa antes de volver a escribir
        deleting = false;
        setTimeout(type, 2000);
    }
}

    type();
// TESTIMONIOS ANIMATION
    const testimonios = document.querySelectorAll(".testimonio");
let index = 0;

function mostrarSiguiente() {
    const actual = testimonios[index];
    actual.classList.remove("activo");
    actual.classList.add("saliendo");

    index = (index + 1) % testimonios.length;
    const siguiente = testimonios[index];
    siguiente.classList.add("activo");

    // limpiar el que salió después de la animación
    setTimeout(() => {
    actual.classList.remove("saliendo");
      actual.style.left = "-100%"; // lo mandamos a la izquierda otra vez
    }, 1000);
}

  // inicia
testimonios[0].classList.add("activo");

  // cambia cada 6 segundos
setInterval(mostrarSiguiente, 1000);

(function(){
    const productos = document.querySelectorAll('.productos .producto');
    const overlay = document.getElementById('productoOverlay');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalClose = document.getElementById('modalClose');
    const contactBtn = document.getElementById('contactBtn');

    let lastFocused = null;

    function abrirModal(imgSrc, title, desc, imgAlt){
      // llenar contenido
    modalImg.src = imgSrc || '';
    modalImg.alt = imgAlt || title || 'Imagen del producto';
    modalTitle.textContent = title || 'Producto';
    modalDesc.textContent = desc || '';
      // mostrar
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');

      // guardar foco para devolverlo al cerrar y mover foco al close
    lastFocused = document.activeElement;
    modalClose.focus();
      // prevenir scroll de fondo
    document.body.style.overflow = 'hidden';
    }

    function cerrarModal(){
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');

      // limpiar src después de animación para evitar descargas innecesarias
    setTimeout(()=> { modalImg.src = ''; }, 300);

      // restaurar scroll
    document.body.style.overflow = '';

      // devolver foco
    if(lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    // asignar evento click/keydown a cada producto
    productos.forEach(prod => {
    prod.addEventListener('click', () => {
        const img = prod.querySelector('img');
        const h3 = prod.querySelector('h3');
        const p = prod.querySelector('p');

        abrirModal(
        img ? img.getAttribute('src') : '',
        h3 ? h3.textContent.trim() : '',
        p ? p.textContent.trim() : '',
        img ? img.getAttribute('alt') : ''
        );
    });

      // Open with Enter or Space for keyboard users
    prod.addEventListener('keydown', (e) => {
        if(e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        prod.click();
        }
    });
    });

    // Cerrar con X
    modalClose.addEventListener('click', cerrarModal);

    // Cerrar al click fuera del modal (overlay)
    overlay.addEventListener('click', (e) => {
    if(e.target === overlay) cerrarModal();
    });

    // Cerrar con ESC
    document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && overlay.classList.contains('show')) cerrarModal();
    });

    // Acción del botón contactar:
    contactBtn.addEventListener('click', () => {
    const producto = modalTitle.textContent || 'producto';
      // Aquí abrimos un mail prellenado; cambia a WhatsApp o formulario si prefieres
    const subject = encodeURIComponent(`Interés en: ${producto}`);
    const body = encodeURIComponent(`Hola,\n\nEstoy interesado en el producto: ${producto}\nPor favor, envíenme más información.\n\nGracias.`);
    window.location.href = `mailto:contacto@tudominio.com?subject=${subject}&body=${body}`;
    });

    // Prevent focus from escaping modal while open (simple trap)
    document.addEventListener('focus', function(e){
    if(overlay.classList.contains('show') && !overlay.contains(e.target)){
        e.stopPropagation();
        modalClose.focus();
    }
    }, true);

})();