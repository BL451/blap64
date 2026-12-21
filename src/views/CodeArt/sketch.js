import { getViewportSize, UITriangleButton, easeInCubic, smoothFollow, updateCursor, widthCheck } from "../../utils";
import { turnToward } from "./spin.js";
import { createTap, blockTouchScroll } from "../elements/tap.js";
import { hubLayout, labelZone, inZone } from "./hub-layout.js";

const ROUTES = ['/interactive/works', '/interactive/td-reel'];
const LABELS = ["WORKS", "TOUCHDESIGNER\nREEL"];

export const sketch = function (p) {
    let ui = [];
    let short = 128;
    let smoothX = 0;
    let smoothY = 0;
    let mobile = false;
    let cx, cy, r;
    let spin = null;
    let zones = [];
    let navigating = null;
    const tap = createTap();

    let unblockTouch = () => {};

    p.setup = function setup() {
        p.noCanvas();
        p.pixelDensity(1);
        const s = getViewportSize();
        mobile = widthCheck(s.width);
        p.createCanvas(s.width, s.height);
        short = p.min(s.width, s.height);
        cx = 0.5 * p.width;
        cy = 0.5 * p.height;
        layoutUI();
        document.documentElement.classList.add('page-locked');
        p.background(23);
        p.textAlign(p.CENTER, p.CENTER);
        p.strokeCap(p.PROJECT);
        // p5 in instance mode doesn't seem to work well with elements in a shadow root and doesn't remove the "p5_loading" div by itself
        let bg = document.getElementById("bg");
        let loading_div = bg.shadowRoot.getElementById("p5_loading");
        if (loading_div) loading_div.remove();
        const canvas = bg.shadowRoot.querySelector('canvas');
        if (canvas) canvas.style.touchAction = 'none';
        unblockTouch = blockTouchScroll(canvas);
    };

    p.cleanupSketch = function cleanupSketch() {
        document.documentElement.classList.remove('page-locked');
        unblockTouch();
    };

    p.draw = function draw() {
        p.background(23);
        if (!mobile){
            smoothX = smoothFollow(p.mouseX, smoothX, 0.003*p.deltaTime);
            smoothY = smoothFollow(p.mouseY, smoothY, 0.003*p.deltaTime);
        } else {
            smoothX = p.width*0.5 + r * p.cos(-p.PI/2 + 0.001 * p.millis());
            smoothY = p.height*0.5 + r * p.sin(-p.PI / 2 + 0.001 * p.millis());
        }

        p.noFill();
        p.stroke(230);
        p.strokeWeight(1);
        ui.forEach((ui_element, index) => {
            const d = ui_element.dist(smoothX, smoothY);
            ui_element.cs.x = easeInCubic(p.map(d, 0, 0.5*p.width, 1, 0));
            ui_element.cs.y = easeInCubic(p.map(d, 0, 0.5*p.width, 1, 0));
            //p.strokeWeight(1 + 0.015*short*easeInCubic(p.map(l, 0, 0.5*p.width, 1, 0, true)));
            p.noFill();

            const isHovered = mobile ? (navigating ?? tap.pressed()) === index : ui_element.contains(p.mouseX, p.mouseY);
            const strokeColor = ui_element.getColor(isHovered);
            p.stroke(...strokeColor);
            ui_element.renderTriangle();

            // Text rendering
            p.noStroke();
            p.textFont('BPdotsSquareVF', {
                fontVariationSettings: `wght ${p.map(d/p.width, 1, 0, 100, 900, true)}`
            });

            const fillColor = ui_element.getColor(isHovered);
            p.fill(...fillColor);
            ui_element.textWriter.renderSequentialRandom(p.map(d, 100, 0.5*p.width, 1, 0, true));
        });
        renderDecor();

        // Update cursor based on hover state
        updateCursor(p, p.mouseX, p.mouseY, ui);
    };

    p.windowResized = function windowResized() {
        const s = getViewportSize();
        mobile = widthCheck(s.width);
        p.resizeCanvas(s.width, s.height);
        short = p.min(s.width, s.height);
        cx = 0.5*p.width;
        cy = 0.5 * p.height;
        layoutUI();
    };

    function targetAt(x, y) {
        const i = mobile ? zones.findIndex((z) => inZone(z, x, y)) : ui.findIndex((u) => u.contains(x, y));
        return i === -1 ? null : i;
    }

    p.mousePressed = function(event){
        if (event && (event.button !== 0 || event.isPrimary === false)) return;
        if (window.helpPopupOpen || window.contactPopupOpen || navigating !== null) {
            tap.cancel();
            return;
        }
        tap.down(p.mouseX, p.mouseY, targetAt(p.mouseX, p.mouseY));
    };

    p.mouseDragged = function(){
        tap.move(p.mouseX, p.mouseY);
        return false;
    };

    p.mouseReleased = function(event){
        if (event && (event.button !== 0 || event.isPrimary === false)) return;
        const index = tap.up(p.mouseX, p.mouseY, targetAt);
        if (index === null || !window.appRouter) return;
        navigating = index;
        setTimeout(() => window.appRouter.navigate(ROUTES[index]), 500);
    };

    function layoutUI(){
        ui.length = 0;
        const layout = hubLayout(p.width, p.height, mobile);
        r = layout.r;
        const { size, font } = layout;

        ui.push(new UITriangleButton(p, cx, cy - r, size, size, 0.01*p.width, 0.01*p.width, -0.5*p.PI, LABELS[0], font));
        ui[0].setTextOffset(0, -0.9*r + 0.8*font);

        ui.push(new UITriangleButton(p, cx, cy + r, size, size, 0.01*p.width, 0.01*p.width, 0.5*p.PI, LABELS[1], font));
        ui[1].setTextOffset(0, 0.9*r);

        zones = ui.map((u, i) => {
            const lines = LABELS[i].split('\n');
            const chars = Math.max(...lines.map((l) => l.length));
            return labelZone(u.p.x, u.p.y, u.textWriter.p.y, lines.length, font, chars, size, i === 0);
        });
    }

    function renderDecor(){
        const t = 0.0003 * p.millis();
        p.noFill();
        p.stroke(230);
        p.strokeWeight(1);
        let m = p.createVector(smoothX, smoothY);
        let c = p.createVector(cx, cy);
        let new_v = p5.Vector.sub(m, c);
        const h = new_v.heading();
        let new_cx = cx + 0.1 * p.min(new_v.mag(), 3*r) * p.cos(h);
        let new_cy = cy + 0.1 * p.min(new_v.mag(), 3*r) * p.sin(h);
        p.circle(new_cx, new_cy, 0.5 * r);
        spin = turnToward(spin, h, p.deltaTime);
        let a_mod = -spin;
        let a0 = a_mod + zcn(t);
        let a1 = 2*p.PI / 3 + a_mod + zcn(t);
        let a2 = 4 * p.PI / 3 + a_mod + zcn(t);
        let c00 = radialToCartesian(0.2 * r, a0);
        let c01 = radialToCartesian(0.3 * r, a0);
        let c10 = radialToCartesian(0.2 * r, a1);
        let c11 = radialToCartesian(0.3 * r, a1);
        let c20 = radialToCartesian(0.2 * r, a2);
        let c21 = radialToCartesian(0.3 * r, a2);
        p.line(new_cx + c00.x, new_cy + c00.y, new_cx + c01.x, new_cy + c01.y);
        p.line(new_cx + c10.x, new_cy + c10.y, new_cx + c11.x, new_cy + c11.y);
        p.line(new_cx + c20.x, new_cy + c20.y, new_cx + c21.x, new_cy + c21.y);
        a_mod = p.abs(a_mod);
        for (let i = 0; i < 3; i++){
            let ad = p.PI * zcn(0.1 * a_mod + 0.0003 * p.millis());
            a0 = i * p.TWO_PI / 3 + 0.6 * p.PI / 6 + a_mod + ad;
            a1 = i * p.TWO_PI / 3 + 1.4 * p.PI / 6 + a_mod + ad;
            c00 = radialToCartesian(0.5*r, a0);
            c01 = radialToCartesian(0.5*r, a1);
            p.line(new_cx + c00.x, new_cy + c00.y, new_cx + c01.x, new_cy + c01.y);
            let lm = (0.02 * a_mod/p.PI) + 0.02;
            let rmi = (0.5 - lm) * r;
            let rmo = (0.5 + lm) * r;
            c00 = radialToCartesian(rmi, a0);
            c01 = radialToCartesian(rmo, a0);
            p.line(new_cx + c00.x, new_cy + c00.y, new_cx + c01.x, new_cy + c01.y);
            c00 = radialToCartesian(rmi, a1);
            c01 = radialToCartesian(rmo, a1);
            p.line(new_cx + c00.x, new_cy + c00.y, new_cx + c01.x, new_cy + c01.y);
        }

    }

    function radialToCartesian(r, a){
        return { x: r * p.cos(a), y: -r * p.sin(a) };
    }

    function zcn(x=0, y=0, z=0){
        return 2*(p.noise(x, y, z)-0.5);
    }
};

export const codeartSketch = (node) => {
    return new p5(sketch, node);
};
