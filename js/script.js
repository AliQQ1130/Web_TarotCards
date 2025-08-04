class MysticalCards {
    constructor() {
        this.cardsContainer = document.getElementById("cards-container");
        this.messageContainer = document.getElementById("message-container");
        this.messageTitle = document.getElementById("message-title");
        this.messageText = document.getElementById("message-text");
        this.reshuffleBtn = document.getElementById("reshuffle-btn");
        this.canvas = document.getElementById("particle-canvas");
        this.ctx = this.canvas.getContext("2d");

        this.cards = [
            {
                symbol: "🚄",
                title: "The Journey",
                description: "Adventures and new acquaintances",
                fortune:
                    "Sooner or later, new unexpected events will come. Stay wise and trust the people around you.",
                image: "img/himeko.jpg"
            },
            {
                symbol: "👑",
                title: "The Leader",
                description: "Principles and ambitions",
                fortune:
                    "It's time to take responsibility for that matters deeply to you. Your determination will anchor you through trials — especially when hope feels distant.",
                image: "img/bronya.jpg"
            },
            {
                symbol: "♥️",
                title: "The Beauty",
                description: "Faith and justice",
                fortune:
                    "Soon a sign of genuine beauty will appear in your life, which will restore faith in yourself and your ambitions. Embrace it and let it rekindle your spirit.",
                image: "img/argenti.jpg"
            },
            {
                symbol: "🐉",
                title: "The Hermit",
                description: "Past and redemtion",
                fortune:
                    "Face your past, learn from it, and leave it behind. A new stage in your life begin, which will allow you to move forward.",
                image: "img/dan-hang.jpg"
            },
            {
                symbol: "🔮",
                title: "The Shadow",
                description: "Unknown and the Hidden",
                fortune:
                    "The longer you stand aside and watch from the sidelines, the more you become a shadow. Leave your comfort zone and try yourself as a participant.",
                image: "img/black-swan.jpg"
            },
            {
                symbol: "❄️",
                title: "The Tragedy",
                description: "Lost identity",
                fortune:
                    "A deep, dark abyss, full of sorrow and pain. What was forgotten will resurface, giving you a chance to regain your authority and honor.",
                image: "img/jingliu.jpg"
            },
            {
                symbol: "💫",
                title: "The Illusion",
                description: "Revelation and reality",
                fortune:
                    "A truth long hidden is ready to emerge. All illusions will soon be dispelled and reality will appear as it is.",
                image: "img/kafka.jpg"
            },
            {
                symbol: "💊",
                title: "The Healer",
                description: "Healing mission",
                fortune:
                    "An aura full of calm and balance will heal those around you, if you just show more determination in your actions.",
                image: "img/luocha.jpg"
            },
            {
                symbol: "📸",
                title: "The Memory",
                description: "Rebith and blank canvas",
                fortune:
                    "Who you were no longer restricts who you can become. With each step you take, you softly carve your identity. Lean into the present and shape the story you wish to emerge.",
                image: "img/march-7.jpg"
            },
            {
                symbol: "🎓",
                title: "The Truth",
                description: "Intellectual and challenge",
                fortune:
                    "Get ready for a disagreement. Honesty might hurt, but it will help others understand the truth. Trust your knowledge to heal even while it cuts.",
                image: "img/ratio.jpg"
            },
            {
                symbol: "🌸",
                title: "The Creator",
                description: "Creativity and curiosity",
                fortune:
                    "Your work has stirred something deep inside you. You have great power, but remember to put your heart into what you do. Focus on meaning, not just mastery.",
                image: "img/ruan-mei.jpg"
            },
            {
                symbol: "🎭",
                title: "The Jester",
                description: "Chaos and elation",
                fortune:
                    "Life will feel like a performance, with many roles to play. Enjoy the show but remember, it's easy to forget who you really are.",
                image: "img/sparkle.jpg"
            },
            {
                symbol: "🏆",
                title: "The Progress",
                description: "Diligence and efficiency",
                fortune:
                    "The path ahead promises career advancement and professional fulfillment. But remember to nurture your emotional side and prioritize your personal relationships.",
                image: "img/topaz.jpg"
            },
            {
                symbol: "⚔️",
                title: "The General",
                description: "Quiet strength and strategy",
                fortune:
                    "Strength and planning bring success, but silence can cost you trust and opportunity",
                image: "img/ying-yuan.jpg"
            }
        ];

        this.particles = [];
        this.particleColors = ["#9969ff", "#ff69a1", "#69b4ff", "#ff9f69"];
        this.selectedCard = null;
        this.isRevealed = false;
        this.init();
    }

    init() {
        this.createCards();
        this.setupCanvas();
        this.reshuffleBtn.addEventListener("click", this.reshuffleCards.bind(this));
        this.animateParticles();
    }

    createCards() {
        this.cardsContainer.innerHTML = "";
        const shuffledCards = [...this.cards].sort(() => Math.random() - 0.5);

        shuffledCards.forEach((card, index) => {
            const cardElement = document.createElement("div");
            cardElement.className = "card";
            cardElement.innerHTML = `
                <div class="card-face card-back"></div>
                <div class="card-face card-front">
                    <div class="card-symbol">${card.symbol}</div>
                    <div class="card-title">${card.title}</div>
                    <div class="card-desc">${card.description}</div>
                </div>
            `;

            cardElement.addEventListener("click", () =>
                this.selectCard(cardElement, card)
            );

            const randomRotation = Math.random() * 6 - 3;
            cardElement.style.transform = `rotateZ(${randomRotation}deg)`;

            cardElement.style.animationDelay = `${index * 0.1}s`;

            this.cardsContainer.appendChild(cardElement);
        });
    }

    selectCard(cardElement, cardData) {
        if (this.isRevealed) return;

        this.createMagicalEffect(cardElement);
        cardElement.classList.add("flipped");
        this.selectedCard = { element: cardElement, data: cardData };

        const allCards = this.cardsContainer.querySelectorAll(".card");
        allCards.forEach((card) => {
            if (card !== cardElement) {
                card.style.opacity = "0.3";
                card.style.transform = "scale(0.95)";
                card.style.filter = "grayscale(0.7)";
                card.style.pointerEvents = "none";
            }
        });

        setTimeout(() => {
            this.revealFortune(cardData);
        }, 1000);
    }

    revealFortune(cardData) {
        this.isRevealed = true;

        this.messageTitle.textContent = cardData.title;
        this.messageText.textContent = cardData.fortune;
        
        // Set the background image for img-block based on the card
        const imgBlock = document.querySelector(".img-block");
        imgBlock.style.backgroundImage = `url(${cardData.image})`;
        imgBlock.style.backgroundSize = "cover";
        imgBlock.style.backgroundPosition = "center";

        this.messageContainer.classList.add("visible");

        for (let i = 0; i < 50; i++) {
            this.createParticle(window.innerWidth / 2, window.innerHeight / 2, true);
        }
    }

    reshuffleCards() {
        this.messageContainer.classList.remove("visible");
        this.isRevealed = false;
        this.selectedCard = null;

        // Clear the background image when reshuffling
        const imgBlock = document.querySelector(".img-block");
        imgBlock.style.backgroundImage = "";

        setTimeout(() => {
            for (let i = 0; i < 30; i++) {
                this.createParticle(window.innerWidth / 2, window.innerHeight / 2, true);
            }

            this.createCards();
        }, 500);
    }

    createMagicalEffect(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 15; i++) {
            const sparkle = document.createElement("div");
            sparkle.className = "magical-sparkle";

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 100;
            const posX = centerX + Math.cos(angle) * distance;
            const posY = centerY + Math.sin(angle) * distance;

            sparkle.style.left = `${posX}px`;
            sparkle.style.top = `${posY}px`;

            const colors = ["#9969ff", "#ff69a1", "#ffeb3b", "#69b4ff"];
            sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];

            const size = Math.random() * 8 + 3;
            sparkle.style.width = `${size}px`;
            sparkle.style.height = `${size}px`;

            document.body.appendChild(sparkle);

            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }

        for (let i = 0; i < 20; i++) {
            this.createParticle(centerX, centerY);
        }
    }

    setupCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;

        window.addEventListener("resize", () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        });

        for (let i = 0; i < 50; i++) {
            this.createParticle(
                Math.random() * this.canvas.width,
                Math.random() * this.canvas.height
            );
        }
    }

    createParticle(x, y, isBurst = false) {
        const color = this.particleColors[
            Math.floor(Math.random() * this.particleColors.length)
        ];

        const particle = {
            x,
            y,
            size: Math.random() * 4 + 1,
            color,
            speedX: (Math.random() - 0.5) * (isBurst ? 8 : 1),
            speedY: (Math.random() - 0.5) * (isBurst ? 8 : 1),
            life: 100,
            maxLife: 100
        };

        this.particles.push(particle);
    }

    animateParticles() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];

            p.x += p.speedX;
            p.y += p.speedY;

            p.speedX *= 0.99;
            p.speedY *= 0.99;

            p.life--;

            const opacity = p.life / p.maxLife;

            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `${p.color}${Math.floor(opacity * 255)
                .toString(16)
                .padStart(2, "0")}`;
            this.ctx.fill();

            if (p.life <= 0) {
                this.particles.splice(i, 1);
                i--;

                if (this.particles.length < 50) {
                    this.createParticle(
                        Math.random() * this.canvas.width,
                        Math.random() * this.canvas.height
                    );
                }
            }
        }

        requestAnimationFrame(this.animateParticles.bind(this));
    }
}

window.addEventListener("load", () => {
    new MysticalCards();
});