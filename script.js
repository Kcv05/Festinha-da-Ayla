// Variáveis globais
let envelopeOpened = false;
let invitationShown = false;

// Elementos DOM
const envelope = document.getElementById('envelope');
const invitationCard = document.getElementById('invitationCard');
const partyButton = document.getElementById('partyButton');
const envelopeContainer = document.getElementById('envelopeContainer');
const confirmButton = document.getElementById('confirmButton');
const declineButton = document.getElementById('declineButton');
const confirmationStatus = document.getElementById('confirmationStatus');
const guestNameInput = document.getElementById('guestName');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar evento de clique no envelope
    envelope.addEventListener('click', openEnvelope);
    
    // Adicionar evento de clique no botão da festa
    partyButton.addEventListener('click', celebrateParty);
    
    // Adicionar eventos de confirmação de presença
    confirmButton.addEventListener('click', confirmPresence);
    declineButton.addEventListener('click', declinePresence);
    
    // Iniciar animações de partículas
    createFloatingParticles();
    
    // Iniciar animação de purpurina
    startGlitterAnimation();
    
    // Iniciar animação de ovelhinhas
    animateSheep();
    
    // Iniciar animação de estrelas
    animateStars();
    
    // Adicionar efeitos de hover
    addHoverEffects();
});

// Função para abrir o envelope
function openEnvelope() {
    if (!envelopeOpened) {
        envelope.classList.add('opened');
        envelopeOpened = true;
        
        // Aguardar um pouco antes de mostrar o convite
        setTimeout(() => {
            showInvitation();
        }, 1000);
        
        // Adicionar efeito sonoro visual (brilho)
        createSparkleEffect(envelope);
        
        // Criar explosão de purpurina
        createGlitterExplosion();
    }
}

// Função para mostrar o convite
function showInvitation() {
    if (!invitationShown) {
        // Mover o envelope para cima
        envelopeContainer.style.transform = 'translateY(-150px)';
        envelopeContainer.style.opacity = '0.3';
        
        // Mostrar o convite
        invitationCard.classList.add('show');
        invitationShown = true;
        
        // Adicionar efeito de brilho no convite
        createSparkleEffect(invitationCard);
        
        // Iniciar animação de texto
        animateTextContent();
        
        // Criar efeito de entrada especial
        createEntranceEffect();
    }
}

