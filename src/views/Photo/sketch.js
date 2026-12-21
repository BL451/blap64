import { getViewportSize, smoothFollow, loadGoogleFontSet, widthCheck, updateCursor, daysSince } from "../../utils";
import { drawHudFrame, drawHudTitle, drawHudStatus, hudTitleWidth } from "../elements/hud-frame.js";
import { photoCollections, findCollectionBySlug, getCollectionIndexBySlug, getNextCollection, getPreviousCollection } from "./photo-collections";

export const sketch = function (p, options = {}) {
    let mode = 'collections'; // 'collections' or 'gallery'
    let currentCollection = null;
    let currentImageIndex = 0;
    let mobile = false;
    let short = 128;
    let smoothX = 0;
    let smoothY = 0;
    let layoutInitialized = false;
    let frameCount = 0;

    // Collection cards for landing page
    let collectionCards = [];

    // Loop optimization
    let needsRedraw = true;
    let animating = false;
    let lastMouseX = 0;
    let lastMouseY = 0;

    // Loaded media tracking
    let loadedImages = new Map();

    // Hash change handler
    let hashChangeHandler = null;

    // HUD data
    let sols = 0;

    function updateFadeAnimations() {
        const fadeDuration = 400; // milliseconds
        let hasActiveAnimation = false;

        // Update collection card hero fade animations
        if (mode === 'collections') {
            collectionCards.forEach(card => {
                if (card.heroFadeTarget > card.heroFadeAlpha) {
                    const elapsed = p.millis() - card.heroFadeStart;
                    const progress = p.constrain(elapsed / fadeDuration, 0, 1);
                    card.heroFadeAlpha = p.lerp(0, card.heroFadeTarget, progress);
                    hasActiveAnimation = true;
                    needsRedraw = true;
                }
            });
        }

        return hasActiveAnimation;
    }

    // Cleanup method
    p.cleanupSketch = function() {
        loadedImages.clear();

        if (hashChangeHandler) {
            window.removeEventListener('hashchange', hashChangeHandler);
            hashChangeHandler = null;
        }

    };

    function initializeLayout() {
        const s = getViewportSize();
        short = p.min(s.width, s.height);
        mobile = widthCheck(s.width);

        if (mode === 'collections') {
            setupCollectionCards();
        }

        layoutInitialized = true;
        needsRedraw = true;
    }

    p.setup = async function setup() {
        p.noCanvas();
        p.pixelDensity(1);
        const s = getViewportSize();
        p.createCanvas(s.width, s.height);

        // Fonts already loaded via CSS
        p.textFont('BPdotsSquareVF', {
            fontVariationSettings: `wght 900`
        });

        // Remove p5 loading div
        let bg = document.getElementById("bg");
        let loading_div = bg.shadowRoot.getElementById("p5_loading");
        if (loading_div) loading_div.remove();


        // Determine mode based on options
        if (options && options.collection) {
            mode = 'gallery';
            currentCollection = findCollectionBySlug(options.collection);
            if (!currentCollection) {
                mode = 'collections';
            }
        } else {
            mode = 'collections';
        }

        initializeLayout();
        sols = daysSince('2011-07-22');

        // Add hash change listener
        hashChangeHandler = function(event) {
            const newHash = window.location.hash.substr(1);
            const cleanPath = newHash && newHash !== '' ?
                (newHash.startsWith('/') ? newHash : '/' + newHash) : '/';

            // Handle navigation back to collections from gallery
            if (cleanPath === '/photo' && mode === 'gallery') {
                mode = 'collections';
                currentCollection = null;
                initializeLayout();
            }
            // Handle navigation to a specific collection
            else if (cleanPath.startsWith('/photo/') && mode === 'collections') {
                const collectionSlug = cleanPath.replace('/photo/', '');
                const collection = photoCollections.find(c => c.slug === collectionSlug);
                if (collection) {
                    mode = 'gallery';
                    currentCollection = collection;
                    initializeLayout();
                }
            }
        };
        window.addEventListener('hashchange', hashChangeHandler);

        // Force initial draw
        needsRedraw = true;
        p.loop();
    };

    p.draw = function draw() {
        // Always draw background and decorations - we need to see them!
        p.background(23);
        frameCount++;

        // Update smooth cursor
        smoothX = smoothFollow(p.mouseX, smoothX, 0.003 * p.deltaTime);
        smoothY = smoothFollow(p.mouseY, smoothY, 0.003 * p.deltaTime);

        // Render based on current mode
        if (mode === 'collections') {
            renderCollectionsPage();
        }

        const titleText = mode === 'collections' ? 'PHOTO' : (currentCollection ? currentCollection.name : 'GALLERY');
        renderHUDDecorations(titleText);

        renderTitle(titleText);

        // Update cursor
        updateCursor(p, p.mouseX, p.mouseY, ...getHoverTargets());

        // Check if we need to keep looping
        const mouseMoving = p.mouseX !== lastMouseX || p.mouseY !== lastMouseY;
        const hasActiveAnimations = updateFadeAnimations();

        animating = hasActiveAnimations;

        // Update tracking variables
        lastMouseX = p.mouseX;
        lastMouseY = p.mouseY;
        needsRedraw = false;

        // Only pause loop after a few frames and if nothing is happening
        // Don't pause on mobile if we're in collections mode (for background images)
        if (!animating && !mouseMoving && frameCount > 10 && !(mobile && mode === 'collections')) {
            p.noLoop();
        }
    };

    p.windowResized = function windowResized() {
        const s = getViewportSize();
        p.resizeCanvas(s.width, s.height);
        initializeLayout();
        p.loop(); // Ensure we redraw after resize
    };

    p.mousePressed = function mousePressed(event) {
        if (event && event.button !== 0) return;
        
        // Block all interactions if help popup is open
        if (window.helpPopupOpen || window.contactPopupOpen) {
            return;
        }
        
        needsRedraw = true;
        p.loop();
    };

    p.mouseDragged = function mouseDragged(event) {
        needsRedraw = true;
        p.loop();
    };

    p.mouseReleased = function mouseReleased(event) {
        // Block all interactions if help popup is open
        if (window.helpPopupOpen || window.contactPopupOpen) {
            return;
        }

        if (mode === 'collections') {
            handleCollectionsClick();
        }

        needsRedraw = true;
        p.loop();
    };

    p.mouseMoved = function mouseMoved(event) {
        if (p._loop === false) p.loop();
    };

    p.touchStarted = function touchStarted(event) {
        // Block all interactions if help popup is open
        if (window.helpPopupOpen) {
            return false;
        }
        
        needsRedraw = true;
        p.loop();
        return false;
    };

    p.touchEnded = function touchEnded(event) {
        // Block all interactions if help popup is open
        if (window.helpPopupOpen) {
            return false;
        }

        if (mode === 'collections') {
            handleCollectionsClick();
        }

        needsRedraw = true;
        p.loop();
        return false;
    };

    function setupCollectionCards() {
        collectionCards = [];
        const cardSize = mobile ? p.min(p.width * 0.45, p.height * 0.35) : p.min(p.width * 0.4, p.height * 0.35);
        const spacing = mobile ? 15 : 40;
        const totalWidth = cardSize * 2 + spacing;
        const totalHeight = cardSize * 2 + spacing;
        const startX = (p.width - totalWidth) / 2;
        const startY = (p.height - totalHeight) / 2;

        photoCollections.forEach((collection, index) => {
            const row = Math.floor(index / 2);
            const col = index % 2;

            const x = startX + col * (cardSize + spacing);
            const y = startY + row * (cardSize + spacing);

            // Check if hero image is already loaded (use optimized thumbnail for cards)
            const heroImageSrc = collection.heroImageThumb || collection.heroImage;
            const heroLoaded = loadedImages.has(heroImageSrc) && loadedImages.get(heroImageSrc).loaded;

            collectionCards.push({
                collection,
                x, y,
                width: cardSize,
                height: cardSize,
                hoverAlpha: mobile ? 1 : 0,
                targetHoverAlpha: mobile ? 1 : 0,
                heroFadeAlpha: heroLoaded ? 255 : 0,
                heroFadeTarget: heroLoaded ? 255 : 0,
                heroFadeStart: heroLoaded ? 0 : p.millis(),
                heroImageSrc: heroImageSrc
            });

            // Load optimized hero thumbnail for this collection
            loadImage(heroImageSrc);
        });
    }



    function renderCollectionsPage() {
        // Collection cards
        collectionCards.forEach(card => {
            // Only update hover state on desktop (not mobile)
            if (!mobile) {
                const isHovered = isPointInRect(p.mouseX, p.mouseY, card.x, card.y, card.width, card.height);
                card.targetHoverAlpha = isHovered ? 1 : 0;
                // Smoother fade animation - faster fade in, slower fade out
                card.hoverAlpha = p.lerp(card.hoverAlpha, card.targetHoverAlpha, isHovered ? 0.15 : 0.08);
            } else {
                // On mobile, keep hover state at 1 for better text readability
                card.targetHoverAlpha = 1;
                card.hoverAlpha = 1;
            }

            // Hero image background (use optimized thumbnail for cards)
            const loadedHeroImg = loadedImages.get(card.heroImageSrc);
            if (loadedHeroImg && loadedHeroImg.loaded) {
                p.push();
                p.tint(255, (180 + card.hoverAlpha * 75) * (card.heroFadeAlpha / 255)); // Fade + transparency

                // Crop to square and fit card
                const imgSize = Math.min(loadedHeroImg.element.width, loadedHeroImg.element.height);
                const cropX = (loadedHeroImg.element.width - imgSize) / 2;
                const cropY = (loadedHeroImg.element.height - imgSize) / 2;

                p.image(loadedHeroImg.element, card.x, card.y, card.width, card.height, cropX, cropY, imgSize, imgSize);
                p.pop();
            }

            // Card overlay
            p.fill(30, 30, 35, (150 + card.hoverAlpha * 55));

            // Use lower stroke opacity on mobile, normal hover behavior on desktop
            const strokeAlpha = mobile ? 100 : (100 + card.hoverAlpha * 155);
            p.stroke(230, strokeAlpha);
            p.strokeWeight(2);
            p.rect(card.x, card.y, card.width, card.height);

            // HUD-style corner brackets
            const cornerSize = 20;
            const alpha = strokeAlpha; // Use same stroke alpha for consistency
            renderCornerBrackets(card.x, card.y, card.width, card.height, cornerSize, alpha);

            // Collection title
            p.fill(230, 200 + card.hoverAlpha * 55);
            p.noStroke();
            p.textAlign(p.CENTER, p.CENTER);
            p.textFont('BPdotsSquareVF', { fontVariationSettings: `wght 900` });
            p.textSize(mobile ? 16 : 24);
            p.text(card.collection.name, card.x + card.width/2, card.y + card.height/2 - 15);

            // Description
            p.textFont('ZxGamut', { fontVariationSettings: `wght 400` });
            p.textSize(mobile ? 11 : 14);
            p.fill(180, 120 + card.hoverAlpha * 135);

            // Split description into lines and center each line manually
            const descWords = card.collection.description.split(' ');
            const maxCharsPerLine = mobile ? 25 : 35;
            let lines = [];
            let currentLine = '';

            for (const word of descWords) {
                if ((currentLine + word).length > maxCharsPerLine && currentLine.length > 0) {
                    lines.push(currentLine.trim());
                    currentLine = word + ' ';
                } else {
                    currentLine += word + ' ';
                }
            }
            if (currentLine.length > 0) {
                lines.push(currentLine.trim());
            }

            // Render each line centered
            p.textAlign(p.CENTER, p.CENTER);
            const lineHeight = mobile ? 12 : 18;
            const startY = card.y + card.height/2 + 20 - (lines.length - 1) * lineHeight / 2;

            lines.forEach((line, index) => {
                p.text(line, card.x + card.width/2, startY + index * lineHeight);
            });
        });
    }





    function renderTitle(title) {
        drawHudTitle(p, title, mobile);
    }

    function renderCornerBrackets(x, y, w, h, cornerSize, alpha) {
        p.stroke(255, alpha);
        p.strokeWeight(2);
        p.noFill();

        const corners = [
            [x, y], // top-left
            [x + w, y], // top-right
            [x + w, y + h], // bottom-right
            [x, y + h] // bottom-left
        ];

        corners.forEach(([cx, cy], index) => {
            const xDir = index === 0 || index === 3 ? 1 : -1;
            const yDir = index === 0 || index === 1 ? 1 : -1;

            // Horizontal line
            p.line(cx, cy, cx + xDir * cornerSize, cy);
            // Vertical line
            p.line(cx, cy, cx, cy + yDir * cornerSize);
        });
    }

    function renderHUDDecorations(title) {
        drawHudFrame(p, mobile, { titleWidth: hudTitleWidth(p, title, mobile) });
        if (!mobile) drawHudStatus(p, ['SYS: ACTIVE', 'SOL: ' + sols, 'MODE: PHOTO']);
    }

    function handleCollectionsClick() {
        collectionCards.forEach(card => {
            if (isPointInRect(p.mouseX, p.mouseY, card.x, card.y, card.width, card.height)) {
                // Navigate to collection gallery
                const newPath = `/photo/${card.collection.slug}`;
                if (window.appRouter) {
                    window.appRouter.navigate(newPath);
                } else {
                    window.history.pushState(null, '', `#${newPath}`);
                    mode = 'gallery';
                    currentCollection = card.collection;
                    initializeLayout();

                    // Update breadcrumb
                    import("../elements/breadcrumb-nav.js").then(({ updateBreadcrumb }) => {
                        updateBreadcrumb(newPath);
                    });
                }
            }
        });
    }


    function loadImage(imagePath) {
        if (loadedImages.has(imagePath)) return;

        loadedImages.set(imagePath, { element: null, loaded: false });

        p.loadImage(imagePath, (img) => {
            loadedImages.set(imagePath, { element: img, loaded: true });

            // Trigger hero fade animation for collection cards
            if (mode === 'collections') {
                collectionCards.forEach(card => {
                    if (card.heroImageSrc === imagePath) {
                        card.heroFadeTarget = 255;
                        card.heroFadeStart = p.millis();
                    }
                });
            }

            // Force redraw when image loads
            needsRedraw = true;
            if (p._loop === false) {
                p.loop();
            }
        }, (err) => {
            console.warn('Failed to load image:', imagePath, err);

            // Even on error, force a redraw to update the loading state
            needsRedraw = true;
            if (p._loop === false) {
                p.loop();
            }
        });
    }



    function getHoverTargets() {
        // Return hover check functions for cursor management
        const targets = [];

        if (mode === 'collections') {
            // Add collection card hover checks
            collectionCards.forEach(card => {
                targets.push(() => isPointInRect(p.mouseX, p.mouseY, card.x, card.y, card.width, card.height));
            });
        }

        return targets;
    }

    function isPointInRect(px, py, x, y, w, h) {
        return px >= x && px <= x + w && py >= y && py <= y + h;
    }
};

export const photoSketch = (node, options = {}) => {
    return new p5((p) => sketch(p, options), node);
};
