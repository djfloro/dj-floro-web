(() => {
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const copyButton = document.querySelector('.copy-button');
  const copyStatus = document.querySelector('.copy-status');
  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const email = copyButton.dataset.copy;
      try {
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = '¡Copiado!';
      } catch {
        copyStatus.textContent = 'Selecciona y copia: ' + email;
      }
      window.setTimeout(() => { copyStatus.textContent = ''; }, 3000);
    });
  }

  const form = document.querySelector('#contact-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `Consulta de contratación · ${data.get('name')}`;
    const body = `Nombre: ${data.get('name')}\nEmail: ${data.get('email')}\n\nEvento:\n${data.get('message')}`;
    window.location.href = `mailto:djfloro26@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();

