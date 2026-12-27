// Lista temporal de invitados (luego la conectamos a Google Sheets)
const GUESTS = {
  PRUEBA: { name: 'Familia de Prueba', passes: 2 },
  NOVIOS: { name: 'Alfredo y su Prometida', passes: 2 },
  FAMILIA: { name: 'Familia Invitada', passes: 4 },
};

const codeForm = document.getElementById('code-form');
const codeInput = document.getElementById('guest-code');
const codeError = document.getElementById('code-error');
const envelopeWrapper = document.getElementById('envelope-wrapper');
const envelopeScreen = document.getElementById('envelope-screen');
const invitation = document.getElementById('invitation');
const guestGreeting = document.getElementById('guest-greeting');
const waxSeal = document.getElementById('wax-seal');

// Autocompleta si viene un parámetro ?c=CODIGO en el link
const params = new URLSearchParams(window.location.search);
const urlCode = params.get('c');
if (urlCode) {
  codeInput.value = urlCode.toUpperCase();
}

function openInvitation(code) {
  const cleanCode = code.trim().toUpperCase();
  const guest = GUESTS[cleanCode];

  if (!guest) {
    codeError.textContent = 'Código no encontrado. Prueba con "PRUEBA".';
    return;
  }

  codeError.textContent = '';
  const passLabel = guest.passes === 1 ? '1 pase reservado' : `${guest.passes} pases reservados`;
  guestGreeting.textContent = `Hola, ${guest.name} · Tienen ${passLabel}`;

  envelopeWrapper.classList.add('open');

  // Espera a que termine la animación del sobre antes de mostrar la invitación
  setTimeout(() => {
    envelopeScreen.classList.add('fade-out');
    setTimeout(() => {
      envelopeScreen.classList.add('hidden');
      invitation.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 550);
  }, 1150);
}

codeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  openInvitation(codeInput.value);
});

waxSeal.addEventListener('click', () => {
  if (codeInput.value.trim()) {
    openInvitation(codeInput.value);
  } else {
    codeInput.focus();
  }
});
