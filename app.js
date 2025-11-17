'use strict';
document.addEventListener('DOMContentLoaded', () => {

    const ciudades = [
        'Asunción',
        'Ciudad del Este',
        'San Lorenzo',
        'Luque',
        'Capiatá',
        'Lambaré',
        'Fernando de la Mora',
        'Limpio',
        'Ñemby',
        'Encarnación',
        'Pedro Juan Caballero',
        'Mariano Roque Alonso',
        'Villa Elisa',
        'Coronel Oviedo',
        'Concepción',
        'Villarrica',
        'Itauguá',
        'Caaguazú',
        'Villa Hayes',
        'Paraguarí'
    ];

    const estadosClima = [
        'Soleado',
        'Parcialmente nublado',
        'Nublado',
        'Lluvia ligera',
        'Lluvia intensa',
        'Tormenta',
        'Despejado',
        'Brumoso',
        'Ventoso',
        'Caluroso',
        'Fresco',
        'Húmedo'
    ];

    // querySelectors
    const btnRecargar = document.querySelector('#btnRecargar');
    const btnActualizar = document.querySelector('#BtnActualizar');
    const btnintercalar = document.querySelector('#btnIntercalar');
    const spanTemp = document.querySelector('#spanTemperatura');
    const spanCiudad = document.querySelector('#spanCiudad');
    const spanEstado = document.querySelector('#spanEstado');
    const ultimaActualizacion = document.querySelector('#spanUltimaActualizacion');
    const card = document.querySelector('#card');
    const spinner = document.querySelector('#spinner');

    // variables/otros
    let intervalID = null;
    let activo = false;
    card.style.display = 'none';

    // LocalStorage
    let clima = JSON.parse(localStorage.getItem("clima")) || { fecha: '' }
        (clima);

    // funciones
    function actualizar() {
        let temperatura = Math.floor(Math.random() * 50);
        let ciudad = ciudades[Math.floor(Math.random() * ciudades.length)];
        let estado = estadosClima[Math.floor(Math.random() * estadosClima.length)];
        spanTemp.textContent = `${temperatura}  Cº`;
        spanCiudad.textContent = ciudad;
        spanEstado.textContent = estado;
        let fechaActual = new Date();
        clima.fecha = fechaActual;
        localStorage.setItem("clima", JSON.stringify(clima));
        ultimaActualizacion.textContent = clima.fecha;


    };

    function reiniciarIntervalo() {
        if (activo) {
            clearInterval(intervalID);
            intervalID = setInterval(actualizar, 60000);
        }
    }

    function recargar() {
        location.reload();
    }

    function iniciar() {
        activo = !activo
        if (activo) {
            intervalID = setInterval(actualizar, 60000);
            btnintercalar.textContent = 'Pausar'
        }
        if (!activo) {
            clearInterval(intervalID)
            btnintercalar.textContent = 'Reanudar'
        }
    }

    function intercalar() {

        if (card.style.display == 'none') {
            card.style.display = 'block';
            spinner.style.display = 'block';
        }

        setTimeout(() => {
            spinner.style.display = 'none';
        }, 60000);

        iniciar();

    };

    // Eventos
    btnRecargar.addEventListener('click', recargar)
    btnActualizar.addEventListener('click', () => {
        actualizar();
        reiniciarIntervalo();
    });
    btnintercalar.addEventListener('click', intercalar);

    intercalar();
});