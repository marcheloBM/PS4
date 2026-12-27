(function () {
    'use strict';
    var zoom = 100;
    var escalas = [100, 115, 130, 150];
    var estado = document.getElementById('estadoInterfaz');
    var panel = document.getElementById('panelOpciones');
    var menu = document.getElementById('btnMenu');
    var zoomBoton = document.getElementById('btnZoom');
    var content = document.querySelector('.content');
    function mensaje(texto) { estado.textContent = texto; }
    function aplicarZoom(valor) {
        zoom = valor;
        // Se amplia el contenido, no la interfaz propia del navegador PS4.
        content.style.fontSize = (zoom / 100) + 'em';
        zoomBoton.textContent = 'Zoom: ' + zoom + '%';
        mensaje('Zoom del contenido: ' + zoom + '%.');
    }
    function cerrarMenu() { panel.hidden = true; menu.setAttribute('aria-expanded', 'false'); }
    document.getElementById('btnZoom').addEventListener('click', function () {
        var indice = escalas.indexOf(zoom);
        aplicarZoom(escalas[(indice + 1) % escalas.length]);
    });
    document.getElementById('btnRestablecer').addEventListener('click', function () { aplicarZoom(100); });
    menu.addEventListener('click', function () {
        panel.hidden = !panel.hidden;
        menu.setAttribute('aria-expanded', String(!panel.hidden));
        mensaje(panel.hidden ? 'Menú cerrado.' : 'Menú de opciones abierto.');
    });
    document.getElementById('btnAceptar').addEventListener('click', function () {
        cerrarMenu();
        mensaje('Aviso confirmado: esta página está orientada únicamente a PS4 con firmware 9.00.');
    });
    document.getElementById('btnAtras').addEventListener('click', function () {
        if (window.history.length > 1) { window.history.back(); }
        else { mensaje('No hay una página anterior en el historial.'); }
    });
    document.getElementById('btnPantalla').addEventListener('click', function () {
        var elemento = document.documentElement;
        var metodo = elemento.requestFullscreen || elemento.webkitRequestFullscreen;
        if (!metodo) { mensaje('Este navegador no permite activar pantalla completa desde la web. Usa las opciones del navegador PS4 si están disponibles.'); return; }
        try {
            var resultado = metodo.call(elemento);
            if (resultado && typeof resultado.catch === 'function') {
                resultado.catch(function () { mensaje('El navegador no permitió activar pantalla completa.'); });
            }
        } catch (error) { mensaje('No se pudo activar pantalla completa.'); }
    });
    document.addEventListener('keydown', function (evento) {
        if (evento.key === 'Escape' && !panel.hidden) { cerrarMenu(); }
    });
}());
