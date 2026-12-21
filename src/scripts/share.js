const button = document.getElementById('share-guide');
const status = document.getElementById('share-status');
const target = document.getElementById('guide-url');

if (button instanceof HTMLButtonElement && status instanceof HTMLElement && target instanceof HTMLElement) {
  let timer;
  let lastMessage = '';
  button.hidden = false;

  button.addEventListener('click', async () => {
    clearTimeout(timer);
    status.textContent = '';
    let message;

    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      message = 'Link copiado.';
    } catch {
      message = 'Não foi possível copiar. Selecione o endereço ao lado.';
    }

    if (message === lastMessage) message += '\u00A0';
    lastMessage = message;
    requestAnimationFrame(() => {
      status.textContent = message;
    });
    timer = setTimeout(() => {
      status.textContent = '';
    }, 5000);
  });
}
