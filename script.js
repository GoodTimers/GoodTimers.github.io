document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('start-screen');
    const dragScreen = document.getElementById('drag-screen');
    const loadingScreen = document.getElementById('loading-screen');
    const mapScreen = document.getElementById('map-screen');
    const startBtn = document.getElementById('start-btn');
    const flower = document.getElementById('flower-drag-start');
    const endZone = document.getElementById('end-drag-zone');
    const dragPath = document.getElementById('drag-path');
    const dragScaler = document.getElementById('drag-scaler');
    const mapBackBtn = document.getElementById('map-back-btn');

    let isDragging = false;
    let dragPoints = [];
    let startX, startY;

    // --- Scaling Logic ---
    function scaleToFit() {
        const designWidth = 402;
        const designHeight = 874;
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;

        const scaleX = screenWidth / designWidth;
        const scaleY = screenHeight / designHeight;

        // Use the smaller scale to fit entirely
        const scale = Math.min(scaleX, scaleY);

        // Apply scale to the container
        dragScaler.style.transform = `scale(${scale})`;
        dragScaler.style.width = `${designWidth}px`;
        dragScaler.style.height = `${designHeight}px`;

        // Center horizontally and vertically
        const offsetX = (screenWidth - designWidth * scale) / 2;
        const offsetY = (screenHeight - designHeight * scale) / 2;

        dragScaler.style.position = 'absolute';
        dragScaler.style.left = `${offsetX}px`;
        dragScaler.style.top = `${offsetY}px`;
    }

    window.addEventListener('resize', scaleToFit);
    // Initial scale
    scaleToFit();


    // --- Start Button Logic ---
    startBtn.addEventListener('click', () => {
        startScreen.classList.remove('active');
        dragScreen.classList.add('active');
        scaleToFit(); // Ensure correct scaling when shown
    });

    // --- Drag Logic ---

    // Helper to get coordinates relative to the viewport (which SVG uses)
    function getPoint(e) {
        return {
            x: e.touches ? e.touches[0].clientX : e.clientX,
            y: e.touches ? e.touches[0].clientY : e.clientY
        };
    }

    function handleDragStart(e) {
        // Check if touch is on flower
        const point = getPoint(e);
        const flowerRect = flower.getBoundingClientRect();

        // Allow some buffer around the flower for easier touch
        const buffer = 30; // Increased buffer for better touch target
        if (point.x >= flowerRect.left - buffer &&
            point.x <= flowerRect.right + buffer &&
            point.y >= flowerRect.top - buffer &&
            point.y <= flowerRect.bottom + buffer) {

            isDragging = true;
            e.preventDefault(); // Prevent scrolling

            // Start path from center of flower
            const centerX = flowerRect.left + flowerRect.width / 2;
            const centerY = flowerRect.top + flowerRect.height / 2;

            dragPoints = [{x: centerX, y: centerY}];
            updateDragPath();
        }
    }

    function handleDragMove(e) {
        if (!isDragging) return;
        e.preventDefault(); // Prevent scrolling

        const point = getPoint(e);
        dragPoints.push(point);

        updateDragPath();
        checkSliders(point.x, point.y);
    }

    function handleDragEnd(e) {
        if (!isDragging) return;
        isDragging = false;

        const point = e.changedTouches ?
            {x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY} :
            {x: e.clientX, y: e.clientY};

        const endZoneRect = endZone.getBoundingClientRect();

        // Check if dropped in end zone
        if (point.x >= endZoneRect.left &&
            point.x <= endZoneRect.right &&
            point.y >= endZoneRect.top &&
            point.y <= endZoneRect.bottom) {
            showConfirmation();
        } else {
            // Reset drag if not completed
            dragPoints = [];
            dragPath.setAttribute('d', '');
        }
    }

    function updateDragPath() {
        if (dragPoints.length === 0) {
            dragPath.setAttribute('d', '');
            return;
        }

        // Construct SVG path command
        // M startX startY L x1 y1 L x2 y2 ...
        let d = `M ${dragPoints[0].x} ${dragPoints[0].y}`;
        for (let i = 1; i < dragPoints.length; i++) {
            d += ` L ${dragPoints[i].x} ${dragPoints[i].y}`;
        }
        dragPath.setAttribute('d', d);
    }

    function checkSliders(x, y) {
        const sliders = document.querySelectorAll('.slider-group');
        sliders.forEach(slider => {
            const rect = slider.getBoundingClientRect();

            // Check if the drag point is within the vertical bounds of the slider
            if (y >= rect.top && y <= rect.bottom) {
                // Calculate relative position (0 to 1) based on horizontal position within the slider
                let relativeX = (x - rect.left) / rect.width;

                // Clamp between 0 and 1
                relativeX = Math.max(0, Math.min(1, relativeX));

                updateSliderVisuals(slider, relativeX);
            }
        });
    }

    function updateSliderVisuals(slider, value) {
        const fill = slider.querySelector('.slider-fill');
        const knob = slider.querySelector('.slider-knob');
        const percentage = value * 100;

        fill.style.width = `${percentage}%`;
        knob.style.left = `${percentage}%`;
    }

    // Attach events to the whole document/screen to catch fast movements
    // But start must be on flower
    // We attach start listener to the document but check target inside handler
    // This is better for consistency
    document.addEventListener('touchstart', handleDragStart, { passive: false });
    document.addEventListener('touchmove', handleDragMove, { passive: false });
    document.addEventListener('touchend', handleDragEnd);

    document.addEventListener('mousedown', handleDragStart);
    document.addEventListener('mousemove', handleDragMove);
    document.addEventListener('mouseup', handleDragEnd);


    // --- Confirmation & Loading ---
    function showConfirmation() {
        let overlay = document.querySelector('.confirmation-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'confirmation-overlay';
            overlay.innerHTML = `
                <div class="confirmation-box">
                    <h3>Confirm Selection?</h3>
                    <p>Are you happy with these settings?</p>
                    <div class="confirmation-buttons">
                        <button class="redo-btn">Redo</button>
                        <button class="confirm-btn">Continue</button>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);

            const redoBtn = overlay.querySelector('.redo-btn');
            const confirmBtn = overlay.querySelector('.confirm-btn');

            redoBtn.addEventListener('click', () => {
                overlay.style.display = 'none';
                dragPoints = [];
                dragPath.setAttribute('d', '');
            });

            confirmBtn.addEventListener('click', () => {
                overlay.style.display = 'none';
                startLoading();
            });
        } else {
            overlay.style.display = 'flex';

            // Re-attach listeners to avoid duplicates or stale closures
            const redoBtn = overlay.querySelector('.redo-btn');
            const confirmBtn = overlay.querySelector('.confirm-btn');

            const newRedoBtn = redoBtn.cloneNode(true);
            const newConfirmBtn = confirmBtn.cloneNode(true);

            redoBtn.parentNode.replaceChild(newRedoBtn, redoBtn);
            confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);

            newRedoBtn.addEventListener('click', () => {
                overlay.style.display = 'none';
                dragPoints = [];
                dragPath.setAttribute('d', '');
            });

            newConfirmBtn.addEventListener('click', () => {
                overlay.style.display = 'none';
                startLoading();
            });
        }
    }

    function startLoading() {
        dragScreen.classList.remove('active');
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
            dragScreen.classList.add('active'); // Go back to drag screen
            scaleToFit(); // Ensure correct scaling
            
            // Reset drag state
            dragPoints = [];
            dragPath.setAttribute('d', '');
            
            // Reset sliders to default (50%)
            const sliders = document.querySelectorAll('.slider-group');
            sliders.forEach(slider => {
                updateSliderVisuals(slider, 0.5);
            });

            // Reset loading items
            const items = [
                document.getElementById('loading-cafe'),
                document.getElementById('loading-friend'),
                document.getElementById('loading-trail')
            ];
            items.forEach(item => {
                item.classList.remove('done');
            });
        });
    }

    // --- Map Zoom/Pan Logic ---
    function initMapZoom() {
        const mapContent = document.getElementById('map-content');
        const mapViewport = document.getElementById('map-viewport');
        const mapImage = document.getElementById('map-image');

        // Initialize scale to a smaller value to zoom out by default
        let scale = 0.15;
        let startX = 0;
        let startY = 0;
        let isPanning = false;

        // Transform state
        let currentX = 0;
        let currentY = 0;

        // Pinch zoom state
        let initialDistance = 0;
        let initialScale = 1;

        // Apply initial transform
        if (mapImage.complete) {
            updateTransform();
        } else {
            mapImage.onload = updateTransform;
        }

        mapViewport.addEventListener('touchstart', (e) => {
            if (e.touches.length === 1) {
                // Pan start
                isPanning = true;
                startX = e.touches[0].clientX - currentX;
                startY = e.touches[0].clientY - currentY;
            } else if (e.touches.length === 2) {
                // Pinch start
                isPanning = false;
                initialDistance = getDistance(e.touches);
                initialScale = scale;
            }
        });

        mapViewport.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (e.touches.length === 1 && isPanning) {
                // Pan move
                currentX = e.touches[0].clientX - startX;
                currentY = e.touches[0].clientY - startY;
                updateTransform();
            } else if (e.touches.length === 2) {
                // Pinch move
                const currentDistance = getDistance(e.touches);
                if (initialDistance > 0) {
                    const newScale = initialScale * (currentDistance / initialDistance);
                    // Limit zoom levels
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

            // Horizontal boundary
            if (imageWidth <= viewportWidth) {
                // Center
                minX = (viewportWidth - imageWidth) / 2;
                maxX = minX;
            } else {
                // Allow panning but clamp to edges
                minX = viewportWidth - imageWidth;
                maxX = 0;
            }

            // Vertical boundary
            if (imageHeight <= viewportHeight) {
                // Center
                minY = (viewportHeight - imageHeight) / 2;
                maxY = minY;
            } else {
                // Allow panning but clamp to edges
                minY = viewportHeight - imageHeight;
                maxY = 0;
            }

            // Clamp current position
            currentX = Math.min(Math.max(currentX, minX), maxX);
            currentY = Math.min(Math.max(currentY, minY), maxY);

            mapContent.style.transform = `translate(${currentX}px, ${currentY}px) scale(${scale})`;
        }
    }
});
