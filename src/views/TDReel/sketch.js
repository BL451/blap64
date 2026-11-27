import { getViewportSize, widthCheck } from "../../utils";

export const sketch = function (p) {
    let mobile = false;

    p.setup = function setup() {
        p.noCanvas();
        p.pixelDensity(1);
        const s = getViewportSize();
        mobile = widthCheck(s.width);
        p.createCanvas(s.width, s.height);
        p.frameRate(15);
        if (mobile) p.noLoop();
        const bg = document.getElementById("bg");
        const loading = bg && bg.shadowRoot && bg.shadowRoot.getElementById("p5_loading");
        if (loading) loading.remove();
    };

    p.draw = function draw() {
        p.background(23);
        drawBrackets();
        if (!mobile) drawScanLine();
    };

    function drawBrackets() {
        const inset = 20;
        const len = mobile ? 14 : 22;
        p.stroke(230, 140);
        p.strokeWeight(1);
        p.noFill();
        const w = p.width, h = p.height;
        p.line(inset, inset, inset + len, inset);
        p.line(inset, inset, inset, inset + len);
        p.line(w - inset, inset, w - inset - len, inset);
        p.line(w - inset, inset, w - inset, inset + len);
        p.line(inset, h - inset, inset + len, h - inset);
        p.line(inset, h - inset, inset, h - inset - len);
        p.line(w - inset, h - inset, w - inset - len, h - inset);
        p.line(w - inset, h - inset, w - inset, h - inset - len);
    }

    function drawScanLine() {
        const y = ((p.millis() / 6000) % 1) * p.height;
        p.noStroke();
        p.fill(74, 144, 230, 20);
        p.rect(0, y, p.width, 2);
    }

    p.windowResized = function windowResized() {
        const s = getViewportSize();
        p.resizeCanvas(s.width, s.height);
        mobile = widthCheck(s.width);
        if (mobile) { p.noLoop(); p.redraw(); } else p.loop();
    };

    p.cleanupSketch = function () {
        p.noLoop();
    };
};

export const reelSketch = (node) => {
    return new p5(sketch, node);
};