// Função para animar o conteúdo do texto
function animateTextContent() {
    const textElements = document.querySelectorAll('.invitation-content p, .event-details, .signature');
    
    textElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Função para confirmar presença
function confirmPresence() {
    const guestName = guestNameInput.value.trim();
    
    if (!guestName) {
        alert('Por favor, digite seu nome antes de confirmar a presença!');
        guestNameInput.focus();
        return;
    }
    
    confirmationStatus.innerHTML = `🎉 Obrigado, ${guestName}! Sua presença foi confirmada! 🎉`;
    confirmationStatus.className = 'confirmation-status confirmed show';
    
    // Desabilitar botões e campo de nome
    confirmButton.disabled = true;
    declineButton.disabled = true;
    guestNameInput.disabled = true;
    
    // Mostrar botão da festa
    partyButton.style.display = 'block';
    partyButton.style.animation = 'fade-in-up 0.8s ease-out forwards';
    
    // Enviar email de confirmação
    sendConfirmationEmail(guestName, true);
    
    // Efeito de confetes
    createConfettiExplosion();
    
    // Efeito de brilho
    createSparkleEffect(confirmButton);
}

// Função para recusar presença
function declinePresence() {
    const guestName = guestNameInput.value.trim();
    
    if (!guestName) {
        alert('Por favor, digite seu nome antes de recusar o convite!');
        guestNameInput.focus();
        return;
    }
    
    confirmationStatus.innerHTML = `😢 Que pena, ${guestName}! Sentiremos sua falta na festinha! 😢`;
    confirmationStatus.className = 'confirmation-status declined show';
    
    // Desabilitar botões e campo de nome
    confirmButton.disabled = true;
    declineButton.disabled = true;
    guestNameInput.disabled = true;
    
    // Enviar email de recusa
    sendConfirmationEmail(guestName, false);
    
    // Efeito de brilho
    createSparkleEffect(declineButton);
}

// Função para enviar email de confirmação automaticamente
function sendConfirmationEmail(guestName, confirmed) {
    const emailData = {
        to: 'monique.valieri@hc.fm.usp.br',
        subject: confirmed ? 
            `🎉 Confirmação de Presença - Aniversário da Ayla Vitória` : 
            `😢 Recusa de Presença - Aniversário da Ayla Vitória`,
        body: confirmed ? 
            `Olá Monique!

${guestName} confirmou presença no aniversário de 1 ano da Ayla Vitória! 🎉

Detalhes do evento:
📅 Data: 08/11/2025
🕒 Horário: 17h30 às 21h30
📍 Local: Avenida Dr. Francisco Ranieri N° 97
🔗 Link do local: https://share.google/YmJ9TAjXgj39m3Nf9

Que alegria ter mais uma pessoa para celebrar esse momento especial! 🐑💖

Com carinho,
Sistema de Convites` :
            `Olá Monique!

${guestName} não poderá comparecer ao aniversário de 1 ano da Ayla Vitória. 😢

Detalhes do evento:
📅 Data: 08/11/2025
🕒 Horário: 17h30 às 21h30
📍 Local: Avenida Dr. Francisco Ranieri N° 97
🔗 Link do local: https://share.google/YmJ9TAjXgj39m3Nf9

Sentiremos sua falta na festinha! 🐑💖

Com carinho,
Sistema de Convites`
    };

    // Enviar email automaticamente usando EmailJS
    sendEmailAutomatically(emailData);
    
    // Mostrar mensagem de confirmação
    showEmailSentMessage(guestName, confirmed);
}

// Função para enviar email automaticamente via FormSubmit
function sendEmailAutomatically(emailData) {
    // Extrair nome do convidado
    const guestName = emailData.body.match(/(\w+)\s+(confirmou|não poderá)/)?.[1] || 'Convidado';
    const confirmed = emailData.subject.includes('Confirmação');
    
    // Criar formulário dinâmico para FormSubmit
    const form = document.createElement('form');
    form.action = 'https://formsubmit.co/monique.valieri@hc.fm.usp.br';
    form.method = 'POST';
    form.style.display = 'none';
    
    // Adicionar campos do formulário
    const subjectField = document.createElement('input');
    subjectField.type = 'hidden';
    subjectField.name = '_subject';
    subjectField.value = 'NOVA CONFIRMAÇÃO: Aniversário de 1 Ano! 🎉';
    
    const nameField = document.createElement('input');
    nameField.type = 'hidden';
    nameField.name = 'Nome';
    nameField.value = guestName;
    
    const comparecerField = document.createElement('input');
    comparecerField.type = 'hidden';
    comparecerField.name = 'Comparecer';
    comparecerField.value = confirmed ? 'Sim, com certeza!' : 'Não poderei ir.';
    
    const pessoasField = document.createElement('input');
    pessoasField.type = 'hidden';
    pessoasField.name = 'Total_Pessoas';
    pessoasField.value = '1';
    
    const detailsField = document.createElement('input');
    detailsField.type = 'hidden';
    detailsField.name = 'Detalhes';
    detailsField.value = `Data: 08/11/2025 | Horário: 17h30 às 21h30 | Local: Avenida Dr. Francisco Ranieri N° 97 | Link: https://share.google/YmJ9TAjXgj39m3Nf9`;
    
    // Adicionar campos ao formulário
    form.appendChild(subjectField);
    form.appendChild(nameField);
    form.appendChild(comparecerField);
    form.appendChild(pessoasField);
    form.appendChild(detailsField);
    
    // Adicionar formulário ao body e enviar
    document.body.appendChild(form);
    form.submit();
    
    // Remover formulário após envio
    setTimeout(() => {
        document.body.removeChild(form);
    }, 1000);
}

// Função para mostrar mensagem de email enviado
function showEmailSentMessage(guestName, confirmed) {
    const message = document.createElement('div');
    message.innerHTML = confirmed ? 
        `📧 Confirmação enviada para Monique!<br>${guestName} confirmou presença! 🎉` :
        `📧 Recusa enviada para Monique!<br>${guestName} não poderá comparecer! 😢`;
    
    message.style.position = 'fixed';
    message.style.top = '20px';
    message.style.right = '20px';
    message.style.background = confirmed ? 
        'linear-gradient(135deg, #4CAF50, #66BB6A)' : 
        'linear-gradient(135deg, #f44336, #e57373)';
    message.style.color = 'white';
    message.style.padding = '15px 20px';
    message.style.borderRadius = '10px';
    message.style.fontSize = '0.9rem';
    message.style.fontWeight = '600';
    message.style.zIndex = '2000';
    message.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
    message.style.textAlign = 'center';
    message.style.pointerEvents = 'none';
    message.style.fontFamily = 'Poppins, sans-serif';
    message.style.maxWidth = '300px';
    
    document.body.appendChild(message);
    
    // Animar entrada
    message.style.transform = 'translateX(100%)';
    message.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
        message.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 5 segundos
    setTimeout(() => {
        message.style.transform = 'translateX(100%)';
        setTimeout(() => {
            message.remove();
        }, 300);
    }, 5000);
}

// Função para celebrar a festa
function celebrateParty() {
    // Criar explosão de confetes
    createConfettiExplosion();
    
    // Adicionar efeito de brilho
    createSparkleEffect(partyButton);
    
    // Animar o botão
    partyButton.style.transform = 'scale(1.1)';
    setTimeout(() => {
        partyButton.style.transform = 'scale(1)';
    }, 200);
    
    // Mostrar mensagem de celebração
    showCelebrationMessage();
    
    // Tocar som de risadinha de bebê (visual)
    playBabyLaughEffect();
}

// Função para criar explosão de confetes
function createConfettiExplosion() {
    const colors = ['#FFD700', '#F8C8DC', '#A7C7E7', '#FF6B6B', '#4ECDC4'];
    
    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
        }, i * 15);
    }
}

