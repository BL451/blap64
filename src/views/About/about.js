import { html, svg, nothing } from "lit-html";
import { cvSections, parseRich, yearClasses, spanParts, cvMonth, cvFileName } from "./cv-data.js";
import profileImage from 'url:../../assets/about/2026-04-27_BL.webp';
import technicalResumePdf from 'url:../../../public/cv/Benjamin Lappalainen Technical Resume - 2026-10.pdf';

const dotIcon = (rows) => html`<svg class="cv-icon" viewBox="0 0 5 5" aria-hidden="true">${rows.flatMap((row, y) => [...row].map((cell, x) => cell === '#' ? svg`<rect x="${x + 0.1}" y="${y + 0.1}" width="0.8" height="0.8" />` : null))}</svg>`;
const downArrow = dotIcon(["..#..", "..#..", "#.#.#", ".###.", "..#.."]);
const externalArrow = dotIcon(["..###", "...##", "..#.#", ".#...", "#...."]);

const toggleEgg = (e) => {
    const button = e.currentTarget;
    const note = button.nextElementSibling;
    const open = note.hidden;
    note.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
};

const ext = (href, text) => html`<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

const cvToggle = (showResume) => html`
    <div class="cv-toggle">
        <button class="cv-toggle-button ${showResume ? '' : 'active'}" @click=${() => window.appRouter.navigate('/about', { instant: true })}>ARTIST CV</button>
        <button class="cv-toggle-button ${showResume ? 'active' : ''}" @click=${() => window.appRouter.navigate('/about/resume', { instant: true })}>TECHNICAL RESUME</button>
    </div>
`;

const artistCvFile = cvFileName(process.env.CV_MONTH || cvMonth());

const rich = (text) => parseRich(text).map((p) => {
    if (p.type === 'text') return p.text;
    if (p.type === 'em') return html`<em>${p.text}</em>`;
    const label = p.em ? html`<em>${p.text}</em>` : p.text;
    return p.href.startsWith('#/') ? html`<a href="${p.href}">${label}</a>` : ext(p.href, label);
});

const yearCell = (year, cls) => {
    const span = spanParts(year);
    if (!span) return html`<dt class="${cls || nothing}">${year}</dt>`;
    const label = `${year.split('-')[0]} to ${span[0] === 'NOW' ? 'present' : span[0]}`;
    return html`<dt class="cv-span" aria-label="${label}"><span>${span[0]}</span><span>${span[1]}</span></dt>`;
};

const cvSection = (section) => {
    if (section.roles) {
        return html`
            <div class="cv-section">
                <h2>${section.title}</h2>
                ${section.roles.map((r) => html`
                    <div class="main-paragraph cv-entry">
                        <div class="cv-role">${r.role}</div>
                        <div class="cv-meta">${rich(r.org)} · ${r.years}</div>
                        <ul class="cv-bullets">${r.bullets.map((b) => html`<li>${rich(b)}</li>`)}</ul>
                    </div>
                `)}
            </div>
        `;
    }
    const classes = yearClasses(section.entries);
    return html`
        <div class="cv-section">
            <h2>${section.title}</h2>
            <dl class="main-paragraph cv-grid cv-grid--years">
                ${section.entries.map((e, i) => html`${yearCell(e.year, classes[i])}<dd>${rich(e.text)}${e.note ? html`<span class="cv-note">${rich(e.note)}</span>` : nothing}</dd>`)}
            </dl>
        </div>
    `;
};

const artistCv = () => html`
            <a class="cv-download" href="${encodeURI(`/cv/${artistCvFile}`)}" download="${artistCvFile}">${downArrow}DOWNLOAD PDF</a>
            ${cvSections.map(cvSection)}
