/* ============================================================
   Página Contacto — validación del formulario

   El sitio es estático, así que el envío se resuelve abriendo el
   gestor de correo del usuario con el mensaje ya redactado.
   Para enviar desde el servidor, reemplaza abrirCorreo() por una
   petición fetch() al endpoint que se configure.
   ============================================================ */

const contactForm = document.querySelector('#contactForm');
const formFeedback = document.querySelector('#formFeedback');

if (contactForm && formFeedback) {

    const CORREO_DESTINO = 'info@milkches.com';

    const campos = {
        nombre: {
            valida: (valor) => valor.length >= 3,
            error: 'Escribe tu nombre completo.'
        },
        correo: {
            valida: (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor),
            error: 'Escribe un correo electrónico válido.'
        },
        telefono: {
            // Opcional: solo se valida si el usuario escribió algo.
            valida: (valor) => valor === '' || /^[+\d][\d\s()-]{6,}$/.test(valor),
            error: 'Escribe un número de teléfono válido.'
        },
        asunto: {
            valida: (valor) => valor !== '',
            error: 'Selecciona un asunto.'
        },
        mensaje: {
            valida: (valor) => valor.length >= 10,
            error: 'Cuéntanos un poco más (mínimo 10 caracteres).'
        },
        politica: {
            valida: (valor, campo) => campo.checked,
            error: 'Necesitamos tu autorización para responderte.'
        }
    };

    function mostrarError(nombre, mensaje) {
        const campo = contactForm.querySelector('#' + nombre);
        const aviso = contactForm.querySelector('[data-error-for="' + nombre + '"]');

        campo.classList.toggle('is-invalid', Boolean(mensaje));

        if (aviso) {
            aviso.textContent = mensaje || '';
        }
    }

    function validarCampo(nombre) {
        const campo = contactForm.querySelector('#' + nombre);
        const regla = campos[nombre];
        const valido = regla.valida(campo.value.trim(), campo);

        mostrarError(nombre, valido ? '' : regla.error);

        return valido;
    }

    // Al corregir un campo, el error desaparece sin esperar al envío.
    Object.keys(campos).forEach(nombre => {
        const campo = contactForm.querySelector('#' + nombre);
        const evento = campo.type === 'checkbox' || campo.tagName === 'SELECT' ? 'change' : 'blur';

        campo.addEventListener(evento, () => validarCampo(nombre));
    });

    function abrirCorreo(datos) {
        const asunto = 'MilkChes | ' + datos.asunto + ' - ' + datos.nombre;
        const cuerpo = [
            'Nombre: ' + datos.nombre,
            'Correo: ' + datos.correo,
            'Teléfono: ' + (datos.telefono || 'No indicado'),
            'Asunto: ' + datos.asunto,
            '',
            'Mensaje:',
            datos.mensaje
        ].join('\n');

        window.location.href = 'mailto:' + CORREO_DESTINO +
            '?subject=' + encodeURIComponent(asunto) +
            '&body=' + encodeURIComponent(cuerpo);
    }

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const nombres = Object.keys(campos);
        const resultados = nombres.map(validarCampo);
        const primerError = nombres[resultados.indexOf(false)];

        formFeedback.classList.remove('ok', 'error');

        if (primerError) {
            formFeedback.textContent = 'Revisa los campos marcados para poder enviar el mensaje.';
            formFeedback.classList.add('error');
            contactForm.querySelector('#' + primerError).focus();
            return;
        }

        const datos = {
            nombre: contactForm.querySelector('#nombre').value.trim(),
            correo: contactForm.querySelector('#correo').value.trim(),
            telefono: contactForm.querySelector('#telefono').value.trim(),
            asunto: contactForm.querySelector('#asunto').value,
            mensaje: contactForm.querySelector('#mensaje').value.trim()
        };

        abrirCorreo(datos);

        formFeedback.textContent = 'Abrimos tu gestor de correo con el mensaje listo. Si no se abre, escríbenos a ' + CORREO_DESTINO + '.';
        formFeedback.classList.add('ok');
    });
}