// Função para criar um pedaço de confete
function createConfettiPiece(color) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '12px';
    confetti.style.height = '12px';
    confetti.style.backgroundColor = color;
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    confetti.style.zIndex = '1000';
    confetti.style.pointerEvents = 'none';
    confetti.style.boxShadow = '0 0 10px rgba(255, 215, 0, 0.6)';
    
    document.body.appendChild(confetti);
    
    // Animar o confete
    const animation = confetti.animate([
        { 
            transform: 'translateY(0px) rotate(0deg)', 
            opacity: 1 
        },
        { 
            transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 720}deg)`, 
            opacity: 0 
        }
    ], {
        duration: 4000 + Math.random() * 2000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    animation.onfinish = () => {
        confetti.remove();
    };
}

// Função para criar partículas flutuantes
function createFloatingParticles() {
    const particleContainer = document.querySelector('.golden-particles');
    
    setInterval(() => {
        if (Math.random() > 0.6) {
            createParticle(particleContainer);
        }
    }, 3000);
}

// Função para criar uma partícula
function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDuration = (4 + Math.random() * 4) + 's';
    
    container.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 8000);
}

// Função para iniciar animação de purpurina
function startGlitterAnimation() {
    const glitterContainer = document.querySelector('.glitter-container');
    
    setInterval(() => {
        if (Math.random() > 0.7) {
            createFallingGlitter(glitterContainer);
        }
    }, 2000);
}

// Função para criar purpurina caindo
function createFallingGlitter(container) {
    const glitter = document.createElement('div');
    glitter.className = 'glitter';
    glitter.style.left = Math.random() * 100 + '%';
    glitter.style.backgroundColor = ['#FFD700', '#F8C8DC', '#A7C7E7'][Math.floor(Math.random() * 3)];
    glitter.style.animationDuration = (3 + Math.random() * 2) + 's';
    
    container.appendChild(glitter);
    
    setTimeout(() => {
        glitter.remove();
    }, 5000);
}

// Função para animar ovelhinhas
function animateSheep() {
    const sheep = document.querySelectorAll('.sheep');
    
    sheep.forEach((sheep, index) => {
        setInterval(() => {
            sheep.style.animation = 'none';
            setTimeout(() => {
                sheep.style.animation = 'sheep-bounce 8s infinite ease-in-out';
            }, 10);
        }, 12000 + index * 2000);
    });
}

// Função para animar estrelas
function animateStars() {
    const stars = document.querySelectorAll('.star');
    
    stars.forEach((star, index) => {
        setInterval(() => {
            star.style.animation = 'none';
            setTimeout(() => {
                star.style.animation = 'star-twinkle 6s infinite ease-in-out';
            }, 10);
        }, 8000 + index * 1000);
    });
}

// Função para criar efeito de brilho
function createSparkleEffect(element) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'absolute';
    sparkle.style.width = '30px';
    sparkle.style.height = '30px';
    sparkle.style.background = 'radial-gradient(circle, #FFD700, transparent)';
    sparkle.style.borderRadius = '50%';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '1000';
    
    const rect = element.getBoundingClientRect();
    sparkle.style.left = (rect.left + rect.width / 2 - 15) + 'px';
    sparkle.style.top = (rect.top + rect.height / 2 - 15) + 'px';
    
    document.body.appendChild(sparkle);
    
    const animation = sparkle.animate([
        { 
            transform: 'scale(0) rotate(0deg)', 
            opacity: 1 
        },
        { 
            transform: 'scale(3) rotate(360deg)', 
            opacity: 0 
        }
    ], {
        duration: 1500,
        easing: 'ease-out'
    });
    
    animation.onfinish = () => {
        sparkle.remove();
    };
}

// Função para criar explosão de purpurina
function createGlitterExplosion() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createGlitterPiece();
        }, i * 50);
    }
}

// Função para criar pedaço de purpurina
function createGlitterPiece() {
    const glitter = document.createElement('div');
    glitter.style.position = 'fixed';
    glitter.style.width = '6px';
    glitter.style.height = '6px';
    glitter.style.background = 'linear-gradient(45deg, #FFD700, #FFA500)';
    glitter.style.left = Math.random() * window.innerWidth + 'px';
    glitter.style.top = Math.random() * window.innerHeight + 'px';
    glitter.style.borderRadius = '50%';
    glitter.style.zIndex = '1000';
    glitter.style.pointerEvents = 'none';
    glitter.style.boxShadow = '0 0 10px rgba(255, 215, 0, 0.8)';
    
    document.body.appendChild(glitter);
    
    const animation = glitter.animate([
        { 
            transform: 'scale(0) rotate(0deg)', 
            opacity: 1 
        },
        { 
            transform: 'scale(2) rotate(360deg)', 
            opacity: 0 
        }
    ], {
        duration: 2000,
        easing: 'ease-out'
    });
    
    animation.onfinish = () => {
        glitter.remove();
    };
}

// Função para mostrar mensagem de celebração
function showCelebrationMessage() {
    const message = document.createElement('div');
    message.innerHTML = '🎉👶🎂✨ Que a festinha seja mágica! ✨🎂👶🎉';
    message.style.position = 'fixed';
    message.style.top = '50%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -50%)';
    message.style.background = 'linear-gradient(135deg, #FFD700, #F8C8DC)';
    message.style.color = 'white';
    message.style.padding = '25px 35px';
    message.style.borderRadius = '50px';
    message.style.fontSize = '1.3rem';
    message.style.fontWeight = '600';
    message.style.zIndex = '2000';
    message.style.boxShadow = '0 15px 40px rgba(255, 215, 0, 0.5)';
    message.style.textAlign = 'center';
    message.style.pointerEvents = 'none';
    message.style.fontFamily = 'Poppins, sans-serif';
    
    document.body.appendChild(message);
    
    const animation = message.animate([
        { 
            transform: 'translate(-50%, -50%) scale(0)', 
            opacity: 0 
        },
        { 
            transform: 'translate(-50%, -50%) scale(1)', 
            opacity: 1 
        },
        { 
            transform: 'translate(-50%, -50%) scale(1)', 
            opacity: 1 
        },
        { 
            transform: 'translate(-50%, -50%) scale(0)', 
            opacity: 0 
        }
    ], {
        duration: 4000,
        easing: 'ease-in-out'
    });
    
    animation.onfinish = () => {
        message.remove();
    };
}

// Função para tocar som de risadinha de bebê (visual)
function playBabyLaughEffect() {
    const laughEffect = document.createElement('div');
    laughEffect.innerHTML = '👶💕';
    laughEffect.style.position = 'fixed';
    laughEffect.style.top = '30%';
    laughEffect.style.left = '50%';
    laughEffect.style.transform = 'translate(-50%, -50%)';
    laughEffect.style.fontSize = '3rem';
    laughEffect.style.zIndex = '2000';
    laughEffect.style.pointerEvents = 'none';
    laughEffect.style.animation = 'bounce 1s ease-in-out 3';
    
    document.body.appendChild(laughEffect);
    
    setTimeout(() => {
        laughEffect.remove();
    }, 3000);
}

// Função para criar efeito de entrada especial
function createEntranceEffect() {
    const entranceEffect = document.createElement('div');
    entranceEffect.style.position = 'fixed';
    entranceEffect.style.top = '50%';
    entranceEffect.style.left = '50%';
    entranceEffect.style.transform = 'translate(-50%, -50%)';
    entranceEffect.style.width = '100px';
    entranceEffect.style.height = '100px';
    entranceEffect.style.background = 'radial-gradient(circle, rgba(255, 215, 0, 0.8), transparent)';
    entranceEffect.style.borderRadius = '50%';
    entranceEffect.style.zIndex = '1000';
    entranceEffect.style.pointerEvents = 'none';
    
    document.body.appendChild(entranceEffect);
    
    const animation = entranceEffect.animate([
        { 
            transform: 'translate(-50%, -50%) scale(0)', 
            opacity: 1 
        },
        { 
            transform: 'translate(-50%, -50%) scale(5)', 
            opacity: 0 
        }
    ], {
        duration: 2000,
        easing: 'ease-out'
    });
    
    animation.onfinish = () => {
        entranceEffect.remove();
    };
}

// Função para adicionar efeitos de hover
function addHoverEffects() {
    // Efeito de hover no envelope
    envelope.addEventListener('mouseenter', function() {
        this.style.filter = 'drop-shadow(0 0 25px rgba(255, 215, 0, 0.8))';
        this.style.transition = 'filter 0.3s ease';
    });
    
    envelope.addEventListener('mouseleave', function() {
        this.style.filter = 'none';
    });
    
    // Efeito de hover na ovelhinha principal
    const mainSheep = document.querySelector('.main-sheep');
    mainSheep.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(5deg)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    mainSheep.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
    
    // Efeito de hover nos ícones de detalhes
    const detailIcons = document.querySelectorAll('.detail-icon');
    detailIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.3) rotate(15deg)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Adicionar efeito de parallax suave
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.3;
    
    document.querySelector('.golden-particles').style.transform = `translateY(${rate}px)`;
    document.querySelector('.sheep-floating').style.transform = `translateY(${rate * 0.5}px)`;
    document.querySelector('.stars').style.transform = `translateY(${rate * 0.7}px)`;
});

// Adicionar animação contínua no nome
document.addEventListener('DOMContentLoaded', function() {
    const nameElement = document.querySelector('.highlight-name');
    
    if (nameElement) {
        setInterval(() => {
            nameElement.style.animation = 'none';
            setTimeout(() => {
                nameElement.style.animation = 'name-glow 2s ease-in-out infinite alternate';
            }, 10);
        }, 5000);
    }
});

// Adicionar efeito de pulsação no título
document.addEventListener('DOMContentLoaded', function() {
    const title = document.querySelector('.main-title');
    
    setInterval(() => {
        title.style.animation = 'none';
        setTimeout(() => {
            title.style.animation = 'title-shine 3s ease-in-out infinite alternate, gradient-shift 4s ease-in-out infinite';
        }, 10);
    }, 8000);
});

// Adicionar CSS para animação de bounce
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% { transform: translate(-50%, -50%) translateY(0); }
        40% { transform: translate(-50%, -50%) translateY(-20px); }
        60% { transform: translate(-50%, -50%) translateY(-10px); }
    }
`;
document.head.appendChild(style);
