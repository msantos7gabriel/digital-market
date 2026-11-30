document.addEventListener('click', function (e) {
  const popup = document.getElementById('popupCliente');
  if (!popup) return;

  // Abre o pop-up ao clicar no botão azul
  if (e.target.closest('.btn-add')) {
    popup.showModal();
  }

  // Fecha ao clicar em Cancelar
  if (e.target.id === 'btnFecharPopup') {
    popup.close();
  }

  // Salva o novo cliente na grade
  if (e.target.id === 'btnSalvarCliente') {
    const nome = document.getElementById('nomeCliente').value;
    const tel = document.getElementById('telCliente').value;

    if (nome.trim() !== '') {
      document.querySelector('.clients-grid').insertAdjacentHTML('afterbegin', `
        <div class="client-card">
          <div class="client-info">
            <div class="client-avatar"><i class="fa-solid fa-user"></i></div>
            <div class="client-details">
              <h3>${nome}</h3>
              <p>${tel}</p>
            </div>
          </div>
          <div class="card-arrow"><i class="fa-solid fa-chevron-right"></i></div>
        </div>
      `);
      document.getElementById('nomeCliente').value = '';
      document.getElementById('telCliente').value = '';
      document.getElementById('descCliente').value = '';
      popup.close();
    }
  }
});

