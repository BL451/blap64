import { drawPillarMark } from "./pillar-mark.js";
import { widthCheck, getMediaPath, isVideoFile, calculateCropDimensions, isDesktopOnly } from "../../utils";

const DELIVERY = {
    'site-specific': { label: 'SITE-SPECIFIC', color: [230, 230, 230] },
    'portable': { label: 'PORTABLE', color: [74, 144, 230] },
    'performance': { label: 'PERFORMANCE', color: [230, 230, 230] }
};

const FADE_MS = 300;
const ARROW_SIZE = 35;
const ARROW_SPACING = 80;

export function createProjectCard(p, { pillars = [], onClose = () => {}, onNavigate = () => {}, onSelect = () => {}, getPosition = () => null } = {}) {
    let work = null;
    let parents = [];
    let alpha = 0;
    let targetAlpha = 0;
    let fadeStart = 0;
    let fading = false;

    let galleryScrollX = 0;
    let targetGalleryScrollX = 0;
    let galleryDragging = false;
    let galleryDragStartX = 0;
    let galleryStartScrollX = 0;

    let bodyScrollY = 0;
    let targetBodyScrollY = 0;
    let bodyDragging = false;
    let bodyDragStartY = 0;
    let bodyDragStartX = 0;
    let bodyStartScrollY = 0;

    let layout = null;
    let galleryVelocity = 0;
    let bodyVelocity = 0;
    let dragTrack = null;

    function trackStart(v) {
        dragTrack = { last: v, t: p.millis(), v: 0 };
    }

    function trackMove(v) {
        if (!dragTrack) return;
        const now = p.millis();
        const dt = Math.max(1, now - dragTrack.t);
        dragTrack.v = 0.7 * ((v - dragTrack.last) / dt) + 0.3 * dragTrack.v;
        dragTrack.last = v;
        dragTrack.t = now;
    }

    function trackEnd() {
        const v = dragTrack && p.millis() - dragTrack.t < 80 ? p.constrain(dragTrack.v, -4, 4) : 0;
        dragTrack = null;
        return v;
    }

    function coast(target, velocity, min, max) {
        if (Math.abs(velocity) <= 0.02) return [target, 0];
        let t = target + velocity * p.deltaTime;
        let v = velocity * Math.pow(0.95, p.deltaTime / 16);
        if (t > max || t < min) {
            t = p.constrain(t, min, max);
            v = 0;
        }
        return [t, v];
    }

    const loadedMedia = new Map();
    const mediaBeingLoaded = new Set();
    const loadedMediaForWork = new Map();

    let expandedIndex = null;
    let expandedAlpha = 0;
    let targetExpandedAlpha = 0;
    let expandedStart = 0;
    let expandedFading = false;
    let nativeVideoElement = null;

    const pillarById = new Map(pillars.map(pl => [pl.id, pl]));

    function headFont(weight) {
        p.textFont('BPdotsSquareVF', { fontVariationSettings: `wght ${weight}` });
    }

    function bodyFont() {
        p.textFont('ZxGamut', { fontVariationSettings: `wght 400` });
    }

    function wrap(text, maxWidth) {
        const lines = [];
        for (const para of String(text).split('\n')) {
            const words = para.split(/\s+/).filter(Boolean);
            if (!words.length) {
                lines.push('');
                continue;
            }
            let line = words[0];
            for (let i = 1; i < words.length; i++) {
                const test = line + ' ' + words[i];
                if (p.textWidth(test) <= maxWidth) line = test;
                else {
                    lines.push(line);
                    line = words[i];
                }
            }
            lines.push(line);
        }
        return lines;
    }

    function getCardDimensions() {
        const isMobile = widthCheck(p.width);
        const width = isMobile ? p.width * 0.95 : p.width * 0.82;
        const height = isMobile ? p.height * 0.88 : p.height * 0.82;
        const x = (p.width - width) / 2;
        const y = isMobile ? (p.height - height) / 2 - 40 : (p.height - height) / 2 - 20;
        return { width, height, x, y, isMobile };
    }

    function buildLayout() {
        const c = getCardDimensions();
        const m = c.isMobile;
        const pad = m ? 20 : 24;
        const closeSize = m ? 40 : 30;
        const sizes = m
            ? { name: 22, badge: 10, hook: 14, label: 10, value: 12, concept: 12 }
            : { name: 32, badge: 13, hook: 20, label: 12, value: 15, concept: 16 };
        const innerX = c.x + pad;
        const innerW = c.width - 2 * pad;
        let y = c.y + pad;

        const hasImages = work.images && work.images.length > 0;
        let gallery = null;
        if (hasImages) {
            const h = m ? c.height * 0.28 : c.height * 0.38;
            gallery = { x: innerX, y, w: m ? innerW : innerW - closeSize - 10, h };
            y += h + (m ? 12 : 18);
        }

        const delivery = DELIVERY[work.delivery] || null;
        headFont(700);
        p.textSize(sizes.badge);
        const badgeW = delivery ? p.textWidth(delivery.label) + (m ? 14 : 20) : 0;
        const badgeH = sizes.badge + (m ? 10 : 12);
        const headerRight = innerX + innerW - (hasImages || m ? 0 : closeSize + 10);
        headFont(900);
        p.textSize(sizes.name);
        const nameLines = wrap(work.name || work.slug, headerRight - innerX - badgeW - (badgeW ? 12 : 0));
        const nameY = y;
        const badge = delivery ? { x: headerRight - badgeW, y: nameY + (sizes.name * 1.15 - badgeH) / 2, w: badgeW, h: badgeH, ...delivery } : null;
        y += nameLines.length * sizes.name * 1.15 + (m ? 4 : 8);

        let hookLines = [];
        const hookY = y;
        if (work.hook) {
            bodyFont();
            p.textSize(sizes.hook);
            hookLines = wrap(work.hook, innerW);
            y += hookLines.length * sizes.hook * 1.3 + (m ? 8 : 12);
        }

        const dividerY = y;
        y += m ? 12 : 16;
        const body = { x: innerX, y, w: innerW, h: c.y + c.height - pad - y };

        const specX = m ? 0 : innerW * 0.62 + 16;
        const specW = m ? innerW : innerW * 0.38 - 16;
        const conceptX = 0;
        const conceptW = m ? innerW : innerW * 0.62 - 16;
        const labelW = m ? 82 : 100;
        const valueW = specW - labelW;
        const valueLH = sizes.value * 1.35;

        const rows = [];
        const textRow = (label, value) => {
            if (!value) return;
            bodyFont();
            p.textSize(sizes.value);
            rows.push({ label, kind: 'text', lines: wrap(value, valueW) });
        };
        const specs = work.specs || {};
        textRow('TYPE', work.type);
        textRow('YEAR', work.year);
        textRow('LOCATION', work.location);
        textRow('EXHIBITED', specs.exhibited);
        textRow('TOOLS', specs.tools);
        textRow('FOOTPRINT', specs.footprint);
        const workPillars = (work.pillars || []).map(id => pillarById.get(id)).filter(Boolean);
        if (workPillars.length) rows.push({ label: 'PILLARS', kind: 'pillars', items: workPillars });
        if (parents.length) rows.push({ label: 'LINEAGE', kind: 'lineage', items: parents.map(pw => ({ slug: pw.slug, name: pw.name || pw.slug, arrow: pw.arrow || '←' })) });

        let ry = 0;
        for (const row of rows) {
            row.y = ry;
            const count = row.kind === 'text' ? row.lines.length : row.items.length;
            row.h = count * valueLH;
            ry += row.h + (m ? 6 : 10);
        }
        const specH = ry;

        bodyFont();
        p.textSize(sizes.concept);
        const conceptLH = sizes.concept * 1.4;
        const conceptLines = work.description ? wrap(work.description, conceptW) : [];
        const conceptTop = m ? specH + (rows.length ? 10 : 0) : 0;
        const conceptH = conceptLines.length * conceptLH;
        const contentH = m ? conceptTop + conceptH : Math.max(specH, conceptH);

        return {
            card: c, pad, closeSize, sizes, innerX, innerW, gallery, nameLines, nameY, badge, hookLines, hookY, dividerY, body,
            specX, labelW, valueLH, rows, conceptX, conceptTop, conceptLines, conceptLH, contentH,
            close: m
                ? { x: c.x + c.width - closeSize, y: c.y + c.height + 20 + (ARROW_SIZE - closeSize) / 2, w: closeSize, h: closeSize }
                : { x: c.x + c.width - closeSize - 10, y: c.y + 10, w: closeSize, h: closeSize }
        };
    }

    function getLayout() {
        if (!layout && work) layout = buildLayout();
        return layout;
    }

    function inRect(x, y, r) {
        return r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
    }

    function maxBodyScroll(L) {
        return Math.max(0, L.contentH - L.body.h);
    }

    function arrowRects(L) {
        const c = L.card;
        const y = c.y + c.height + (c.isMobile ? 20 : 15);
        const cx = c.x + c.width / 2;
        return {
            left: { x: cx - ARROW_SPACING - ARROW_SIZE / 2, y, w: ARROW_SIZE, h: ARROW_SIZE },
            right: { x: cx + ARROW_SPACING - ARROW_SIZE / 2, y, w: ARROW_SIZE, h: ARROW_SIZE },
            counter: { x: cx, y: y + ARROW_SIZE / 2 }
        };
    }

    function galleryGeometry(L) {
        const g = L.gallery;
        const pad = L.card.isMobile ? 8 : 10;
        const itemH = g.h - 2 * pad;
        const itemW = itemH * 1.5;
        const totalW = work.images.length * (itemW + pad) - pad;
        const maxScroll = Math.max(0, totalW - g.w + 2 * pad);
        return { pad, itemH, itemW, totalW, maxScroll, startX: g.x + pad, startY: g.y + pad };
    }

    function lineageHits(L) {
        const hits = [];
        const row = L.rows.find(r => r.kind === 'lineage');
        if (!row) return hits;
        headFont(600);
        p.textSize(L.sizes.value);
        row.items.forEach((item, i) => {
            const x = L.body.x + L.specX + L.labelW;
            const y = L.body.y + row.y + i * L.valueLH + bodyScrollY;
            const w = p.textWidth(item.arrow + ' ' + item.name.toUpperCase());
            if (y + L.valueLH >= L.body.y && y <= L.body.y + L.body.h) hits.push({ slug: item.slug, x, y, w, h: L.valueLH });
        });
        return hits;
    }

    function setDocumentOverlay(on) {
        const isMobile = widthCheck(p.width);
        document.body.style.overscrollBehavior = on ? 'none' : '';
        document.body.style.touchAction = on ? 'none' : '';
        if (on && screen.orientation && screen.orientation.lock) {
            try { screen.orientation.lock('portrait-primary').catch(() => {}); } catch (e) {}
        }
        if (!on && screen.orientation && screen.orientation.unlock) {
            try { screen.orientation.unlock(); } catch (e) {}
        }
        if (isMobile) {
            const breadcrumb = document.getElementById("breadcrumb-container");
            if (breadcrumb) breadcrumb.style.display = on ? 'none' : 'block';
        }
        for (const id of ["links-container", "contact-container"]) {
            const el = document.getElementById(id);
            if (el) el.style.display = on ? 'none' : 'block';
        }
        const theme = document.querySelector('meta[name="theme-color"]');
        if (theme) theme.content = on ? '#000000' : '#171717';
    }

    function resetScroll() {
        galleryScrollX = 0;
        targetGalleryScrollX = 0;
        galleryDragging = false;
        bodyScrollY = 0;
        targetBodyScrollY = 0;
        bodyDragging = false;
        galleryVelocity = 0;
        bodyVelocity = 0;
    }

    function setWork(next, nextParents = []) {
        work = next;
        parents = nextParents;
        layout = null;
        resetScroll();
        if (expandedIndex !== null) closeExpanded();
        loadMediaForWork(work);
    }

    function open(next, nextParents = []) {
        const wasOpen = targetAlpha === 255;
        setWork(next, nextParents);
        targetAlpha = 255;
        fadeStart = p.millis();
        fading = true;
        if (!wasOpen) setDocumentOverlay(true);
    }

    function close() {
        if (targetAlpha === 0) return;
        targetAlpha = 0;
        fadeStart = p.millis();
        fading = true;
        galleryDragging = false;
        bodyDragging = false;
        if (expandedIndex !== null) closeExpanded();
        loadedMedia.forEach(data => {
            if (data.type === 'video' && data.element && data.element.elt) data.element.elt.pause();
        });
        setDocumentOverlay(false);
    }

    function loadMediaForWork(w) {
        if (!w || !w.images || !w.images.length) return;
        cleanupUnusedMedia(w);
        for (const mediaItem of w.images) {
            const path = getMediaPath(mediaItem);
            if (!loadedMedia.has(path)) {
                const isVideo = isVideoFile(path);
                if (isVideo && !isDesktopOnly()) {
                    const thumb = w.thumbnails && w.thumbnails[mediaItem];
                    loadedMedia.set(path, thumb
                        ? { element: null, type: 'video-thumbnail-lazy', videoSrc: path, thumbnailPath: thumb, loaded: false }
                        : { element: null, type: 'video-placeholder', videoSrc: path, loaded: true });
                } else if (isVideo) {
                    loadVideoElement(path);
                } else {
                    loadedMedia.set(path, { element: null, type: 'image-lazy', imagePath: path, loaded: false });
                }
            }
            if (!loadedMediaForWork.has(w.slug)) loadedMediaForWork.set(w.slug, new Set());
            loadedMediaForWork.get(w.slug).add(path);
        }
    }

    function loadVideoElement(path) {
        if (!isDesktopOnly() || loadedMedia.has(path) || mediaBeingLoaded.has(path)) return;
        mediaBeingLoaded.add(path);
        let video = null;
        const markLoaded = () => {
            const current = loadedMedia.get(path);
            if (current && current.element === video && !current.loaded) {
                loadedMedia.set(path, { element: video, type: 'video', loaded: true });
                mediaBeingLoaded.delete(path);
            }
        };
        video = p.createVideo(path, markLoaded);
        loadedMedia.set(path, { element: video, type: 'video', loaded: false });
        video.hide();
        video.volume(0);
        video.elt.setAttribute('playsinline', true);
        video.elt.setAttribute('muted', true);
        video.elt.setAttribute('preload', 'metadata');
        video.loop();
        video.elt.addEventListener('canplay', markLoaded);
        setTimeout(markLoaded, 3000);
    }

    function releaseMedia(path) {
        const data = loadedMedia.get(path);
        if (data && data.type === 'video' && data.element && data.element.elt) {
            data.element.elt.pause();
            data.element.remove();
        }
        loadedMedia.delete(path);
        mediaBeingLoaded.delete(path);
    }

    function cleanupUnusedMedia(current) {
        loadedMediaForWork.forEach((paths, slug) => {
            if (current && slug === current.slug) return;
            paths.forEach(path => {
                releaseMedia(path);
            });
            loadedMediaForWork.delete(slug);
        });
    }

    function lazyLoadMedia(path) {
        const data = loadedMedia.get(path);
        if (!data || data.loaded || mediaBeingLoaded.has(path)) return;
        mediaBeingLoaded.add(path);
        if (data.type === 'video-thumbnail-lazy') {
            p.loadImage(data.thumbnailPath, (img) => {
                loadedMedia.set(path, { element: img, type: 'video-thumbnail', videoSrc: path, loaded: true });
                mediaBeingLoaded.delete(path);
            }, () => {
                loadedMedia.set(path, { element: null, type: 'video-placeholder', videoSrc: path, loaded: true });
                mediaBeingLoaded.delete(path);
            });
        } else if (data.type === 'image-lazy') {
            p.loadImage(data.imagePath, (img) => {
                loadedMedia.set(path, { element: img, type: 'image', loaded: true });
                mediaBeingLoaded.delete(path);
            }, () => mediaBeingLoaded.delete(path));
        }
    }

    function brackets(x, y, w, h, len, a) {
        p.noFill();
        p.stroke(230, a);
        p.strokeWeight(1.5);
        p.line(x, y, x + len, y); p.line(x, y, x, y + len);
        p.line(x + w, y, x + w - len, y); p.line(x + w, y, x + w, y + len);
        p.line(x, y + h, x + len, y + h); p.line(x, y + h, x, y + h - len);
        p.line(x + w, y + h, x + w - len, y + h); p.line(x + w, y + h, x + w, y + h - len);
    }

    function renderCloseButton(r, a) {
        const inset = r.w * 0.25;
        p.fill(50, 50, 50, 200 * (a / 255));
        p.stroke(200, a);
        p.strokeWeight(1);
        p.rect(r.x, r.y, r.w, r.h);
        p.strokeWeight(2);
        p.line(r.x + inset, r.y + inset, r.x + r.w - inset, r.y + r.h - inset);
        p.line(r.x + r.w - inset, r.y + inset, r.x + inset, r.y + r.h - inset);
    }

    function renderPlayIcon(x, y, size, a) {
        p.fill(0, 0, 0, 120 * (a / 255));
        p.noStroke();
        p.circle(x + size / 2, y + size / 2, size);
        p.fill(255, 255, 255, 180 * (a / 255));
        const t = size * 0.35;
        const cx = x + size / 2 + t * 0.1;
        const cy = y + size / 2;
        p.triangle(cx - t / 2, cy - t / 2, cx - t / 2, cy + t / 2, cx + t / 2, cy);
    }

    function renderArrowButton(r, direction, a) {
        p.fill(23, 23, 23, 200 * (a / 255));
        p.stroke(230, a);
        p.strokeWeight(2);
        p.rect(r.x, r.y, r.w, r.h);
        p.fill(230, a);
        p.noStroke();
        const cx = r.x + r.w / 2;
        const cy = r.y + r.h / 2;
        const aw = r.w * 0.3;
        const ah = r.w * 0.4;
        if (direction === 'left') p.triangle(cx - aw / 2, cy, cx + aw / 2, cy - ah / 2, cx + aw / 2, cy + ah / 2);
        else p.triangle(cx + aw / 2, cy, cx - aw / 2, cy - ah / 2, cx - aw / 2, cy + ah / 2);
    }

    function renderGallery(L) {
        const g = L.gallery;
        const isMobile = L.card.isMobile;
        const G = galleryGeometry(L);
        targetGalleryScrollX = p.constrain(targetGalleryScrollX, -G.maxScroll, 0);

        p.fill(0, 0, 0, 100 * (alpha / 255));
        p.stroke(230, alpha * 0.3);
        p.strokeWeight(1);
        p.rect(g.x, g.y, g.w, g.h);

        p.push();
        p.drawingContext.save();
        p.drawingContext.beginPath();
        p.drawingContext.rect(g.x, g.y, g.w, g.h);
        p.drawingContext.clip();

        work.images.forEach((mediaItem, index) => {
            const path = getMediaPath(mediaItem);
            const itemX = G.startX + index * (G.itemW + G.pad) + galleryScrollX;
            if (itemX + G.itemW < g.x || itemX > g.x + g.w) return;
            const data = loadedMedia.get(path);
            if (data && !data.loaded) lazyLoadMedia(path);

            if (data && data.loaded) {
                p.push();
                p.tint(255, alpha);
                try {
                    if (data.type === 'image' || data.type === 'video-thumbnail') {
                        const img = data.element;
                        const crop = calculateCropDimensions(img.width, img.height, G.itemW, G.itemH);
                        p.image(img, itemX, G.startY, G.itemW, G.itemH, crop.sourceX, crop.sourceY, crop.sourceWidth, crop.sourceHeight);
                    } else if (data.type === 'video') {
                        const video = data.element;
                        if (video.elt && (video.elt.readyState >= 1 || video.elt.videoWidth > 0)) {
                            const vw = video.elt.videoWidth || video.width || 1920;
                            const vh = video.elt.videoHeight || video.height || 1080;
                            const crop = calculateCropDimensions(vw, vh, G.itemW, G.itemH);
                            p.image(video, itemX, G.startY, G.itemW, G.itemH, crop.sourceX, crop.sourceY, crop.sourceWidth, crop.sourceHeight);
                        } else {
                            p.fill(40, 40, 40, 200 * (alpha / 255));
                            p.noStroke();
                            p.rect(itemX, G.startY, G.itemW, G.itemH);
                        }
                    } else if (data.type === 'video-placeholder') {
                        p.fill(23, 23, 23, 240 * (alpha / 255));
                        p.noStroke();
                        p.rect(itemX, G.startY, G.itemW, G.itemH);
                        const ps = G.itemW * 0.15;
                        renderPlayIcon(itemX + (G.itemW - ps) / 2, G.startY + (G.itemH - ps) / 2, ps, alpha);
                    }
                } catch (error) {
                    p.fill(80, 80, 80, 150 * (alpha / 255));
                    p.noStroke();
                    p.rect(itemX, G.startY, G.itemW, G.itemH);
                }
                p.pop();
            } else {
                p.fill(60, 60, 60, 120 * (alpha / 255));
                p.stroke(110, alpha * 0.4);
                p.strokeWeight(1);
                p.rect(itemX, G.startY, G.itemW, G.itemH);
                p.fill(180, alpha * 0.6);
                p.noStroke();
                p.textAlign(p.CENTER, p.CENTER);
                p.textSize(isMobile ? 6 : 12);
                p.text('•••', itemX + G.itemW / 2, G.startY + G.itemH / 2);
            }

            p.noFill();
            p.stroke(230, alpha * 0.6);
            p.strokeWeight(1);
            p.rect(itemX, G.startY, G.itemW, G.itemH);
        });

        if (G.totalW > g.w) {
            p.fill(230, alpha * 0.8);
            p.noStroke();
            const my = g.y + g.h / 2;
            if (galleryScrollX < -0.5) p.triangle(g.x + 5, my, g.x + 15, my - 5, g.x + 15, my + 5);
            if (galleryScrollX > -G.maxScroll + 0.5) p.triangle(g.x + g.w - 5, my, g.x + g.w - 15, my - 5, g.x + g.w - 15, my + 5);
        }

        p.drawingContext.restore();
        p.pop();
    }

    function renderHeader(L) {
        const s = L.sizes;
        p.textAlign(p.LEFT, p.TOP);
        p.noStroke();
        p.fill(230, alpha);
        headFont(900);
        p.textSize(s.name);
        L.nameLines.forEach((line, i) => p.text(line, L.innerX, L.nameY + i * s.name * 1.15));

        if (L.badge) {
            const b = L.badge;
            p.fill(b.color[0], b.color[1], b.color[2], 30 * (alpha / 255));
            p.noStroke();
            p.rect(b.x, b.y, b.w, b.h);
            brackets(b.x, b.y, b.w, b.h, Math.min(6, b.h / 3), alpha);
            p.noStroke();
            p.fill(b.color[0], b.color[1], b.color[2], alpha);
            headFont(700);
            p.textSize(s.badge);
            p.textAlign(p.CENTER, p.CENTER);
            p.text(b.label, b.x + b.w / 2, b.y + b.h / 2);
            p.textAlign(p.LEFT, p.TOP);
        }

        if (L.hookLines.length) {
            bodyFont();
            p.textSize(s.hook);
            p.fill(230, alpha * 0.85);
            L.hookLines.forEach((line, i) => p.text(line, L.innerX, L.hookY + i * s.hook * 1.3));
        }

        p.stroke(230, alpha * 0.35);
        p.strokeWeight(1);
        p.line(L.innerX, L.dividerY, L.innerX + L.innerW, L.dividerY);
        p.stroke(74, 144, 230, alpha);
        p.strokeWeight(2);
        p.line(L.innerX, L.dividerY, L.innerX + Math.min(60, L.innerW * 0.15), L.dividerY);
    }

    function renderBody(L) {
        const s = L.sizes;
        const b = L.body;
        if (!bodyDragging) [targetBodyScrollY, bodyVelocity] = coast(targetBodyScrollY, bodyVelocity, -maxBodyScroll(L), 0);
        bodyScrollY = bodyDragging ? targetBodyScrollY : p.lerp(bodyScrollY, targetBodyScrollY, 0.2);
        p.push();
        p.drawingContext.save();
        p.drawingContext.beginPath();
        p.drawingContext.rect(b.x, b.y, b.w, b.h);
        p.drawingContext.clip();
        p.textAlign(p.LEFT, p.TOP);
        p.noStroke();
        const top = b.y + bodyScrollY;

        bodyFont();
        p.textSize(s.concept);
        p.fill(230, alpha);
        L.conceptLines.forEach((line, i) => {
            const y = top + L.conceptTop + i * L.conceptLH;
            if (y + L.conceptLH >= b.y && y <= b.y + b.h) p.text(line, b.x + L.conceptX, y);
        });

        if (!L.card.isMobile && L.rows.length) {
            p.stroke(230, alpha * 0.2);
            p.strokeWeight(1);
            p.line(b.x + L.specX - 16, top, b.x + L.specX - 16, top + L.rows[L.rows.length - 1].y + L.rows[L.rows.length - 1].h);
            p.noStroke();
        }

        for (const row of L.rows) {
            const y = top + row.y;
            const vx = b.x + L.specX + L.labelW;
            headFont(600);
            p.textSize(s.label);
            p.fill(230, alpha * 0.5);
            p.text(row.label, b.x + L.specX, y + (s.value - s.label) * 0.5);
            if (row.kind === 'text') {
                bodyFont();
                p.textSize(s.value);
                p.fill(230, alpha);
                row.lines.forEach((line, i) => p.text(line, vx, y + i * L.valueLH));
            } else if (row.kind === 'pillars') {
                row.items.forEach((pl, i) => {
                    const ly = y + i * L.valueLH;
                    const box = Math.round(s.value * 1.2);
                    drawPillarMark(p, pl, vx, ly + (s.value - box) / 2, box, alpha);
                    p.textAlign(p.LEFT, p.TOP);
                    headFont(600);
                    p.textSize(s.value);
                    p.fill(pl.color[0], pl.color[1], pl.color[2], alpha);
                    p.text(pl.name, vx + box + 8, ly);
                });
            } else if (row.kind === 'lineage') {
                headFont(600);
                p.textSize(s.value);
                const hovered = lineageHits(L).find(h => inRect(p.mouseX, p.mouseY, h));
                row.items.forEach((item, i) => {
                    const lit = hovered && hovered.slug === item.slug;
                    p.fill(74, 144, 230, alpha * (lit ? 1 : 0.85));
                    p.text(item.arrow + ' ' + item.name.toUpperCase(), vx, y + i * L.valueLH);
                });
            }
        }

        p.drawingContext.restore();
        p.pop();

        const max = maxBodyScroll(L);
        if (max > 0) {
            const trackH = b.h;
            const thumbH = Math.max(24, trackH * (b.h / L.contentH));
            const thumbY = b.y + (trackH - thumbH) * (-bodyScrollY / max);
            p.stroke(230, alpha * 0.15);
            p.strokeWeight(2);
            p.line(b.x + b.w + L.pad / 2, b.y, b.x + b.w + L.pad / 2, b.y + trackH);
            p.stroke(74, 144, 230, alpha);
            p.line(b.x + b.w + L.pad / 2, thumbY, b.x + b.w + L.pad / 2, thumbY + thumbH);
        }
    }

    function renderArrows(L) {
        const A = arrowRects(L);
        renderArrowButton(A.left, 'left', alpha);
        renderArrowButton(A.right, 'right', alpha);
        const pos = getPosition(work.slug);
        p.fill(230, alpha);
        p.noStroke();
        p.textAlign(p.CENTER, p.CENTER);
        headFont(600);
        p.textSize(16);
        p.text(pos ? `${pos.index + 1} / ${pos.total}` : '—', A.counter.x, A.counter.y);
    }

    function expandedPath() {
        if (expandedIndex === null || !work || !work.images || expandedIndex >= work.images.length) return null;
        return getMediaPath(work.images[expandedIndex]);
    }

    function expandedGeometry() {
        const path = expandedPath();
        if (!path) return null;
        const data = loadedMedia.get(path);
        const isMobile = widthCheck(p.width);
        const maxW = isMobile ? p.width : p.width * 0.8;
        const maxH = p.height * 0.8;
        const native = isVideoFile(path) || (data && (data.type === 'video-placeholder' || data.type === 'video-thumbnail'));
        let ratio;
        if (native) {
            ratio = nativeVideoElement && nativeVideoElement.videoWidth && nativeVideoElement.videoHeight
                ? nativeVideoElement.videoWidth / nativeVideoElement.videoHeight : 16 / 9;
        } else if (data && data.loaded && data.element) {
            ratio = data.element.width / data.element.height;
        } else {
            return null;
        }
        const w = ratio > maxW / maxH ? maxW : maxH * ratio;
        const h = ratio > maxW / maxH ? maxW / ratio : maxH;
        const x = (p.width - w) / 2;
        const y = (p.height - h) / 2;
        const closeSize = isMobile ? 50 : 40;
        const closePad = isMobile ? 20 : 15;
        return {
            native, data, path, x, y, w, h,
            close: { x: (p.width - closeSize) / 2, y: y + h + closePad, w: closeSize, h: closeSize },
            outer: { x, y, w, h: h + closePad + closeSize }
        };
    }

    function openExpanded(index) {
        expandedIndex = index;
        targetExpandedAlpha = 255;
        expandedStart = p.millis();
        expandedFading = true;
    }

    function removeNativeVideo() {
        if (!nativeVideoElement) return;
        nativeVideoElement.pause();
        nativeVideoElement.removeAttribute('src');
        nativeVideoElement.blur();
        nativeVideoElement.remove();
        nativeVideoElement = null;
    }

    function closeExpanded() {
        targetExpandedAlpha = 0;
        expandedStart = p.millis();
        expandedFading = true;
        removeNativeVideo();
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    }

    function renderExpandedClose(r) {
        p.fill(0, 0, 0, 150 * (expandedAlpha / 255));
        p.stroke(255, expandedAlpha);
        p.strokeWeight(2);
        p.rect(r.x, r.y, r.w, r.h);
        p.strokeWeight(3);
        const inset = r.w * 0.3;
        p.line(r.x + inset, r.y + inset, r.x + r.w - inset, r.y + r.h - inset);
        p.line(r.x + r.w - inset, r.y + inset, r.x + inset, r.y + r.h - inset);
    }

    function renderExpanded() {
        const E = expandedGeometry();
        if (!E) return;
        p.fill(0, 0, 0, 200 * (expandedAlpha / 255));
        p.noStroke();
        p.rect(0, 0, p.width, p.height);

        if (E.native) {
            if (targetExpandedAlpha === 0) return;
            const src = E.data && E.data.videoSrc ? E.data.videoSrc : E.path;
            if (!nativeVideoElement || nativeVideoElement.src !== src) {
                removeNativeVideo();
                nativeVideoElement = document.createElement('video');
                nativeVideoElement.src = src;
                nativeVideoElement.controls = true;
                nativeVideoElement.preload = 'metadata';
                nativeVideoElement.setAttribute('playsinline', true);
                nativeVideoElement.muted = true;
                nativeVideoElement.disableRemotePlayback = true;
                nativeVideoElement.addEventListener('dblclick', (e) => { e.preventDefault(); e.stopPropagation(); });
                Object.assign(nativeVideoElement.style, { position: 'fixed', zIndex: '1000', backgroundColor: '#000', borderRadius: '8px' });
                document.body.appendChild(nativeVideoElement);
            }
            Object.assign(nativeVideoElement.style, {
                left: E.x + 'px', top: E.y + 'px', width: E.w + 'px', height: E.h + 'px', opacity: expandedAlpha / 255
            });
        } else {
            p.push();
            p.tint(255, expandedAlpha);
            p.image(E.data.element, E.x, E.y, E.w, E.h);
            p.pop();
        }
        renderExpandedClose(E.close);
    }

    function updateFades() {
        if (fading) {
            const t = p.constrain((p.millis() - fadeStart) / FADE_MS, 0, 1);
            alpha = p.lerp(alpha, targetAlpha, t);
            if (t >= 1) {
                fading = false;
                alpha = targetAlpha;
                if (targetAlpha === 0) {
                    work = null;
                    layout = null;
                    cleanupUnusedMedia(null);
                }
            }
        }
        if (!galleryDragging && galleryVelocity && work && layout && layout.gallery) {
            [targetGalleryScrollX, galleryVelocity] = coast(targetGalleryScrollX, galleryVelocity, -galleryGeometry(layout).maxScroll, 0);
        }
        if (!galleryDragging) galleryScrollX = p.lerp(galleryScrollX, targetGalleryScrollX, galleryVelocity ? 0.35 : 0.1);
        if (expandedFading) {
            const t = p.constrain((p.millis() - expandedStart) / FADE_MS, 0, 1);
            expandedAlpha = p.lerp(expandedAlpha, targetExpandedAlpha, t);
            if (t >= 1) {
                expandedFading = false;
                expandedAlpha = targetExpandedAlpha;
                if (targetExpandedAlpha === 0) {
                    expandedIndex = null;
                    removeNativeVideo();
                }
            }
        }
    }

    function render() {
        updateFades();
        if (!work || alpha <= 0) return;
        const L = getLayout();
        const c = L.card;

        p.fill(0, 0, 0, (c.isMobile ? 215 : 170) * (alpha / 255));
        p.noStroke();
        p.rect(0, 0, p.width, p.height);
        p.fill(23, 23, 23, 240 * (alpha / 255));
        p.stroke(230, alpha);
        p.strokeWeight(2);
        p.rect(c.x, c.y, c.width, c.height);
        brackets(c.x - 6, c.y - 6, c.width + 12, c.height + 12, 18, alpha * 0.6);

        renderCloseButton(L.close, alpha);
        if (L.gallery) renderGallery(L);
        renderHeader(L);
        renderBody(L);
        renderArrows(L);

        if (expandedIndex !== null || expandedAlpha > 0) renderExpanded();
    }

    function mousePressed(x, y) {
        if (!work || targetAlpha === 0) return false;
        if (expandedIndex !== null) {
            const E = expandedGeometry();
            if (!E || inRect(x, y, E.close) || !inRect(x, y, E.outer)) closeExpanded();
            return true;
        }
        const L = getLayout();
        if (inRect(x, y, L.close)) {
            close();
            onClose();
            return true;
        }
        const A = arrowRects(L);
        if (inRect(x, y, A.left)) { onNavigate(-1); return true; }
        if (inRect(x, y, A.right)) { onNavigate(1); return true; }
        if (L.gallery && inRect(x, y, L.gallery)) {
            galleryDragging = true;
            galleryDragStartX = x;
            galleryStartScrollX = galleryScrollX;
            galleryVelocity = 0;
            trackStart(x);
            return true;
        }
        if (inRect(x, y, L.body)) {
            bodyDragging = true;
            bodyDragStartY = y;
            bodyDragStartX = x;
            bodyStartScrollY = targetBodyScrollY;
            bodyVelocity = 0;
            trackStart(y);
            return true;
        }
        const c = L.card;
        if (!inRect(x, y, { x: c.x, y: c.y, w: c.width, h: c.height })) {
            close();
            onClose();
        }
        return true;
    }

    function keyPressed(key) {
        if (!work || targetAlpha === 0) return false;
        if (expandedIndex !== null) {
            if (key === 'Escape') { closeExpanded(); return true; }
            if ((key === 'ArrowLeft' || key === 'ArrowRight') && work.images && work.images.length > 1) {
                const n = work.images.length;
                const next = (expandedIndex + (key === 'ArrowRight' ? 1 : -1) + n) % n;
                removeNativeVideo();
                lazyLoadMedia(getMediaPath(work.images[next]));
                expandedIndex = next;
                return true;
            }
            return key === 'ArrowLeft' || key === 'ArrowRight';
        }
        if (key === 'ArrowLeft') { onNavigate(-1); return true; }
        if (key === 'ArrowRight') { onNavigate(1); return true; }
        if (key === 'Escape') { close(); onClose(); return true; }
        return false;
    }

    function mouseDragged(x, y) {
        if (!work) return;
        if (galleryDragging) {
            galleryScrollX = galleryStartScrollX + (x - galleryDragStartX);
            targetGalleryScrollX = galleryScrollX;
            trackMove(x);
        } else if (bodyDragging) {
            const L = getLayout();
            targetBodyScrollY = p.constrain(bodyStartScrollY + (y - bodyDragStartY), -maxBodyScroll(L), 0);
            bodyScrollY = targetBodyScrollY;
            trackMove(y);
        }
    }

    function mouseReleased(x, y) {
        if (!work) return;
        const L = getLayout();
        if (galleryDragging) {
            galleryDragging = false;
            const fling = trackEnd();
            const G = galleryGeometry(L);
            if (Math.abs(x - galleryDragStartX) < 5) {
                for (let i = 0; i < work.images.length; i++) {
                    const itemX = G.startX + i * (G.itemW + G.pad) + galleryScrollX;
                    if (inRect(x, y, { x: itemX, y: G.startY, w: G.itemW, h: G.itemH })) {
                        openExpanded(i);
                        break;
                    }
                }
            }
            targetGalleryScrollX = p.constrain(targetGalleryScrollX, -G.maxScroll, 0);
            if (Math.abs(x - galleryDragStartX) >= 5 && targetGalleryScrollX === galleryScrollX) galleryVelocity = fling;
        } else if (bodyDragging) {
            bodyDragging = false;
            bodyVelocity = trackEnd();
            if (Math.abs(y - bodyDragStartY) < 5 && Math.abs(x - bodyDragStartX) < 5) {
                const hit = lineageHits(L).find(h => inRect(x, y, h));
                if (hit) onSelect(hit.slug);
            }
        }
    }

    function mouseWheel(deltaY, x, y) {
        if (!work || targetAlpha === 0) return false;
        if (expandedIndex !== null) return true;
        const L = getLayout();
        if (L.gallery && inRect(x, y, L.gallery)) {
            const G = galleryGeometry(L);
            targetGalleryScrollX = p.constrain(targetGalleryScrollX - deltaY * 2, -G.maxScroll, 0);
            return true;
        }
        targetBodyScrollY = p.constrain(targetBodyScrollY - deltaY, -maxBodyScroll(L), 0);
        return true;
    }

    function hoverCursor(x, y) {
        if (!work || targetAlpha === 0) return false;
        if (expandedIndex !== null) {
            const E = expandedGeometry();
            return !!(E && inRect(x, y, E.close));
        }
        const L = getLayout();
        const A = arrowRects(L);
        if (inRect(x, y, L.close) || inRect(x, y, A.left) || inRect(x, y, A.right)) return true;
        if (L.gallery && inRect(x, y, L.gallery)) {
            const G = galleryGeometry(L);
            for (let i = 0; i < work.images.length; i++) {
                const itemX = G.startX + i * (G.itemW + G.pad) + galleryScrollX;
                if (inRect(x, y, { x: itemX, y: G.startY, w: G.itemW, h: G.itemH })) return true;
            }
        }
        return lineageHits(L).some(h => inRect(x, y, h));
    }

    function resize() {
        layout = null;
        if (work) {
            const L = getLayout();
            targetBodyScrollY = p.constrain(targetBodyScrollY, -maxBodyScroll(L), 0);
            bodyScrollY = targetBodyScrollY;
        }
    }

    function cleanup() {
        removeNativeVideo();
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        loadedMedia.forEach(data => {
            if (data.type === 'video' && data.element) {
                if (data.element.pause) data.element.pause();
                if (data.element.remove) data.element.remove();
            }
        });
        loadedMedia.clear();
        mediaBeingLoaded.clear();
        loadedMediaForWork.clear();
        if (targetAlpha === 255) setDocumentOverlay(false);
        const theme = document.querySelector('meta[name="theme-color"]');
        if (theme) theme.content = '#171717';
        work = null;
        layout = null;
        alpha = 0;
        targetAlpha = 0;
        expandedIndex = null;
        expandedAlpha = 0;
    }

    return {
        open,
        close,
        setWork,
        isOpen: () => !!work && targetAlpha === 255,
        isVisible: () => !!work && (targetAlpha === 255 || alpha > 0),
        currentSlug: () => (work ? work.slug : null),
        render,
        mousePressed,
        keyPressed,
        mouseDragged,
        mouseReleased,
        mouseWheel,
        hoverCursor,
        resize,
        cleanup
    };
}
