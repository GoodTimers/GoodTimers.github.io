document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('start-screen');
    const swipeScreen = document.getElementById('swipe-screen');
    const loadingScreen = document.getElementById('loading-screen');
    const mapScreen = document.getElementById('map-screen');
    const startBtn = document.getElementById('start-btn');
    const swipeContainer = document.getElementById('swipe-container');
    const btnNo = document.getElementById('btn-no');
    const btnYes = document.getElementById('btn-yes');
    const undoBtn = document.getElementById('undo-btn');
    const mapBackBtn = document.getElementById('map-back-btn');

    // Data for cards
    const factors = [
        {
            id: 'energy',
            label: 'Feeling energetic?',
            icon: '<svg class="central-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M16.667 4H15V2H9V4H7.333C6.6 4 6 4.6 6 5.333V20.667C6 21.4 6.6 22 7.333 22H16.667C17.4 22 18 21.4 18 20.667V5.333C18 4.6 17.4 4 16.667 4ZM16 20H8V6H16V20Z"/></svg>',
            leftIcon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.667 4H15V2H9V4H7.333C6.6 4 6 4.6 6 5.333V20.667C6 21.4 6.6 22 7.333 22H16.667C17.4 22 18 21.4 18 20.667V5.333C18 4.6 17.4 4 16.667 4ZM16 20H8V6H16V20Z"/></svg>',
            rightIcon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z"/></svg>',
            leftLabel: 'Low',
            rightLabel: 'High'
        },
        {
            id: 'social',
            label: 'Want to meet with a friend?',
            icon: '<svg class="central-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>',
            leftIcon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>',
            rightIcon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>',
            leftLabel: 'Alone',
            rightLabel: 'Social'
        },
        {
            id: 'hunger',
            label: 'Feeling hungry?',
            icon: '<svg class="central-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>',
            leftIcon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_196_2835)"><path d="M11.3499 8.52L10.9999 5H15.9999V1H17.9999V5H22.9999L21.6199 18.79L11.3499 8.52ZM0.999941 21V22C0.999941 22.55 1.44994 23 1.99994 23H14.9999C15.5499 23 15.9999 22.55 15.9999 22V21H0.999941ZM21.8999 21.9L2.09994 2.1L0.689941 3.51L6.38994 9.21C3.27994 9.87 0.999941 11.99 0.999941 15H12.1699L14.1699 17H0.999941V19H15.9999V18.83L20.4899 23.32L21.8999 21.9Z" fill="currentColor"/></g></svg>',
            rightIcon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_196_2570)"><path d="M18.06 22.99H19.72C20.56 22.99 21.25 22.35 21.35 21.53L23 5.05H18V1H16.03V5.05H11.06L11.36 7.39C13.07 7.86 14.67 8.71 15.63 9.65C17.07 11.07 18.06 12.54 18.06 14.94V22.99ZM1 21.99V21H16.03V21.99C16.03 22.54 15.58 22.99 15.02 22.99H2.01C1.45 22.99 1 22.54 1 21.99ZM16.03 14.99C16.03 6.99 1 6.99 1 14.99H16.03ZM1.02 17H16.02V19H1.02V17Z" fill="currentColor"/></g></svg>',
            leftLabel: 'No',
            rightLabel: 'Yes'
        },
        {
            id: 'time',
            label: 'Do you have lots of time?',
            icon: '<svg class="central-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>',
            leftIcon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_196_2162)"><path d="M19.04 4.55L17.62 5.97C16.07 4.74 14.12 4 12 4C10.17 4 8.47 4.55 7.05 5.48L8.51 6.94C9.53 6.35 10.73 6 12 6C15.87 6 19 9.13 19 13C19 14.27 18.65 15.47 18.06 16.49L19.51 17.94C20.45 16.53 21 14.83 21 13C21 10.88 20.26 8.93 19.03 7.39L20.45 5.97L19.04 4.55ZM15 1H9V3H15V1ZM11 9.44L13 11.44V8H11V9.44ZM3.02 4L1.75 5.27L4.5 8.03C3.55 9.45 3 11.16 3 13C3 17.97 7.02 22 12 22C13.84 22 15.55 21.45 16.98 20.5L19.48 23L20.75 21.73L13.04 14.02L3.02 4ZM12 20C8.13 20 5 16.87 5 13C5 11.72 5.35 10.52 5.95 9.48L15.51 19.04C14.48 19.65 13.28 20 12 20Z" fill="currentColor"/></g></svg>',
            rightIcon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_196_2159)"><path d="M15 1H9V3H15V1ZM11 14H13V8H11V14ZM19.03 7.39L20.45 5.97C20.02 5.46 19.55 4.98 19.04 4.56L17.62 5.98C16.07 4.74 14.12 4 12 4C7.03 4 3 8.03 3 13C3 17.97 7.02 22 12 22C16.98 22 21 17.97 21 13C21 10.88 20.26 8.93 19.03 7.39ZM12 20C8.13 20 5 16.87 5 13C5 9.13 8.13 6 12 6C15.87 6 19 9.13 19 13C19 16.87 15.87 20 12 20Z" fill="currentColor"/></g></svg>',
            leftLabel: 'Rushing',
            rightLabel: 'Lots of time'
        },
        {
            id: 'willingness',
            label: 'Are you willing to participate in an activity?',
            icon: '<svg class="central-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.58 7.59C7.22 7.95 7 8.09 7 8.64V19c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>',
            leftIcon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z"/></svg>',
            rightIcon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.58 7.59C7.22 7.95 7 8.09 7 8.64V19c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>',
            leftLabel: 'No',
            rightLabel: 'Yes'
        }
    ];

    let currentCardIndex = 0;
    let history = []; // To store history for undo

    // --- Start Button Logic ---
    startBtn.addEventListener('click', () => {
        startScreen.classList.remove('active');
        swipeScreen.classList.add('active');
        initCards();
    });

    function initCards() {
        swipeContainer.innerHTML = '';
        currentCardIndex = 0;
        history = [];
        undoBtn.classList.remove('visible');
        
        // Render cards in reverse order so first is on top
        for (let i = factors.length - 1; i >= 0; i--) {
            createCard(factors[i], i);
        }
        
        // Initialize swipe for the first card
        const firstCard = swipeContainer.querySelector(`.swipe-card[data-index="0"]`);
        if (firstCard) initSwipe(firstCard);
    }

    function createCard(data, index) {
        const card = document.createElement('div');
        card.className = 'swipe-card';
        card.style.zIndex = 100 - index; // Higher index on top
        card.dataset.index = index;
        
        card.innerHTML = `
            <div class="card-label">${data.label}</div>
            ${data.icon}
            <div class="card-icons">
                <div class="card-icon-wrapper left">
                    ${data.leftIcon}
                    <span class="card-icon-label">${data.leftLabel}</span>
                </div>
                <div class="card-icon-wrapper right">
                    ${data.rightIcon}
                    <span class="card-icon-label">${data.rightLabel}</span>
                </div>
            </div>
            <div class="swipe-instruction nope">NOPE</div>
            <div class="swipe-instruction like">YES</div>
        `;
        
        swipeContainer.appendChild(card);
        return card;
    }

    function initSwipe(card) {
        if (card.classList.contains('initialized')) return;
        card.classList.add('initialized');

        let startX = 0;
        let currentX = 0;
        let isDragging = false;
        const threshold = 100;

        const nope = card.querySelector('.swipe-instruction.nope');
        const like = card.querySelector('.swipe-instruction.like');
        const leftIcon = card.querySelector('.card-icon-wrapper.left');
        const rightIcon = card.querySelector('.card-icon-wrapper.right');

        function onStart(e) {
            isDragging = true;
            startX = e.touches ? e.touches[0].clientX : e.clientX;
            card.classList.add('swiping');
            
            document.addEventListener('mousemove', onMove);
            document.addEventListener('mouseup', onEnd);
            document.addEventListener('touchmove', onMove);
            document.addEventListener('touchend', onEnd);
        }

        function onMove(e) {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.touches ? e.touches[0].clientX : e.clientX;
            currentX = x - startX;
            
            // Rotate and translate
            const rotate = currentX * 0.1;
            card.style.transform = `translateX(${currentX}px) rotate(${rotate}deg)`;
            
            // Opacity of instructions and icon highlights
            if (currentX > 0) {
                like.style.opacity = Math.min(currentX / threshold, 1);
                nope.style.opacity = 0;
                rightIcon.classList.add('highlight');
                leftIcon.classList.remove('highlight');
            } else {
                nope.style.opacity = Math.min(Math.abs(currentX) / threshold, 1);
                like.style.opacity = 0;
                leftIcon.classList.add('highlight');
                rightIcon.classList.remove('highlight');
            }
        }

        function onEnd(e) {
            if (!isDragging) return;
            isDragging = false;
            card.classList.remove('swiping');
            
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onEnd);
            document.removeEventListener('touchmove', onMove);
            document.removeEventListener('touchend', onEnd);
            
            if (currentX > threshold) {
                // Swiped Right (Yes)
                dismissCard(card, 1);
            } else if (currentX < -threshold) {
                // Swiped Left (No)
                dismissCard(card, -1);
            } else {
                // Reset
                card.style.transform = '';
                like.style.opacity = 0;
                nope.style.opacity = 0;
                leftIcon.classList.remove('highlight');
                rightIcon.classList.remove('highlight');
            }
        }

        card.addEventListener('mousedown', onStart);
        card.addEventListener('touchstart', onStart);
    }

    function dismissCard(card, direction) {
        // direction: 1 for right, -1 for left
        const endX = direction * window.innerWidth;
        card.style.transform = `translateX(${endX}px) rotate(${direction * 30}deg)`;
        card.style.opacity = '0';
        
        const dismissedIndex = currentCardIndex;
        
        // Save to history
        history.push({
            index: dismissedIndex,
            direction: direction
        });
        
        currentCardIndex++;
        
        // Show undo button
        showUndo();

        setTimeout(() => {
            card.remove();
            
            // Only initialize next card if we haven't undone (index matches)
            if (currentCardIndex === dismissedIndex + 1) {
                if (currentCardIndex < factors.length) {
                    const nextCard = swipeContainer.querySelector(`.swipe-card[data-index="${currentCardIndex}"]`);
                    if (nextCard) initSwipe(nextCard);
                } else {
                    // All cards swiped
                    startLoading();
                }
            }
        }, 300);
    }

    // --- Undo Logic ---
    let undoTimeout;
    function showUndo() {
        undoBtn.classList.add('visible');
        clearTimeout(undoTimeout);
        undoTimeout = setTimeout(() => {
            undoBtn.classList.remove('visible');
        }, 3000); // Show for 3 seconds
    }

    undoBtn.addEventListener('click', () => {
        if (history.length === 0) return;
        
        const lastAction = history.pop();
        currentCardIndex--;
        
        // Re-create the card
        const card = createCard(factors[currentCardIndex], currentCardIndex);
        
        // Initialize swipe for this restored card
        initSwipe(card);
        
        // Hide undo if no history
        if (history.length === 0) {
            undoBtn.classList.remove('visible');
        } else {
            // Reset timer
            showUndo();
        }
    });

    // --- Loading & Map ---
    function startLoading() {
        swipeScreen.classList.remove('active');
        loadingScreen.classList.add('active');

        const items = [
            document.getElementById('loading-cafe'),
            document.getElementById('loading-friend'),
            document.getElementById('loading-trail')
        ];

        // Reset loading items state
        items.forEach(item => {
            item.classList.remove('done');
        });

        let delay = 500;
        items.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('done');
                if (index === items.length - 1) {
                    setTimeout(showMap, 1000);
                }
            }, delay);
            delay += 1500;
        });
    }

    function showMap() {
        loadingScreen.classList.remove('active');
        mapScreen.classList.add('active');
        initMapZoom();
    }

    // --- Map Back Button ---
    if (mapBackBtn) {
        mapBackBtn.addEventListener('click', () => {
            mapScreen.classList.remove('active');
            swipeScreen.classList.add('active');
            initCards(); // Reset cards
        });
    }

    // --- Map Zoom/Pan Logic ---
    function initMapZoom() {
        const mapContent = document.getElementById('map-content');
        const mapViewport = document.getElementById('map-viewport');
        const mapImage = document.getElementById('map-image');
        
        let scale = 0.15;
        let startX = 0;
        let startY = 0;
        let isPanning = false;
        let currentX = 0;
        let currentY = 0;
        let initialDistance = 0;
        let initialScale = 1;

        if (mapImage.complete) {
            updateTransform();
        } else {
            mapImage.onload = updateTransform;
        }

        mapViewport.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                isPanning = true;
                startX = e.touches[0].clientX - currentX;
                startY = e.touches[0].clientY - currentY;
            } else if (e.touches.length === 2) {
                isPanning = false;
                initialDistance = getDistance(e.touches);
                initialScale = scale;
            }
        });

        mapViewport.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (e.touches.length === 1 && isPanning) {
                currentX = e.touches[0].clientX - startX;
                currentY = e.touches[0].clientY - startY;
                updateTransform();
            } else if (e.touches.length === 2) {
                const currentDistance = getDistance(e.touches);
                if (initialDistance > 0) {
                    const newScale = initialScale * (currentDistance / initialDistance);
                    scale = Math.min(Math.max(0.1, newScale), 4);
                    updateTransform();
                }
            }
        });

        mapViewport.addEventListener('touchend', (e) => {
            if (e.touches.length < 2) {
                initialDistance = 0;
            }
            if (e.touches.length === 0) {
                isPanning = false;
            }
        });

        function getDistance(touches) {
            const dx = touches[0].clientX - touches[1].clientX;
            const dy = touches[0].clientY - touches[1].clientY;
            return Math.sqrt(dx * dx + dy * dy);
        }

        function updateTransform() {
            const viewportWidth = mapViewport.offsetWidth;
            const viewportHeight = mapViewport.offsetHeight;
            const imageWidth = mapImage.offsetWidth * scale;
            const imageHeight = mapImage.offsetHeight * scale;

            let minX, maxX, minY, maxY;

            if (imageWidth <= viewportWidth) {
                minX = (viewportWidth - imageWidth) / 2;
                maxX = minX;
            } else {
                minX = viewportWidth - imageWidth;
                maxX = 0;
            }

            if (imageHeight <= viewportHeight) {
                minY = (viewportHeight - imageHeight) / 2;
                maxY = minY;
            } else {
                minY = viewportHeight - imageHeight;
                maxY = 0;
            }

            currentX = Math.min(Math.max(currentX, minX), maxX);
            currentY = Math.min(Math.max(currentY, minY), maxY);

            mapContent.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
        }
    }
});
