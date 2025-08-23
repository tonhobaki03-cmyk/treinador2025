// Funções para Salvar e Carregar o Jogo

// Função auxiliar para inicializar os dados financeiros com as novas regras
function inicializarFinancas() {
    const fin = {
        // Saldo inicial de 40 milhões para todos os times
        saldo: 40000000, 
        receitas: {
            // Patrocínio inicial é 0, pois será adicionado mensalmente
            patrocinio: 0,
            ingressos: 0,
            premios: 0,
            transferencias: 0
        },
        despesas: {
            // Salários e manutenção ainda não foram implementados
            salarios: 0,
            manutencao: 0,
            transferencias: 0
        }
    };
    return fin;
}

// Salva o estado atual do jogo no localStorage
function salvarJogo() {
    const gameState = {
        coachName: localStorage.getItem('coachName'),
        selectedTeam: localStorage.getItem('selectedTeam'),
        currentDate: localStorage.getItem('currentDate'),
        currentRound: localStorage.getItem('currentRound'),
        financas: JSON.parse(localStorage.getItem('financas'))
    };
    
    if (gameState.coachName && gameState.selectedTeam) {
        localStorage.setItem('gameState', JSON.stringify(gameState));
    } else {
        // Mantido para debug, caso o usuário tente salvar sem dados
        console.error('Não foi possível salvar o jogo. Dados do treinador ou time não encontrados.');
    }
}

// Carrega um jogo salvo do localStorage
function carregarJogo() {
    const savedState = localStorage.getItem('gameState');
    if (savedState) {
        const gameState = JSON.parse(savedState);
        
        localStorage.setItem('coachName', gameState.coachName);
        localStorage.setItem('selectedTeam', gameState.selectedTeam);
        localStorage.setItem('currentDate', gameState.currentDate);
        localStorage.setItem('currentRound', gameState.currentRound);
        localStorage.setItem('financas', JSON.stringify(gameState.financas));
        
        window.location.href = 'game.html';
        return true;
    }
    return false;
}

// Verifica se existe um jogo salvo no localStorage
function verificarJogoSalvo() {
    return localStorage.getItem('gameState') !== null;
}

// Limpa todos os dados salvos do jogo
function limparJogoSalvo() {
    localStorage.removeItem('gameState');
    localStorage.removeItem('coachName');
    localStorage.removeItem('selectedTeam');
    localStorage.removeItem('currentDate');
    localStorage.removeItem('currentRound');
    localStorage.removeItem('financas');
}

// === NOVAS FUNÇÕES FINANCEIRAS ===

// Adiciona o patrocínio mensal de 3 milhões (sem alert)
function adicionarPatrocinioMensal() {
    let financas = JSON.parse(localStorage.getItem('financas'));
    if (!financas) {
        financas = inicializarFinancas();
    }
    const valorPatrocinio = 3000000;
    
    financas.saldo += valorPatrocinio;
    financas.receitas.patrocinio += valorPatrocinio;
    
    localStorage.setItem('financas', JSON.stringify(financas));
}

// Adiciona a receita de ingressos, 45 reais por torcedor (sem alert)
function adicionarReceitaIngressos(publicoPresente) {
    let financas = JSON.parse(localStorage.getItem('financas'));
    if (!financas) {
        financas = inicializarFinancas();
    }
    const valorIngresso = 45;
    const receitaJogo = publicoPresente * valorIngresso;
    
    financas.saldo += receitaJogo;
    financas.receitas.ingressos += receitaJogo;
    
    localStorage.setItem('financas', JSON.stringify(financas));
}

// Adiciona o prêmio por posição no Brasileirão
function adicionarPremioBrasileirao(posicaoFinal) {
    let financas = JSON.parse(localStorage.getItem('financas'));
    if (!financas) {
        financas = inicializarFinancas();
    }
    let valorPremio = 0;
    
    if (posicaoFinal === 1) {
        valorPremio = 50000000;
    } else if (posicaoFinal >= 2 && posicaoFinal <= 20) {
        valorPremio = 12000000;
    }
    
    financas.saldo += valorPremio;
    financas.receitas.premios += valorPremio;
    
    localStorage.setItem('financas', JSON.stringify(financas));
}

// Adiciona o prêmio por vitória (R$ 12 mil) (sem alert)
function adicionarPremioVitoria(valor) {
    let financas = JSON.parse(localStorage.getItem('financas'));
    if (!financas) {
        financas = inicializarFinancas();
    }
    
    financas.saldo += valor;
    financas.receitas.premios += valor;
    
    localStorage.setItem('financas', JSON.stringify(financas));
}

// Adiciona valor de transferência de jogador ao saldo
function adicionarReceitaTransferencia(valorTransferencia) {
    let financas = JSON.parse(localStorage.getItem('financas'));
    if (!financas) {
        financas = inicializarFinancas();
    }
    
    financas.saldo += valorTransferencia;
    financas.receitas.transferencias += valorTransferencia;
    
    localStorage.setItem('financas', JSON.stringify(financas));
}

// Retira o valor de transferência de jogador do saldo
function adicionarDespesaTransferencia(valorTransferencia) {
    let financas = JSON.parse(localStorage.getItem('financas'));
    if (!financas) {
        financas = inicializarFinancas();
    }
    
    financas.saldo -= valorTransferencia;
    financas.despesas.transferencias += valorTransferencia;
    
    localStorage.setItem('financas', JSON.stringify(financas));
}

