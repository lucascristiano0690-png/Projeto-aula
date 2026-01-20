function alterarStatus(id) {
    let game = document.getElementById(`game-${id}`);
    let botao = game.querySelector('.dashboard__item__button');

    // Se estiver alugado, devolver
    if (botao.classList.contains('dashboard__item__button--return')) {
        botao.textContent = 'Alugar';
        botao.classList.remove('dashboard__item__button--return');
    } 
    // Se estiver disponível, alugar
    else {
        botao.textContent = 'Devolver';
        botao.classList.add('dashboard__item__button--return');
    }
}