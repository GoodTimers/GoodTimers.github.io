document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('start-screen');
    const dragScreen = document.getElementById('drag-screen');
    const loadingScreen = document.getElementById('loading-screen');
    const mapScreen = document.getElementById('map-screen');
    const startBtn = document.getElementById('start-btn');
    const submitBtn = document.getElementById('submit-btn');
    const dragScaler = document.getElementById('drag-scaler');
    const mapBackBtn = document.getElementById('map-back-btn');

    // --- Scaling Logic ---
    function scaleToFit() {
        const designWidth = 402;
        const designHeight = 874;
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;

        const scaleX = screenWidth / designWidth;
        const scaleY = screenHeight / designHeight;
        
        const scale = Math.min(scaleX, scaleY);
        
        dragScaler.style.transform = `scale(${scale})`;
        dragScaler.style.width = `${designWidth}px`;
        dragScaler.style.height = `${designHeight}px`;
        
        const offsetX = (screenWidth - designWidth * scale) / 2;
        const offsetY = (screenHeight - designHeight * scale) / 2;
        
        dragScaler.style.position = 'absolute';
        dragScaler.style.left = `${offsetX}px`;
        dragScaler.style.top = `${offsetY}px`;
    }

    window.addEventListener('resize', scaleToFit);
    scaleToFit();

    // --- Start Button Logic ---
    startBtn.addEventListener('click', () => {
        startScreen.classList.remove('active');
        dragScreen.classList.add('active');
        scaleToFit();
    });

    // --- Slider Logic (Snap to Value) ---
    const sliders = document.querySelectorAll('.slider-group');
    
    sliders.forEach(slider => {
        const track = slider.querySelector('.slider-track');
        const fill = slider.querySelector('.slider-fill');
        const knob = slider.querySelector('.slider-knob');
        
        // Initialize at 50% (2nd tick index 0-4? No, 5 ticks means 0, 25, 50, 75, 100)
        updateSlider(slider, 0.5);

        // Touch/Click handling
        const handleInput = (e) => {
            e.preventDefault();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const rect = track.getBoundingClientRect();
            let relativeX = (clientX - rect.left) / rect.width;
            relativeX = Math.max(0, Math.min(1, relativeX));
            
            // Snap to nearest 0.25 (0, 0.25, 0.5, 0.75, 1)
            const snapValue = Math.round(relativeX * 4) / 4;
            updateSlider(slider, snapValue);
        };

        track.addEventListener('touchstart', handleInput);
        track.addEventListener('touchmove', handleInput);
        track.addEventListener('mousedown', (e) => {
            handleInput(e);
            const moveHandler = (e) => handleInput(e);
            const upHandler = () => {
                document.removeEventListener('mousemove', moveHandler);
                document.removeEventListener('mouseup', upHandler);
            };
            document.addEventListener('mousemove', moveHandler);
            document.addEventListener('mouseup', upHandler);
        });
    });

    function updateSlider(slider, value) {
        const fill = slider.querySelector('.slider-fill');
        const knob = slider.querySelector('.slider-knob');
        const percentage = value * 100;
        
        fill.style.width = `${percentage}%`;
        knob.style.left = `${percentage}%`;
    }

    // --- Submit Button Logic ---
    submitBtn.addEventListener('click', () => {
        startLoading();
    });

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
            dragScreen.classList.add('active');
            scaleToFit();
            
            // Reset sliders to default (50%)
            sliders.forEach(slider => {
                updateSlider(slider, 0.5);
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
