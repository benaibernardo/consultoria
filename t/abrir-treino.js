(() => {
  // O endereço de destino é fixo e só o WebApp valida o código individual.
  const studentWebApp = 'https://script.google.com/macros/s/AKfycby0NAGinuGR8NuE7O-UnX4WLX7y7cDRrcYOPnqGye_SVHW9Mk-pTPTrtI3gPawS0WQRbA/exec';
  const status = document.getElementById('access-status');
  const parsed = /^#([a-z0-9]+(?:-[a-z0-9]+)*)~([A-Za-z0-9_-]{43})$/.exec(window.location.hash);

  if (!parsed || parsed[1].length > 30) {
    status.textContent = 'Abra o link completo do treino que você recebeu do Benai.';
    status.closest('main').classList.add('show');
    return;
  }

  const [, label, compactCode] = parsed;
  const spelling = compactCode.replace(/-/g, '+').replace(/_/g, '/') + '=';
  const bytes = atob(spelling);
  if (bytes.length !== 32 || btoa(bytes) !== spelling) {
    status.textContent = 'Abra o link completo do treino que você recebeu do Benai.';
    status.closest('main').classList.add('show');
    return;
  }

  const code = Array.from(bytes, byte => byte.charCodeAt(0).toString(16).padStart(2, '0')).join('');
  const address = new URL(studentWebApp);
  address.hash = new URLSearchParams({ aluna: label, acesso: code }).toString();

  const link = document.getElementById('open-workout');
  link.href = address.href;
  link.hidden = false;
  status.textContent = 'Se o treino não abrir automaticamente, toque abaixo.';
  window.location.replace(address.href);
})();
