import { smoothFollow, easeInCubic, mobileCheck, safeAreaInsets, loadGoogleFontSet, injectFontLink, getViewportSize, AnimationManager, UICornerBoxButton, UIArcButton, UITriangleButton, UIHexButton, UILinesButton, TextWriter, updateCursor } from "../../utils";
import { homeLayout } from "./home-layout.js";

// Home sketch with animation support
// options.skipAnimations: boolean - when true, skips intro animations and shows final state immediately
// This is automatically enabled when navigating back via browser back/forward buttons
// or can be manually enabled via URL parameter ?skipAnimations=true
export const sketch = function (p, options = {}) {
	let ui = [];
    let ui_opacity = 0;
	let smoothX, smoothY;
	let short;
    let intro_texts = [];
    let animation_states = [];
    let animation_manager;
    let font_sizes;
    let mobile = false;
    let skipAnimations = options.skipAnimations || false;
    let layout;

	p.setup = async function() {
        p.noCanvas();
	    const s = getViewportSize();
		p.createCanvas(s.width, s.height);
		layout = homeLayout(p.width, p.height, mobileCheck(), safeAreaInsets());
		mobile = layout.mobile;
		p.background(23);
		p.noFill();
		p.stroke(230);
		p.strokeWeight(4);
		p.strokeCap(p.PROJECT);
		// Font already loaded via CSS
		p.textAlign(p.CENTER, p.CENTER);
		short = p.min(p.width, p.height);
		createButtons();
		smoothX = p.width/2;
		smoothY = p.height/2;
        p.mouseX = smoothX;
        p.mouseY = smoothY;
		p.textFont('BPdotsSquareVF', {
            fontVariationSettings: `wght 900`
        });
        font_sizes = layout.fonts;
        createIntroTexts("HELLO, FRIEND.");

        animation_states = !mobile ? [
            {
                "start_time": 500,
                "duration": 1000,
                "idx": 0,
                "fn": intro_texts[0].renderSequentialRandom.bind(intro_texts[0]),
                "args": [],
                "persist": true,
            },
            {
                "start_time": 3000,
                "duration": 1000,
                "idx": 0,
                "fn": intro_texts[0].renderTransition.bind(intro_texts[0]),
                "args": ["HELLO, FRIEND.", "My name is Benjamin Lappalainen"],
                "persist": true,
            },
            {
                "start_time": 4000,
                "duration": 500,
                "idx": 1,
                "fn": intro_texts[1].renderSequentialRandom.bind(intro_texts[1]),
                "args": [],
                "persist": true,
            },
            {
                "start_time": 4750,
                "duration": 2000,
                "idx": 2,
                "fn": intro_texts[2].renderSequentialRandom.bind(intro_texts[2]),
                "args": [],
                "persist": true,
            },
            {
                "start_time": 7250,
                "duration": 1000,
                "idx": 4,
                "fn": intro_texts[3].renderSequentialRandom.bind(intro_texts[3]),
                "args": [],
                "persist": true,
            },
            {
                "start_time": 5000,
                "duration": 1000,
                "idx": 0,
                "fn": intro_texts[0].renderTransition.bind(intro_texts[0]),
                "args": ["My name is Benjamin Lappalainen", "Benjamin Lappalainen"],
                "persist": true,
            },
            {
                "start_time": 7000,
                "duration": 250,
                "idx": 0,
                "fn": intro_texts[0].renderTransition.bind(intro_texts[0]),
                "args": ["Benjamin Lappalainen", "BLAP"],
                "persist": true,
            },
            {
                "start_time": 7500,
                "duration": 250,
                "idx": 0,
                "fn": intro_texts[0].renderTransition.bind(intro_texts[0]),
                "args": ["BLAP", "BLAP64"],
                "persist": true,
            },
            {
                "start_time": 4000,
                "duration": 1000,
                "idx": 3,
                "fn": setUIOpacity,
                "args": [],
                "persist": false,
            }
        ] : [
            {
                "start_time": 500,
                "duration": 1000,
                "idx": 0,
                "fn": intro_texts[0].renderSequentialRandom.bind(intro_texts[0]),
                "args": [],
                "persist": true,
            },
            {
                "start_time": 3000,
                "duration": 1000,
                "idx": 0,
                "fn": intro_texts[0].renderTransition.bind(intro_texts[0]),
                "args": ["HELLO, FRIEND.", "My name is Benjamin Lappalainen"],
                "persist": true,
            },
            {
                "start_time": 5500,
                "duration": 500,
                "idx": 1,
                "fn": intro_texts[1].renderSequentialRandom.bind(intro_texts[1]),
                "args": [],
                "persist": true,
            },
            {
                "start_time": 6250,
                "duration": 2000,
                "idx": 2,
                "fn": intro_texts[2].renderSequentialRandom.bind(intro_texts[2]),
                "args": [],
                "persist": true,
            },
            {
                "start_time": 8750,
                "duration": 1000,
                "idx": 4,
                "fn": intro_texts[3].renderSequentialRandom.bind(intro_texts[3]),
                "args": [],
                "persist": true,
            },
            {
                "start_time": 4500,
                "duration": 1000,
                "idx": 0,
                "fn": intro_texts[0].renderTransition.bind(intro_texts[0]),
                "args": ["My name is Benjamin Lappalainen", "Benjamin Lappalainen"],
                "persist": true,
            },
            {
                "start_time": 7000,
                "duration": 250,
                "idx": 0,
                "fn": intro_texts[0].renderTransition.bind(intro_texts[0]),
                "args": ["Benjamin Lappalainen", "BLAP"],
                "persist": true,
            },
            {
                "start_time": 7500,
                "duration": 250,
                "idx": 0,
                "fn": intro_texts[0].renderTransition.bind(intro_texts[0]),
                "args": ["BLAP", "BLAP64"],
                "persist": true,
            },
            {
                "start_time": 4000,
                "duration": 1000,
                "idx": 3,
                "fn": setUIOpacity,
                "args": [],
                "persist": false,
            }
        ];
        animation_manager = new AnimationManager(animation_states);

        // Skip animations if requested
        if (skipAnimations) {
            // Set final states immediately
            intro_texts[0].t = "BLAP64";
            intro_texts[1].t = "I play many roles:";
            intro_texts[2].t = "CREATIVE TECHNOLOGIST\nARTIST\nEDUCATOR";
            intro_texts[3].t = "and more...";
            ui_opacity = 255;
            animation_manager.t = 999999;
        }

        window.addEventListener("focus", (event) => {
            if (p.millis() > 5000){
                setUIOpacity(1);
            }
        });
	}

	p.draw = function() {
	    // deltaTime allows us to be framerate agnostic for animation speed
		if (!mobile){
            smoothX = p.constrain(smoothFollow(p.mouseX, smoothX, 0.003*p.deltaTime), 0, p.width);
            smoothY = p.constrain(smoothFollow(p.mouseY, smoothY, 0.003*p.deltaTime), 0, p.height);
		} else {
            smoothX = layout.orbit.x + layout.orbit.r * p.cos(0.0006 * p.millis());
            smoothY = layout.orbit.y + layout.orbit.r * p.sin(0.0006 * p.millis());
		}
		p.clear();
		p.background(23);
        p.textAlign(p.CENTER, p.CENTER);
        ui.forEach((ui_element) => {
            const d = ui_element.dist(smoothX, smoothY);
            ui_element.cs.x = easeInCubic(p.map(d, 0, 0.5*p.width, 1, 0));
            ui_element.cs.y = easeInCubic(p.map(d, 0, 0.5*p.width, 1, 0));
            p.strokeWeight(1 + 0.015*short*easeInCubic(p.map(d, 0, 0.5*p.width, 1, 0, true)));
            p.noFill();
            if (ui_element.contains(p.mouseX, p.mouseY)){
                p.stroke(230, 20, 20, ui_opacity);
            } else {
                p.stroke(230, ui_opacity);
            }
            ui_element.render();

            // Text rendering
            p.noStroke();
            p.textFont('BPdotsSquareVF', {
                fontVariationSettings: `wght ${p.map(d/p.width, 1, 0, 100, 900, true)}`
            });
            if (ui_element.contains(p.mouseX, p.mouseY)){
                p.fill(230, 20, 20, ui_opacity);
            } else {
                p.fill(230, ui_opacity);
            }
            ui_element.textWriter.renderSequentialRandom(p.map(d, 100, mobile ? p.width : 0.5*p.width, 1, 0, true));
        });
        p.noFill();
        p.stroke(230);
        p.strokeWeight(2);
        p.noStroke();
        p.fill(230);
        p.textAlign(p.LEFT, p.TOP);
        p.textFont('BPdotsSquareVF', {
            fontVariationSettings: `wght 900`
        });
        if (animation_manager.t > 10000){
            intro_texts[0].renderTransition(p.map(intro_texts[0].dist(smoothX, smoothY), 100, 250, 0, 1, true), "Benjamin Lappalainen", "BLAP64");
            intro_texts[1].render();
            intro_texts[2].render();
            intro_texts[3].render();
        } else {
            animation_manager.execute(p);
        }

        // Update cursor based on hover state
        updateCursor(p, p.mouseX, p.mouseY, ui);
	}

	p.mousePressed = function(event){
	    if (event && event.button !== 0) {
            return;
        }

        // Block all interactions if help popup is open
        if (window.helpPopupOpen || window.contactPopupOpen) {
            return;
        }

        // Skip intro animations if they're still running
        if (ui_opacity < 128 && !skipAnimations) {
            skipAnimations = true;
            // Set final states immediately
            intro_texts[0].t = "BLAP64";
            intro_texts[1].t = "I play many roles:";
            intro_texts[2].t = "CREATIVE TECHNOLOGIST\nARTIST\nEDUCATOR";
            intro_texts[3].t = "and more...";
            ui_opacity = 255;
            animation_manager.t = 999999;
            return;
        }

	    if (ui_opacity < 128){
            return;
		}
        const ANIMATION_DELAY = 500;
        ui.forEach((ui_element, index) => {
			if (ui_element.contains(p.mouseX, p.mouseY)){
				// Navigate based on which UI element was clicked
				if (window.appRouter) {
					switch(index) {
						case 0: // First button - INTERACTIVE
						    setTimeout(() => {
    							window.appRouter.navigate('/interactive');
    						}, ANIMATION_DELAY);
							break;
						case 1: // Second button - PHOTO
							setTimeout(() => {
								window.appRouter.navigate('/photo');
							}, ANIMATION_DELAY);
							break;
						case 2: // Third button - WORKSHOPS
    						setTimeout(() => {
    							window.appRouter.navigate('/workshops');
    						}, ANIMATION_DELAY);
							break;
                        case 3: // Fourth button - ABOUT
                            setTimeout(() => {
                                window.appRouter.navigate('/about');
                            }, ANIMATION_DELAY);
                            break;
                        // case 4: // Fifth button - BLOG (disabled - newsletter hidden from homepage)
                        //     setTimeout(() => {
                        //         window.location.href = '/newsletter/';
                        //     }, ANIMATION_DELAY);
					}
				}
                return;
			}
        });
	}

    p.touchStarted = function(event) {
        // Block all interactions if help popup is open
        if (window.helpPopupOpen) {
            return false;
        }

        // Skip intro animations if they're still running (touch support)
        if (ui_opacity < 128 && !skipAnimations) {
            skipAnimations = true;
            // Set final states immediately
            intro_texts[0].t = "BLAP64";
            intro_texts[1].t = "I play many roles:";
            intro_texts[2].t = "CREATIVE TECHNOLOGIST\nARTIST\nEDUCATOR";
            intro_texts[3].t = "and more...";
            ui_opacity = 255;
            animation_manager.t = 999999;
            return false;
        }
        return false;
    }

	// Enhanced windowResized function that automatically updates all UI elements
	// Maintains proportional positioning and sizing based on new canvas dimensions
	// Preserves animation states when not skipping animations
	p.windowResized = function windowResized() {
        const s = getViewportSize();
        p.resizeCanvas(s.width, s.height);
        short = p.min(s.width, s.height);
        layout = homeLayout(p.width, p.height, mobileCheck(), safeAreaInsets());
        mobile = layout.mobile;
        font_sizes = layout.fonts;
        createButtons();
        if (skipAnimations) {
            createIntroTexts("BLAP64");
        } else {
            placeIntroTexts();
        }
    };

    function createButtons() {
        ui.length = 0;
        const f = layout.buttonFont;
        const [b0, b1, b2, b3] = layout.buttons;
        ui.push(new UICornerBoxButton(p, b0.x, b0.y, b0.size, b0.size, 0.01*p.width, 0.01*p.width, "INTERACTIVE\nMEDIA", f));
        ui.push(new UIArcButton(p, b1.x, b1.y, b1.size, b1.size, 0.01*p.width, 0.01*p.width, "PHOTO", f));
        ui.push(new UIHexButton(p, b2.x, b2.y, b2.size, b2.size, 0.01*p.width, 0.01*p.width, "WORKSHOPS", f));
        ui.push(new UITriangleButton(p, b3.x, b3.y, b3.size, b3.size, 0.01*p.width, 0.01*p.width, -0.5*p.PI, "ABOUT", f));
    }

    const INTRO = ["", "I play many roles:", "CREATIVE TECHNOLOGIST\nARTIST\nEDUCATOR", "and more..."];
    const introSize = (i) => [font_sizes.large, font_sizes.small, font_sizes.medium, font_sizes.small][i];

    function createIntroTexts(title) {
        intro_texts.length = 0;
        layout.intro.forEach((pos, i) => {
            intro_texts.push(new TextWriter(p, pos.x, pos.y, pos.width, p.height / 2, i === 0 ? title : INTRO[i], introSize(i)));
        });
    }

    function placeIntroTexts() {
        layout.intro.forEach((pos, i) => {
            const t = intro_texts[i];
            t.p.x = pos.x;
            t.p.y = pos.y;
            t.s.x = pos.width;
            t.s.y = p.height / 2;
            t.size = introSize(i);
        });
    }

    function setUIOpacity(v) {
        ui_opacity = 255*v;
    }
};

export const homeSketch = (node, options = {}) => {
    return new p5((p) => sketch(p, options), node);
};