`;

const technicalResume = () => html`
            <div class="cv-actions">
                <a class="cv-download" href="${technicalResumePdf}" download="Benjamin Lappalainen Technical Resume - 2026-10.pdf">${downArrow}DOWNLOAD PDF</a>
                <a class="cv-download" href="https://www.linkedin.com/in/benjamin-lappalainen/" target="_blank" rel="noopener">${externalArrow}LINKEDIN</a>
            </div>
            <p class="main-paragraph">Creative Technologist & Software Developer: Networked Systems, Interactive Media & Computer Vision</p>

            <div class="cv-section">
                <h2>Technical Skills</h2>
                <dl class="main-paragraph cv-grid">
                    <dt>Networking & Infrastructure</dt><dd>Tailscale, TCP/UDP, IPv4/IPv6, LAN configuration & administration, Cloudflare (Tunnels, DNS, Turnstile), AWS, Thread, Matter protocol, self-hosted Git, NAS/homelab administration</dd>
                    <dt>Languages</dt><dd>Python, JavaScript, C++, Lua, GLSL, C, Bash</dd>
                    <dt>Real-Time&nbsp;&amp; Creative&nbsp;Coding</dt><dd>TouchDesigner, OSC, MIDI, WebGL, p5.js, shader/GLSL pipelines, Godot</dd>
                    <dt>Computer Vision & ML</dt><dd>OpenCV, MediaPipe, ONNX, MoveNet pose estimation, PyTorch, TFLearn</dd>
                    <dt>Sensors & Hardware</dt><dd>ArtNet & DMX (lighting/show control), depth & CV cameras (Microsoft Kinect, Orbbec Femto Bolt, Luxonis OAK-D), LIDAR and ultrasonic distance sensors</dd>
                    <dt>AI-Assisted Coding</dt><dd>Claude Code, LM Studio, agentic coding workflows, technical review of AI-generated code</dd>
                    <dt>Tools & Platforms</dt><dd>Git, Jira, Confluence, Bitbucket, Adobe Creative Suite, Obsidian</dd>
                </dl>
            </div>

            <div class="cv-section">
                <h2>Experience</h2>
                <div class="main-paragraph cv-entry">
                    <div class="cv-role">Creative Technologist & Software Developer</div>
                    <div class="cv-meta">Independent · 2024-Present</div>
                    <ul class="cv-bullets">
                        <li>Provided technical support for a client installation at Toronto Metropolitan University, reverse-engineering an undocumented lighting controller to deliver a working DMX and ArtNet integration</li>
                        <li>Contract software development on ${ext("https://aaaseed.org/", "AAASeed")}, a real-time 2D/3D engine for interactive installations, in C++, Lua, and GLSL — architected HTTP networking (via the open-source cpr library) for web API communication, plus other foundational architecture and feature work en route to open-source release</li>
                        <li>Co-creator and technical lead of Peripherous, an open-source machine perception toolkit — directed architecture and AI-assisted implementation (via Claude Code) of its runtime, local message bus, lifecycle supervisor, and OSC output, using MoveNet Multipose (ONNX) for real-time pose estimation</li>
                        <li>Built and distributed TouchDesigner components including a SPAN super-resolution upscaler and macOS-optimized real-time diffusion image generator</li>
                        <li>Research in real-time 3D scene reconstruction pipelines (depth estimation, shared-memory integration) for TouchDesigner, and diffusion-based real-time image pipelines across macOS and Windows</li>
                    </ul>
                </div>
                <div class="main-paragraph cv-entry">
                    <div class="cv-role">XR Development Lead</div>
                    <div class="cv-meta">${ext("https://www.ukaiprojects.com/", "UKAI Projects")} · 2025-Present</div>
                    <ul class="cv-bullets">
                        <li>Develop and lead Digital Bridges, a peer-to-peer networking program teaching researchers and artists to build collaborative systems using Tailscale and OSC</li>
                        <li>Software development and AI system behaviour direction for AI-driven interactive game systems</li>
                        <li>Designed and delivered technical workshops on machine perception and computer vision (MediaPipe) for artist and technologist audiences, including an international iteration in Hsinchu, Taiwan</li>
                    </ul>
                </div>
                <div class="main-paragraph cv-entry">
                    <div class="cv-role">Program Lead</div>
                    <div class="cv-meta">${ext("https://softlaunch.net/", "soft_launch")} · 2025-Present</div>
                    <ul class="cv-bullets">
                        <li>Co-design and lead a creative technology education program in partnership with InterAccess; design and teach intensives on TouchDesigner ('Reactive Space') and creative coding ('Internet Canvas')</li>
                    </ul>
                </div>
                <div class="main-paragraph cv-entry">
                    <div class="cv-role">Product Manager</div>
                    <div class="cv-meta">Nanoleaf · 2020-2024 (plus 2018-2019 internship)</div>
                    <ul class="cv-bullets">
                        <li>Managed technical partnerships and software integrations with Apple (Thread & Matter), Google (Matter), Amazon (Matter), Samsung (Matter), Razer (Razer Chroma), and Corsair (iCUE)</li>
                        <li>Led certification and technical integration for the Matter smart-home protocol, successfully certifying the first Matter-compliant smart lights; developed working expertise in Thread mesh networking</li>
                        <li>Creator and lead developer of Nanoleaf Screen Mirror, a real-time screen-to-light rendering feature shipped across the product line and central to the flagship Nanoleaf 4D hardware product</li>
                        <li>Built the Nanoleaf Orchestrator music visualizer; developed cross-functional technical documentation for engineering, marketing, and support teams</li>
                    </ul>
                </div>
            </div>

            <div class="cv-section">
                <h2>Education</h2>
                <div class="main-paragraph cv-entry">
                    <div class="cv-role">BASc, Engineering Science (Aerospace Specialization)</div>
                    <div class="cv-meta">University of Toronto · 2015-2020</div>
                </div>
            </div>
