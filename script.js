// Sistema de Navegação
function showScreen(screenId) {
    // Esconde todas as telas
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Mostra a tela selecionada
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        
        // Scroll para o topo
        window.scrollTo(0, 0);
        
        // Atualiza navegação ativa
        updateBottomNav(screenId);
    }
}

// Atualiza navegação inferior
function updateBottomNav(activeScreenId) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Mapeia telas para itens de navegação
    const navMap = {
        'home': 0,
        'tratamento': 1,
        'chat-list': 2,
        'carteira': 3,
        'perfil': 4
    };
    
    if (navMap.hasOwnProperty(activeScreenId)) {
        const navIndex = navMap[activeScreenId];
        if (navItems[navIndex]) {
            navItems[navIndex].classList.add('active');
        }
    }
}

// Sistema de Tabs
function showTab(tabId) {
    // Remove active de todas as tabs
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Ativa a tab selecionada
    const targetTab = Array.from(tabs).find(tab => 
        tab.getAttribute('onclick')?.includes(tabId)
    );
    if (targetTab) {
        targetTab.classList.add('active');
    }
    
    // Mostra o conteúdo correspondente
    const targetContent = document.getElementById(tabId + '-content');
    if (targetContent) {
        targetContent.classList.add('active');
    }
}

// Marcar medicação como tomada
function marcarComoTomada() {
    // Simula ação de marcar como tomada
    const button = event.target;
    const originalText = button.textContent;
    
    button.textContent = '✓ Marcado!';
    button.style.background = 'var(--success)';
    button.disabled = true;
    
    // Volta para a tela de tratamento após 1.5s
    setTimeout(() => {
        showScreen('tratamento');
        // Reseta o botão (para próxima vez)
        button.textContent = originalText;
        button.style.background = '';
        button.disabled = false;
    }, 1500);
}

// Filtros de documentos
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active de todos
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Adiciona active no clicado
            this.classList.add('active');
            
            // Aqui você pode adicionar lógica para filtrar documentos
            const filterType = this.textContent.trim();
            console.log('Filtrar por:', filterType);
        });
    });
    
    // Simula envio de mensagem no chat
    const sendButton = document.querySelector('.btn-send');
    const chatInput = document.querySelector('.chat-input');
    
    if (sendButton && chatInput) {
        sendButton.addEventListener('click', function() {
            sendMessage();
        });
        
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});

// Enviar mensagem no chat
function sendMessage() {
    const chatInput = document.querySelector('.chat-input');
    const chatMessages = document.querySelector('.chat-messages');
    
    if (chatInput && chatMessages && chatInput.value.trim()) {
        const messageText = chatInput.value.trim();
        
        // Cria nova mensagem
        const messageBubble = document.createElement('div');
        messageBubble.className = 'message-bubble sent';
        messageBubble.innerHTML = `
            <p>${messageText}</p>
            <span class="message-time">${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
        `;
        
        chatMessages.appendChild(messageBubble);
        chatInput.value = '';
        
        // Scroll para baixo
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Simula resposta automática após 2s
        setTimeout(() => {
            const responseBubble = document.createElement('div');
            responseBubble.className = 'message-bubble received';
            responseBubble.innerHTML = `
                <p>Obrigado pela mensagem! Vou verificar e retornar em breve.</p>
                <span class="message-time">${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
            `;
            chatMessages.appendChild(responseBubble);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 2000);
    }
}

// Upload de arquivo (simulação)
document.addEventListener('DOMContentLoaded', function() {
    const uploadButton = document.querySelector('#upload .btn-secondary');
    if (uploadButton) {
        uploadButton.addEventListener('click', function() {
            // Simula seleção de arquivo
            alert('Funcionalidade de upload será implementada na versão final');
        });
    }
    
    // Salvar documento
    const saveDocButton = document.querySelector('#upload .btn-primary');
    if (saveDocButton) {
        saveDocButton.addEventListener('click', function() {
            alert('Documento salvo com sucesso!');
            setTimeout(() => {
                showScreen('carteira');
            }, 1000);
        });
    }
});

// Toggle de notificações
document.addEventListener('DOMContentLoaded', function() {
    const toggles = document.querySelectorAll('.toggle-switch input');
    toggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const label = this.closest('.toggle-item').querySelector('.toggle-label');
            console.log(`${label.textContent}: ${this.checked ? 'Ativado' : 'Desativado'}`);
        });
    });
});

// Previne scroll horizontal
document.addEventListener('touchmove', function(e) {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
}, { passive: false });

// Melhora performance em mobile
let lastTouchEnd = 0;
document.addEventListener('touchend', function(e) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Garante que a tela inicial está ativa
    const splash = document.getElementById('splash');
    if (splash && splash.classList.contains('active')) {
        // Splash está ativo
    }
    
    // Adiciona animação suave nas transições
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.style.transition = 'opacity 0.3s ease';
    });
});

