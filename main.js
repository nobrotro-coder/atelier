// Molecular Atelier - Main JavaScript
class MolecularAtelier {
    constructor() {
        this.selectedIngredients = [];
        this.quizAnswers = {};
        this.currentQuestion = 1;
        this.maturationDays = 0;
        this.maxMaturationDays = 30;
        this.formula = '';
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.initializeThermoChart();
        this.startMaturationTimer();
        this.updateCurrentDate();
        this.setupScrollAnimations();
        this.initializeMolecularBackground();
    }
    
    setupEventListeners() {
        // Ingredient selection
        document.querySelectorAll('.ingredient-card').forEach(card => {
            card.addEventListener('click', (e) => this.selectIngredient(e));
        });
        
        // Quiz interactions
        document.querySelectorAll('.quiz-card').forEach(card => {
            card.addEventListener('click', (e) => this.selectQuizAnswer(e));
        });
        
        // Apply formula button
        const applyBtn = document.getElementById('apply-formula');
        if (applyBtn) {
            applyBtn.addEventListener('click', () => this.applyFormula());
        }
        
        // Navigation hover effects
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('mouseenter', (e) => {
                anime({
                    targets: e.target,
                    scale: 1.05,
                    duration: 200,
                    easing: 'easeOutQuad'
                });
            });
            
            link.addEventListener('mouseleave', (e) => {
                anime({
                    targets: e.target,
                    scale: 1,
                    duration: 200,
                    easing: 'easeOutQuad'
                });
            });
        });
    }
    
    selectIngredient(event) {
        const card = event.currentTarget;
        const ingredient = card.dataset.ingredient;
        const formula = card.dataset.formula;
        
        // Toggle selection
        if (card.classList.contains('selected')) {
            card.classList.remove('selected');
            this.selectedIngredients = this.selectedIngredients.filter(ing => ing.name !== ingredient);
        } else {
            card.classList.add('selected');
            this.selectedIngredients.push({
                name: ingredient,
                formula: formula,
                element: card
            });
            
            // Animate drop
            this.animateDrop(ingredient);
        }
        
        // Update formula display
        this.updateFormulaDisplay();
        
        // Update thermodynamic chart
        this.updateThermoChart();
        
        // Animate card selection
        anime({
            targets: card,
            scale: [1, 1.05, 1],
            duration: 300,
            easing: 'easeOutElastic(1, .6)'
        });
    }
    
    animateDrop(ingredient) {
        const dropArea = document.getElementById('drop-area');
        const drop = document.createElement('div');
        
        // Get color based on ingredient
        const colors = {
            patchouli: '#8B4513',
            limonene: '#FFD700',
            vanillin: '#F5DEB3',
            coumarin: '#DAA520',
            linalool: '#E6E6FA',
            ambroxan: '#B8860B'
        };
        
        drop.className = 'drop-animation';
        drop.style.cssText = `
            position: absolute;
            width: 8px;
            height: 12px;
            background: ${colors[ingredient] || '#00d4ff'};
            border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
            left: 50%;
            transform: translateX(-50%);
            top: 0;
            opacity: 0;
        `;
        
        dropArea.appendChild(drop);
        
        // Animate drop
        anime({
            targets: drop,
            translateY: 200,
            opacity: [0, 1, 0],
            scale: [0, 1, 0.8],
            duration: 1500,
            easing: 'easeInQuad',
            complete: () => {
                drop.remove();
                this.updateFlaskLiquid();
                this.createBubbles();
            }
        });
    }
    
    updateFlaskLiquid() {
        const liquid = document.getElementById('liquid');
        const fillPercentage = Math.min((this.selectedIngredients.length / 6) * 80, 80);
        
        anime({
            targets: liquid,
            height: `${fillPercentage}%`,
            duration: 2000,
            easing: 'easeOutElastic(1, .6)'
        });
    }
    
    createBubbles() {
        const bubbleContainer = document.getElementById('bubbles-container');
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const bubble = document.createElement('div');
                bubble.className = 'bubble';
                bubble.style.cssText = `
                    position: absolute;
                    width: ${Math.random() * 6 + 4}px;
                    height: ${Math.random() * 6 + 4}px;
                    background: rgba(0, 212, 255, 0.6);
                    border-radius: 50%;
                    left: ${Math.random() * 60 + 20}%;
                    bottom: 20%;
                    opacity: 0;
                `;
                
                bubbleContainer.appendChild(bubble);
                
                anime({
                    targets: bubble,
                    translateY: -100,
                    opacity: [0, 0.6, 0],
                    scale: [0, 1, 0],
                    duration: 3000,
                    easing: 'easeOutQuad',
                    complete: () => bubble.remove()
                });
            }, i * 200);
        }
    }
    
    updateFormulaDisplay() {
        const formulaDisplay = document.getElementById('formula-display');
        
        if (this.selectedIngredients.length === 0) {
            formulaDisplay.textContent = 'Select ingredients to begin formulation';
            return;
        }
        
        const formulas = this.selectedIngredients.map(ing => ing.formula);
        const reaction = formulas.join(' + ') + ' → Molecular Fragrance';
        
        // Animate formula update
        anime({
            targets: formulaDisplay,
            opacity: [1, 0],
            duration: 200,
            complete: () => {
                formulaDisplay.textContent = reaction;
                anime({
                    targets: formulaDisplay,
                    opacity: [0, 1],
                    duration: 200
                });
            }
        });
    }
    
    initializeThermoChart() {
        const chartContainer = document.getElementById('thermo-chart');
        const chart = echarts.init(chartContainer);
        
        const option = {
            backgroundColor: 'transparent',
            grid: {
                left: '10%',
                right: '10%',
                top: '10%',
                bottom: '20%'
            },
            xAxis: {
                type: 'category',
                data: ['0°C', '25°C', '50°C', '75°C', '100°C'],
                axisLine: { lineStyle: { color: '#c0c0c0' } },
                axisLabel: { color: '#c0c0c0', fontSize: 10 }
            },
            yAxis: {
                type: 'value',
                name: 'Volatility',
                nameTextStyle: { color: '#c0c0c0', fontSize: 10 },
                axisLine: { lineStyle: { color: '#c0c0c0' } },
                axisLabel: { color: '#c0c0c0', fontSize: 10 },
                splitLine: { lineStyle: { color: 'rgba(192, 192, 192, 0.1)' } }
            },
            series: [{
                data: [20, 35, 50, 65, 80],
                type: 'line',
                smooth: true,
                lineStyle: {
                    color: '#00d4ff',
                    width: 3,
                    shadowColor: 'rgba(0, 212, 255, 0.5)',
                    shadowBlur: 10
                },
                itemStyle: {
                    color: '#d4af37',
                    borderColor: '#00d4ff',
                    borderWidth: 2
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(0, 212, 255, 0.3)' },
                            { offset: 1, color: 'rgba(0, 212, 255, 0.05)' }
                        ]
                    }
                }
            }]
        };
        
        chart.setOption(option);
        this.thermoChart = chart;
        
        // Animate chart on load
        setTimeout(() => {
            chart.setOption(option, true);
        }, 500);
    }
    
    updateThermoChart() {
        if (!this.thermoChart) return;
        
        const baseData = [20, 35, 50, 65, 80];
        const volatility = this.selectedIngredients.length * 8;
        const newData = baseData.map(val => Math.min(val + volatility, 100));
        
        this.thermoChart.setOption({
            series: [{
                data: newData
            }]
        });
    }
    
    selectQuizAnswer(event) {
        const card = event.currentTarget;
        const question = card.closest('.quiz-question');
        const questionNum = question.dataset.question;
        const answer = card.dataset.answer;
        
        // Store answer
        this.quizAnswers[questionNum] = answer;
        
        // Visual feedback
        question.querySelectorAll('.quiz-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        
        // Animate selection
        anime({
            targets: card,
            scale: [1, 1.1, 1],
            duration: 300,
            easing: 'easeOutElastic(1, .6)'
        });
        
        // Progress to next question after delay
        setTimeout(() => {
            this.nextQuestion();
        }, 800);
    }
    
    nextQuestion() {
        const currentQ = document.querySelector(`[data-question=\"${this.currentQuestion}\"]`);
        
        if (this.currentQuestion < 3) {
            // Hide current question
            anime({
                targets: currentQ,
                opacity: [1, 0],
                translateX: [-50, 0],
                duration: 300,
                complete: () => {
                    currentQ.classList.add('hidden');
                    this.currentQuestion++;
                    
                    // Show next question
                    const nextQ = document.querySelector(`[data-question=\"${this.currentQuestion}\"]`);
                    nextQ.classList.remove('hidden');
                    
                    anime({
                        targets: nextQ,
                        opacity: [0, 1],
                        translateX: [50, 0],
                        duration: 300
                    });
                    
                    this.updateQuizProgress();
                }
            });
        } else {
            // Show results
            this.showQuizResults();
        }
    }
    
    updateQuizProgress() {
        const progress = (this.currentQuestion / 3) * 100;
        const progressBar = document.getElementById('progress-bar');
        const currentQuestionSpan = document.getElementById('current-question');
        const progressText = document.getElementById('quiz-progress');
        
        anime({
            targets: progressBar,
            width: `${progress}%`,
            duration: 500,
            easing: 'easeOutQuad'
        });
        
        currentQuestionSpan.textContent = this.currentQuestion;
        progressText.textContent = `${Math.round(progress)}%`;
    }
    
    showQuizResults() {
        const currentQ = document.querySelector(`[data-question=\"${this.currentQuestion}\"]`);
        const results = document.getElementById('quiz-results');
        
        // Hide current question
        anime({
            targets: currentQ,
            opacity: [1, 0],
            translateX: [-50, 0],
            duration: 300,
            complete: () => {
                currentQ.classList.add('hidden');
                
                // Generate formula based on answers
                this.generateFormula();
                
                // Show results
                results.classList.remove('hidden');
                anime({
                    targets: results,
                    opacity: [0, 1],
                    translateY: [20, 0],
                    duration: 500
                });
                
                this.updateQuizProgress();
            }
        });
    }
    
    generateFormula() {
        const vibe = this.quizAnswers['1'];
        const intensity = this.quizAnswers['2'];
        const element = this.quizAnswers['3'];
        
        const formulas = {
            'dawn-subtle-floral': 'Formula 1A: Dawn-Subtle-Floral',
            'dawn-subtle-mineral': 'Formula 2B: Dawn-Subtle-Mineral',
            'dawn-power-floral': 'Formula 3C: Dawn-Power-Floral',
            'dawn-power-mineral': 'Formula 4D: Dawn-Power-Mineral',
            'dusk-subtle-floral': 'Formula 5E: Dusk-Subtle-Floral',
            'dusk-subtle-mineral': 'Formula 6F: Dusk-Subtle-Mineral',
            'dusk-power-floral': 'Formula 7G: Dusk-Power-Floral',
            'dusk-power-mineral': 'Formula 8H: Dusk-Power-Mineral'
        };
        
        const descriptions = {
            'dawn-subtle-floral': 'A delicate composition with citrus top notes and soft floral heart. Perfect for morning freshness.',
            'dawn-subtle-mineral': 'Crisp and clean with mineral accords and subtle amber warmth. Ideal for professional settings.',
            'dawn-power-floral': 'Vibrant floral bouquet with strong projection. A statement of confidence and elegance.',
            'dawn-power-mineral': 'Bold mineral composition with lasting power. Commands attention and respect.',
            'dusk-subtle-floral': 'Intimate floral embrace with evening sophistication. Sensual yet refined.',
            'dusk-subtle-mineral': 'Mysterious mineral depths with subtle warmth. Perfect for intimate evenings.',
            'dusk-power-floral': 'Opulent floral symphony with dramatic presence. Captivating and memorable.',
            'dusk-power-mineral': 'Intense mineral composition with primal strength. Unforgettable and commanding.'
        };
        
        const key = `${vibe}-${intensity}-${element}`;
        this.formula = formulas[key] || 'Formula X: Custom Blend';
        
        document.getElementById('formula-result').textContent = this.formula;
        document.getElementById('formula-description').textContent = descriptions[key] || 'A unique molecular composition tailored to your preferences.';
    }
    
    applyFormula() {
        // Animate formula application
        const flask = document.querySelector('.flask-3d');
        
        anime({
            targets: flask,
            rotateY: [0, 360],
            duration: 2000,
            easing: 'easeInOutQuad'
        });
        
        // Update maturation progress
        this.maturationDays = Math.floor(Math.random() * 10) + 5;
        this.updateMaturationProgress();
        
        // Show success message
        this.showNotification('Formula applied! Maturation in progress...', 'success');
        
        // Add suggested ingredients based on formula
        this.addSuggestedIngredients();
    }
    
    addSuggestedIngredients() {
        const vibe = this.quizAnswers['1'];
        const intensity = this.quizAnswers['2'];
        const element = this.quizAnswers['3'];
        
        const suggestions = {
            'dawn-subtle-floral': ['limonene', 'linalool'],
            'dawn-subtle-mineral': ['limonene', 'ambroxan'],
            'dawn-power-floral': ['limonene', 'linalool', 'coumarin'],
            'dawn-power-mineral': ['limonene', 'ambroxan', 'patchouli'],
            'dusk-subtle-floral': ['vanillin', 'linalool'],
            'dusk-subtle-mineral': ['vanillin', 'ambroxan'],
            'dusk-power-floral': ['vanillin', 'linalool', 'coumarin'],
            'dusk-power-mineral': ['vanillin', 'ambroxan', 'patchouli']
        };
        
        const key = `${vibe}-${intensity}-${element}`;
        const ingredients = suggestions[key] || [];
        
        ingredients.forEach((ingredient, index) => {
            setTimeout(() => {
                const card = document.querySelector(`[data-ingredient=\"${ingredient}\"]`);
                if (card && !card.classList.contains('selected')) {
                    card.click();
                }
            }, index * 500);
        });
    }
    
    startMaturationTimer() {
        setInterval(() => {
            if (this.maturationDays < this.maxMaturationDays) {
                this.maturationDays += 0.1;
                this.updateMaturationProgress();
            }
        }, 2000);
    }
    
    updateMaturationProgress() {
        const progress = (this.maturationDays / this.maxMaturationDays) * 100;
        const progressBar = document.querySelector('.progress-molecular');
        const timer = document.getElementById('maturation-timer');
        
        if (progressBar) {
            anime({
                targets: progressBar,
                width: `${Math.min(progress, 100)}%`,
                duration: 1000,
                easing: 'easeOutQuad'
            });
        }
        
        if (timer) {
            timer.textContent = Math.floor(this.maturationDays);
        }
    }
    
    updateCurrentDate() {
        const dateElement = document.getElementById('current-date');
        if (dateElement) {
            const now = new Date();
            dateElement.textContent = now.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        }
    }
    
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    anime({
                        targets: entry.target,
                        opacity: [0, 1],
                        translateY: [20, 0],
                        duration: 600,
                        easing: 'easeOutQuad'
                    });
                }
            });
        }, observerOptions);
        
        // Observe elements for scroll animations
        document.querySelectorAll('.glassmorphism').forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }
    
    initializeMolecularBackground() {
        // Create animated molecular background
        const canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.zIndex = '-1';
        canvas.style.opacity = '0.1';
        
        document.body.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        let animationId;
        
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        const molecules = [];
        const moleculeCount = 20;
        
        // Create molecules
        for (let i = 0; i < moleculeCount; i++) {
            molecules.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 3 + 2,
                connections: []
            });
        }
        
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Update and draw molecules
            molecules.forEach((molecule, i) => {
                // Update position
                molecule.x += molecule.vx;
                molecule.y += molecule.vy;
                
                // Bounce off edges
                if (molecule.x <= 0 || molecule.x >= canvas.width) molecule.vx *= -1;
                if (molecule.y <= 0 || molecule.y >= canvas.height) molecule.vy *= -1;
                
                // Draw molecule
                ctx.beginPath();
                ctx.arc(molecule.x, molecule.y, molecule.size, 0, Math.PI * 2);
                ctx.fillStyle = '#00d4ff';
                ctx.fill();
                
                // Draw connections
                molecules.forEach((other, j) => {
                    if (i !== j) {
                        const dx = molecule.x - other.x;
                        const dy = molecule.y - other.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);
                        
                        if (distance < 100) {
                            ctx.beginPath();
                            ctx.moveTo(molecule.x, molecule.y);
                            ctx.lineTo(other.x, other.y);
                            ctx.strokeStyle = `rgba(212, 175, 55, ${1 - distance / 100})`;
                            ctx.lineWidth = 1;
                            ctx.stroke();
                        }
                    }
                });
            });
            
            animationId = requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-24 right-6 glassmorphism rounded-lg p-4 z-50 ${type === 'success' ? 'molecular-glow' : 'gold-glow'}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        anime({
            targets: notification,
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 500,
            easing: 'easeOutQuad',
            complete: () => {
                setTimeout(() => {
                    anime({
                        targets: notification,
                        translateX: [0, 300],
                        opacity: [1, 0],
                        duration: 500,
                        easing: 'easeInQuad',
                        complete: () => notification.remove()
                    });
                }, 3000);
            }
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MolecularAtelier();
});

// Handle window resize for responsive charts
window.addEventListener('resize', () => {
    if (window.atelier && window.atelier.thermoChart) {
        window.atelier.thermoChart.resize();
    }
});

// Export for global access
window.atelier = null;
document.addEventListener('DOMContentLoaded', () => {
    window.atelier = new MolecularAtelier();
});