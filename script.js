/**
 * Production Client Engine Architecture Script File
 * Core Functionality: Interactive UX Canvas, Elements Visibility Sensors, Typing Controllers.
 */

document.addEventListener('DOMContentLoaded', () => {
    initCursor();
    initParticleBackground();
    initTypingEngine();
    initScrollIntersectionEngine();
});

/* ==========================================================================
   1. Advanced Micro-Cursor Fluid Inertial Following System
   ========================================================================== */
function initCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const dot = document.querySelector('.custom-cursor-dot');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
        
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
    });

    // Expand cursor bounding box during anchor item traversal stages
    const targetInteractiveElements = document.querySelectorAll('a, .card-glass, .btn-primary, .btn-secondary');
    targetInteractiveElements.forEach(item => {
        item.addEventListener('mouseenter', () => {
            cursor.style.width = '45px';
            cursor.style.height = '45px';
            cursor.style.backgroundColor = 'rgba(6, 182, 212, 0.1)';
        });
        item.addEventListener('mouseleave', () => {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursor.style.backgroundColor = 'transparent';
        });
    });
}

/* ==========================================================================
   2. Canvas Ambient Particle Cluster Fluid Physics System
   ========================================================================== */
function initParticleBackground() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    
    let particlesArray = [];
    const numberOfParticles = 45;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
            this.color = Math.random() > 0.5 ? 'rgba(99, 102, 241, 0.15)' : 'rgba(6, 182, 212, 0.15)';
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
            if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particlesArray.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

/* ==========================================================================
   3. Recruiter Headline Context Matrix Typist Engine
   ========================================================================== */
function initTypingEngine() {
    const targetElement = document.querySelector('.typing-text');
    const rotationStringsArray = [
        "Full Stack Architectures",
        "Performant Production APIs",
        "Machine Learning Paradigms",
        "Optimized Algorithmic Solutions"
    ];
    
    let currentStringIndex = 0;
    let characterPointerIndex = 0;
    let isDeletingSequence = false;
    let intentionalHoldDelay = 2000;

    function processTypingTick() {
        const fullTargetString = rotationStringsArray[currentStringIndex];
        
        if (isDeletingSequence) {
            targetElement.textContent = fullTargetString.substring(0, characterPointerIndex - 1);
            characterPointerIndex--;
        } else {
            targetElement.textContent = fullTargetString.substring(0, characterPointerIndex + 1);
            characterPointerIndex++;
        }

        let standardExecutionDynamicVelocity = isDeletingSequence ? 40 : 80;

        if (!isDeletingSequence && characterPointerIndex === fullTargetString.length) {
            standardExecutionDynamicVelocity = intentionalHoldDelay;
            isDeletingSequence = true;
        } else if (isDeletingSequence && characterPointerIndex === 0) {
            isDeletingSequence = false;
            currentStringIndex = (currentStringIndex + 1) % rotationStringsArray.length;
            standardExecutionDynamicVelocity = 400;
        }

        setTimeout(processTypingTick, standardExecutionDynamicVelocity);
    }
    
    if (targetElement) setTimeout(processTypingTick, 500);
}

/* ==========================================================================
   4. Visibility Monitor, Fluid Metrics Ticker, Layout Sensor Engine
   ========================================================================== */
function initScrollIntersectionEngine() {
    const visualRevealTargetNodes = document.querySelectorAll('.reveal');
    
    const configurationObserverContextOptions = {
        root: null,
        threshold: 0.12,
        rootMargin: "0px"
    };

    const intersectionObserverInstance = new IntersectionObserver((observedEntriesArray, currentObserverContext) => {
        observedEntriesArray.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Execute counter ticking logic if target contains key counter metrics elements
                if (entry.target.id === 'profiles') {
                    triggerIncrementalMetricsCounters();
                }
                currentObserverContext.unobserve(entry.target);
            }
        });
    }, configurationObserverContextOptions);

    visualRevealTargetNodes.forEach(node => {
        intersectionObserverInstance.observe(node);
    });
}

function triggerIncrementalMetricsCounters() {
    const numericalCounterTargetFields = document.querySelectorAll('.counter-val');
    
    numericalCounterTargetFields.forEach(counterItem => {
        const parsedTargetLimitValue = parseInt(counterItem.getAttribute('data-target'), 10);
        let currentIterativeValue = 0;
        const uniformTickDurationWindow = Math.floor(1500 / parsedTargetLimitValue);

        const calculationTickingHandle = setInterval(() => {
            currentIterativeValue++;
            counterItem.textContent = currentIterativeValue;
            
            if (currentIterativeValue >= parsedTargetLimitValue) {
                counterItem.textContent = parsedTargetLimitValue;
                clearInterval(calculationTickingHandle);
            }
        }, uniformTickDurationWindow);
    });
}