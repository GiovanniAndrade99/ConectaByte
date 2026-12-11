/* Preferencias de cookies. Arquivo externo: a CSP do site nao permite scripts inline. */
const box = document.getElementById('analytics');
if (box) box.checked = !!window.cbConsent?.read()?.analytics;
document.getElementById('save')?.addEventListener('click', () => {
  window.cbConsent?.save(box.checked);
  alert(box.checked ? 'Preferência salva. Medição de visitas ativada.' : 'Preferência salva. Nenhum cookie opcional está ativo.');
});
