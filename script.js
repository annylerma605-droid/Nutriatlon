document.querySelectorAll('.copy-btn').forEach((button) => {
  button.addEventListener('click', async () => {
    const text = button.getAttribute('data-copy');
    try {
      await navigator.clipboard.writeText(text);
      const original = button.textContent;
      button.textContent = '¡Copiado!';
      setTimeout(() => {
        button.textContent = original;
      }, 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      const original = button.textContent;
      button.textContent = '¡Copiado!';
      setTimeout(() => {
        button.textContent = original;
      }, 1800);
    }
  });
});