`;

export default (props) => html`
    <div class="about-container">
        <div class="about-bio">
            <h1 class="about-header">Benjamin Lappalainen</h1>
            <h3 class="about-header">(he/him)</h3>
            <div class="profile-image-container">
                <img src="${profileImage}" alt="Benjamin Lappalainen" class="profile-image" onload="this.classList.add('loaded')">
            </div>
            <p class="main-paragraph">
                <br>
                Benjamin Lappalainen is a Toronto-based creative technologist, artist, and educator. Through interactive installations, live audiovisual performance, and kinetic sculpture, he interrogates and misuses technologies like computer vision and machine learning to expose their breaking points and expressive range. He has shown work and taught at venues and festivals including InterAccess, OCAD University, and Long Winter. His educational practice, spanning workshops, intensives, and one-on-one mentorship, bridges technical skill-building with experimental arts practice.
                <br><br>
                As XR Development Lead at UKAI Projects, a cultural research and development organization that imagines and produces “culture for what’s coming”, Benjamin leads Digital Bridges, a peer-to-peer networking program for building collaborative artist systems, and has delivered machine perception workshops in Toronto and Hsinchu, Taiwan. He also co-leads soft_launch, a creative technology education collective, in partnership with InterAccess.
                <br><br>
                Trained as an engineer (Bachelor of Applied Science, Engineering Science, University of Toronto), Benjamin focuses his current research on developing software and hardware for interactive media. Working across TouchDesigner, networked systems, and custom electronics, he builds accessible tools that support artist communities in realizing technically ambitious projects.
                <br><br>
            </p>

            <h2>Artist Statement</h2>
            <p class="main-paragraph">
            	As an artist and creative technologist, I feel a deep-rooted sense of responsibility to share my knowledge of complex systems and concepts in an accessible and practical manner that empowers my audience to make informed decisions about the technology they choose to use and the systems they choose to participate in. I see my work as both art and education, demonstrating the capabilities and inner workings of technologies that are often dressed up in minimal, clean interfaces, or only running behind the scenes.
                <br><br>
                This approach has deep roots in art history. Conceptual and instruction-based art from the 1900s has had a large influence on my artistic process. Artists such as Vera Molnár (1924–2023) and Sol LeWitt (1928–2007) created paintings and wall drawings based on rules and sets of instructions, even before digital computers were available. Creating art with code is hardly any different: the work of the "code artist" is to come up with an algorithm (a set of instructions) for the creative vision which another entity (the computer) then executes.
                <br><br>
                Science fiction media and video games play a large role in the themes, aesthetic direction, and interaction mechanisms that I implement throughout my work. While I'm a big fan of dystopian sci-fi and cyberpunk aesthetics, I also hope to demonstrate the flip side: visions of brighter futures, healthier relationships between humans and computers, and the subversive and unintended use cases of emerging technologies that provide genuine benefit to people and communities rather than a corporation's bottom line.
                <br><br>
                The choice of how people physically engage with my work is just as intentional. I believe that learning through play is a fun and effective yet underutilized avenue for teaching. Using the movement of the physical body to understand how a system behaves creates a sense of tangible investigation regardless of participant background, bringing an innate degree of understanding which transcends language and technical jargon.
                <br><br>
            </p>
            <button class="about-egg" aria-expanded="false" @click=${toggleEgg}>64</button>
            <div class="about-egg-note" hidden>
                <h3>Why "blap64"</h3>
                <p class="main-paragraph">Benjamin Lappalainen -> B. Lappalainen -> BLAP. Years ago when I first made an Instagram account for my photography, I decided on @blapphoto as a username. 'blap' stuck ever since, and some of my friends have adopted it as a nickname for me.<br><br>As for '64':<br>We are in the era of 64-bit computers (generally, computers with size 2^64 integer and addressing registers).<br><br>64 is 8^2. 8 in Cantonese (and other Chinese-speaking cultures) is considered a lucky number because it bears homophonic similarity to the word for 'wealth' or 'prosperity'.<br><br>64 is 2^6. I was 26 when I made the decision to choose a different path through life, which has since led me to some extraordinary people, places, ideas, and opportunities.</p>
                <h3>About this site</h3>
                <p class="main-paragraph">The dynamic pages on this site are constructed using a creative coding library called <a href="https://p5js.org" target="_blank">p5.js</a>. I'm a big advocate for this library and teach people how to make art with it, as well as teach programming using it as a starting point. Otherwise, the site was built in HTML, CSS, and vanilla JavaScript. <a href="https://parceljs.org/">Parcel</a> is the bundler, and the site is deployed to <a href="https://pages.github.com/">GitHub Pages</a> so that my only expense is the domain.</p>
            </div>
        </div>
        <div class="about-cv">
            ${cvToggle(props && props.resume)}
            ${props && props.resume ? technicalResume() : artistCv()}
        </div>
    </div>
`;
