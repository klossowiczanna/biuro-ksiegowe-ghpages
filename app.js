// Globalne funkcje wywoływalne bezpośrednio z kodu HTML
window.openPrivacyModal = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    const modalPrivacy = document.getElementById('modal-privacy');
    if (modalPrivacy) {
        modalPrivacy.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    return false;
};

window.openTermsModal = function(e) {
    if (e && e.preventDefault) e.preventDefault();
    const modalTerms = document.getElementById('modal-terms');
    if (modalTerms) {
        modalTerms.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    return false;
};

window.closeLegalModal = function(modalOrId) {
    const modal = typeof modalOrId === 'string' ? document.getElementById(modalOrId) : modalOrId;
    if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }
};

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. PRZEŁĄCZNIK MOTYWU (DARK / LIGHT MODE)
       -------------------------------------------------------------------------- */
    const themeToggle = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;

    const savedTheme = localStorage.getItem('nova-theme') || 'dark';
    htmlEl.setAttribute('data-theme', savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlEl.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            htmlEl.setAttribute('data-theme', newTheme);
            localStorage.setItem('nova-theme', newTheme);
        });
    }

    /* --------------------------------------------------------------------------
       2. SCROLLING NAVBAR & MOBILE MENU
       -------------------------------------------------------------------------- */
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileClose = document.getElementById('mobile-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileOverlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    function toggleMobileMenu(open) {
        if (open) {
            mobileMenu.classList.add('open');
            mobileOverlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        } else {
            mobileMenu.classList.remove('open');
            mobileOverlay.classList.remove('open');
            document.body.style.overflow = '';
        }
    }

    if (mobileToggle) mobileToggle.addEventListener('click', () => toggleMobileMenu(true));
    if (mobileClose) mobileClose.addEventListener('click', () => toggleMobileMenu(false));
    if (mobileOverlay) mobileOverlay.addEventListener('click', () => toggleMobileMenu(false));

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => toggleMobileMenu(false));
    });

    /* --------------------------------------------------------------------------
       3. INTERAKTYWNY KALKULATOR CENOWY (LOGIKA PODATKOWA PL)
       -------------------------------------------------------------------------- */
    const entityRadios = document.querySelectorAll('input[name="entityType"]');
    const docsRange = document.getElementById('docs-range');
    const docsVal = document.getElementById('docs-val');
    const empRange = document.getElementById('emp-range');
    const empVal = document.getElementById('emp-val');
    const optVat = document.getElementById('opt-vat');
    const optKsef = document.getElementById('opt-ksef');
    const optExpress = document.getElementById('opt-express');
    const totalPriceEl = document.getElementById('total-price');
    const recommendedPlanEl = document.getElementById('recommended-plan');
    const btnCalcApply = document.getElementById('btn-calc-apply');

    function calculatePrice() {
        if (!docsRange || !empRange) return;

        let selectedEntity = 'ryczalt';
        entityRadios.forEach(radio => {
            if (radio.checked) selectedEntity = radio.value;
        });

        const docsCount = parseInt(docsRange.value, 10);
        const empCount = parseInt(empRange.value, 10);
        const isVat = optVat ? optVat.checked : false;
        const isExpress = optExpress ? optExpress.checked : false;

        // Baza cenowa zgodna z rynkiem biur rachunkowych w Polsce
        let basePrice = 199;
        let planName = 'Nova Smart Ryczałt';

        if (selectedEntity === 'ryczalt') {
            basePrice = 199;
            planName = docsCount > 30 ? 'Nova Business Ryczałt' : 'Nova Smart Ryczałt';
        } else if (selectedEntity === 'kpir') {
            basePrice = 299;
            planName = docsCount > 40 ? 'Nova Pro KPiR' : 'Nova Standard KPiR';
        } else if (selectedEntity === 'spolka') {
            basePrice = 699;
            planName = docsCount > 50 ? 'Nova Enterprise Spółka' : 'Nova Pełne Księgi Spółka';
        }

        // Dokoszt za wolumen dokumentów ponad limit podstawowy (15 dok.)
        let docsCost = 0;
        if (docsCount > 15) {
            const extraDocs = docsCount - 15;
            // Spółka z o.o. wymaga podwójnego księgowania dwustronnego (Księgi Handlowe)
            docsCost = extraDocs * (selectedEntity === 'spolka' ? 12 : 7);
        }

        // Obsługa kadrowo-płacowa (45 zł netto za osobę: lista płac, deklaracje ZUS, PPK)
        const empCost = empCount * 45;

        // Prowadzenie rejestrów VAT i deklaracji JPK_V7 (+50 zł netto)
        const vatCost = isVat ? 50 : 0;
        
        // Dedykowany priorytetowy księgowy (+100 zł netto)
        const expressCost = isExpress ? 100 : 0;

        const total = basePrice + docsCost + empCost + vatCost + expressCost;

        // Aktualizacja liczników w UI
        docsVal.textContent = `${docsCount} dok.`;
        empVal.textContent = `${empCount} os.`;
        recommendedPlanEl.textContent = planName;

        // Płynne odliczanie cyfr ceny
        animateValue(totalPriceEl, parseInt(totalPriceEl.textContent, 10) || 199, total, 250);
    }

    function animateValue(element, start, end, duration) {
        if (!element) return;
        if (start === end) return;
        const range = end - start;
        let current = start;
        const increment = end > start ? 1 : -1;
        const stepTime = Math.abs(Math.floor(duration / (range || 1)));
        
        const timer = setInterval(() => {
            current += increment * Math.ceil(Math.abs(range) / 10);
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                element.textContent = end;
                clearInterval(timer);
            } else {
                element.textContent = current;
            }
        }, Math.max(stepTime, 16));
    }

    entityRadios.forEach(radio => radio.addEventListener('change', calculatePrice));
    if (docsRange) docsRange.addEventListener('input', calculatePrice);
    if (empRange) empRange.addEventListener('input', calculatePrice);
    if (optVat) optVat.addEventListener('change', calculatePrice);
    if (optKsef) optKsef.addEventListener('change', calculatePrice);
    if (optExpress) optExpress.addEventListener('change', calculatePrice);

    if (btnCalcApply) {
        btnCalcApply.addEventListener('click', () => {
            const serviceSelect = document.getElementById('form-service');
            const messageInput = document.getElementById('form-message');
            
            if (serviceSelect && messageInput) {
                const selectedEntity = document.querySelector('input[name="entityType"]:checked').value;
                const docsCount = docsRange.value;
                const empCount = empRange.value;
                const price = totalPriceEl.textContent;

                if (selectedEntity === 'spolka') serviceSelect.value = 'spolka';
                else serviceSelect.value = 'jdg';

                messageInput.value = `Dzień dobry, proszę o kontakt w sprawie oferty wyliczonej z kalkulatora online:\n- Formuła opodatkowania: ${selectedEntity.toUpperCase()}\n- Liczba dokumentów księgowych: ${docsCount} szt./m-c\n- Obsługa pracowników (Kadry): ${empCount} os.\n- Wyliczona kwota szacunkowa: ${price} PLN netto/m-c.`;
            }

            const contactSection = document.getElementById('kontakt');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    /* --------------------------------------------------------------------------
       4. TEST GOTOWOŚCI KSEF 2026 (QUIZ & RAPORT PODATKOWY)
       -------------------------------------------------------------------------- */
    const quizSteps = document.querySelectorAll('.quiz-step');
    const quizResult = document.getElementById('quiz-result');
    const resultTitle = document.getElementById('result-title');
    const resultDesc = document.getElementById('result-desc');
    const resultBadgeBox = document.getElementById('result-badge-box');
    const resultIcon = document.getElementById('result-icon');
    const btnQuizReset = document.getElementById('btn-quiz-reset');

    let currentQuizStep = 1;
    let quizPointsTotal = 0;

    const quizOptions = document.querySelectorAll('.quiz-opt');
    quizOptions.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const points = parseInt(e.target.getAttribute('data-points'), 10) || 0;
            quizPointsTotal += points;

            const currentStepEl = document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`);
            if (currentStepEl) currentStepEl.classList.remove('active');

            currentQuizStep++;

            const nextStepEl = document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`);
            if (nextStepEl) {
                nextStepEl.classList.add('active');
            } else {
                showQuizResult();
            }
        });
    });

    function showQuizResult() {
        if (!quizResult) return;

        quizResult.style.display = 'block';
        quizResult.classList.add('fadeIn');

        const percentage = Math.round((quizPointsTotal / 12) * 100);

        if (percentage >= 80) {
            resultTitle.textContent = `Wysoki Poziom Gotowości KSeF (${percentage}%)`;
            resultDesc.textContent = 'Twoja firma ma ustrukturyzowany obieg cyfrowy. Wymagane jest jedynie skonfigurowanie klucza API z Krajowym Systemem e-Faktur i nadanie uprawnień w Urzędzie Skarbowym.';
            resultIcon.innerHTML = '<i data-lucide="check-circle-2" style="color: #10B981;"></i>';
            resultBadgeBox.innerHTML = '<span class="badge badge-accent">Stan: Bezpieczny (KSeF Ready)</span>';
        } else if (percentage >= 50) {
            resultTitle.textContent = `Wymagane Dostosowanie Procesów (${percentage}%)`;
            resultDesc.textContent = 'Twoja firma wystawia już faktury w chmurze, ale obieg faktur kosztowych i autoryzacja w US wymagają jeszcze wdrożenia procedur i klucza KSeF.';
            resultIcon.innerHTML = '<i data-lucide="alert-triangle" style="color: #F4C430;"></i>';
            resultBadgeBox.innerHTML = '<span class="badge" style="background: rgba(244,196,48,0.2); color: #F4C430;">Wymagane Działania Przygotowawcze</span>';
        } else {
            resultTitle.textContent = `Ryzyko Braku Zgodności z KSeF (${percentage}%)`;
            resultDesc.textContent = 'Uwaga! Przekazywanie dokumentów papierowych oraz braki oprogramowania ustrukturyzowanego uniemożliwią fakturowanie B2B w 2026 r. Zalecamy pilny audyt.';
            resultIcon.innerHTML = '<i data-lucide="x-circle" style="color: #F43F5E;"></i>';
            resultBadgeBox.innerHTML = '<span class="badge badge-warning">Rekomendowany Pilny Audyt Zgodności</span>';
        }

        lucide.createIcons();
    }

    if (btnQuizReset) {
        btnQuizReset.addEventListener('click', () => {
            quizPointsTotal = 0;
            currentQuizStep = 1;

            if (quizResult) quizResult.style.display = 'none';

            quizSteps.forEach(step => step.classList.remove('active'));
            const firstStep = document.querySelector('.quiz-step[data-step="1"]');
            if (firstStep) firstStep.classList.add('active');
        });
    }

    /* --------------------------------------------------------------------------
       5. TERMINARZ PODATKOWY (DOKŁADNE ALGORYTMY TERMINÓW MF & ZUS)
       -------------------------------------------------------------------------- */
    function updateTaxCountdowns() {
        const countdowns = document.querySelectorAll('.countdown');
        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth();
        const currentDate = now.getDate();

        countdowns.forEach(box => {
            const deadlineDay = parseInt(box.getAttribute('data-deadline-day'), 10);
            let targetDate = new Date(currentYear, currentMonth, deadlineDay);

            if (currentDate > deadlineDay) {
                targetDate = new Date(currentYear, currentMonth + 1, deadlineDay);
            }

            const diffTime = targetDate - now;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            const daysLeftEl = box.querySelector('.days-left');
            if (daysLeftEl) {
                if (diffDays === 0) {
                    daysLeftEl.textContent = 'Dzisiaj termin!';
                    daysLeftEl.style.color = '#F43F5E';
                } else if (diffDays === 1) {
                    daysLeftEl.textContent = 'Jutro termin!';
                    daysLeftEl.style.color = '#F4C430';
                } else {
                    daysLeftEl.textContent = `${diffDays} dni`;
                    daysLeftEl.style.color = '';
                }
            }
        });
    }

    updateTaxCountdowns();

    /* --------------------------------------------------------------------------
       6. FAQ ACCORDION
       -------------------------------------------------------------------------- */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        if (trigger) {
            trigger.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                faqItems.forEach(el => el.classList.remove('active'));

                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });

    /* --------------------------------------------------------------------------
       7. OBSŁUGA FORMULARZA KONTAKTOWEGO & POLSKIE KOMUNIKATY WALIDACJI
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    if (contactForm) {
        const formInputs = contactForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('invalid', () => {
                if (input.validity.valueMissing) {
                    input.setCustomValidity('Proszę wypełnić to pole.');
                } else if (input.validity.typeMismatch && input.type === 'email') {
                    input.setCustomValidity('Proszę podać poprawny adres e-mail (np. jan@firma.pl).');
                }
            });
            input.addEventListener('input', () => {
                input.setCustomValidity('');
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (modalBackdrop) {
                modalBackdrop.classList.add('open');
            }

            contactForm.reset();
        });
    }

    if (modalCloseBtn && modalBackdrop) {
        modalCloseBtn.addEventListener('click', () => {
            modalBackdrop.classList.remove('open');
        });

        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) {
                modalBackdrop.classList.remove('open');
            }
        });
    }

    /* --------------------------------------------------------------------------
       8. OBSŁUGA OKIEN MODALNYCH PRAWNYCH (RODO / REGULAMIN)
       -------------------------------------------------------------------------- */
    window.closeLegalModal = function(modalOrId) {
        const modal = typeof modalOrId === 'string' ? document.getElementById(modalOrId) : modalOrId;
        if (modal) {
            modal.classList.remove('open');
            document.body.style.overflow = '';
        }
    };

    window.openPrivacyModal = function(e) {
        if (e && e.preventDefault) e.preventDefault();
        const modalPrivacy = document.getElementById('modal-privacy');
        if (modalPrivacy) {
            modalPrivacy.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    };

    window.openTermsModal = function(e) {
        if (e && e.preventDefault) e.preventDefault();
        const modalTerms = document.getElementById('modal-terms');
        if (modalTerms) {
            modalTerms.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    };

    const modalPrivacy = document.getElementById('modal-privacy');
    const modalTerms = document.getElementById('modal-terms');

    // Globalna obsługa kliknięć w odnośniki prawne na całej stronie
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a');
        if (!link) return;

        const href = link.getAttribute('href');
        if (href && (href === '#polityka-prywatnosci' || href.endsWith('#polityka-prywatnosci'))) {
            e.preventDefault();
            window.openPrivacyModal(e);
        } else if (href && (href === '#regulamin' || href.endsWith('#regulamin'))) {
            e.preventDefault();
            window.openTermsModal(e);
        }
    });

    // Zamknięcie przy kliknięciu w tło (overlay)
    if (modalPrivacy) {
        modalPrivacy.addEventListener('click', (e) => {
            if (e.target === modalPrivacy) window.closeLegalModal(modalPrivacy);
        });
    }

    if (modalTerms) {
        modalTerms.addEventListener('click', (e) => {
            if (e.target === modalTerms) window.closeLegalModal(modalTerms);
        });
    }

    /* --------------------------------------------------------------------------
       8. ANIMACJA STATYSTYK LICZBOWYCH PRZY SCROLLOWANIU
       -------------------------------------------------------------------------- */
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;

    window.addEventListener('scroll', () => {
        if (animatedStats) return;

        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;

        const rect = statsSection.getBoundingClientRect();
        if (rect.top <= window.innerHeight - 100) {
            animatedStats = true;
            statNumbers.forEach(stat => {
                const targetValStr = stat.getAttribute('data-val');
                const targetSuffix = stat.getAttribute('data-suffix') || '';
                const target = parseFloat(targetValStr);

                if (isNaN(target)) return;

                let current = 0;
                const increment = target / 30;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = `${targetValStr}${targetSuffix}`;
                        clearInterval(timer);
                    } else {
                        stat.textContent = `${current.toFixed(target % 1 === 0 ? 0 : 1)}${targetSuffix}`;
                    }
                }, 40);
            });
        }
    });

    // Inicjalizacja wyliczeń
    calculatePrice();
});
