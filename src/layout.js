// ULTRA-FAST ANTI-DETECTION AUTO-PURCHASE SYSTEM
// Delays curtos (10-25s) com simulação EXTREMA de comportamento humano
// Version: 4.0 - Hyper Stealth Mode

(function () {
    'use strict';

    // ═══════════════════════════════════════════════════════════
    // CONFIGURAÇÕES ANTI-DETECÇÃO OTIMIZADAS
    // ═══════════════════════════════════════════════════════════

    const CONFIG = {
        // Delays base CURTOS (10-25s) com randomização EXTREMA
        baseDelayUpsell2: 17500,     // 17.5s base → 10.5-24.5s (±40%)
        baseDelayUpsell3: 17500,     // 17.5s base → 10.5-24.5s (±40%)

        // Variação aleatória EXTREMA (±40% para evitar padrões)
        randomVariation: 0.4,

        // Simulação INTENSA de comportamento humano
        mouseMovements: {
            enabled: true,
            count: 25,              // DOBRO de movimentos (era 15)
            interval: 300,          // Mais rápido (era 800ms)
            randomness: 0.5         // 50% de variação (era 30%)
        },

        scrollBehavior: {
            enabled: true,
            times: 8,               // MAIS scrolls (era 5)
            interval: 400,          // Mais rápido (era 1500ms)
            randomness: 0.5         // 50% de variação
        },

        videoTracking: {
            enabled: false,         // DESABILITADO para velocidade (era true)
            minWatchTime: 10000,    // Se habilitar: apenas 10s (era 30s)
            checkInterval: 2000     // Verifica mais rápido (era 5s)
        },

        // Máximo de tentativas para encontrar botão
        maxAttempts: 200,
        checkInterval: 300
    };

    // ═══════════════════════════════════════════════════════════
    // UTILITÁRIOS
    // ═══════════════════════════════════════════════════════════

    // Gera delay aleatório baseado no valor base
    function getRandomDelay(baseDelay) {
        const variation = baseDelay * CONFIG.randomVariation;
        const randomOffset = (Math.random() - 0.5) * 2 * variation;
        return Math.floor(baseDelay + randomOffset);
    }

    // Gera posição aleatória na viewport
    function getRandomPosition() {
        return {
            x: Math.floor(Math.random() * window.innerWidth),
            y: Math.floor(Math.random() * window.innerHeight)
        };
    }

    // Simula movimento suave do mouse
    function simulateMouseMovement(targetElement, callback) {
        if (!CONFIG.mouseMovements.enabled) {
            callback();
            return;
        }

        console.log('[Stealth] Iniciando simulação de movimento do mouse...');
        let movementCount = 0;
        const totalMovements = CONFIG.mouseMovements.count;

        const moveInterval = setInterval(() => {
            const pos = getRandomPosition();

            // Despacha evento de mousemove
            const moveEvent = new MouseEvent('mousemove', {
                view: window,
                bubbles: true,
                cancelable: true,
                clientX: pos.x,
                clientY: pos.y
            });
            document.dispatchEvent(moveEvent);

            movementCount++;

            if (movementCount >= totalMovements) {
                clearInterval(moveInterval);
                console.log('[Stealth] Movimentos do mouse concluídos (', totalMovements, 'movimentos)');

                // Aguarda um pouco antes de continuar
                setTimeout(callback, getRandomDelay(1000));
            }
        }, getRandomDelay(CONFIG.mouseMovements.interval));
    }

    // Simula scrolls naturais
    function simulateScrolling(callback) {
        if (!CONFIG.scrollBehavior.enabled) {
            callback();
            return;
        }

        console.log('[Stealth] Iniciando simulação de scroll...');
        let scrollCount = 0;
        const totalScrolls = CONFIG.scrollBehavior.times;

        const scrollInterval = setInterval(() => {
            const scrollAmount = Math.floor(Math.random() * 300) + 100;
            const direction = Math.random() > 0.5 ? 1 : -1;

            window.scrollBy({
                top: scrollAmount * direction,
                behavior: 'smooth'
            });

            scrollCount++;

            if (scrollCount >= totalScrolls) {
                clearInterval(scrollInterval);
                console.log('[Stealth] Scrolls concluídos (', totalScrolls, 'scrolls)');

                // Volta para o topo suavemente
                setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    setTimeout(callback, 1000);
                }, 500);
            }
        }, getRandomDelay(CONFIG.scrollBehavior.interval));
    }

    // Monitora progresso do vídeo (se disponível)
    function checkVideoProgress() {
        const videoPlayer = document.querySelector('video');
        if (videoPlayer && videoPlayer.currentTime) {
            const watchedTime = videoPlayer.currentTime * 1000;
            console.log('[Stealth] Vídeo assistido:', Math.floor(watchedTime / 1000), 'segundos');
            return watchedTime >= CONFIG.videoTracking.minWatchTime;
        }
        return true; // Se não houver vídeo, permite continuar
    }

    // ═══════════════════════════════════════════════════════════
    // CLIQUE ULTRA-REALISTA
    // ═══════════════════════════════════════════════════════════

    function executeStealthClick(element, callback) {
        console.log('[Stealth] 🎯 Preparando clique ultra-realista...');

        // 1. Scroll suave até o elemento
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });

        setTimeout(() => {
            // 2. Movimento do mouse até o elemento
            const rect = element.getBoundingClientRect();
            const targetX = rect.left + rect.width / 2;
            const targetY = rect.top + rect.height / 2;

            // Simula trajetória do mouse
            let currentX = Math.random() * window.innerWidth;
            let currentY = Math.random() * window.innerHeight;
            let step = 0;
            const steps = 20;

            const mousePath = setInterval(() => {
                step++;
                const progress = step / steps;

                currentX += (targetX - currentX) * 0.3;
                currentY += (targetY - currentY) * 0.3;

                const moveEvent = new MouseEvent('mousemove', {
                    view: window,
                    bubbles: true,
                    cancelable: true,
                    clientX: currentX,
                    clientY: currentY
                });
                document.dispatchEvent(moveEvent);

                if (step >= steps) {
                    clearInterval(mousePath);

                    // 3. Hover sobre o elemento
                    setTimeout(() => {
                        const hoverEvent = new MouseEvent('mouseenter', {
                            view: window,
                            bubbles: true,
                            cancelable: true
                        });
                        element.dispatchEvent(hoverEvent);

                        // 4. MouseOver
                        setTimeout(() => {
                            const overEvent = new MouseEvent('mouseover', {
                                view: window,
                                bubbles: true,
                                cancelable: true
                            });
                            element.dispatchEvent(overEvent);

                            // 5. Focus (se aplicável)
                            if (element.focus) {
                                element.focus();
                            }

                            // 6. MouseDown (pressionar)
                            setTimeout(() => {
                                const downEvent = new MouseEvent('mousedown', {
                                    view: window,
                                    bubbles: true,
                                    cancelable: true,
                                    button: 0,
                                    buttons: 1
                                });
                                element.dispatchEvent(downEvent);

                                // 7. Pequeno delay (tempo de pressão humano - 100-200ms)
                                setTimeout(() => {
                                    // 8. MouseUp (soltar)
                                    const upEvent = new MouseEvent('mouseup', {
                                        view: window,
                                        bubbles: true,
                                        cancelable: true,
                                        button: 0,
                                        buttons: 0
                                    });
                                    element.dispatchEvent(upEvent);

                                    // 9. Click Event
                                    setTimeout(() => {
                                        const clickEvent = new MouseEvent('click', {
                                            view: window,
                                            bubbles: true,
                                            cancelable: true,
                                            button: 0
                                        });
                                        element.dispatchEvent(clickEvent);

                                        // 10. Fallback: método nativo
                                        setTimeout(() => {
                                            element.click();
                                            console.log('[Stealth] ✅ Clique ultra-realista executado com SUCESSO!');

                                            if (callback) callback();
                                        }, 150);

                                    }, 80);
                                }, getRandomDelay(150)); // Tempo de pressão variável
                            }, 120);
                        }, 100);
                    }, 200);
                }
            }, 25); // 25ms entre cada passo = suave

        }, 1000);
    }

    // ═══════════════════════════════════════════════════════════
    // SISTEMA PRINCIPAL
    // ═══════════════════════════════════════════════════════════

    let attemptCount = 0;
    let buttonFound = false;
    let purchaseExecuted = false;

    // Detecta qual upsell é esta página
    const isUpsell2 = document.querySelector('div[data-mndpay-render="019bc01b-cdc6-73c6-9219-a04b8b2090c5"]');
    const isUpsell3 = document.querySelector('div[data-mndpay-render="019c2131-e728-737a-a2e4-af34fe6fec3c"]');

    if (!isUpsell2 && !isUpsell3) {
        console.log('[Stealth] Esta página não é um upsell auto-comprável. Script desativado.');
        return;
    }

    const currentUpsell = isUpsell2 ? 2 : 3;
    const baseDelay = currentUpsell === 2 ? CONFIG.baseDelayUpsell2 : CONFIG.baseDelayUpsell3;
    const finalDelay = getRandomDelay(baseDelay);

    console.log('═══════════════════════════════════════════════════════════');
    console.log('[Stealth] 🥷 SISTEMA ANTI-DETECÇÃO ATIVADO');
    console.log('[Stealth] Página:', 'UPSELL', currentUpsell);
    console.log('[Stealth] Delay configurado:', Math.floor(finalDelay / 1000), 'segundos');
    console.log('[Stealth] Simulações ativas:');
    console.log('  - Movimento do mouse:', CONFIG.mouseMovements.enabled ? 'SIM' : 'NÃO');
    console.log('  - Scroll natural:', CONFIG.scrollBehavior.enabled ? 'SIM' : 'NÃO');
    console.log('  - Tracking de vídeo:', CONFIG.videoTracking.enabled ? 'SIM' : 'NÃO');
    console.log('═══════════════════════════════════════════════════════════');

    // ═══════════════════════════════════════════════════════════
    // FASE 1: AGUARDAR DELAY PRINCIPAL
    // ═══════════════════════════════════════════════════════════

    setTimeout(() => {
        console.log('[Stealth] ⏰ Delay principal concluído. Iniciando sequência de compra...');

        // ═══════════════════════════════════════════════════════════
        // FASE 2: SIMULAR COMPORTAMENTO HUMANO
        // ═══════════════════════════════════════════════════════════

        simulateMouseMovement(null, () => {
            simulateScrolling(() => {

                // ═══════════════════════════════════════════════════════════
                // FASE 3: PROCURAR E CLICAR NO BOTÃO
                // ═══════════════════════════════════════════════════════════

                console.log('[Stealth] Procurando botão de aceitar...');

                const findButton = setInterval(() => {
                    attemptCount++;

                    if (buttonFound || purchaseExecuted) {
                        clearInterval(findButton);
                        return;
                    }

                    // Procura iframe
                    const iframe = document.querySelector('iframe[data-mndpay-iframe]');
                    if (!iframe) {
                        if (attemptCount % 10 === 0) {
                            console.log('[Stealth] Aguardando iframe... tentativa', attemptCount);
                        }
                        if (attemptCount >= CONFIG.maxAttempts) {
                            console.error('[Stealth] ❌ Timeout: iframe não encontrado');
                            clearInterval(findButton);
                        }
                        return;
                    }

                    // Acessa conteúdo do iframe
                    let iframeDoc;
                    try {
                        iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
                    } catch (e) {
                        return;
                    }

                    if (!iframeDoc || !iframeDoc.body) return;

                    // Procura botão
                    const selectors = [
                        '.btn-accept',
                        'button[data-action="accept"]',
                        '.upsell-btn.btn-accept',
                        'button.accept',
                        'a.btn-accept'
                    ];

                    let button = null;
                    for (const sel of selectors) {
                        button = iframeDoc.querySelector(sel);
                        if (button) break;
                    }

                    // Busca por texto se não encontrou
                    if (!button) {
                        const buttons = iframeDoc.querySelectorAll('button, a');
                        for (const btn of buttons) {
                            const text = btn.textContent.toLowerCase();
                            if (text.includes('accept') || text.includes('accélérer') ||
                                text.includes('éliminez') || text.includes('oui')) {
                                button = btn;
                                break;
                            }
                        }
                    }

                    if (button) {
                        buttonFound = true;
                        clearInterval(findButton);

                        console.log('[Stealth] ✅ Botão encontrado!');
                        console.log('[Stealth] Texto:', button.textContent.trim());

                        // Verifica vídeo (se habilitado)
                        if (CONFIG.videoTracking.enabled && !checkVideoProgress()) {
                            console.log('[Stealth] ⏳ Aguardando tempo mínimo de vídeo...');
                            const videoCheck = setInterval(() => {
                                if (checkVideoProgress()) {
                                    clearInterval(videoCheck);
                                    executeStealthClick(button, () => {
                                        purchaseExecuted = true;
                                    });
                                }
                            }, CONFIG.videoTracking.checkInterval);
                        } else {
                            // Executa clique imediatamente
                            executeStealthClick(button, () => {
                                purchaseExecuted = true;
                            });
                        }
                    } else if (attemptCount >= CONFIG.maxAttempts) {
                        console.error('[Stealth] ❌ Timeout: botão não encontrado');
                        clearInterval(findButton);
                    }

                }, CONFIG.checkInterval);
            });
        });

    }, finalDelay);

    // Monitor de redirecionamento (sucesso)
    window.addEventListener('beforeunload', () => {
        if (purchaseExecuted) {
            console.log('[Stealth] ✅ COMPRA PROCESSADA - Redirecionando...');
        }
    });

})();
