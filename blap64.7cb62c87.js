import"./blap64.88f735d2.js";function e(e,t,i,o){Object.defineProperty(e,t,{get:i,set:o,enumerable:!0,configurable:!0})}function t(e){return e&&e.__esModule?e.default:e}var i=globalThis,o={},s={},a=i.parcelRequire905d;null==a&&((a=function(e){if(e in o)return o[e].exports;if(e in s){var t=s[e];delete s[e];var i={id:e,exports:{}};return o[e]=i,t.call(i.exports,i,i.exports),i.exports}var a=Error("Cannot find module '"+e+"'");throw a.code="MODULE_NOT_FOUND",a}).register=function(e,t){s[e]=t},i.parcelRequire905d=a);var r=a.register;r("drhU0",function(t,i){e(t.exports,"createBreadcrumbNav",()=>h),e(t.exports,"updateBreadcrumb",()=>p);var o=a("jJTNo"),s=a("5e0F5"),r=a("3Kl6i"),n=a("d9MMf"),l=a("fJjw1"),c=a("hbH95");function d(e,t){e.preventDefault(),t&&window.appRouter&&window.appRouter.navigate(t,"/"===t?{skipAnimations:!0}:{})}let h=e=>{let t=function(e){let t=e.replace(/^\/?#+\/?/,"")||"/";if("/"===t||""===t)return[{name:"~",path:null},{name:"home",path:"/"}];let i=t.match(/^\/interactive\/works\/(.+)$/);if(i){let e=i[1],o=(0,r.findWork)(s.works,e);return[{name:"~",path:null},{name:"home",path:"/"},{name:"interactive",path:"/interactive"},{name:"works",path:"/interactive/works"},{name:o?o.name:e,path:t}]}let o=t.match(/^\/interactive\/web\/(.+)$/);if(o){let e=o[1],i=(0,l.findProjectBySlug)(e);return[{name:"~",path:null},{name:"home",path:"/"},{name:"interactive",path:"/interactive"},{name:"web",path:"/interactive/web"},{name:i?i.name:e,path:t}]}let a=t.match(/^\/photo\/(.+)$/);if(a){let e=a[1],i=(0,n.findCollectionBySlug)(e);return[{name:"~",path:null},{name:"home",path:"/"},{name:"photo",path:"/photo"},{name:i?i.name:e,path:t}]}let d=t.match(/^\/links\/(.+)$/);if(d){let e=d[1].split("/"),i=(0,c.findLinkGroupPath)(e[e.length-1]),o=[{name:"~",path:null},{name:"home",path:"/"},{name:"links",path:"/links"}];return i?i.forEach((e,t)=>{o.push({name:e.id,path:"/links/"+i.slice(0,t+1).map(e=>e.id).join("/")})}):o.push({name:e[e.length-1],path:t}),o}if("/interactive/works"===t)return[{name:"~",path:null},{name:"home",path:"/"},{name:"interactive",path:"/interactive"},{name:"works",path:"/interactive/works"}];if("/interactive/td-reel"===t)return[{name:"~",path:null},{name:"home",path:"/"},{name:"interactive",path:"/interactive"},{name:"td-reel",path:"/interactive/td-reel"}];if("/interactive/web"===t)return[{name:"~",path:null},{name:"home",path:"/"},{name:"interactive",path:"/interactive"},{name:"web",path:"/interactive/web"}];if("/about"===t)return[{name:"~",path:null},{name:"home",path:"/"},{name:"about",path:"/about"}];if("/about/resume"===t)return[{name:"~",path:null},{name:"home",path:"/"},{name:"about",path:"/about"},{name:"resume",path:"/about/resume"}];if("/workshops"===t)return[{name:"~",path:null},{name:"home",path:"/"},{name:"workshops",path:"/workshops"}];if("/workshops/speaking"===t)return[{name:"~",path:null},{name:"home",path:"/"},{name:"workshops",path:"/workshops"},{name:"speaking",path:"/workshops/speaking"}];let h=t.match(/^\/workshops\/([^/]+)$/);return h?[{name:"~",path:null},{name:"home",path:"/"},{name:"workshops",path:"/workshops"},{name:h[1],path:t}]:"/interactive"===t?[{name:"~",path:null},{name:"home",path:"/"},{name:"interactive",path:"/interactive"}]:"/photo"===t?[{name:"~",path:null},{name:"home",path:"/"},{name:"photo",path:"/photo"}]:"/links"===t?[{name:"~",path:null},{name:"home",path:"/"},{name:"links",path:"/links"}]:"/oops"===t?[{name:"~",path:null},{name:"home",path:"/"},{name:"404",path:"/oops"}]:[{name:"~",path:null},{name:"home",path:"/"},{name:t.replace("/",""),path:t}]}(e);return(0,o.html)`
        <div class="breadcrumb-nav">
            <span class="breadcrumb-text">
                <span class="breadcrumb-segment" @click=${e=>d(e,"/")}>~/home</span>${t.length>2?t.slice(2).map(e=>(0,o.html)`<span class="breadcrumb-separator">/</span><span class="breadcrumb-segment" @click=${t=>d(t,e.path)}>${e.name}</span>`):""}
            </span>
        </div>
    `},p=e=>{let t=document.getElementById("breadcrumb-container");if(t){let i=e.replace(/^\/?#+\/?/,"")||"/";Promise.resolve(a("800sp")).then(({render:e})=>{e(h(i),t)})}}}),r("5e0F5",function(i,o){e(i.exports,"intro",()=>e5),e(i.exports,"pillars",()=>e3),e(i.exports,"works",()=>e4);var s=a("c5LMG"),r=a("ilSGt"),n=a("g2z6j"),l=a("esqme"),c=a("8gCmT"),d=a("g3XVg"),h=a("hRvYT"),p=a("jWdsW"),u=a("jDyle"),m=a("irja9"),g=a("5ucxB"),v=a("4iFc5"),f=a("aSuHG"),w=a("4Ql3K"),b=a("eMzZn"),y=a("531oB"),k=a("33pXu"),x=a("ceGjv"),T=a("1JVLn"),$=a("koobu"),S=a("afSar"),A=a("gCbXs"),I=a("fXEgN"),C=a("FIkud"),P=a("bo2HT"),M=a("l5kN4"),L=a("acjrk"),E=a("2THVu"),O=a("4YBPt"),D=a("gLY8r"),j=a("92BNT"),R=a("3bqeq"),B=a("7mtBn"),N=a("03G7r"),z=a("Qn0pP"),W=a("i3ZWc"),U=a("2ZZFq"),H=a("fWboo"),F=a("59b9w"),K=a("dZTdR"),V=a("8EfBZ"),q=a("hWpKg"),G=a("4TZaW"),_=a("6sqIk"),X=a("iYjFU"),J=a("jPFVK"),Y=a("ab33d"),Z=a("2awQ6"),Q=a("hAQe1"),ee=a("gzHqD"),et=a("4uhWq"),ei=a("3qphS"),eo=a("fQWGC"),es=a("16p52"),ea=a("8vs1p"),er=a("kXnW6"),en=a("j625W"),el=a("gGreY"),ec=a("2XHqU"),ed=a("18wTm"),eh=a("MaLsh"),ep=a("60iZU"),eu=a("2pAdh"),em=a("g2MhS"),eg=a("kgXYc"),ev=a("fJsPt"),ef=a("16oAc"),ew=a("32165"),eb=a("3Gnuc"),ey=a("tUlss"),ek=a("dkTkg"),ex=a("43bbz"),eT=a("anmi7"),e$=a("7EXlk"),eS=a("4NhYp"),eA=a("dRVwJ"),eI=a("1VUtN"),eC=a("dKTrc"),eP=a("fTTEs");let eM=(0,eP.hosted)("works/bird-conductor/IMG_1681_optimized.mp4"),eL=(0,eP.hosted)("works/sketching-flock/IMG_6871_optimized.mp4"),eE=(0,eP.hosted)("works/sketching-flock/sketching-flock-3_optimized.mp4"),eO=(0,eP.hosted)("works/blind-spots/IMG_6319_optimized.mp4"),eD=(0,eP.hosted)("works/blind-spots/IMG_6321_optimized.mp4"),ej=(0,eP.hosted)("works/game-set-match/IMG_2907_optimized.mp4"),eR=(0,eP.hosted)("works/game-set-match/IMG_2908_optimized.mp4"),eB=(0,eP.hosted)("works/game-set-match/IMG_2918_optimized.mp4"),eN=(0,eP.hosted)("works/live-coding/A001_03021904_C157_optimized.mp4"),ez=(0,eP.hosted)("works/live-coding/IMG_2870_optimized.mp4"),eW=(0,eP.hosted)("works/live-coding/IMG_2871_optimized.mp4"),eU=(0,eP.hosted)("works/live-coding/IMG_3967_optimized.mp4"),eH=(0,eP.hosted)("works/live-coding/IMG_4177_optimized.mp4"),eF=(0,eP.hosted)("works/surveil-yourself/IMG_0288_optimized.mp4"),eK=(0,eP.hosted)("works/surveil-yourself/IMG_2945_optimized.mp4"),eV=(0,eP.hosted)("works/surveil-yourself/IMG_5186_optimized.mp4"),eq=(0,eP.hosted)("works/the-reader/the-reader-video_optimized.mp4"),eG=(0,eP.hosted)("works/we-play/IMG_7210_optimized.mp4"),e_=(0,eP.hosted)("works/long-winter-13-1/LW13-1_comp_optimized.mp4"),eX=(0,eP.hosted)("works/oscmoto-v1/oscmoto-v1-5799_optimized.mp4"),eJ=(0,eP.hosted)("works/distributed-shapeshifters/ds6_optimized.mp4"),eY=(0,eP.hosted)("works/rgboids/rgboids_optimized.mp4"),eZ=(0,eP.hosted)("works/av-lab-surreal/av-lab-2_optimized.mp4"),eQ=(0,eP.hosted)("works/av-lab-surreal/av-lab-3_optimized.mp4"),e0=(0,eP.hosted)("works/av-lab-surreal/av-lab-5_optimized.mp4"),e2=(0,eP.hosted)("works/av-lab-surreal/av-lab-6_optimized.mp4"),e1=(0,eP.hosted)("works/av-lab-surreal/av-lab-7_optimized.mp4"),e5="Everything here runs in realtime: installations, performances, and devices that respond to the people in front of them as it happens. I push emerging technologies like computer vision, networked hardware, and custom electronics toward their breaking points, looking for what they reveal about how we perceive, play, and are perceived.",e3=[{id:"perception",name:"PERCEPTION",color:[80,200,140],glyph:"P"},{id:"ai",name:"AI",color:[186,120,235],glyph:"A"},{id:"sound",name:"SOUND",color:[235,100,110],glyph:"S"},{id:"hardware",name:"HARDWARE",color:[220,160,0],glyph:"H"},{id:"net",name:"NETWORKED",color:[74,144,230],glyph:"N"}],e4=[{name:"Sketching Flock",slug:"sketching-flock",hook:"Lead a flock of boids with your hands to paint on the walls.",delivery:"site-specific",pillars:["perception"],parents:[{slug:"bird-conductor",kind:"iteration"}],specs:{exhibited:"InterAccess “Goodbye Dupont” Open HDMI, IA360, Mar 2025; UKAI Projects “Farewell to the Bridge”, The Bridge, Mar 2025",tools:"p5.js, Leap Motion, Chataigne",footprint:"Variable space, 1+ projectors or screens, dark room"},type:"Interactive Installation",location:"Toronto, Canada",year:"2025",description:'Sketching Flock is an interactive projection installation that uses hand-tracking technology to enable participants to direct the flight paths of digital "birds", causing them to paint abstractly on an ever-changing virtual canvas. The work explores the collaboration between natural movement and algorithmic motion design, while examining participants\' willingness to be perceived by computer vision systems in pursuit of playful creative expression.\n\nFirst exhibited on March 1st, 2025 at InterAccess\'s "Goodbye Dupont" Open HDMI show on the IA360 projection system (Toronto, Canada). Also exhibited on March 29th, 2025 at the UKAI Projects "Farewell to the Bridge" 24 hour art festival (Toronto, Canada).\n\nThis installation was built using the original Leap Motion hand-tracking controller for enabling interactivity, JavaScript with the p5.js creative coding library for realtime visuals, and Chataigne for the convenient mapping and routing of hand-tracking information between the two.',images:[eL,t(c),eE,t(l),t(d)],thumbnails:{[eL]:t(E),[eE]:t(O)},previewThumbnail:t(J)},{name:"We Play In The World They Make",slug:"we-play",hook:"Five players compete for resources, advised by AI shrines and judged by a machine that rewards conformity.",delivery:"site-specific",pillars:["perception","ai"],specs:{exhibited:"UKAI Projects “Farewell to the Bridge” 24-hour festival, Toronto, Mar 2025",tools:"Cloud LLMs; local computer vision, speech recognition and OCR",footprint:"Room for 5 players, 5 AI shrine stations and a judging area"},type:"Role-Playing Game",location:"Toronto, Canada",year:"2025",description:'We Play In The World They Make is an interactive role-playing game installation where five participants compete for resources while consulting AI companions that embody different ideological positions. Each player is paired with a distinct AI shrine representing power structures—DOGMA, ATTENTION, ACCUMULATION, PRIVILEGE, and POWER—that offer strategic advice aligned with their respective worldviews. An AI judge evaluates player pitches based on algorithmic criteria including movement stability, vocal clarity, and conformity. The work examines how algorithmic systems embed particular visions of the future while positioning participants as both collaborators with and subjects of machine intelligence.\n\nMultiple runs of the game prototype were played on March 29th, 2025 at the UKAI Projects "Farewell to the Bridge" 24 hour art festival (Toronto, Canada).\n\nThis installation incorporates multiple AI systems: the JUDGE uses computer vision and speech recognition to evaluate player performances, while AI companions like ACCUMULATION employ OCR to interpret handwritten communications, creating a complex ecosystem of human-AI interaction within structured competitive play.',images:[eG,t(k),t(x),t(T),t($)],thumbnails:{[eG]:t(_)},previewThumbnail:t(Y)},{name:"Blind Spots",slug:"blind-spots",hook:"A projection that vanishes when you look at it and only appears in the corner of your eye.",delivery:"site-specific",pillars:["perception"],specs:{exhibited:"The Bridge Open Studio, Aberrant AI residency (UKAI Projects), Jan 2025",tools:"Gaze tracking, webcam, custom real-time video software",footprint:"1 projector, 1 camera facing the viewer, dark room"},type:"Interactive Installation",location:"Toronto, Canada",year:"2025",description:'Blind Spots is an interactive projection installation that vanishes when directly observed, revealing itself only in peripheral vision. Using gaze-tracking technology, the piece presents an amalgam of recordings from previous audience interactions, becoming visible only when viewers look away. Drawing on Derrida\'s concept of "hauntology," the work critiques pervasive surveillance systems by making visible our complicity within technological infrastructures that shape reality while remaining largely invisible.\n\nCreated as part of the Aberrant AI residency hosted by UKAI Projects. First prototype exhibited at The Bridge Open Studio event (Toronto, Canada) on January 17th, 2025.\n\nCollaboration with software artist Ryan Kelln under the ArtRemains Collective. This installation was built using computer vision and AI technologies for gaze detection, with custom software for real-time video processing and interactive response.',images:[t(h),eD,eO],thumbnails:{[eO]:t(D),[eD]:t(j)},previewThumbnail:t(Z)},{name:"The Reader",slug:"the-reader",hook:"The Reader is watching. The Reader is listening. The Reader tells a story.",delivery:"site-specific",pillars:["perception","ai","sound"],specs:{exhibited:"The Bridge Open Studio, Aberrant AI residency (UKAI Projects), Jan 2025",tools:"Computer vision, speech recognition, Bluetooth scanning, local LLM",footprint:"Screen or projector, speakers, camera and microphone, one computer running everything locally"},type:"Perceptive Installation",location:"Toronto, Canada",year:"2025",description:"The Reader is an AI-driven installation that continuously observes its environment and generates evolving narratives from collected data. Using computer vision, audio recognition, and Bluetooth scanning, the system gathers environmental information and feeds it to a locally-run large language model that creates an ongoing story displayed alongside reactive visuals and audio. By mimicking surveillance systems while maintaining complete privacy through local processing, the work makes visible the normally opaque operations of data collection and algorithmic interpretation.\n\nWork-in-progress version exhibited at The Bridge Open Studio showcase (Toronto, Canada) on January 17th, 2025 as part of the Aberrant AI residency.\n\nThis installation was built using computer vision, speech recognition, Bluetooth scanning, a local LLM for narrative generation, and custom audio-visual systems that respond to environmental data streams.",images:[eq,t(b),t(y)],thumbnails:{[eq]:t(G)},previewThumbnail:t(Q)},{name:"Long Winter 13.1",slug:"long-winter-13-1",hook:"Live music turned into reactive visuals, projected across the ceiling.",delivery:"performance",pillars:["sound"],parents:[{slug:"live-coding",kind:"iteration"}],specs:{exhibited:"Long Winter 13 opener, Toronto, Nov 2024",tools:"VDMX, ISF/GLSL shaders, p5.js, TouchOSC",footprint:"Ceiling projection, direct audio feed from the performers, iPad for control"},type:"Live Visual Performance",location:"Toronto, Canada",year:"2024",description:"A live audio-visual performance that translates musical input into reactive projected visuals in real-time. Using direct audio feeds from performers, the system generates abstract animations that respond dynamically to frequency, amplitude, and rhythmic patterns. The performance explores the intersection of live musical improvisation and computational visualization, creating an immersive ceiling-projected environment.\n\nPerformed at Long Winter season 13 opener event (Toronto, Canada) on November 8th, 2024.\n\nThis performance utilized VDMX for video mixing and audio analysis, custom GLSL/ISF shaders, p5.js browser-based sketches, and TouchOSC for real-time parameter control via iPad Pro.",images:[e_,t(S),t(A),t(I),t(C),t(P),t(M)],thumbnails:{[e_]:t(X)},previewThumbnail:t(ee)},{name:"Game, Set, Match",slug:"game-set-match",hook:"Step onto the court: a cartoon crowd follows your every move and cheers when you wave.",delivery:"site-specific",pillars:["perception","sound"],specs:{exhibited:"InterAccess Gallery, IA Gateway, May 2024",tools:"p5.js, ml5.js / MediaPipe, webcams, 6-channel audio",footprint:"IA360° room: four-wall 360° projection"},type:"Interactive Installation",location:"Toronto, Canada",year:"2024",description:"Game, Set, Match is an interactive projection installation that transforms viewers into players within a surreal tennis match. A procedurally generated crowd of cartoon spectators tracks audience movement while tennis balls bounce across the space in response to occupancy levels. Hand gestures trigger cheers and waves from the digital crowd. The work playfully examines human-computer interaction and the gamification of social spaces through embodied participation.\n\nExhibited on the IA360° projection system at InterAccess Gallery (Toronto, Canada) on May 24th, 2024 as part of the inaugural IA Gateway program.\n\nThis installation was built using computer vision for movement and gesture tracking, JavaScript with p5.js for procedural crowd generation and physics simulation, and custom projection mapping for the 360° environment.",images:[t(u),eB,eR,ej,t(p)],thumbnails:{[ej]:t(R),[eR]:t(B),[eB]:t(N)},previewThumbnail:t(et)},{name:"Live Coding",slug:"live-coding",hook:"Visuals written from scratch, live, in time with the DJ.",delivery:"performance",pillars:["sound"],parents:[{slug:"surveil-yourself",kind:"iteration"}],specs:{exhibited:"InterAccess Open HDMI, Toronto, Mar 2024; InterAccess Open HDMI, Toronto, May 2024",tools:"P5LIVE, p5.js, live audio input",footprint:"1 projector or screen, laptop, audio feed from the DJ"},type:"Live Visual Performance",location:"Toronto, Canada",year:"2024",description:"Live Coding is a real-time performance where code creation becomes the primary medium, generating evolving visuals through progressive algorithmic iteration. Using JavaScript and p5.js within the P5LIVE environment, the performance created abstract animations that responded to live DJ sets through repetition, trigonometric compositions, and framebuffer manipulations. The work positions programming as performative practice, exploring the intersection of computational improvisation and musical collaboration.\n\nPerformed on May 18th, 2024 and March 2nd, 2024 at Open HDMI events at InterAccess (Toronto, Canada).\n\nThis performance utilized the P5LIVE live coding environment by Ted Davis, JavaScript with p5.js creative coding library, and real-time audio input for responsive visual generation.",images:[ez,eN,eU,t(m),eW,eH],thumbnails:{[eN]:t(z),[ez]:t(W),[eW]:t(U),[eU]:t(H),[eH]:t(F)},previewThumbnail:t(ei)},{name:"Bird Conductor",slug:"bird-conductor",hook:"Conduct a flock of digital birds with your hands.",delivery:"site-specific",pillars:["perception"],specs:{exhibited:"Long Winter 12.3, The Bridge, Toronto, Mar 2024",tools:"p5.js, MediaPipe, webcam",footprint:"1 projector, 1 webcam, dark room"},type:"Interactive Installation",location:"Toronto, Canada",year:"2024",description:"Bird Conductor is an interactive projection installation that enables participants to conduct flocks of digital birds through natural hand gestures captured via computer vision. The work examines how machine learning can facilitate intuitive human-computer interaction in playful contexts, exploring the translation of physical movement into algorithmic behavior.\n\nExhibited at The Bridge (Toronto, Canada) on March 29th, 2024 at Long Winter 12.3.\n\nThis installation was built using a standard webcam and the Mediapipe machine learning library for gesture recognition, JavaScript with the p5.js creative coding library for realtime visuals.",images:[t(s),eM,t(n),t(r)],thumbnails:{[eM]:t(L)},previewThumbnail:t(eo)},{name:"Surveil Yourself",slug:"surveil-yourself",hook:"Scan a QR code and your phone camera joins the wall of feeds watching the room.",delivery:"performance",pillars:["sound","net"],specs:{exhibited:"P2P 2023 Open HDMI, InterAccess (IA360), Toronto, Dec 2023",tools:"Custom web streaming, Python, Syphon, OSC, VDMX, custom shaders, TouchOSC",footprint:"Projection (IA360: four-wall 360°), Wi-Fi the audience's phones can join"},type:"Interactive Installation",location:"Toronto, Canada",year:"2023",description:"Surveil Yourself is a real-time interactive system that invites audience members to contribute their phone camera feeds to a collective projected display. Participants scan a QR code to stream their device cameras, which are integrated into a grid of feeds surrounding the space. The work questions voluntary surveillance and collective spectatorship, examining how willingly we contribute to systems of observation in exchange for participation.\n\nPremiered at P2P 2023 Open HDMI event at InterAccess (Toronto, Canada) using the IA 360 projection system.\n\nCollaboration with Asucena Di Giovanni. This installation was built using a custom web interface for video streaming, Python scripting with Syphon and OSC for data routing, VDMX for projection mapping, custom shaders for audio-reactive visuals, and TouchOSC for real-time control.",images:[eV,t(g),t(v),eK,t(f),t(w),eF],thumbnails:{[eF]:t(K),[eK]:t(V),[eV]:t(q)},previewThumbnail:t(es)},{name:"Distributed Shapeshifters",slug:"distributed-shapeshifters",hook:"A networked kinetic sculpture of blown glass that moves in response to live data.",delivery:"site-specific",pillars:["hardware","net"],specs:{exhibited:"World Creation Studio, Montreal, September 2026",tools:"Small computer, stepper motors, custom electronics, blown glass, live network data"},type:"Kinetic Sculpture",location:"Montreal, Canada",year:"2026",description:"Distributed Shapeshifters is a networked kinetic sculpture made in collaboration with glass artist Luisa Ji. A small computer, custom electronics and a series of stepper motors move blown glass vessels in response to signals received over the network. Those signals can come from many sources, including weather data and other real-time information, both online and local.\n\nThe sculpture is built on the same peer-to-peer networking skills and tools taught in the Digital Bridges workshop. Building it meant new work in electronics, soldering and motor control for Benjamin, and new glassblowing techniques for Luisa, exploring the structure, sound and transport of vessels in different shapes and sizes.\n\nExhibited at World Creation Studio (Montreal, Canada) on September 25th, 2026. The same motor technology went on to become the instrument OSCMOTO V2.\n\nGlasswork and concept by Luisa Ji. Supported by the Ontario Arts Council.",images:[t(ed),eJ,t(em),t(eh),t(ep),t(eu)],thumbnails:{[eJ]:t(ec)},previewThumbnail:t(eA)},{name:"OSCMOTO V1",slug:"oscmoto-v1",hook:"A biphonic mechanical synthesizer: DC motors and magnets spinning over a bass pickup.",delivery:"portable",pillars:["hardware","sound"],specs:{exhibited:"Cool New Instruments Night #7, the Tranzac, Toronto",tools:"DC motors, neodymium magnets, bass pickup, custom electronics",footprint:"23 × 16 × 16 cm, plus a guitar or bass amplifier"},type:"Kinetic Device",location:"Toronto, Canada",year:"2026",description:"OSCMOTO turns small DC motors into oscillators. Magnets mounted on the motor shafts spin over a bass pickup, which feeds a guitar or bass amplifier. Speed controllers set each motor's pitch, switches turn the motors on and off, and a button gates the signal from the pickup.\n\nThe first version is biphonic and played entirely by hand, with no computer.\n\nPerformed at Cool New Instruments Night #7 at the Tranzac (Toronto, Canada).",images:[t(er),eX],thumbnails:{[eX]:t(ea)},previewThumbnail:t(e$)},{name:"OSCMOTO V2",slug:"oscmoto-v2",hook:"A polyphonic mechanical synthesizer of stepper motors and bass pickups, played over MIDI and OSC.",delivery:"portable",pillars:["hardware","sound","net"],parents:[{slug:"oscmoto-v1",kind:"iteration"},{slug:"distributed-shapeshifters",kind:"hardware"}],specs:{exhibited:"Cool New Instruments Night #11, the Tranzac, Toronto",tools:"4 stepper motors, 2 bass pickups, Raspberry Pi 4B, custom electronics, custom MIDI and OSC software in Python",footprint:"13 × 22 × 11 cm"},type:"Kinetic Device",location:"Toronto, Canada",year:"2026",description:"The second version of OSCMOTO swaps DC motors for four stepper motors over two bass pickups, driven by a Raspberry Pi running custom Python software. It can be played polyphonically over MIDI and OSC, from a controller, a sequencer or another machine on the network.\n\nIt uses the same motor-control hardware developed for Distributed Shapeshifters.\n\nPerformed at Cool New Instruments Night #11 at the Tranzac (Toronto, Canada).",images:[t(en),t(el)],thumbnails:{},previewThumbnail:t(eS)},{name:"RGBoids",slug:"rgboids",hook:"Three flocks of boids with their own personalities fly forever across an LED grid.",delivery:"portable",pillars:["hardware"],parents:[{slug:"sketching-flock",kind:"hardware",label:"flocking"}],specs:{exhibited:"InterAccess flashDRIVE 2026, Toronto, April–May 2026",tools:"64 × 64 LED matrix, frosted acrylic, nylon standoffs, custom CircuitPython software",footprint:"25.5 × 25.5 × 4.5 cm, USB-C power"},type:"Physical Artifact",location:"Toronto, Canada",year:"2026",description:'RGBoids is a procedurally generated artwork that simulates multiple flocks of "boids" (bird-oid objects) flying around a 64x64 LED matrix, diffused with frosted acrylic. Each colour of boid (red, green, blue) has different preferences that control how it behaves, including the number of neighbours it will pay attention to, how much it will wander, and the range at which it will attempt to flock.\n\nThe motion of the boids is calculated in realtime from a simple set of rules and is non-deterministic: the piece will run infinitely without repeating.\n\nExhibited at InterAccess flashDRIVE 2026 (Toronto, Canada), April–May 2026.',images:[eY,t(ev)],thumbnails:{[eY]:t(eg)},previewThumbnail:t(eI)},{name:"A/V LAB: Surreal",slug:"av-lab-surreal",hook:"Live cyber-psychedelic audio-reactive visuals take over the dancefloor.",delivery:"performance",pillars:["sound"],parents:[{slug:"long-winter-13-1",kind:"iteration"}],specs:{exhibited:"A/V LAB: Surreal, Link Music Lab, Mooi Space, Toronto, Nov 2026",tools:"TouchDesigner, TouchOSC",footprint:"1 projector, audio feed from the DJ"},type:"Live Visual Performance",location:"Toronto, Canada",year:"2026",description:"A live audio-reactive visual set for A/V LAB: Surreal, a night of experimental electronic music presented by Link Music Lab and inspired by the dreamlike world of Joan Miró. Cyber-psychedelic visuals built in TouchDesigner took over the dancefloor and the space above it, responding in real time to the music and played live from TouchOSC.\n\nPerformed at Mooi Space (Toronto, Canada) on November 20th, 2026, alongside DJ sets from Kiki LeFreak and Marnigurl spanning electro, disco and techno, a first collaboration between noak (Montreal) and Kae Murphy, and Deniz Tafaghodi's composition Air Residue (Studies in Air and Silence).\n\nPresented by Link Music Lab as part of the Experimental Link Series.",images:[eZ,t(ex),e2,e0,eQ,t(eT),e1],thumbnails:{[eZ]:t(ef),[eQ]:t(ew),[e0]:t(eb),[e2]:t(ey),[e1]:t(ek)},previewThumbnail:t(eC)}]}),r("c5LMG",function(e,t){e.exports=import.meta.resolve("hiX74")}),r("ilSGt",function(e,t){e.exports=import.meta.resolve("6fPml")}),r("g2z6j",function(e,t){e.exports=import.meta.resolve("bx7vM")}),r("esqme",function(e,t){e.exports=import.meta.resolve("ieuda")}),r("8gCmT",function(e,t){e.exports=import.meta.resolve("9p6a3")}),r("g3XVg",function(e,t){e.exports=import.meta.resolve("gdhBZ")}),r("hRvYT",function(e,t){e.exports=import.meta.resolve("eKCEN")}),r("jWdsW",function(e,t){e.exports=import.meta.resolve("9r84j")}),r("jDyle",function(e,t){e.exports=import.meta.resolve("jpM1A")}),r("irja9",function(e,t){e.exports=import.meta.resolve("ftOo8")}),r("5ucxB",function(e,t){e.exports=import.meta.resolve("ju6uG")}),r("4iFc5",function(e,t){e.exports=import.meta.resolve("aWZ6Q")}),r("aSuHG",function(e,t){e.exports=import.meta.resolve("7uIUA")}),r("4Ql3K",function(e,t){e.exports=import.meta.resolve("hTzem")}),r("eMzZn",function(e,t){e.exports=import.meta.resolve("nMZN6")}),r("531oB",function(e,t){e.exports=import.meta.resolve("hd0NN")}),r("33pXu",function(e,t){e.exports=import.meta.resolve("jDaHr")}),r("ceGjv",function(e,t){e.exports=import.meta.resolve("j7HHM")}),r("1JVLn",function(e,t){e.exports=import.meta.resolve("cQaVd")}),r("koobu",function(e,t){e.exports=import.meta.resolve("lHKxw")}),r("afSar",function(e,t){e.exports=import.meta.resolve("eGs3K")}),r("gCbXs",function(e,t){e.exports=import.meta.resolve("kFi1l")}),r("fXEgN",function(e,t){e.exports=import.meta.resolve("e3AvI")}),r("FIkud",function(e,t){e.exports=import.meta.resolve("79xzi")}),r("bo2HT",function(e,t){e.exports=import.meta.resolve("ksc9N")}),r("l5kN4",function(e,t){e.exports=import.meta.resolve("b2PsY")}),r("acjrk",function(e,t){e.exports=import.meta.resolve("5QaRW")}),r("2THVu",function(e,t){e.exports=import.meta.resolve("3xLTR")}),r("4YBPt",function(e,t){e.exports=import.meta.resolve("5lVSh")}),r("gLY8r",function(e,t){e.exports=import.meta.resolve("fsqJv")}),r("92BNT",function(e,t){e.exports=import.meta.resolve("P8nWU")}),r("3bqeq",function(e,t){e.exports=import.meta.resolve("9MJTv")}),r("7mtBn",function(e,t){e.exports=import.meta.resolve("MutnP")}),r("03G7r",function(e,t){e.exports=import.meta.resolve("2HxCI")}),r("Qn0pP",function(e,t){e.exports=import.meta.resolve("4GOyk")}),r("i3ZWc",function(e,t){e.exports=import.meta.resolve("gcwms")}),r("2ZZFq",function(e,t){e.exports=import.meta.resolve("3CRnX")}),r("fWboo",function(e,t){e.exports=import.meta.resolve("a8xY2")}),r("59b9w",function(e,t){e.exports=import.meta.resolve("1G7sL")}),r("dZTdR",function(e,t){e.exports=import.meta.resolve("2GD8V")}),r("8EfBZ",function(e,t){e.exports=import.meta.resolve("hMA1V")}),r("hWpKg",function(e,t){e.exports=import.meta.resolve("cfSF5")}),r("4TZaW",function(e,t){e.exports=import.meta.resolve("efxFT")}),r("6sqIk",function(e,t){e.exports=import.meta.resolve("6YSCt")}),r("iYjFU",function(e,t){e.exports=import.meta.resolve("gLLWl")}),r("jPFVK",function(e,t){e.exports=import.meta.resolve("dnteb")}),r("ab33d",function(e,t){e.exports=import.meta.resolve("igwc7")}),r("2awQ6",function(e,t){e.exports=import.meta.resolve("6LXAC")}),r("hAQe1",function(e,t){e.exports=import.meta.resolve("gP6Sr")}),r("gzHqD",function(e,t){e.exports=import.meta.resolve("6yOHH")}),r("4uhWq",function(e,t){e.exports=import.meta.resolve("jMFxP")}),r("3qphS",function(e,t){e.exports=import.meta.resolve("lczQU")}),r("fQWGC",function(e,t){e.exports=import.meta.resolve("dt9Ey")}),r("16p52",function(e,t){e.exports=import.meta.resolve("h984A")}),r("8vs1p",function(e,t){e.exports=import.meta.resolve("3m4up")}),r("kXnW6",function(e,t){e.exports=import.meta.resolve("6XaUk")}),r("j625W",function(e,t){e.exports=import.meta.resolve("8BR9R")}),r("gGreY",function(e,t){e.exports=import.meta.resolve("kvOia")}),r("2XHqU",function(e,t){e.exports=import.meta.resolve("k08i8")}),r("18wTm",function(e,t){e.exports=import.meta.resolve("6qWAg")}),r("MaLsh",function(e,t){e.exports=import.meta.resolve("eju2c")}),r("60iZU",function(e,t){e.exports=import.meta.resolve("iIV9x")}),r("2pAdh",function(e,t){e.exports=import.meta.resolve("j77i3")}),r("g2MhS",function(e,t){e.exports=import.meta.resolve("9pJkQ")}),r("kgXYc",function(e,t){e.exports=import.meta.resolve("2UOFX")}),r("fJsPt",function(e,t){e.exports=import.meta.resolve("i8GzI")}),r("16oAc",function(e,t){e.exports=import.meta.resolve("gNoaH")}),r("32165",function(e,t){e.exports=import.meta.resolve("bII22")}),r("3Gnuc",function(e,t){e.exports=import.meta.resolve("248to")}),r("tUlss",function(e,t){e.exports=import.meta.resolve("bm6OV")}),r("dkTkg",function(e,t){e.exports=import.meta.resolve("6SYsA")}),r("43bbz",function(e,t){e.exports=import.meta.resolve("fGgp5")}),r("anmi7",function(e,t){e.exports=import.meta.resolve("74klR")}),r("7EXlk",function(e,t){e.exports=import.meta.resolve("c4UWQ")}),r("4NhYp",function(e,t){e.exports=import.meta.resolve("kpBo2")}),r("dRVwJ",function(e,t){e.exports=import.meta.resolve("fpx8a")}),r("1VUtN",function(e,t){e.exports=import.meta.resolve("vv0sK")}),r("dKTrc",function(e,t){e.exports=import.meta.resolve("7XLXT")}),r("fTTEs",function(t,i){e(t.exports,"mediaBase",()=>o),e(t.exports,"hosted",()=>s);let o="https://media.blap64.com";function s(e,t=o){return t&&e?`${t.replace(/\/+$/,"")}/${e.replace(/^\/+/,"")}`:null}}),r("3Kl6i",function(t,i){e(t.exports,"findWork",()=>r),e(t.exports,"getTreeOrder",()=>n),e(t.exports,"getNeighbor",()=>l),e(t.exports,"getLensSets",()=>c),e(t.exports,"getParents",()=>d),e(t.exports,"getChildren",()=>h),e(t.exports,"validateWorks",()=>p),e(t.exports,"galleryItems",()=>u);var o=a("4tNTI");let s=["iteration","hardware"];function r(e,t){let i=e.find(e=>e.slug===t);return i&&!i.locked?i:null}function n(e){let{nodes:t,edges:i}=(0,o.computeLayout)(e),s=(e,i)=>t.get(e).row-t.get(i).row||t.get(e).col-t.get(i).col,a=new Map([...t.keys()].map(e=>[e,[]])),r=new Set;for(let e of i)a.get(e.from).push(e.to),r.add(e.to);let n=new Set(e.filter(e=>e.locked).map(e=>e.slug)),l=[],c=new Set,d=e=>{c.has(e)||(c.add(e),n.has(e)||l.push(e),a.get(e).sort(s).forEach(d))};return[...t.keys()].filter(e=>!r.has(e)).sort(s).forEach(d),l}function l(e,t,i){let o=n(e);if(!o.length)return t;let s=o.indexOf(t);return -1===s?i>0?o[0]:o[o.length-1]:o[(s+i+o.length)%o.length]}function c(e,t){let i=new Set,o=new Set;if(!t)return{nodes:i,edges:o};let s=e.filter(e=>!e.unlisted);for(let e of s)(e.pillars||[]).includes(t)&&i.add(e.slug);for(let e of s)for(let t of e.parents||[])i.has(e.slug)&&i.has(t.slug)&&o.add(`${t.slug}>${e.slug}`);return{nodes:i,edges:o}}function d(e,t){let i=e.find(e=>e.slug===t);return!i||i.unlisted?[]:(i.parents||[]).map(t=>e.find(e=>e.slug===t.slug)).filter(e=>e&&!e.unlisted&&!e.locked)}function h(e,t){let i=e.find(e=>e.slug===t);return!i||i.unlisted?[]:e.filter(e=>!e.unlisted&&!e.locked&&(e.parents||[]).some(e=>e.slug===t))}function p(e,t){let i=[],o=new Set(t.map(e=>e.id)),a=new Map;for(let t of e)a.has(t.slug)?i.push(`duplicate slug "${t.slug}"`):a.set(t.slug,t);for(let t of e){for(let e of(t.locked||t.name||i.push(`"${t.slug}" has no name`),t.pillars||[]))o.has(e)||i.push(`"${t.slug}" has unknown pillar "${e}"`);for(let e of t.parents||[]){let o=a.get(e.slug);o?o.locked&&!t.locked&&i.push(`"${t.slug}" has locked parent "${e.slug}"`):i.push(`"${t.slug}" has unknown parent "${e.slug}"`),s.includes(e.kind)||i.push(`"${t.slug}" parent "${e.slug}" has invalid kind "${e.kind}"`)}}let r=new Map,n=(e,t)=>{for(let o of(r.set(e,1),a.get(e).parents||[])){if(!a.has(o.slug))continue;let s=r.get(o.slug);1===s?i.push(`cycle: ${[...t,e,o.slug].join(" -> ")}`):s||n(o.slug,[...t,e])}r.set(e,2)};for(let e of a.keys())r.get(e)||n(e,[]);return i}function u(e){return(e||[]).filter(Boolean)}}),r("4tNTI",function(t,i){e(t.exports,"computeLayout",()=>o);function o(e){let t=e.filter(e=>!e.unlisted),i=new Map(t.map((e,t)=>[e.slug,t])),o=new Map(t.map(e=>[e.slug,e])),s=new Map(t.map(e=>[e.slug,(e.parents||[]).filter(t=>o.has(t.slug)&&t.slug!==e.slug)])),a=new Map(t.map(e=>[e.slug,[]])),r=new Map,n=e=>{for(let t of(r.set(e,1),s.get(e))){let i=r.get(t.slug);1!==i&&(a.get(e).push(t),i||n(t.slug))}r.set(e,2)};for(let e of t)r.get(e.slug)||n(e.slug);let l=new Map,c=e=>{if(l.has(e))return l.get(e);let t=a.get(e),i=t.length?Math.max(...t.map(e=>c(e.slug)))+1:0;return l.set(e,i),i};t.forEach(e=>c(e.slug));let d=new Map(t.map(e=>[e.slug,new Set]));for(let[e,t]of a)for(let i of t)d.get(e).add(i.slug),d.get(i.slug).add(e);let h=new Map,p=[];for(let e of t){if(h.has(e.slug))continue;let t=[],o=[e.slug];for(h.set(e.slug,p.length);o.length;){let e=o.pop();for(let i of(t.push(e),d.get(e)))h.has(i)||(h.set(i,p.length),o.push(i))}t.sort((e,t)=>i.get(e)-i.get(t)),p.push(t)}let u=e=>e.map(e=>Number(o.get(e).year)||0).sort((e,t)=>t-e);p.sort((e,t)=>{if(e.length>1!=t.length>1)return e.length>1?-1:1;let i=u(e),o=u(t);for(let e=0;e<Math.max(i.length,o.length);e++){let t=(o[e]||0)-(i[e]||0);if(t)return t}return 0}),p.forEach((e,t)=>e.forEach(e=>h.set(e,t)));let m=new Map,g=0;for(let e of p){let t=Math.max(...e.map(e=>l.get(e))),o=new Map;for(let s=0;s<=t;s++){let t=e.filter(e=>l.get(e)===s);if(0===s){t.forEach((e,t)=>o.set(e,t));continue}let r=new Map(t.map(e=>{let t=a.get(e);return[e,t.reduce((e,t)=>e+o.get(t.slug),0)/t.length]}));t.sort((e,t)=>r.get(e)-r.get(t)||i.get(e)-i.get(t));let n=-1/0;for(let e of t){let t=Math.max(r.get(e),n+1);o.set(e,t),n=t}}let s=0;for(let t of e)m.set(t,o.get(t)+g),s=Math.max(s,o.get(t));g+=s+1}let v=new Map,f=0,w=0;for(let e of t){let t=e.nudge||{},i={col:l.get(e.slug)+(t.col||0),row:m.get(e.slug)+(t.row||0),family:h.get(e.slug)};v.set(e.slug,i),f=Math.max(f,i.col+1),w=Math.max(w,i.row+1)}let b=[];for(let e of t)for(let t of a.get(e.slug))b.push({from:t.slug,to:e.slug,kind:t.kind,label:t.label||null});return{nodes:v,edges:b,cols:f,rows:w}}}),r("d9MMf",function(i,o){e(i.exports,"photoCollections",()=>eP),e(i.exports,"findCollectionBySlug",()=>eM);var s=a("lbshW"),r=a("1hq0x"),n=a("g4o4J"),l=a("cDb9Y"),c=a("aJKbo"),d=a("1hyRS"),h=a("fKYCR"),p=a("5kGZk"),u=a("7UHx3"),m=a("5b7n3"),g=a("8xRFU"),v=a("7QfKQ"),f=a("eICss"),w=a("6b5pK"),b=a("8VLsg"),y=a("ayjtq"),k=a("bspOz"),x=a("aqCTl"),T=a("iyWk3"),$=a("7ggft"),S=a("fwoO5"),A=a("1BwqA"),I=a("2no5u"),C=a("bXzCI"),P=a("h7eH7"),M=a("5f3iS"),L=a("2L1SO"),E=a("go6TW"),O=a("HSzpq"),D=a("6wjvK"),j=a("byjUF"),R=a("31ib9"),B=a("fMuPC"),N=a("9jhET"),z=a("iyBa8"),W=a("avobq"),U=a("ajGd1"),H=a("d1zYl"),F=a("i7b18"),K=a("8g0Ee"),V=a("fdYZS"),q=a("2o1hn"),G=a("h6khA"),_=a("fvP1I");a("iwcMJ");var X=a("7M7Bu"),J=a("1mPFF");a("1ZoX8");var Y=a("OmH9S"),Z=a("9bl1p"),Q=a("1enG9"),ee=a("gqkoo"),et=a("1Es4e"),ei=a("fJVov"),eo=a("gVHyx"),es=a("bpgRb"),ea=a("lilVY"),er=a("iIXAI"),en=a("bxBzM"),el=a("e2cGk"),ec=a("32SAE"),ed=a("8cGKE"),eh=a("6KePK"),ep=a("9EasB"),eu=a("5rbIv"),em=a("5b7MZ"),eg=a("6Bl0R"),ev=a("4dr2z"),ef=a("lOpt3"),ew=a("9YEDR"),eb=a("e1vqF"),ey=a("exjQh"),ek=a("2xymK"),ex=a("78CkL"),eT=a("ez1UD"),e$=a("fibgA"),eS=a("bH86D");a("3VHmK");var eA=a("bQX0W"),eI=a("8Px2O"),eC=a("hhCct");let eP=[{id:"portrait",name:"PORTRAIT",slug:"portrait",description:"Subjects in controlled and natural environments",heroImage:t(s),heroImageThumb:t(r),images:[t(s),t(j),t(D),t(d),t(A),t(I),t($),t(P),t(R),t(C),t(b),t(g),t(E),t(O),t(y),t(S),t(u),t(m),t(v),t(M),t(f),t(L),t(w),t(k),t(x),t(T),t(h),t(p)]},{id:"aberrant",name:"ABERRANT",slug:"aberrant",description:"Experimental and conceptual photographic explorations",heroImage:t(ei),heroImageThumb:t(l),images:[t(ei),t(ef),t(eg),t(eo),t(es),t(ec),t(ed),t(ea),t(er),t(en),t(el),t(eh),t(ep),t(eu),t(em),t(ev)]},{id:"performance",name:"PERFORMANCE",slug:"performance",description:"Concerts, live events, and artistic performances",heroImage:t(B),heroImageThumb:t(n),images:[t(B),t(ee),t(Z),t(K),t(V),t(Y),t(N),t(_),t(X),t(J),t(G),t(W),t(q),t(z),t(Q),t(H),t(F),t(U),t(et)]},{id:"astro",name:"ASTRO",slug:"astro",description:"Celestial objects and astronomical phenomena",heroImage:t(ew),heroImageThumb:t(c),images:[t(ew),t(eb),t(ey),t(eA),t(ek),t(ex),t(eT),t(e$),t(eS),t(eI),t(eC)]}],eM=e=>eP.find(t=>t.slug===e)}),r("lbshW",function(e,t){e.exports=import.meta.resolve("j7R11")}),r("1hq0x",function(e,t){e.exports=import.meta.resolve("9OReD")}),r("g4o4J",function(e,t){e.exports=import.meta.resolve("k08MK")}),r("cDb9Y",function(e,t){e.exports=import.meta.resolve("a8CS4")}),r("aJKbo",function(e,t){e.exports=import.meta.resolve("kvyi2")}),r("1hyRS",function(e,t){e.exports=import.meta.resolve("dXupA")}),r("fKYCR",function(e,t){e.exports=import.meta.resolve("fbskd")}),r("5kGZk",function(e,t){e.exports=import.meta.resolve("3wx5U")}),r("7UHx3",function(e,t){e.exports=import.meta.resolve("5mrr4")}),r("5b7n3",function(e,t){e.exports=import.meta.resolve("bUQvt")}),r("8xRFU",function(e,t){e.exports=import.meta.resolve("lXtsm")}),r("7QfKQ",function(e,t){e.exports=import.meta.resolve("5oJOJ")}),r("eICss",function(e,t){e.exports=import.meta.resolve("64CU3")}),r("6b5pK",function(e,t){e.exports=import.meta.resolve("6RAWO")}),r("8VLsg",function(e,t){e.exports=import.meta.resolve("iyzri")}),r("ayjtq",function(e,t){e.exports=import.meta.resolve("xDxPT")}),r("bspOz",function(e,t){e.exports=import.meta.resolve("gvkKR")}),r("aqCTl",function(e,t){e.exports=import.meta.resolve("jFiAb")}),r("iyWk3",function(e,t){e.exports=import.meta.resolve("75Vjz")}),r("7ggft",function(e,t){e.exports=import.meta.resolve("aGGNu")}),r("fwoO5",function(e,t){e.exports=import.meta.resolve("1muV5")}),r("1BwqA",function(e,t){e.exports=import.meta.resolve("f0hNP")}),r("2no5u",function(e,t){e.exports=import.meta.resolve("l7LWz")}),r("bXzCI",function(e,t){e.exports=import.meta.resolve("dFBmc")}),r("h7eH7",function(e,t){e.exports=import.meta.resolve("LAHME")}),r("5f3iS",function(e,t){e.exports=import.meta.resolve("alYfv")}),r("2L1SO",function(e,t){e.exports=import.meta.resolve("en5TQ")}),r("go6TW",function(e,t){e.exports=import.meta.resolve("qRVUf")}),r("HSzpq",function(e,t){e.exports=import.meta.resolve("c7iFK")}),r("6wjvK",function(e,t){e.exports=import.meta.resolve("6o1zj")}),r("byjUF",function(e,t){e.exports=import.meta.resolve("94c6Y")}),r("31ib9",function(e,t){e.exports=import.meta.resolve("3NhmW")}),r("fMuPC",function(e,t){e.exports=import.meta.resolve("jNivA")}),r("9jhET",function(e,t){e.exports=import.meta.resolve("7dmJT")}),r("iyBa8",function(e,t){e.exports=import.meta.resolve("a2XL5")}),r("avobq",function(e,t){e.exports=import.meta.resolve("45suf")}),r("ajGd1",function(e,t){e.exports=import.meta.resolve("lJhE6")}),r("d1zYl",function(e,t){e.exports=import.meta.resolve("gtSkb")}),r("i7b18",function(e,t){e.exports=import.meta.resolve("edPW0")}),r("8g0Ee",function(e,t){e.exports=import.meta.resolve("9YVh1")}),r("fdYZS",function(e,t){e.exports=import.meta.resolve("6miqK")}),r("2o1hn",function(e,t){e.exports=import.meta.resolve("gyPJA")}),r("h6khA",function(e,t){e.exports=import.meta.resolve("4dr8N")}),r("fvP1I",function(e,t){e.exports=import.meta.resolve("6ol1N")}),r("iwcMJ",function(e,t){e.exports=import.meta.resolve("gCarM")}),r("7M7Bu",function(e,t){e.exports=import.meta.resolve("bc38V")}),r("1mPFF",function(e,t){e.exports=import.meta.resolve("cNJzk")}),r("1ZoX8",function(e,t){e.exports=import.meta.resolve("ih7I1")}),r("OmH9S",function(e,t){e.exports=import.meta.resolve("6aImD")}),r("9bl1p",function(e,t){e.exports=import.meta.resolve("ktD3O")}),r("1enG9",function(e,t){e.exports=import.meta.resolve("kMtJp")}),r("gqkoo",function(e,t){e.exports=import.meta.resolve("f4G9Y")}),r("1Es4e",function(e,t){e.exports=import.meta.resolve("kxeul")}),r("fJVov",function(e,t){e.exports=import.meta.resolve("dIf09")}),r("gVHyx",function(e,t){e.exports=import.meta.resolve("aJJMK")}),r("bpgRb",function(e,t){e.exports=import.meta.resolve("horGt")}),r("lilVY",function(e,t){e.exports=import.meta.resolve("7bRpX")}),r("iIXAI",function(e,t){e.exports=import.meta.resolve("ioUUy")}),r("bxBzM",function(e,t){e.exports=import.meta.resolve("lNGM8")}),r("e2cGk",function(e,t){e.exports=import.meta.resolve("83YQJ")}),r("32SAE",function(e,t){e.exports=import.meta.resolve("441t3")}),r("8cGKE",function(e,t){e.exports=import.meta.resolve("1hK9M")}),r("6KePK",function(e,t){e.exports=import.meta.resolve("khs9F")}),r("9EasB",function(e,t){e.exports=import.meta.resolve("37A4l")}),r("5rbIv",function(e,t){e.exports=import.meta.resolve("6vVSv")}),r("5b7MZ",function(e,t){e.exports=import.meta.resolve("kTs2T")}),r("6Bl0R",function(e,t){e.exports=import.meta.resolve("2LcCM")}),r("4dr2z",function(e,t){e.exports=import.meta.resolve("5A2vk")}),r("lOpt3",function(e,t){e.exports=import.meta.resolve("3JZ2n")}),r("9YEDR",function(e,t){e.exports=import.meta.resolve("e0hQ6")}),r("e1vqF",function(e,t){e.exports=import.meta.resolve("hRgaW")}),r("exjQh",function(e,t){e.exports=import.meta.resolve("dc7mt")}),r("2xymK",function(e,t){e.exports=import.meta.resolve("jrVZY")}),r("78CkL",function(e,t){e.exports=import.meta.resolve("iZ7tz")}),r("ez1UD",function(e,t){e.exports=import.meta.resolve("cuA6I")}),r("fibgA",function(e,t){e.exports=import.meta.resolve("3K3dZ")}),r("bH86D",function(e,t){e.exports=import.meta.resolve("8MwhF")}),r("3VHmK",function(e,t){e.exports=import.meta.resolve("i4SDT")}),r("bQX0W",function(e,t){e.exports=import.meta.resolve("e11Sf")}),r("8Px2O",function(e,t){e.exports=import.meta.resolve("hUimd")}),r("hhCct",function(e,t){e.exports=import.meta.resolve("i3epz")}),r("fJjw1",function(i,o){e(i.exports,"projects",()=>m),e(i.exports,"findProjectBySlug",()=>g);var s=a("i4ygW"),r=a("7y3mw"),n=a("eQxbx"),l=a("bycJP"),c=a("lGFEw"),d=a("jbYZy"),h=a("garYl"),p=a("409Cz"),u=a("cDp4M");let m=[{name:"Dimension Door",slug:"dimension-door",year:"2024",description:"A swirling psychedelic vortex of multicoloured squares twists aggressively back and forth, seemingly descending into the black background.",subtitle:"SKETCH",image:t(r),type:"local",url:null},{name:"Strange Ink",slug:"strange-ink",year:"2025",description:"An extremely simple program that produces a fascinating, liquid-like output using no physics or simulation algorithms.",subtitle:"INTERACTIVE",image:t(u),type:"local",url:null},{name:"Koi Pond",slug:"koi-pond",year:"2024",description:"Fishy :)",subtitle:"SKETCH",image:t(d),type:"local",url:null},{name:"Lava Lamp",slug:"lava-lamp",year:"2023",description:"Groovy.",subtitle:"SKETCH",image:t(h),type:"local",url:null},{name:"Infinite Bauhaus",slug:"infinite-bauhaus",year:"2023",description:"Bauhaus, infinitely.",subtitle:"SKETCH",image:t(c),type:"local",url:null},{name:"Galaxy Collision",slug:"galaxy-collision",year:"2024",description:"Oop.",subtitle:"SKETCH",image:t(l),type:"local",url:null},{name:"Flow Fields",slug:"flow-fields",year:"2023",description:"Configurable perlin noise field driving particle velocity.",subtitle:"INTERACTIVE",image:t(n),type:"local",url:null},{name:"Asteroids",slug:"asteroids",year:"2024",description:"Asteroids!",subtitle:"GAME",image:t(s),type:"local",url:null},{name:"Nissan 300ZX",slug:"nissan-300zx",year:"2023",description:"A close digital clone of the speedometer and tachometer from the 1987 Nizzan 300ZX Z31",subtitle:"INTERACTIVE",image:t(p),type:"local",url:null}];function g(e){return m.find(t=>t.slug===e)}}),r("i4ygW",function(e,t){e.exports=import.meta.resolve("leBhW")}),r("7y3mw",function(e,t){e.exports=import.meta.resolve("akyM9")}),r("eQxbx",function(e,t){e.exports=import.meta.resolve("l6hfJ")}),r("bycJP",function(e,t){e.exports=import.meta.resolve("cDsc0")}),r("lGFEw",function(e,t){e.exports=import.meta.resolve("1sPXw")}),r("jbYZy",function(e,t){e.exports=import.meta.resolve("gE6qw")}),r("garYl",function(e,t){e.exports=import.meta.resolve("jkUUY")}),r("409Cz",function(e,t){e.exports=import.meta.resolve("jWbBg")}),r("cDp4M",function(e,t){e.exports=import.meta.resolve("5Fa8v")}),r("hbH95",function(t,i){e(t.exports,"links",()=>r),e(t.exports,"findLinkGroupPath",()=>n);var o=a("5xHwJ"),s=a("jzsv9");let r=[{id:"zcal",title:"BOOK ME",url:"https://zcal.co/blap64",icon:"CALL",description:"Tell me your project"},{id:"learn",title:"LEARN",icon:"LERN",description:"Workshops and resources",links:[{id:"workshops",title:"WORKSHOPS",icon:"WKSP",description:"Live sessions",links:[...(0,s.sessionLinks)(o.sessions,o.workshops,(0,s.todayISO)()),{id:"all-workshops",title:"ALL WORKSHOPS",url:"#/workshops",icon:"CTLG",description:"Catalogue & hiring"}]},{id:"tube",title:"YOUTUBE",url:"https://www.youtube.com/@blapcode",icon:"YTBE",description:"TouchDesigner tutorials"},{id:"patreon",title:"PATREON",url:"https://www.patreon.com/blapcode",icon:"PTRN",description:"TouchDesigner files"}]},{id:"instagram",title:"INSTAGRAM",url:"https://instagram.com/blapcode",icon:"INST",description:"Upcoming projects"},{id:"ukai",title:"UKAI PROJECTS",url:"https://ukaiprojects.com",icon:"UKAI",description:"Live events"},{id:"discord",title:"DISCORD",url:"https://discord.gg/pYPvzCMwFY",icon:"DSCD",description:"Join the community"},{id:"home",title:"PORTFOLIO",url:"https://blap64.com",icon:"SITE",description:"Works / contact"}],n=(e,t=r)=>{for(let i of t){if(!i.links)continue;if(i.id===e)return[i];let t=n(e,i.links);if(t)return[i,...t]}return null}}),r("5xHwJ",function(t,i){e(t.exports,"topics",()=>o),e(t.exports,"workshops",()=>s),e(t.exports,"sessions",()=>a),e(t.exports,"history",()=>r),e(t.exports,"talks",()=>n);let o=[{id:"td",label:"TouchDesigner",color:[74,144,230]},{id:"cv",label:"Computer Vision",color:[80,220,200]},{id:"net",label:"Networks",color:[250,160,0]},{id:"ai",label:"Machine Learning",color:[186,120,235]},{id:"code",label:"Creative Coding",color:[235,235,235]}],s=[{slug:"td101",title:"TouchDesigner 101",topic:"td",level:1,length:"Weekend",format:"In person · Online",groupSize:"6–20",oneLiner:"A hands-on weekend introduction: build from scratch with CHOPs, TOPs, POPs and COMPs, audio-reactive visuals and MediaPipe body tracking, and leave with a working prototype.",images:[{photo:"td101-07263",alt:"Participants at laptops around red tables while projections of particle systems play on the walls",caption:"Building from scratch"},{photo:"td101-07396",alt:"A darkened studio lit blue and purple, with participant visuals projected on screens and monitors"},{photo:"td101-07440",alt:"A participant adjusts a laptop beside a large projection of tangled organic textures"},{photo:"td101-07481",alt:"Silhouetted participants watch a projected collage of webcam feeds and sketches"},{photo:"td101-07372",alt:"Silhouettes of participants at their tables, with a glowing sculpture and a projected video at the front of the room"},{photo:"td101-08071",alt:"Rows of projected screens tiled across two gallery walls as a visitor walks past",caption:"Installed in the gallery"},{photo:"td101-08083",alt:"A participant works at a laptop in front of a wall-sized projection of mirrored blue patterns"}],pastSessions:[{when:"July 2026",where:"New Stadium, Toronto",with:"soft_launch"},{when:"April 2026",where:"InterAccess, Toronto",with:"soft_launch",note:"as Reactive Space"}],credit:"Run with soft_launch, a collaborative creative technology education collective. Formerly taught as Reactive Space.",description:["A two-day, hands-on introduction to TouchDesigner. Day one builds a single network from a live webcam feed: feedback loops with TOPs, signals and generators with CHOPs, then audio-reactive visuals driven by spectrum analysis.","Day two moves to components and body tracking: packaging your work into reusable COMPs with custom parameters, then bringing MediaPipe hand tracking into TouchDesigner and using it to drive instanced geometry."],outcomes:["An audio-reactive visual system you built from scratch","MediaPipe hand tracking driving your own visuals","The start of your own component library in the Palette","In the gallery version: an interactive audiovisual installation, installed and documented"],audience:"Artists moving into creative technology, and people with a tech background moving into the arts. No TouchDesigner experience needed.",prerequisites:"None. Install TouchDesigner (the free licence is fine) before day one.",formats:[{label:"Weekend",length:"2 × 4 h"},{label:"Gallery weekend",length:"2 × 4 h",note:"Adds projection mapping and new media art context, and ends with your installation set up and documented in the gallery, then shown at a public showcase."}],outline:[{title:"TOPs",detail:"Live webcam in, edge detection, and feedback loops: what they are and how the Input and Target TOPs shape them."},{title:"CHOPs",detail:"Constants, LFOs and noise; filtering and switching; referencing vs. exporting vs. binding."},{title:"Audio reactive",detail:"Audio spectrum into analysed, smoothed channels, inline maths, bloom and colour lookups, and a quick tour of POPs."},{title:"Components",detail:"Window and Base COMPs, custom parameters, and building your own library in the Palette."},{title:"MediaPipe",detail:"Loading the MediaPipe component, hand detection, and interrogating a component to see what it outputs."},{title:"Instancing",detail:"Driving instanced geometry from tracked hands."}],bring:["Laptop with TouchDesigner installed","Webcam (built-in is fine)","Headphones"],hostProvides:["Projector or large screen","Tables and power for every participant","Reliable Wi-Fi"]},{slug:"sensor-to-screen",title:"Sensor to Screen",topic:"td",level:2,length:"3 h",format:"Online · In person",groupSize:"6–50",oneLiner:"Bring phones, microcontrollers and sensors into TouchDesigner over OSC and map them onto visuals.",pastSessions:[{when:"October 2026",where:"Online, on Andrew Sun's Discord server"}],description:["Most TouchDesigner patches live in isolation, driven by mouse, keyboard, or a single MIDI controller. This workshop gives you the knowledge to connect TouchDesigner to any OSC-compatible (Open Sound Control) software or hardware.","We'll build a live, working OSC pipeline between TouchDesigner and TouchOSC, using your phone or tablet as a real-time control surface and sensor for a procedural visual composition. No paid software, no cloud services: just your network, two free tools from Hexler, and TouchDesigner's native OSC support."],outcomes:["A running composition on your screen, driven live by a device in your hand","A clear enough grasp of OSC to wire up any other OSC-capable software the same way","Good habits for monitoring and debugging OSC traffic with Protokol"],audience:"TouchDesigner users who want their patches to respond to the physical world.",prerequisites:"Comfortable with the basics: connecting nodes, CHOPs, and exporting and referencing. A minimal starter .toe is available if you only want the OSC and networking part.",formats:[{label:"Workshop",length:"3 h"},{label:"Online",length:"3 h"}],outline:[{title:"TouchDesigner habits",detail:"Exporting vs. referencing, annotating networks, laying out left to right, and why nulls matter."},{title:"Networking basics",detail:"IP addresses, ports, LAN vs. WAN, and what your router is doing."},{title:"Open Sound Control",detail:"How OSC works under the hood: addresses, arguments and data types, wildcards, rate limiting, and why it beats MIDI for this kind of control."},{title:"TouchOSC and Protokol",detail:"Premade layouts, raw accelerometer, gyroscope and touch data from your device, and watching the traffic live in Protokol."},{title:"Into TouchDesigner",detail:"Default states, smoothing, remapping and Constants as presets, driving a VJ-style procedural visual system."}],bring:["Laptop with TouchDesigner installed and an internet connection","Phone or tablet with TouchOSC, on the same Wi-Fi network as your laptop","Protokol (free) installed on your laptop"]},{slug:"views-from-the-machine",title:"Views from the Machine",topic:"cv",level:1,length:"3 h",format:"In person",groupSize:"8–20",oneLiner:"A hands-on workshop on computer perception: draw, collage and make, then watch in real time what vision models pay attention to.",pastSessions:[{when:"March 2026",where:"Remote Gallery, Toronto",with:"UKAI Projects"}],credit:"Presented with support from UKAI Projects.",description:["We spend a lot of time being seen by machines: cameras, phones, algorithms sorting through images of us without us knowing. Most of us are left with only a vague sense that something is happening, and no real way to look back.","Views from the Machine moves beyond abstract conversations about AI and into direct, embodied experience with how these systems actually work. Through hands-on exercises in drawing, collaging and making, while watching what different vision models pay attention to in real time, participants build an intuitive, grounded understanding of computer perception that no explainer article can provide.","Along the way we look at how machine attention differs from human perception, try playful, low-stakes ways of demystifying algorithmic systems, and engage critically with AI outside the familiar frames of productivity, efficiency or fear."],outcomes:["Tangible facilitation methods for introducing algorithmic literacy to non-technical audiences","A personal framework for engaging critically and creatively with digital technologies","Clarity in articulating your own values and perspectives on algorithmic systems","Confidence explaining abstract technical concepts through tangible, embodied practice","A shared experience with a small community of people asking the same kinds of questions"],audience:"Cultural practitioners, educators, facilitators and curious thinkers who want hands-on experience with how AI actually sees.",prerequisites:"No technical background required.",formats:[{label:"Workshop",length:"3 h",note:"Drawing, collaging and making exercises alongside live demos of what vision models notice."}],bring:["No computer needed: just your hands, your attention, and a willingness to be a little surprised by what the machine finds interesting"],hostProvides:["Projector or large screen","Tables for every participant","Paper and drawing materials"],images:[{photo:"vftm-BEN05883",alt:"The facilitator gestures at a projection of pose-tracking skeletons drawn over a group of people",caption:"Pose tracking, projected"},{photo:"vftm-BEN05900",alt:"An attention heatmap projected on the wall while a participant holds an object up to the camera",caption:"Watching where the model looks"},{photo:"vftm-BEN05914",alt:"Object-detection boxes labelled person and surfboard projected over participants holding up paper",caption:"Object detection, live"},{photo:"vftm-BEN05839",alt:"Participants seated around tables facing a projected slide and the facilitator",caption:"Remote Gallery, Toronto"},{photo:"vftm-BEN05886",alt:"A presenter speaks beside a projected slide while participants listen from their tables"},{photo:"vftm-BEN05897",alt:"Participants turn to look at a slide titled Art & Play during a group discussion"}]},{slug:"digital-bridges",title:"Digital Bridges",topic:"net",level:2,length:"3 h",format:"In person",groupSize:"6–12",oneLiner:"Peer-to-peer networks for collaborative art, using Tailscale and OSC to share live data between machines and cities.",pastSessions:[{when:"July 2026",where:"New Stadium, Toronto",with:"UKAI Projects",note:"extended, 1 month"},{when:"October 2025",where:"InterAccess, Toronto",with:"UKAI Projects"},{when:"August 2025",where:"Art Site of Railway Warehouse, Hsinchu, Taiwan",with:"UKAI Projects and Accton Arts Foundation"}],credit:"Presented with support from UKAI Projects, through the Cultural Technologies Lab.",description:["What if every artist had a direct creative connection to every other artist? What would change if your installations could talk to your collaborators' work in real time, regardless of distance?","This hands-on workshop explores technology as a medium for intimate artistic collaboration across space. Working in pairs, you'll use free software (Tailscale, Chataigne and OSC) to connect your creative systems directly, experiment with distance duets and sensor swaps, and make plans for collaborations that outlast the workshop. The same techniques work for connecting your own devices across rooms or cities."],outcomes:["A secure, direct connection between your devices and a collaborator's","Live data flowing between creative tools: TouchDesigner, Max, p5.js, Ableton and more","A collaborative piece started with a partner, and a plan to keep it going"],audience:"Artists working in any digital audio or visual software who are open to collaborating.",prerequisites:"Basic familiarity with at least one creative software platform, and comfort installing software. No networking or programming experience needed.",formats:[{label:"Workshop",length:"3 h"},{label:"Course",length:"Multi-week",note:"From first connection to a shared showcase of collaborative pieces, with online check-ins between sessions."}],outline:[{title:"Introductions",detail:"Technology as social practice, and what collaboration offers a usually solitary practice."},{title:"Community mapping",detail:"Map your creative spaces, tools and collaboration dreams; find shared interests and name the barriers."},{title:"Tech brief",detail:"How the internet works, and what Tailscale is actually doing."},{title:"Speed collaboration",detail:'Pair up, connect over Tailscale, learn Chataigne and OSC, and design a simple interactive "hello" between your systems.'},{title:"Distance duet",detail:"Build a synchronised audiovisual piece in pairs: one controls visuals, the other audio, then swap."},{title:"Showcase",detail:"Share your experiments: what worked, what broke, and what you didn't expect."}],bring:["Laptop (Windows, macOS or Linux) with Wi-Fi, and its power adapter","Phone or tablet as a second device","A free Tailscale account, with Tailscale installed on your laptop and phone","Chataigne, plus at least one creative tool (TouchDesigner, p5.js, Max, Ableton Live, Processing or similar)","Optional: webcam, microphone, sensors or controllers"],hostProvides:["Projector and screen","Whiteboard, paper, markers and sticky notes","Reliable, fast Wi-Fi","Power outlets throughout the room"]},{slug:"we-have-ai-at-home",title:"We Have AI At Home",topic:"ai",level:1,length:"3 h",format:"In person",groupSize:"6–12",oneLiner:"Build a creative AI toolkit that runs locally on your own machine, with no cloud subscription.",pastSessions:[{when:"September 2025",where:"InterAccess, Toronto",with:"UKAI Projects"},{when:"March 2025",where:"The Bridge, Toronto",with:"UKAI Projects"}],credit:"Presented with support from UKAI Projects, through the Cultural Technologies Lab, as part of the InterAccess Sustainable Practices series.",description:["Not a fan of handing your data, conversations and ideas to OpenAI, Google and the other big tech companies? Local AI has become more accessible than ever.","Learn free, no-code (but developer-friendly) tools for running AI language and vision models on your own computer, learn when a smaller local model is a better fit than a cloud service, and put them to work on artist admin, creative coding and interactive installations, through hands-on stations and group challenges. Image, video and audio generation aren't covered in depth, but you'll leave with resources for running those locally too."],outcomes:["LM Studio set up with models that suit your hardware","Practical prompting: system prompts, context and few-shot examples","Working uses for chat, document search (RAG) and image description","A shared community prompt library"],audience:"Artists and creative coders who want AI tools without giving up their data.",prerequisites:"No coding experience needed; basic familiarity with creative software helps. Install LM Studio and download the recommended models (about 8–12 GB) a week before: they take a while.",formats:[{label:"Workshop",length:"2–3 h"}],outline:[{title:"Why local AI?",detail:"The cloud is just somebody else's computer: privacy, sustainability and cost."},{title:"Defining AI",detail:"Small groups define AI, then a primer: model vs. system, prompts, system prompts, context and tokens."},{title:"Local vs. cloud",detail:"Strengths and trade-offs, including energy and water use."},{title:"Setup",detail:"Everyone running LM Studio with a model that fits their machine."},{title:"System prompts",detail:"Reading leaked commercial system prompts, and borrowing their tricks to make local models smarter."},{title:"Demos",detail:"Chat, a TouchDesigner integration, document search (RAG), vision models, and the LLM as a natural-language API."},{title:"Applications lab",detail:"Small groups apply local models to brainstorming, admin, creative coding and accessibility."},{title:"Closing",detail:"A community prompt library, and what an AI system owned by its community could do."}],bring:["Laptop (Windows, Apple silicon Mac, or Linux) with 20 GB free, fully charged, and its charger","LM Studio installed, with the recommended models already downloaded","Optional: TouchDesigner, p5.js, Max or another creative tool"],hostProvides:["Projector and screen","Power outlets for every participant"]},{slug:"internet-canvas",title:"Internet Canvas",topic:"code",level:1,length:"Weekend",format:"In person",groupSize:"6–20",oneLiner:"Net art with the browser as canvas: HTML, CSS and JavaScript, p5.js, Three.js and MediaPipe, publishing on GitHub, all grounded in net art history.",pastSessions:[{when:"March 2026",where:"InterAccess, Toronto",with:"soft_launch"}],credit:"Run with soft_launch, a collaborative creative technology education collective.",description:["Take the next step in your art practice by learning creative technology, or expand your experience with technology into the arts.","Over a weekend, participants learn the fundamentals of web development, how to host and update websites with GitHub, and experiment with creative coding libraries like p5.js, Three.js and MediaPipe, all grounded in the historical context of net art. Everyone leaves with an interactive, browser-based artwork hosted on the internet."],outcomes:["An interactive, browser-based artwork live on the internet","The fundamentals of HTML, CSS and JavaScript","A workflow for hosting websites and updating them with GitHub","Hands-on experience with p5.js, Three.js and MediaPipe","The historical context of net art"],audience:"Artists moving into creative technology, and people with a tech background moving into the arts.",prerequisites:"No coding experience needed.",formats:[{label:"Weekend",length:"2 days",note:"The InterAccess edition included a month of studio membership and a spot in the Spring Showcase."}],outline:[{title:"Net art",detail:"The history of art made for and on the web, as a starting point."},{title:"Web fundamentals",detail:"HTML, CSS and JavaScript: structure, style and behaviour."},{title:"Creative coding",detail:"Drawing, 3D and body tracking in the browser with p5.js, Three.js and MediaPipe."},{title:"Publishing",detail:"Hosting your site and updating it with GitHub, so the work lives on the internet."}],bring:["Laptop (any OS) and charger"],hostProvides:["Projector or large screen","Tables and power for every participant","Reliable Wi-Fi"],images:[{photo:"ic-05794",alt:"A participant laughs and gestures in front of a projected sketch during a show and tell",caption:"Show and tell"},{photo:"ic-05775",alt:"Participants at laptops around red tables, with a projected sketch of flowing lines"},{photo:"ic-05776",alt:"A classroom of participants at laptops facing a projected circular diagram"},{photo:"ic-05798",alt:"A participant raises an arm beside a website projected on the screen"},{photo:"ic-08122",alt:"A participant at a laptop below a projected web page of a fortune-telling 8-ball",caption:"A participant's site, projected"},{photo:"ic-08124",alt:"A laptop showing a simple browser game with a smiling yellow square, the same game projected behind it",caption:"Participant work"}]}],a=[],r=[{year:"2026",title:"Sensor to Screen",org:"Independent",place:"Online, on Andrew Sun's Discord server"},{year:"2026",title:"TouchDesigner 101, Reactive Space, Internet Canvas, Synthetic Worlds",org:"soft_launch (Program Lead)",place:"New Stadium & InterAccess, Toronto"},{year:"2026",title:"Cultural Fermentation & Other Messy Practices of Illegibility",org:"OCAD University",place:"Onsite Gallery, Toronto"},{year:"2026",title:"Digital Bridges (extended, 1 month)",org:"UKAI Projects",place:"New Stadium, Toronto"},{year:"2026",title:"Views from the Machine",org:"UKAI Projects",place:"Remote Gallery, Toronto"},{year:"2025",title:"Digital Bridges",org:"UKAI Projects",place:"InterAccess, Toronto"},{year:"2025",title:"Digital Bridges",org:"UKAI Projects × Accton Arts Foundation",place:"Railway Warehouse, Hsinchu, Taiwan"},{year:"2025",title:"We Have AI At Home",org:"UKAI Projects",place:"InterAccess & The Bridge, Toronto"},{year:"2025",title:"1:1 Code Art Mentorship",org:"Independent",place:"Online"},{year:"2017",title:"Camp Instructor, Da Vinci Engineering Enrichment Program",org:"University of Toronto",place:"Minden"},{year:"2014–16",title:"Astrophotography workshops & lectures",org:"Royal Astronomical Society of Canada",place:"Toronto, Richmond Hill, The Blue Mountains"}],n={topics:[{title:"Perceiving Perception",blurb:"What machines see when they look at us, and what we project back onto them: perceptive versus generative AI, why we anthropomorphise both, and what misusing computer vision reveals about each side."},{title:"Patch Notes",blurb:"An artist talk on how the work gets made: the questions each piece starts from, the iterations and dead ends between versions, and the computer vision, networks and custom hardware that run them live."},{title:"Tiny Infrastructures",blurb:"Homelabs, self-hosting and small networks as a way out of big tech: running your own tools, media and communities, what it takes, and what it makes possible."}],formats:["Artist talk","Panel","Guest lecture","Keynote","Facilitated conversation"],photos:[{photo:"talk-ctrlshift-1",alt:"A packed audience faces a projected slide in a brick-walled gallery",caption:"Perceiving Perception, CTRL+SHIFT"},{photo:"talk-program-1",alt:"Participants with laptops around long tables listen to a talk projected at the front of a bright studio",caption:"PROGRAM09, New Stadium"},{photo:"talk-ctrlshift-2",alt:"Benjamin talks with a small group of attendees around a high table after the talk",caption:"CTRL+SHIFT, after the talk"},{photo:"talk-program-2",alt:"Benjamin stands among participants at laptops during a hands-on build session",caption:"PROGRAM09, mentoring the build"},{photo:"talk-viewsfromthemachine",alt:"Benjamin gestures while explaining a projected slide to two seated participants",caption:"Views from the Machine, Remote Gallery"}],history:[{year:"2026",title:"Artist Talk, MULTIfest 2026",role:"Featured artist, with Emily Switzer",place:"Noxte.app x Sky Fine Foods exhibit, STACKT, Toronto"},{year:"2026",title:"Perceiving Perception",role:"Speaker, CTRL+SHIFT Vol. 11 — Canvas & Code",place:"FITC, Canvas & Code Gallery, Toronto"},{year:"2026",title:"Wayfinding: Art",role:"Panelist, with Michelle Jia, moderated by Brian Sholis",place:"1RG, Toronto"},{year:"2026",title:"The Art of Building Tiny Infrastructures",role:"Presentation & facilitated conversation",place:"UKAI Projects, online"},{year:"2025",title:"PROGRAM09: MediaPipe",role:"Talk and demo, then mentoring participants through a hands-on build session",place:"PROGRAM, New Stadium, Toronto"}]}}),r("jzsv9",function(t,i){e(t.exports,"todayISO",()=>a),e(t.exports,"upcomingSessions",()=>r),e(t.exports,"topicsInUse",()=>n),e(t.exports,"sessionDateParts",()=>l),e(t.exports,"sessionLinks",()=>c),e(t.exports,"workshopNeighbors",()=>d),e(t.exports,"pastLine",()=>h),e(t.exports,"pastSummary",()=>p);let o=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"],s=e=>String(e).padStart(2,"0");function a(e=new Date){return`${e.getFullYear()}-${s(e.getMonth()+1)}-${s(e.getDate())}`}function r(e,t){return e.filter(e=>e.date>=t).sort((e,t)=>e.date.localeCompare(t.date))}function n(e,t){let i=new Set(t.map(e=>e.topic));return e.filter(e=>i.has(e.id))}function l(e){let[t,i,s]=e.split("-").map(Number);return{year:t,month:o[i-1],day:s}}function c(e,t,i){return r(e,i).map(e=>{let i=t.find(t=>t.slug===e.workshop),{month:o,day:s}=l(e.date),a=e.online?"ONLINE":(e.venue||"").toUpperCase();return{id:e.slug,title:(i?i.title:e.workshop).toUpperCase(),url:e.register,icon:"WKSP",description:a?`${o} ${s} \xb7 ${a}`:`${o} ${s}`}})}function d(e,t){let i=e.findIndex(e=>e.slug===t);if(i<0)return[null,null];let o=e.length;return[e[(i-1+o)%o],e[(i+1)%o]]}function h(e){let t=e.note?`${e.where} (${e.note})`:e.where;return[e.when,t,e.with?`with ${e.with}`:""].filter(Boolean).join(" · ")}function p(e=[]){if(!e.length)return"";let t=e[0],i=t.with?`${t.when}, with ${t.with}`:t.when;return 1===e.length?`Run once \xb7 ${i}`:`Run ${e.length} times \xb7 latest ${i}`}}),r("baa6D",function(t,i){e(t.exports,"mobileCheck",()=>o),e(t.exports,"smoothFollow",()=>s),e(t.exports,"easeInCubic",()=>a),e(t.exports,"getFontSizes",()=>r),e(t.exports,"widthCheck",()=>n),e(t.exports,"isDesktopOnly",()=>l),e(t.exports,"getMediaPath",()=>c),e(t.exports,"isVideoFile",()=>d),e(t.exports,"getViewportSize",()=>h),e(t.exports,"updateCursor",()=>p),e(t.exports,"AnimationManager",()=>u),e(t.exports,"UICornerBoxButton",()=>g),e(t.exports,"TextWriter",()=>y),e(t.exports,"UIArcButton",()=>v),e(t.exports,"UITriangleButton",()=>f),e(t.exports,"UIHexButton",()=>w),e(t.exports,"daysSince",()=>b),e(t.exports,"UIWebButton",()=>k);let o=()=>{let e=/iPhone|iPad|Android/i.test(navigator.userAgent),t=/iPad/i.test(navigator.userAgent)||/Android/i.test(navigator.userAgent)&&!/Chrome/i.test(navigator.userAgent);return!!(e||t)},s=(e,t,i,o=100)=>t+Math.min(i*(e-t),o),a=e=>e*e*e,r=(e,t)=>n(e)&&o()?{small:13,medium:20,large:48}:{small:24,medium:32,large:64},n=e=>e<=768,l=()=>{let e=navigator.userAgent,t=/Macintosh/i.test(e)&&navigator.maxTouchPoints>1,i=/iPhone|iPad|Android/i.test(e),o=/iPad/i.test(e)||t||/Android/i.test(e)&&!/Chrome/i.test(e);return!(i||o)},c=e=>"string"==typeof e?e:e&&"object"==typeof e?e.default||e.src||e.href||e.toString():String(e),d=e=>e.toLowerCase().match(/\.(mp4|mov|webm|avi)(\?.*)?$/i),h=()=>({width:Math.max(document.documentElement.clientWidth||0,window.innerWidth||0),height:Math.max(document.documentElement.clientHeight||0,window.innerHeight||0)}),p=(e,t,i,...o)=>{let s=!1;for(let e of o){if(Array.isArray(e)){for(let o of e)if(o&&o.contains&&o.contains(t,i)){s=!0;break}}else"function"==typeof e?e(t,i)&&(s=!0):e&&e.contains&&e.contains(t,i)&&(s=!0);if(s)break}s?e.cursor("pointer"):e.cursor("default")};class u{constructor(e){this.states=e,this.to_render={},this.t=0}execute(e){this.t+=e.deltaTime;let t=this.t;this.to_render={},this.states.every((e,i)=>(t>=e.start_time&&t<e.start_time+e.duration?this.to_render[e.idx]=i:t>=e.start_time+e.duration&&e.persist&&(this.to_render[e.idx]=i),!0)),Object.values(this.to_render).forEach(e=>{let i=Math.min((t-this.states[e].start_time)/this.states[e].duration,1);this.states[e].fn(i,...this.states[e].args)})}}class m{constructor(e,t,i,o,s){this.p5=e,this.p=e.createVector(t,i),this.s=e.createVector(o,s)}dist(e,t){let i=this.p5.createVector(e,t);return p5.Vector.dist(this.p,i)}}class g extends m{constructor(e,t,i,o,s,a,r,n,l){super(e,t,i,o,s),this.cs=e.createVector(a,r),this.textWriter=new y(e,t,i,void 0,void 0,n,l)}contains(e,t){return this.insideBox(e,t,this.p.x,this.p.y,this.s.x,this.s.y)}insideBox(e,t,i,o,s,a){return e>=i-s/2&&e<=i+s/2&&t>=o-a/2&&t<=o+a/2}render(){let e=this.p5.constrain(this.s.x*(this.cs.x-.5),-.1*this.s.x,this.s.x),t=this.p5.constrain(this.s.y*(this.cs.y-.5),-.1*this.s.y,this.s.y);this.corners(this.p.x,this.p.y,this.s.x,this.s.y,e,t)}corners(e,t,i,o,s,a){let r={x:e-.5*i,y:t-.5*o},n={x:e+.5*i,y:t-.5*o},l={x:e-.5*i,y:t+.5*o},c={x:e+.5*i,y:t+.5*o};this.corner(r.x,r.y,s,a),this.corner(n.x,n.y,-s,a),this.corner(l.x,l.y,s,-a),this.corner(c.x,c.y,-s,-a)}corner(e,t,i,o){this.p5.line(e,t,e+i,t),this.p5.line(e,t,e,t+o)}}class v extends m{constructor(e,t,i,o,s,a,r,n,l){super(e,t,i,o,s),this.cs=e.createVector(a,r),this.textWriter=new y(e,t,i,void 0,void 0,n,l)}contains(e,t){return this.dist(e,t)<=this.s.x/2}insideBox(e,t,i,o,s,a){return e>=i-s/2&&e<=i+s/2&&t>=o-a/2&&t<=o+a/2}render(){this.p5.arc(this.p.x,this.p.y,this.s.x,this.s.y,this.p5.TWO_PI*this.cs.x,this.p5.TWO_PI*this.cs.x-this.p5.min(1.5*this.p5.PI*(1-this.cs.x),1.5*this.p5.PI))}}class f extends m{constructor(e,t,i,o,s,a,r,n,l,c,d=[230],h=[230,20,20]){super(e,t,i,o,s),this.cs=e.createVector(a,r,n),this.top=e.createVector(this.p.x+this.s.x*e.cos(this.cs.z),this.p.y+this.s.y*e.sin(this.cs.z)),this.left=e.createVector(this.p.x+this.s.x*e.cos(this.cs.z+2*e.PI/3),this.p.y+this.s.y*e.sin(this.cs.z+2*e.PI/3)),this.right=e.createVector(this.p.x+this.s.x*e.cos(this.cs.z+4*e.PI/3),this.p.y+this.s.y*e.sin(this.cs.z+4*e.PI/3)),this.textWriter=new y(e,t,i,void 0,void 0,l,c),this.unhoveredColor=d,this.hoveredColor=h}render(){this.top=this.p5.createVector(this.p.x+this.s.x*this.p5.cos(this.cs.z),this.p.y+this.s.y*this.p5.sin(this.cs.z)),this.left=this.p5.createVector(this.p.x+this.s.x*this.p5.cos(this.cs.z+2*this.p5.PI/3),this.p.y+this.s.y*this.p5.sin(this.cs.z+2*this.p5.PI/3)),this.right=this.p5.createVector(this.p.x+this.s.x*this.p5.cos(this.cs.z+4*this.p5.PI/3),this.p.y+this.s.y*this.p5.sin(this.cs.z+4*this.p5.PI/3)),this.cs.x=this.p5.map(this.cs.x,0,1,.25,.08,!0);let e=p5.Vector.lerp(this.top,this.right,this.cs.x),t=p5.Vector.lerp(this.left,this.top,this.cs.x),i=p5.Vector.lerp(this.right,this.left,this.cs.x),o=p5.Vector.lerp(this.top,this.right,1-this.cs.x),s=p5.Vector.lerp(this.left,this.top,1-this.cs.x),a=p5.Vector.lerp(this.right,this.left,1-this.cs.x);this.p5.line(o.x,o.y,e.x,e.y),this.p5.line(s.x,s.y,t.x,t.y),this.p5.line(a.x,a.y,i.x,i.y)}renderTriangle(){this.top=this.p5.createVector(this.p.x+this.s.x*this.p5.cos(this.cs.z),this.p.y+this.s.y*this.p5.sin(this.cs.z)),this.left=this.p5.createVector(this.p.x+this.s.x*this.p5.cos(this.cs.z+2*this.p5.PI/3),this.p.y+this.s.y*this.p5.sin(this.cs.z+2*this.p5.PI/3)),this.right=this.p5.createVector(this.p.x+this.s.x*this.p5.cos(this.cs.z+4*this.p5.PI/3),this.p.y+this.s.y*this.p5.sin(this.cs.z+4*this.p5.PI/3)),this.p5.triangle(this.top.x,this.top.y,this.left.x,this.left.y,this.right.x,this.right.y);for(let e=1;e<=3;e++){let t=this.p5.map(this.cs.x,(e-1)/3,e/3,0,1,!0);if(t>0){let i=1-.25*e*t,o=this.p5.createVector(this.p.x+this.s.x*i*this.p5.cos(this.cs.z),this.p.y+this.s.y*i*this.p5.sin(this.cs.z)),s=this.p5.createVector(this.p.x+this.s.x*i*this.p5.cos(this.cs.z+2*this.p5.PI/3),this.p.y+this.s.y*i*this.p5.sin(this.cs.z+2*this.p5.PI/3)),a=this.p5.createVector(this.p.x+this.s.x*i*this.p5.cos(this.cs.z+4*this.p5.PI/3),this.p.y+this.s.y*i*this.p5.sin(this.cs.z+4*this.p5.PI/3));this.p5.triangle(o.x,o.y,s.x,s.y,a.x,a.y)}}}contains(e,t){return this.isPointInTriangleFast(e,t,this.top.x,this.top.y,this.left.x,this.left.y,this.right.x,this.right.y)}isPointInTriangleFast(e,t,i,o,s,a,r,n){let l=this.sign(e,t,i,o,s,a),c=this.sign(e,t,s,a,r,n),d=this.sign(e,t,r,n,i,o);return!((l<0||c<0||d<0)&&(l>0||c>0||d>0))}sign(e,t,i,o,s,a){return(e-s)*(o-a)-(i-s)*(t-a)}setTextOffset(e,t){this.textWriter.p.x=this.p.x+e,this.textWriter.p.y=this.p.y+t}getColor(e){return e?this.hoveredColor:this.unhoveredColor}}class w extends m{constructor(e,t,i,o,s,a,r,n,l){super(e,t,i,o,s),this.cs=e.createVector(a,r),this.vertices=this.calculateHexVertices(),this.textWriter=new y(e,t,i,void 0,void 0,n,l)}calculateHexVertices(){let e=[];for(let t=0;t<6;t++){let i=t*this.p5.PI/3,o=this.p.x+this.radius*this.p5.cos(i),s=this.p.y+this.radius*this.p5.sin(i);e.push({x:o,y:s})}return e}contains(e,t){return this.isPointInHexagon(e,t)}isPointInHexagon(e,t){return this.p5.dist(e,t,this.p.x,this.p.y)<=this.radius}render(){this.radius=Math.min(this.s.x,this.s.y)/2,this.vertices=this.calculateHexVertices();for(let e=0;e<6;e++){let t=this.vertices[e],i=this.vertices[(e+1)%6],o=this.vertices[(e-1+6)%6],s=this.p5.map(this.cs.x,0,1,.2,.9,!0),a=this.p5.lerp(t.x,i.x,.1),r=this.p5.lerp(t.y,i.y,.1),n=this.p5.lerp(t.x,i.x,.1+.9*s),l=this.p5.lerp(t.y,i.y,.1+.9*s);this.p5.line(a,r,n,l);let c=this.p5.lerp(t.x,o.x,.1),d=this.p5.lerp(t.y,o.y,.1),h=this.p5.lerp(t.x,o.x,.1+.9*s),p=this.p5.lerp(t.y,o.y,.1+.9*s);this.p5.line(c,d,h,p)}}}let b=e=>{let t=new Date(e);return Math.floor((new Date-t)/864e5)};class y extends m{constructor(e,t,i,o,s,a,r=32,n){super(e,t,i,o,s),this.t=a,this.size=r,this.weight=n,this.alphabet="~!@#$%&*_+=/<>?",this.progress=0}render(){this.p5.textSize(this.size),this.p5.text(this.t,this.p.x,this.p.y,this.s.x)}renderRandom(e){void 0==e&&(e=this.progress);let t=this.t.length,i="";for(let o=0;o<t;o++)this.p5.random()>e?i+=this.alphabet[this.p5.floor(this.p5.random(0,this.alphabet.length))]:i+=this.t[o];this.p5.textSize(this.size),this.p5.text(i,this.p.x,this.p.y)}renderSequential(e){void 0==e&&(e=this.progress);let t=this.t.length,i=this.p5.round(e*t),o=this.t.slice(0,i);this.p5.textSize(this.size),this.p5.text(o,this.p.x,this.p.y)}renderSequentialRandom(e){void 0==e&&(e=this.progress),e=this.p5.constrain(e,0,1);let t=this.t.length,i=this.p5.round(e*t),o=this.t.slice(0,i);this.p5.randomSeed(12345*e*t+this.p5.millis()),i!=t&&(o+=this.alphabet[this.p5.floor(this.p5.random(0,this.alphabet.length))]),this.p5.randomSeed(),this.p5.textSize(this.size),this.s.x?this.p5.text(o,this.p.x,this.p.y,this.s.x):this.p5.text(o,this.p.x,this.p.y)}renderTransition(e,t,i,o=.15){if(void 0==e&&(e=this.progress),this.p5.textSize(this.size),0==e)return void(this.s.x?this.p5.text(t,this.p.x,this.p.y,this.s.x):this.p5.text(t,this.p.x,this.p.y));1==e&&(this.s.x?this.p5.text(i,this.p.x,this.p.y,this.s.x):this.p5.text(i,this.p.x,this.p.y)),e=this.p5.map(e,0,1,0,1+o,!0);let s=Math.max(t.length,i.length),a="";for(let r=0;r<s;r++){let s=r<t.length?t[r]:"",n=r<i.length?i[r]:"";this.p5.randomSeed(12345*r+Math.floor(this.p5.millis()/30));let l=this.p5.random();l<e-o||"\n"==s?a+=n:l<e+o?(""!==s||""!==n)&&(a+=this.alphabet[this.p5.floor(this.p5.random(0,this.alphabet.length))]):a+=s}this.p5.randomSeed(),this.t=a,this.s.x?this.p5.text(a,this.p.x,this.p.y,this.s.x):this.p5.text(a,this.p.x,this.p.y)}}class k extends m{constructor(e,t,i,o,s,a){if(super(e,t,i,2*o,2*o),this.radius=o,this.scale=s,this.project=a,this.hoverAlpha=0,this.targetHoverAlpha=0,this.image=null,this.imageLoaded=!1,this.imageAlpha=0,this.targetImageAlpha=0,a.image)try{let t=c(a.image);e.loadImage(t,e=>{e&&e.width>0&&e.height>0?(this.image=e,this.imageLoaded=!0,this.targetImageAlpha=255):(console.error("Invalid image loaded for",a.name,"- no dimensions"),this.imageLoaded=!1)},e=>{console.error("Image load failed for",a.name,":",e),this.imageLoaded=!1})}catch(e){console.error("Error calling loadImage for",a.name,":",e),this.imageLoaded=!1}}renderFallback(e=null){let t=this.p5.map(this.p.x,0,this.p5.width,0,255),i=this.p5.map(this.p.y,0,this.p5.height,0,255),o=255-50*this.hoverAlpha,s=null!==e?e:o;this.p5.fill(t,i,255,s),this.p5.strokeWeight(1),this.p5.stroke(240,s),this.p5.square(this.p.x,this.p.y,this.scale)}contains(e,t){let i=.5*this.scale;return e>=this.p.x-i&&e<=this.p.x+i&&t>=this.p.y-i&&t<=this.p.y+i}render(){this.p5.push();let e=this.scale/2,t=.15*this.scale,i=120+135*this.hoverAlpha;if(!this.imageLoaded||!this.image||this.imageAlpha<255){let e=this.imageLoaded&&this.image?255-this.imageAlpha:255;this.renderFallback(e)}if(this.imageLoaded&&this.image&&this.imageAlpha>0){let t=this.imageAlpha*(255-30*this.hoverAlpha)/255;this.p5.tint(255,t);try{this.p5.image(this.image,this.p.x-e,this.p.y-e,this.scale,this.scale)}catch(e){console.error("Error rendering image for project",this.project.name,":",e)}this.p5.noTint()}if(this.p5.stroke(74,144,230,i),this.p5.strokeWeight(2),this.p5.strokeCap(this.p5.SQUARE),this.p5.noFill(),[[-e,-e],[e,-e],[e,e],[-e,e]].forEach(([e,i],o)=>{let s=this.p.x+e,a=this.p.y+i;this.p5.line(s,a,s+(0===o||3===o?1:-1)*t,a),this.p5.line(s,a,s,a+(0===o||1===o?1:-1)*t)}),this.hoverAlpha>.1){this.p5.fill(74,144,230,.8*i),this.p5.noStroke();for(let t=0;t<3;t++){let i=this.p.x+e-15-8*t,o=this.p.y-e+6;this.p5.circle(i,o,3)}}if(this.hoverAlpha>.2){this.p5.stroke(74,144,230,.3*i),this.p5.strokeWeight(1);let t=this.p.y-e+.05*this.p5.millis()%this.scale;this.p5.line(this.p.x-e,t,this.p.x+e,t)}this.p5.stroke(74,144,230,.6*i),this.p5.strokeWeight(1),this.p5.noFill(),this.p5.square(this.p.x,this.p.y,this.scale),this.p5.pop(),this.p5.push();let o=120+135*this.hoverAlpha;this.p5.fill(255,o),this.p5.noStroke(),this.p5.textAlign(this.p5.CENTER,this.p5.CENTER);let s=this.p5.width<768?16:20;this.p5.textSize(s),this.p5.text(this.project.name,this.p.x,this.p.y+e+25),this.hoverAlpha>.3&&this.project.subtitle&&(this.p5.fill(74,144,230,.7*i),this.p5.textAlign(this.p5.CENTER,this.p5.CENTER),this.p5.textSize(.75*s),this.p5.text(this.project.subtitle,this.p.x,this.p.y+e+45)),this.p5.pop(),this.hoverAlpha=this.p5.lerp(this.hoverAlpha,this.targetHoverAlpha,.1),this.imageAlpha=this.p5.lerp(this.imageAlpha,this.targetImageAlpha,.03)}}}),r("lqnKT",function(t,i){e(t.exports,"hudFrameLines",()=>s),e(t.exports,"drawHudFrame",()=>a),e(t.exports,"hudTitleWidth",()=>r),e(t.exports,"drawHudTitle",()=>n),e(t.exports,"drawHudStatus",()=>l);let o={desktop:{inset:40,corner:30,marks:5,plus:4,sides:!0},mobile:{inset:10,corner:20,marks:0,plus:3,sides:!1},alpha:.4,title:{desktop:{top:20,size:28,overhang:20,gap:8},mobile:{top:5,size:18,overhang:20,gap:6},alpha:.8,lineAlpha:.47},status:{size:11,line:13,alpha:.24}};function s(e,t,i,{titleWidth:a=0}={}){let r=i?o.mobile:o.desktop,n=r.inset,l=r.corner,c=r.plus,d=[];[[n,n,1,1],[e-n,n,-1,1],[e-n,t-n,-1,-1],[n,t-n,1,-1]].forEach(([e,t,i,o])=>{d.push([e,t,e+i*l,t],[e,t,e,t+o*l])});let h=(e,t)=>d.push([e-c,t,e+c,t],[e,t-c,e,t+c]);for(let i=1;i<r.marks;i++){let o=n+l+(e-2*n-2*l)*i/r.marks;if(Math.abs(o-e/2)>a/2+10&&h(o,n),h(o,t-n),!r.sides)continue;let s=n+l+(t-2*n-2*l)*i/r.marks;h(n,s),h(e-n,s)}return d}function a(e,t,i){for(let[a,r,n,l]of(e.push(),e.stroke(255,255*o.alpha),e.strokeWeight(1),e.strokeCap(e.SQUARE),e.noFill(),s(e.width,e.height,t,i)))e.line(a,r,n,l);e.pop()}function r(e,t,i){let s=i?o.title.mobile:o.title.desktop;e.push(),e.textFont("BPdotsSquareVF",{fontVariationSettings:"wght 900"}),e.textSize(s.size);let a=e.textWidth(t)+2*s.overhang;return e.pop(),a}function n(e,t,i){let s=i?o.title.mobile:o.title.desktop;e.push(),e.fill(255,255*o.title.alpha),e.noStroke(),e.textAlign(e.CENTER,e.TOP),e.textFont("BPdotsSquareVF",{fontVariationSettings:"wght 900"}),e.textSize(s.size),e.text(t,e.width/2,s.top);let a=e.textWidth(t)/2+s.overhang,r=s.top+s.size+s.gap;e.stroke(255,255*o.title.lineAlpha),e.strokeWeight(1),e.line(e.width/2-a,r,e.width/2+a,r),e.pop()}function l(e,t){let i=o.status,s=o.desktop.inset+o.desktop.corner/2;e.push(),e.fill(255,255*i.alpha),e.noStroke(),e.textAlign(e.LEFT,e.TOP),e.textFont("BPdotsSquareVF",{fontVariationSettings:"wght 900"}),e.textSize(i.size),t.forEach((t,a)=>e.text(t,s,o.desktop.inset+i.line*(a+1))),e.pop()}}),r("3Synm",function(t,i){e(t.exports,"mediaBase",()=>s),e(t.exports,"clips",()=>r);var o=a("fTTEs");let s=o.mediaBase?(0,o.hosted)("reel",o.mediaBase):"",r=[{slug:"deadcicada",title:"DEAD CICADA",date:"2026-09-21",description:"Experiment in faux-thermal video processing and HUD/UI design.",tags:[],aspect:"portrait",items:[{video:"deadcicada",full:"deadcicada-65b3c87e.mp4"}],instagram:"https://www.instagram.com/p/DdjpQlBoQSr/",tools:"TouchDesigner"},{slug:"olivia-god-parasite",title:"OLIVIA - GOD PARASITE",date:"2026-09-09",description:"Video clips of my friend Olivia interleaved with different views of a 3D model by Dan Zia. An experimentation in HUD design and glitch video processing.",tags:[],aspect:"portrait",items:[{video:"olivia-god-parasite-1",full:"olivia-god-parasite-1-5821999f.mp4"},{image:"olivia-god-parasite-2"}],instagram:"https://www.instagram.com/p/DdEyjPlo9-w/",tools:"TouchDesigner"},{slug:"multixysplice",title:"MultiXY - Splice",date:"2026-08-09",description:"TouchOSC on the iPad sending data via OSC to TouchDesigner for visuals and via MIDI to Splice for notes and filtering. Projected on my kitchen wall.",tags:[],aspect:"portrait",items:[{video:"multixysplice",full:"multixysplice-13b3cc36.mp4"}],instagram:"https://www.instagram.com/p/DeQg28HoVTn/",tools:"TouchDesigner, TouchOSC, Splice"},{slug:"multixy0",title:"MultiXY",date:"2026-08-02",description:"TouchOSC sending data from the multitouch XY component over the network to TouchDesigner via OSC.",tags:[],aspect:"portrait",items:[{video:"multixy0",full:"multixy0-1683c225.mp4"}],instagram:"https://www.instagram.com/p/Dd-YkwTIIpV/",tools:"TouchDesigner, TouchOSC"},{slug:"nightcall",title:"Nightcall",date:"2026-08-01",description:"A tribute to Kavinsky, rest in peace. 3D model credit: “Ferrari Testarossa (ReUpload)” (https://skfb.ly/oRTUC) by Flamestroke is licensed under Creative Commons Attribution (http://creativecommons.org/licenses/by/4.0/).",tags:[],aspect:"portrait",items:[{video:"nightcall",full:"nightcall-08e3eb03.mp4"}],instagram:"https://www.instagram.com/p/DbgPfd2IEV0/",tools:"TouchDesigner"},{slug:"blobanalyzer",title:"ANALYSIS ENGINE",date:"2026-07-30",description:"Experiment in sound design, HUD/UI design, and making something that feels like a collection of organic cells.",tags:[],aspect:"portrait",items:[{video:"blobanalyzer",full:"blobanalyzer-97278a14.mp4"}],instagram:"https://www.instagram.com/reel/DbbEUZDI5He/",tools:"TouchDesigner"},{slug:"swans",title:"SWANS",date:"2026-07-19",description:"Experimental dance video piece. Concept by Abbey Richens, movement by Abbey Richens, Julianna Heft, and Harper Drzymala-Bokitch.",tags:[],aspect:"portrait",items:[{video:"swans",full:"swans-02eba877.mp4"}],instagram:"https://www.instagram.com/p/Da-wt9fo90J/",tools:"TouchDesigner"},{slug:"dbopenstudio",title:"Poster - Digital Bridges Open Studio",date:"2026-07-18",description:"Realtime video poster for Digital Bridges open studio event. Reconstructed a previously static poster image in TouchDesigner and added animated elements.",tags:[],aspect:"portrait",items:[{video:"dbopenstudio",full:"dbopenstudio-8c9fbc14.mp4"}],instagram:"https://www.instagram.com/reel/Da8SaRVvwiw/",tools:"TouchDesigner"},{slug:"td101poster",title:"Poster - TD101",date:"2026-07-15",description:"Realtime interactive poster for the TD101 workshop using MediaPipe for hand tracking and body segmentation.",tags:["mediapipe"],aspect:"portrait",items:[{video:"td101poster",full:"td101poster-eae132cf.mp4"}],instagram:"https://www.instagram.com/p/Da0d0VDRNyi/",tools:"TouchDesigner, MediaPipe"},{slug:"thief-dreams-of-gold",title:"THIEF - DREAMS OF GOLD",date:"2026-06-05",description:'Fan art for the video game "Marathon" - Thief shell.',tags:[],aspect:"portrait",items:[{video:"thief-dreams-of-gold",full:"thief-dreams-of-gold-f49b0551.mp4"}],instagram:"https://www.instagram.com/p/DZNcVzmI55T/",tools:"TouchDesigner"},{slug:"uesc-marathon",title:"UESC Marathon",date:"2026-06-03",description:'Fan art for "Marathon" - UESC Marathon.',tags:[],aspect:"portrait",items:[{video:"uesc-marathon",full:"uesc-marathon-15e8bd8f.mp4"}],instagram:"https://www.instagram.com/p/DZISoiYoanT/",tools:"TouchDesigner"},{slug:"ascii3d",title:"ASCII 3D",date:"2026-05-28",description:"ASCII art in 3D with POPs",tags:["pops"],aspect:"portrait",items:[{video:"ascii3d",full:"ascii3d-e61182e0.mp4"}],instagram:"https://www.instagram.com/p/DY4y4b9oFp0/",tools:"TouchDesigner"},{slug:"chromaflow",title:"ChromaFlow",date:"2026-05-19",description:'A realtime "painting" effect heavily inspired by Ryan Kelln\'s transition effect used in his piece "Experimance". Uses the Bellman-Ford algorithm with colour differences between pixels as "distances" to path-find through an image.',tags:[],aspect:"portrait",items:[{video:"chromaflow-1",full:"chromaflow-1-07e75c3e.mp4"},{image:"chromaflow-2"},{image:"chromaflow-3"},{video:"chromaflow-4",full:"chromaflow-4-1dec89a0.mp4"},{image:"chromaflow-5"},{video:"chromaflow-6",full:"chromaflow-6-27fe96e2.mp4"},{image:"chromaflow-7"}],instagram:"https://www.instagram.com/p/DYhpsaWFsBO/",tools:"TouchDesigner"},{slug:"brain0",title:"BRAIN0",date:"2026-05-12",description:"Playing with POPs, dynamic lighting, and different filtering techniques on a neuroimaging model of the brain (fsaverage5) converted to OBJ.",tags:["pops"],aspect:"portrait",items:[{video:"brain0",full:"brain0-5909321d.mp4"}],instagram:"https://www.instagram.com/p/DYPn9xuh9UM/",tools:"TouchDesigner"},{slug:"brain1",title:"BRAIN1",date:"2026-05-04",description:"Playing with POPs, dynamic lighting, and different filtering techniques on a neuroimaging model of the brain (fsaverage5) converted to OBJ.",tags:["pops"],aspect:"portrait",items:[{video:"brain1",full:"brain1-e1c58ee8.mp4"}],instagram:"https://www.instagram.com/p/DX7Hm-ro5no/",tools:"TouchDesigner"}]});var n=a("800sp"),l=a("drhU0"),c=a("5xHwJ");function d(e){let t={"/":{title:"Benjamin Lappalainen - BLAP64",description:"Portfolio site of Creative Technologist, Educator, and Artist Benjamin Lappalainen. Interactive media installations, photography collections, and creative coding projects.",canonical:"https://blap64.com/"},"/about":{title:"About - Benjamin Lappalainen",description:"Biography and CV of Benjamin Lappalainen, Creative Technologist and Interactive Media Artist based in Toronto.",canonical:"https://blap64.com/about"},"/about/resume":{title:"Technical Resume - Benjamin Lappalainen",description:"Technical resume of Benjamin Lappalainen, Creative Technologist and Software Developer specializing in networked systems, interactive media, and computer vision.",canonical:"https://blap64.com/about/resume"},"/interactive":{title:"Interactive Projects - Benjamin Lappalainen",description:"Interactive installations, performances, and kinetic devices by Benjamin Lappalainen.",canonical:"https://blap64.com/interactive"},"/interactive/works":{title:"Works - Benjamin Lappalainen",description:"Interactive installations, performances, and kinetic devices by Benjamin Lappalainen, mapped as a lineage of works across networking, computer vision, and electronics.",canonical:"https://blap64.com/interactive/works"},"/interactive/web":{title:"Web Experiences - Benjamin Lappalainen",description:"Interactive web experiences and creative coding projects by Benjamin Lappalainen. Browser-based generative art, simulations, and visual experiments.",canonical:"https://blap64.com/interactive/web"},"/photo":{title:"Photography - Benjamin Lappalainen",description:"Photography collections by Benjamin Lappalainen including portrait, performance, experimental, and astrophotography.",canonical:"https://blap64.com/photo"},"/links":{title:"Links - Benjamin Lappalainen",description:"Contact information, social links, and newsletter signup for Benjamin Lappalainen.",canonical:"https://blap64.com/links"},"/links/learn":{title:"Learn - Benjamin Lappalainen",description:"Workshops, TouchDesigner tutorials, and project files from Benjamin Lappalainen.",canonical:"https://blap64.com/links/learn"},"/links/learn/workshops":{title:"Workshops - Benjamin Lappalainen",description:"Creative technology and TouchDesigner workshops led by Benjamin Lappalainen.",canonical:"https://blap64.com/links/learn/workshops"},"/links/workshops":{title:"Workshops - Benjamin Lappalainen",description:"Creative technology and TouchDesigner workshops led by Benjamin Lappalainen.",canonical:"https://blap64.com/links/learn/workshops"},"/interactive/td-reel":{title:"TouchDesigner Reel - Benjamin Lappalainen",description:"Realtime visuals made in TouchDesigner by Benjamin Lappalainen.",canonical:"https://blap64.com/interactive/td-reel",robots:"noindex, nofollow"},"/workshops":{title:"Workshops - Benjamin Lappalainen",description:"Creative technology, TouchDesigner, and machine learning workshops by Benjamin Lappalainen, available to hire for art centres, schools, and studios.",canonical:"https://blap64.com/workshops"},"/workshops/speaking":{title:"Speaking - Benjamin Lappalainen",description:"Talks, panels, and guest lectures by Benjamin Lappalainen on creative technology, machine perception, and artist-run infrastructure.",canonical:"https://blap64.com/workshops/speaking"},"/oops":{title:"Page Not Found - Benjamin Lappalainen",description:"The page you were looking for could not be found.",canonical:"https://blap64.com/"}},i=e.match(/^\/workshops\/([^/]+)$/),o=i&&c.workshops.find(e=>e.slug===i[1]),s=t[e]||o&&{...t["/workshops"],title:`${o.title} - Workshops - Benjamin Lappalainen`,description:o.oneLiner}||e.startsWith("/interactive/works/")&&t["/interactive/works"]||e.startsWith("/workshops/")&&t["/workshops"]||t["/"];document.title=s.title;let a=document.querySelector('meta[name="description"]');a&&(a.content=s.description);let r=document.querySelector('meta[property="og:title"]');r&&(r.content=s.title);let n=document.querySelector('meta[property="og:description"]');n&&(n.content=s.description);let l=document.querySelector('meta[property="og:url"]');l&&(l.content=s.canonical);let d=document.querySelector('meta[name="twitter:title"]');d&&(d.content=s.title);let h=document.querySelector('meta[name="twitter:description"]');h&&(h.content=s.description);let p=document.querySelector('link[rel="canonical"]');p&&(p.href=s.canonical);let u=document.querySelector('meta[name="robots"]');u||((u=document.createElement("meta")).name="robots",document.head.appendChild(u)),u.content=s.robots||"index, follow"}class h{constructor(e=[],t){this.routes=e,this.render_node=t,this.path="",this.is_navigating=!1;let i=location.hash.substr(1),o=i&&""!==i?i.startsWith("/")?i:"/"+i:"/";this.navigate(o)}match(e,t){let i=[],o="^"+e.path.replace(/([:*])(\w+)/g,(e,t,o)=>(i.push(o),"([^/]+)"))+"$",s={},a=t.match(new RegExp(o));return null!==a&&(s=a.slice(1).reduce((e,t,o)=>(null===e&&(e={}),e[i[o]]=t,e),null)),e.setProps(s),a}navigate(e,t={}){let i=function(e){if("/interactive/live"===e)return"/interactive/works";if("/interactive/workshops"===e)return"/workshops";let t=e.match(/^\/interactive\/live\/([^/]+)$/);return t?`/interactive/works/${t[1]}`:null}(e);if(i&&(window.history.replaceState(null,"","#"+i),e=i),"/contact"===e){window.location.hash="#"+(this.path||"/"),document.dispatchEvent(new CustomEvent("open-contact-popup"));return}if(e==this.path||this.is_navigating)return;"true"!==new URLSearchParams(window.location.search).get("skipAnimations")||t.hasOwnProperty("skipAnimations")||(t.skipAnimations=!0),this.path=e;let o=this.routes.filter(t=>this.match(t,e))[0];if(document.querySelectorAll("[route]").forEach(e=>e.classList.remove("route-active")),o){this.currentRoute&&this.currentRoute.view===o.view&&(t.instant=!0),this.currentRoute=o,this.is_navigating=!0,t.instant||(document.getElementById("app").style.opacity=0);let i=document.querySelector(`[route=${CSS.escape(o.path)}]`);null!==i&&i.classList.add("route-active");let s=(function(){let i=e.startsWith("/")?e:"/"+e;window.location.hash!=="#"+i&&(t.replace?window.history.replaceState(null,"","#"+i):window.location.hash="#"+i);let s=o.props||{};t.skipAnimations&&(s.skipAnimations=!0),o.setProps(s),(0,n.render)(o.renderView(),this.render_node),document.getElementById("app").style.opacity=1,this.is_navigating=!1,(0,l.updateBreadcrumb)(i),d(i)}).bind(this);t.instant?s():setTimeout(s,250)}else{let e=this.routes.find(e=>"/oops"===e.path);this.currentRoute=null,e&&(this.is_navigating=!0,document.getElementById("app").style.opacity=0,setTimeout(()=>{(0,n.render)(e.renderView(),this.render_node),document.getElementById("app").style.opacity=1,this.is_navigating=!1,(0,l.updateBreadcrumb)("/oops"),d("/oops")},250));return}}addRoutes(e){this.routes=[...this.routes,...e]}navigateBack(e){this.navigate(e,{skipAnimations:!0})}}class p{constructor(e,t,i){this.name=e,this.path=t,this.view=i}setProps(e){this.props=e}renderView(){return this.view(this.props)}}var u=a("baa6D"),n=a("800sp"),l=a("drhU0"),m=a("jJTNo"),n=a("800sp"),m=(a("jJTNo"),a("jJTNo"));let g=e=>(...t)=>({_$litDirective$:e,values:t});class v{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}class f extends v{constructor(e){if(super(e),this.it=m.nothing,2!==e.type)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===m.nothing||null==e)return this._t=void 0,this.it=e;if(e===m.noChange)return e;if("string"!=typeof e)throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}}f.directiveName="unsafeHTML",f.resultType=1;let w=g(f),b=[{title:"Contact",content:`
            <p>What can I do for you?</p>
            <p><strong>Email:</strong> <a href="mailto:null@blap64.com">null@blap64.com</a></p>
            <p><strong>Location:</strong> Toronto, Canada is home. Work is global. Will travel and collaborate across all timezones.</p>
            <p><strong>Response Time:</strong> Within 48 hours</p>
        `},{title:"Services",content:`
            <h3>Interactive Media & Installations</h3>
            <p>Custom interactive experiences for events, exhibitions, and permanent installations. Specializing in real-time visuals, TouchDesigner development, sensor integration, and audience participation.</p>

            <h3>Creative Technology Consulting</h3>
            <p>Technical guidance for artists, galleries, and cultural institutions. From concept development to implementation strategy.</p>

            <h3>Web Development</h3>
            <p>Custom websites and web applications with a focus on creative expression and unique user experiences.</p>

            <h3>Education & Workshops</h3>
            <p>Teaching creative coding, AI, and interactive media development for individuals and organizations.</p>

            <h3>Photography</h3>
            <p>Creative portrait photography and live performance documentation. Specializing in capturing authentic moments and dynamic energy in controlled and natural environments.</p>
        `},{title:"Process",content:`
            <h3>1. Initial Consultation</h3>
            <p>Free 30-minute discovery call to discuss your project goals, timeline, and budget.</p>

            <h3>2. Proposal & Planning</h3>
            <p>Detailed project proposal with timeline, deliverables, and technical specifications.</p>

            <h3>3. Development & Iteration</h3>
            <p>Collaborative development process with regular check-ins and feedback sessions.</p>

            <h3>4. Launch & Support</h3>
            <p>Deployment assistance and ongoing technical support as needed.</p>
        `}],y=!1;function k(e){e.preventDefault(),e.stopPropagation();let t=document.getElementById("contact-popup"),i=document.getElementById("contact-overlay");if(t&&i)if(y){t.classList.remove("contact-popup-open"),i.classList.remove("contact-overlay-open"),document.body.classList.remove("contact-active"),window.contactPopupOpen=!1,y=!1;let e=document.querySelector('meta[name="theme-color"]');e&&(e.content="#171717")}else{t.classList.add("contact-popup-open"),i.classList.add("contact-overlay-open"),document.body.classList.add("contact-active"),window.contactPopupOpen=!0,y=!0;let e=document.querySelector('meta[name="theme-color"]');e&&(e.content="#000000")}}function x(){let e=document.getElementById("contact-popup"),t=document.getElementById("contact-overlay");if(!e||!t||y)return;e.classList.add("contact-popup-open"),t.classList.add("contact-overlay-open"),document.body.classList.add("contact-active"),window.contactPopupOpen=!0,y=!0;let i=document.querySelector('meta[name="theme-color"]');i&&(i.content="#000000")}var n=(a("800sp"),a("800sp")),T=a("iAIzO"),n=(a("800sp"),a("800sp"));let $="0x4AAAAAACeFh_PLBS7wUUKA",S=null;class A extends n.LitElement{static properties={status:{state:!0},statusType:{state:!0},loading:{state:!0},hovered:{state:!0},focused:{state:!0}};static styles=(0,n.css)`
        :host {
            position: fixed;
            top: 0;
            left: 0;
            z-index: 20;
            display: block;
            width: 400px;
            visibility: hidden;
            transform: translate3d(0, 0, 0);
            font-family: "BPdotsSquareVF", monospace;
            font-weight: 900;
            box-sizing: border-box;
            --blue: 74, 144, 230;
            --icon-size: 50px;
        }

        .card {
            position: relative;
            box-sizing: border-box;
            padding: 15px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            background: rgba(23, 23, 23, 0.196);
            border: 1px solid rgba(var(--blue), 0.31);
            transition: border-color 0.4s ease, background 0.4s ease;
        }

        .card::after {
            content: "";
            position: absolute;
            left: 0;
            right: 0;
            top: 0;
            height: 1px;
            background: rgba(var(--blue), 0.235);
            opacity: 0;
            pointer-events: none;
            animation: scan var(--scan-duration, 1300ms) linear infinite;
            transition: opacity 0.4s ease;
        }

        @keyframes scan {
            from { transform: translateY(0); }
            to { transform: translateY(calc(var(--card-height, 130px) - 3px)); }
        }

        .dots {
            position: absolute;
            top: 12.5px;
            right: 9px;
            width: 24px;
            height: 3px;
            background: radial-gradient(circle, rgba(var(--blue), 0.59) 1.5px, transparent 1.6px) 0 0 / 8px 3px repeat-x;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.4s ease;
        }

        .header {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .icon {
            position: relative;
            flex: none;
            display: flex;
            align-items: center;
            justify-content: center;
            box-sizing: border-box;
            width: var(--icon-size);
            height: var(--icon-size);
            padding-left: 1px;
            border: 1px solid rgba(var(--blue), 0.31);
            background: rgba(23, 23, 23, 0.118);
            color: rgba(var(--blue), 0.47);
            font-size: 12px;
            font-weight: 600;
            font-variation-settings: "wght" 600;
            line-height: 1;
            transition: border-color 0.4s ease, background 0.4s ease, color 0.4s ease;
        }

        .icon::before,
        .icon::after {
            content: "";
            position: absolute;
            inset: -1px;
            background:
                linear-gradient(var(--bracket), var(--bracket)) top left / 10px 2px no-repeat,
                linear-gradient(var(--bracket), var(--bracket)) top left / 2px 10px no-repeat,
                linear-gradient(var(--bracket), var(--bracket)) top right / 10px 2px no-repeat,
                linear-gradient(var(--bracket), var(--bracket)) top right / 2px 10px no-repeat,
                linear-gradient(var(--bracket), var(--bracket)) bottom left / 10px 2px no-repeat,
                linear-gradient(var(--bracket), var(--bracket)) bottom left / 2px 10px no-repeat,
                linear-gradient(var(--bracket), var(--bracket)) bottom right / 10px 2px no-repeat,
                linear-gradient(var(--bracket), var(--bracket)) bottom right / 2px 10px no-repeat;
            pointer-events: none;
        }

        .icon::before {
            --bracket: rgba(var(--blue), 0.376);
        }

        .icon::after {
            --bracket: rgba(var(--blue), 0.847);
            opacity: 0;
            transition: opacity 0.4s ease;
        }

        .heading {
            display: flex;
            flex-direction: column;
            gap: 2.5px;
            min-width: 0;
        }

        .label {
            color: rgba(255, 255, 255, 0.63);
            font-size: 18px;
            line-height: 1;
            transition: color 0.4s ease;
        }

        .meta {
            color: rgba(150, 150, 150, 0.47);
            font-size: 13px;
            line-height: 1;
            transition: color 0.4s ease;
        }

        .card.active {
            border-color: rgba(var(--blue), 0.706);
            background: rgba(23, 23, 23, 0.353);
        }

        .card.active::after,
        .card.active .dots {
            opacity: 1;
        }

        .card.active .icon {
            border-color: rgba(var(--blue), 0.706);
            background: rgba(23, 23, 23, 0.275);
            color: rgb(var(--blue));
        }

        .card.active .icon::after {
            opacity: 1;
        }

        .card.active .label {
            color: #fff;
        }

        .card.active .meta {
            color: rgb(150, 150, 150);
        }

        .card.active,
        .card.active::after,
        .card.active .dots,
        .card.active .icon,
        .card.active .icon::after,
        .card.active .label,
        .card.active .meta {
            transition-duration: 0.2s;
        }

        form {
            display: flex;
            gap: 8px;
        }

        input {
            flex: 1;
            min-width: 0;
            height: 44px;
            padding: 0 12px;
            box-sizing: border-box;
            background: rgba(13, 13, 13, 0.8);
            border: 1px solid #404040;
            border-radius: 0;
            color: #fafafa;
            font-family: "ZxGamut", -apple-system, BlinkMacSystemFont, sans-serif;
            font-size: 16px;
            outline: none;
            transition: border-color 0.4s ease;
        }

        input::placeholder {
            color: #606060;
        }

        input:focus {
            border-color: rgb(var(--blue));
            transition-duration: 0.15s;
        }

        button {
            height: 44px;
            padding: 0 16px;
            background: rgba(23, 23, 23, 0.78);
            border: 2px solid rgb(var(--blue));
            border-radius: 0;
            color: rgb(230, 230, 230);
            font-family: "BPdotsSquareVF", monospace;
            font-weight: 900;
            font-size: 13px;
            letter-spacing: 0.05em;
            cursor: pointer;
            white-space: nowrap;
            transition: background 0.4s ease, color 0.4s ease, opacity 0.2s ease;
        }

        button:disabled {
            opacity: 0.5;
            cursor: wait;
        }

        .status {
            min-height: 15px;
            font-size: 12px;
            line-height: 1.25;
            color: #808080;
        }

        .status:empty {
            display: none;
        }

        .status.success {
            color: rgb(var(--blue));
        }

        .status.error {
            color: #e25c4a;
        }

        .turnstile {
            position: absolute;
            right: 0;
            bottom: calc(100% + 6px);
            z-index: 2;
            display: flex;
            justify-content: flex-end;
        }

        .turnstile:empty {
            display: none;
        }

        @media (hover: hover) {
            button:hover:not(:disabled) {
                background: rgb(var(--blue));
                color: #fff;
                transition-duration: 0.15s;
            }
        }

        @media (max-width: 767px) {
            :host {
                --icon-size: 40px;
            }

            .icon {
                font-size: 10px;
            }

            button {
                padding: 0 12px;
            }
        }
    `;constructor(){super(),this.status="",this.statusType="",this.loading=!1,this.hovered=!1,this.focused=!1,this.token="",this.widgetId=null,this.turnstileContainer=null}firstUpdated(){this.turnstileContainer=this.renderRoot.querySelector(".turnstile"),this.mountTurnstile();let e=this.renderRoot.querySelector(".card");this.resizeObserver=new ResizeObserver(()=>{e.style.setProperty("--card-height",`${e.offsetHeight}px`),e.style.setProperty("--scan-duration",`${10*e.offsetHeight}ms`)}),this.resizeObserver.observe(e)}disconnectedCallback(){if(super.disconnectedCallback(),this.resizeObserver?.disconnect(),null!==this.widgetId&&window.turnstile)try{window.turnstile.remove(this.widgetId)}catch{this.widgetId=null}this.widgetId=null}async mountTurnstile(){if(this.turnstileContainer&&$)try{let e=await (window.turnstile?Promise.resolve(window.turnstile):(!S&&(S=new Promise((e,t)=>{let i=document.querySelector("script[data-turnstile-api]");if(i){i.addEventListener("load",()=>e(window.turnstile),{once:!0}),i.addEventListener("error",t,{once:!0});return}let o=document.createElement("script");o.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",o.async=!0,o.defer=!0,o.dataset.turnstileApi="true",o.addEventListener("load",()=>e(window.turnstile),{once:!0}),o.addEventListener("error",t,{once:!0}),document.head.appendChild(o)})),S));if(!this.isConnected||!this.turnstileContainer)return;this.widgetId=e.render(this.turnstileContainer,{sitekey:$,theme:"dark",size:"compact",appearance:"interaction-only",callback:e=>{this.token=e},"expired-callback":()=>{this.token=""},"error-callback":()=>{this.token=""}})}catch{this.setStatus("Scanner offline. Refresh to reboot.","error")}}setStatus(e,t=""){this.status=e,this.statusType=t}resetTurnstile(){if(this.token="",null!==this.widgetId&&window.turnstile)try{window.turnstile.reset(this.widgetId)}catch{this.token=""}}async handleSubmit(e){if(e.preventDefault(),this.loading)return;let t=this.renderRoot.querySelector('input[type="email"]'),i=t.value.trim();if(!i){this.setStatus("No address, no uplink.","error"),t.focus();return}if(!this.token)return void this.setStatus("Scanning: cyber or meat...");this.loading=!0,this.setStatus("");try{let e=await fetch("https://newsletter-subscribe.b-m-lappalainen.workers.dev",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i,token:this.token})}),o=await e.json().catch(()=>({}));if(e.ok){let e=(o.message||"").toLowerCase();this.setStatus(e.includes("already")?"Already jacked in.":"Uplink established.","success"),t.value="",this.resetTurnstile()}else this.setStatus(o.error||"Uplink rejected. Try again.","error"),this.resetTurnstile()}catch{this.setStatus("Signal lost. Try again in a bit.","error")}finally{this.loading=!1}}render(){return(0,n.html)`
            <div
                class="card ${this.hovered||this.focused?"active":""}"
                @pointerenter=${e=>{"mouse"===e.pointerType&&(this.hovered=!0)}}
                @pointerleave=${()=>{this.hovered=!1}}
                @focusin=${()=>{this.focused=!0}}
                @focusout=${e=>{e.currentTarget.contains(e.relatedTarget)||(this.focused=!1)}}
            >
                <div class="dots"></div>
                <div class="header">
                    <div class="icon" aria-hidden="true">MAIL</div>
                    <div class="heading">
                        <span class="label">UPLINK</span>
                        <span class="meta">boot up, jack in</span>
                    </div>
                </div>
                <form @submit=${this.handleSubmit} aria-label="Newsletter signup">
                    <input
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        autocomplete="email"
                        aria-label="Email address"
                        ?disabled=${this.loading}
                        required
                    >
                    <button type="submit" ?disabled=${this.loading}>
                        ${this.loading?"SENDING...":"SUBSCRIBE"}
                    </button>
                </form>
                <div
                    class="status ${this.statusType}"
                    role="status"
                    aria-live="polite"
                >${this.status}</div>
                <div class="turnstile"></div>
            </div>
        `}}customElements.define("newsletter-form",A);var I=e=>{let t={};return e&&e.group&&(t.group=e.group),(0,n.html)`
        <p5-element id="bg" sketch="links" .options=${t}></p5-element>
        <newsletter-form></newsletter-form>
    `},m=a("jJTNo"),C={};C=import.meta.resolve("fmbkj");var P={};P=import.meta.resolve("jvQwJ");var M={};M=import.meta.resolve("3G2Gi");var L={};L=import.meta.resolve("do8hG");let E=e=>(0,m.html)`<svg class="cv-icon" viewBox="0 0 5 5" aria-hidden="true">${e.flatMap((e,t)=>[...e].map((e,i)=>"#"===e?(0,m.svg)`<rect x="${i+.1}" y="${t+.1}" width="0.8" height="0.8" />`:null))}</svg>`,O=E(["..#..","..#..","#.#.#",".###.","..#.."]),D=E(["..###","...##","..#.#",".#...","#...."]),j=e=>{let t=e.currentTarget,i=t.nextElementSibling,o=i.hidden;i.hidden=!o,t.setAttribute("aria-expanded",String(o))},R=(e,t)=>(0,m.html)`<a href="${e}" target="_blank" rel="noopener">${t}</a>`;var B=e=>{let i;return(0,m.html)`
    <div class="about-container">
        <div class="about-bio">
            <h1 class="about-header">Benjamin Lappalainen</h1>
            <h3 class="about-header">(he/him)</h3>
            <div class="profile-image-container">
                <img src="${t(C)}" alt="Benjamin Lappalainen" class="profile-image" onload="this.classList.add('loaded')">
            </div>
            <p class="main-paragraph">
                <br>
                Benjamin Lappalainen is a Toronto-based creative technologist, artist, and educator. Through interactive installations, live audiovisual performance, and kinetic sculpture, he interrogates and misuses technologies like computer vision and machine learning to expose their breaking points and expressive range. He has shown work and taught at venues and festivals including InterAccess, OCAD University, and Long Winter. His educational practice, spanning workshops, intensives, and one-on-one mentorship, bridges technical skill-building with experimental arts practice.
                <br><br>
                As XR Development Lead at UKAI Projects, a cultural research and development organization that imagines and produces “culture for what’s coming,”, Benjamin leads Digital Bridges, a peer-to-peer networking program for building collaborative artist systems, and has delivered machine perception workshops in Toronto and Hsinchu, Taiwan. He also co-leads soft_launch, a creative technology education collective, in partnership with InterAccess.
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
            <button class="about-egg" aria-expanded="false" @click=${j}>64</button>
            <div class="about-egg-note" hidden>
                <h3>Why "blap64"</h3>
                <p class="main-paragraph">Benjamin Lappalainen -> B. Lappalainen -> BLAP. Years ago when I first made an Instagram account for my photography, I decided on @blapphoto as a username. 'blap' stuck ever since, and some of my friends have adopted it as a nickname for me.<br><br>As for '64':<br>We are in the era of 64-bit computers (generally, computers with size 2^64 integer and addressing registers).<br><br>64 is 8^2. 8 in Cantonese (and other Chinese-speaking cultures) is considered a lucky number because it bears homophonic similarity to the word for 'wealth' or 'prosperity'.<br><br>64 is 2^6. I was 26 when I made the decision to choose a different path through life, which has since led me to some extraordinary people, places, ideas, and opportunities.</p>
                <h3>About this site</h3>
                <p class="main-paragraph">The dynamic pages on this site are constructed using a creative coding library called <a href="https://p5js.org" target="_blank">p5.js</a>. I'm a big advocate for this library and teach people how to make art with it, as well as teach programming using it as a starting point. Otherwise, the site was built in HTML, CSS, and vanilla JavaScript. <a href="https://parceljs.org/">Parcel</a> is the bundler, and the site is deployed to <a href="https://pages.github.com/">GitHub Pages</a> so that my only expense is the domain.</p>
            </div>
        </div>
        <div class="about-cv">
            ${i=e&&e.resume,(0,m.html)`
    <div class="cv-toggle">
        <button class="cv-toggle-button ${i?"":"active"}" @click=${()=>window.appRouter.navigate("/about",{instant:!0})}>ARTIST CV</button>
        <button class="cv-toggle-button ${i?"active":""}" @click=${()=>window.appRouter.navigate("/about/resume",{instant:!0})}>TECHNICAL RESUME</button>
    </div>
`}
            ${e&&e.resume?(0,m.html)`
            <div class="cv-actions">
                <a class="cv-download" href="${t(L)}" download="Benjamin Lappalainen Technical Resume - 2026-10.pdf">${O}DOWNLOAD PDF</a>
                <a class="cv-download" href="https://www.linkedin.com/in/benjamin-lappalainen/" target="_blank" rel="noopener">${D}LINKEDIN</a>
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
                        <li>Contract software development on ${R("https://aaaseed.org/","AAASeed")}, a real-time 2D/3D engine for interactive installations, in C++, Lua, and GLSL — architected HTTP networking (via the open-source cpr library) for web API communication, plus other foundational architecture and feature work en route to open-source release</li>
                        <li>Co-creator and technical lead of Peripherous, an open-source machine perception toolkit — directed architecture and AI-assisted implementation (via Claude Code) of its runtime, local message bus, lifecycle supervisor, and OSC output, using MoveNet Multipose (ONNX) for real-time pose estimation</li>
                        <li>Built and distributed TouchDesigner components including a SPAN super-resolution upscaler and macOS-optimized real-time diffusion image generator</li>
                        <li>Research in real-time 3D scene reconstruction pipelines (depth estimation, shared-memory integration) for TouchDesigner, and diffusion-based real-time image pipelines across macOS and Windows</li>
                    </ul>
                </div>
                <div class="main-paragraph cv-entry">
                    <div class="cv-role">XR Development Lead</div>
                    <div class="cv-meta">${R("https://www.ukaiprojects.com/","UKAI Projects")} · 2025-Present</div>
                    <ul class="cv-bullets">
                        <li>Develop and lead Digital Bridges, a peer-to-peer networking program teaching researchers and artists to build collaborative systems using Tailscale and OSC</li>
                        <li>Software development and AI system behaviour direction for AI-driven interactive game systems</li>
                        <li>Designed and delivered technical workshops on machine perception and computer vision (MediaPipe) for artist and technologist audiences, including an international iteration in Hsinchu, Taiwan</li>
                    </ul>
                </div>
                <div class="main-paragraph cv-entry">
                    <div class="cv-role">Program Lead</div>
                    <div class="cv-meta">${R("https://softlaunch.net/","soft_launch")} · 2025-Present</div>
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
`:(0,m.html)`
            <a class="cv-download" href="${t(M)}" download="Benjamin Lappalainen Artist CV - 2026-10.pdf">${O}DOWNLOAD PDF</a>

            <div class="cv-section">
                <h2>Selected New Media Exhibitions & Performances</h2>
                <dl class="main-paragraph cv-grid cv-grid--years">
                    <dt class="cv-year-start">2026</dt><dd><a href="#/interactive/works/oscmoto-v2"><em>OSCMOTO V2</em></a>, Cool New Instruments Night #11, Tranzac Club (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd><em>SWANS</em>, MULTIfest 2026, Noxte.app x Sky Fine Foods, STACKT (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd><a href="#/interactive/works/rgboids"><em>RGBoids</em></a>, ${R("https://www.interaccess.org/exhibitions/flashdrive-fundraiser-2026","flashDRIVE Digital Arts Fundraiser Exhibition")}, InterAccess (Toronto, Canada)<span class="cv-note">Curated by Miriam Arbus</span></dd>
                    <dt class="cv-year-cont">2026</dt><dd><em>ATTN_0</em>, Open HDMI x Long Winter x Geary Art Crawl, Geary Factory Lofts (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd><a href="#/interactive/works/oscmoto-v1"><em>OSCMOTO</em></a>, Cool New Instruments Night #7, Tranzac Club (Toronto, Canada)</dd>
                    <dt class="cv-year-start">2025</dt><dd><em>IA Flow Fields</em>, ${R("https://www.interaccess.org/exhibitions/flashdrive-digital-arts-fundraiser-exhibition","flashDRIVE Digital Arts Fundraiser Exhibition")}, InterAccess (Toronto, Canada)<span class="cv-note">Curated by Miriam Arbus</span></dd>
                    <dt class="cv-year-cont">2025</dt><dd><a href="#/interactive/works/sketching-flock"><em>Sketching Flock</em></a>, Farewell to The Bridge, UKAI Projects, The Bridge (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2025</dt><dd><em>Zen Flock</em>, LW13.5 x Open HDMI, Long Winter x InterAccess, St. Anne's Parish Hall (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2025</dt><dd><a href="#/interactive/works/sketching-flock"><em>Sketching Flock</em></a>, "Goodbye Dupont" Open HDMI, InterAccess (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2025</dt><dd><a href="#/interactive/works/blind-spots"><em>Blind Spots</em></a>, Aberrant AI Open Studio, UKAI Projects, The Bridge (Toronto, Canada)<span class="cv-note">Collaboration with ${R("https://www.ryankelln.com/","Ryan Kelln")}</span></dd>
                    <dt class="cv-year-cont">2025</dt><dd><a href="#/interactive/works/the-reader"><em>The Reader</em></a>, Aberrant AI Open Studio, UKAI Projects, The Bridge (Toronto, Canada)</dd>
                    <dt class="cv-year-start">2024</dt><dd><a href="#/interactive/works/long-winter-13-1">Live VJ Set</a>, LW13.1, Long Winter, Allan Gardens Children's Conservatory (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2024</dt><dd><a href="#/interactive/works/game-set-match"><em>Game, Set, Match</em></a>, ${R("https://www.interaccess.org/news/ia-gateway-2024-selected-artists","IA Gateway 2024")}, InterAccess (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2024</dt><dd><a href="#/interactive/works/bird-conductor"><em>Bird Conductor</em></a>, LW12.3, Long Winter, The Bridge (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2024</dt><dd><a href="#/interactive/works/live-coding">Open HDMI: Spring 2024</a>, InterAccess (Toronto, Canada)</dd>
                    <dt>2023</dt><dd><a href="#/interactive/works/surveil-yourself"><em>Surveil Yourself</em></a>, P2P 2023 InterAccess Member Showcase, InterAccess (Toronto, Canada)<span class="cv-note">Collaboration with ${R("https://circle-4.net/","Asucena Di Giovanni")}</span></dd>
                </dl>
            </div>

            <div class="cv-section">
                <h2>Teaching & Lectures</h2>
                <dl class="main-paragraph cv-grid cv-grid--years">
                    <dt class="cv-year-start">2026</dt><dd><a href="#/workshops/sensor-to-screen">"Sensor to Screen" TouchDesigner and OSC workshop</a>, independent, Andrew Sun's Discord server (online)</dd>
                    <dt class="cv-year-cont">2026</dt><dd><a href="#/workshops/td101">"TouchDesigner 101"</a>, "Reactive Space", <a href="#/workshops/internet-canvas">"Internet Canvas"</a>, and "Synthetic Worlds" workshops, ${R("https://softlaunch.net/","soft_launch")} (Program Lead), New Stadium and InterAccess (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd>"Cultural Fermentation & Other Messy Practices of Illegibility" workshop, OCAD University, Onsite Gallery (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd><a href="#/workshops/speaking">"Perceiving Perception" talk</a>, CTRL+SHIFT Vol. 11 Canvas & Code, FITC, Canvas & Code Gallery (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd><a href="#/workshops/views-from-the-machine">"Views from the Machine" computer perception workshop</a>, UKAI Projects, Remote Gallery (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd><a href="#/workshops/speaking">"Wayfinding: Art" panelist</a> with ${R("https://sundogg.substack.com/","Michelle Jia")}, moderated by ${R("https://www.sholis.com/","Brian Sholis")}, 1RG (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd><a href="#/workshops/speaking">"The Art of Building Tiny Infrastructures" presentation and facilitated conversation</a>, UKAI Projects (online)</dd>
                    <dt class="cv-year-start">2025</dt><dd><a href="#/workshops/digital-bridges">"Digital Bridges" new media workshop</a>, UKAI Projects, InterAccess (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2025</dt><dd><a href="#/workshops/we-have-ai-at-home">"We Have AI At Home" workshop</a>, UKAI Projects, Cultural Technologies Lab, InterAccess (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2025</dt><dd><a href="#/workshops/digital-bridges">"Digital Bridges" new media workshop</a>, UKAI Projects, Cultural Technologies Lab, Accton Arts Foundation, Art Site of Railway Warehouse (Hsinchu, Taiwan)</dd>
                    <dt class="cv-year-cont">2025</dt><dd><a href="#/workshops/speaking">"PROGRAM09: MediaPipe" talk, demo and mentoring session</a>, ${R("https://www.youtube.com/@programislive","PROGRAM")}, New Stadium (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2025</dt><dd>1:1 Code Art Mentorship program (online)</dd>
                    <dt class="cv-year-cont">2025</dt><dd><a href="#/workshops/we-have-ai-at-home">"We Have AI At Home" workshop</a>, UKAI Projects, The Bridge (Toronto, Canada)</dd>
                    <dt>2017</dt><dd>${R("https://outreach.engineering.utoronto.ca/files/2016/12/DEEP-Leadership-Camp-2017-Instructor-Job-Description.pdf","Da Vinci Engineering Enrichment Program Camp Instructor")}, University of Toronto (Minden, Canada)</dd>
                    <dt>2014-2016</dt><dd>Astrophotography workshops and lectures, Royal Astronomical Society of Canada (${R("https://rascto.ca/content/recreational-astronomy-night-16","Toronto")}, ${R("https://rascto.ca/news/astrophoto-editing-lightroom-and-photoshop","Richmond Hill")}, ${R("https://www.youtube.com/watch?v=hzHWC9LJT8U","The Blue Mountains")}, Canada)</dd>
                </dl>
            </div>

            <div class="cv-section">
                <h2>Organizing & Facilitation</h2>
                <dl class="main-paragraph cv-grid cv-grid--years">
                    <dt class="cv-year-start">2026</dt><dd>"Parallel Playground" artist research residency, UKAI Projects, World Creation Studio (Montreal, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd>soft_launch Spring Intensives Student Showcase, Doors Open Toronto, InterAccess (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd>"Digital Bridges" artist research residency, UKAI Projects, New Stadium (Toronto, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd>"Goblin Market", UKAI Projects, Centre For Art Tapes (Halifax, Canada)</dd>
                    <dt class="cv-year-cont">2026</dt><dd>"The Funeral", UKAI Projects, Unit 2 Community Space (Toronto, Canada)</dd>
                    <dt>2025</dt><dd>"Goblin Market", UKAI Projects, Art Site of Railway Warehouse in Hsinchu, General Village (Hsinchu, Taiwan)</dd>
                </dl>
            </div>

            <div class="cv-section">
                <h2>Grants & Funding</h2>
                <dl class="main-paragraph cv-grid cv-grid--years">
                    <dt>2025</dt><dd>Multi and Inter Arts Projects, Ontario Arts Council - <a href="#/interactive/works/distributed-shapeshifters">"Distributed Shapeshifters"</a></dd>
                </dl>
            </div>

            <div class="cv-section">
                <h2>Work Experience</h2>
                <div class="main-paragraph cv-entry">
                    <div class="cv-role">Program Lead</div>
                    <div class="cv-meta">${R("https://softlaunch.net/","soft_launch")} · 2025-Present</div>
                    <ul class="cv-bullets">
                        <li>Teaching creative technology skills through hands-on educational intensives</li>
                    </ul>
                </div>
                <div class="main-paragraph cv-entry">
                    <div class="cv-role">XR Development Lead</div>
                    <div class="cv-meta">${R("https://www.ukaiprojects.com/","UKAI Projects")} · 2025-Present</div>
                    <ul class="cv-bullets">
                        <li>Cultural research, exhibitions, immersive installations, publishing, and workshops</li>
                    </ul>
                </div>
                <div class="main-paragraph cv-entry">
                    <div class="cv-role">AAASeed Software and Installation Development</div>
                    <div class="cv-meta">${R("https://www.artcast4d.eu/","Artcast4D")} · 2024-2025</div>
                    <ul class="cv-bullets">
                        <li>Building installations for showcase in Europe and contributing to software development for ${R("https://aaaseed.org/","AAASeed")}, a realtime engine for 2D/3D graphics and interactive installations. Contributing to foundational architecture, core feature development, and UX design, progressing towards taking the software open source for use by artists, developers, and businesses.</li>
                    </ul>
                </div>
                <div class="main-paragraph cv-entry">
                    <div class="cv-role">Product Manager</div>
                    <div class="cv-meta">${R("https://us-shop.nanoleaf.me/","Nanoleaf")} · 2020-2024</div>
                    <ul class="cv-bullets">
                        <li>Creator and lead developer of Nanoleaf Screen Mirror technology</li>
                    </ul>
                </div>
            </div>

            <div class="cv-section">
                <h2>Residencies</h2>
                <dl class="main-paragraph cv-grid cv-grid--years">
                    <dt>2025</dt><dd>${R("https://aafoundation.tw/","Art Site of Railway Warehouse in Hsinchu")}, Accton Arts Foundation (Hsinchu, Taiwan)</dd>
                    <dt>2024</dt><dd>Aberrant AI - AI through the lens of Horror, UKAI Projects (Toronto, Canada)</dd>
                </dl>
            </div>

            <div class="cv-section">
                <h2>Independent Projects</h2>
                <dl class="main-paragraph cv-grid cv-grid--years">
                    <dt>2026</dt><dd>"Peripherous" - open source machine perception toolkit</dd>
                    <dt>2025</dt><dd>${R("/newsletter/","Code Art Corner educational newsletter")}</dd>
                    <dt>2023-Present</dt><dd>${R("https://openprocessing.org/user/424615/?o=40&view=sketches","Open Source Code Art Sketches")}</dd>
                </dl>
            </div>

            <div class="cv-section">
                <h2>Education & Training</h2>
                <dl class="main-paragraph cv-grid cv-grid--years">
                    <dt class="cv-year-start">2024</dt><dd>Mentored by digital artist, designer, and technologist Priam Givord</dd>
                    <dt class="cv-year-cont">2024</dt><dd>${R("https://www.aimetaphorsworkshop.com/",'"AI Metaphors" Workshop')}, University of Toronto, UKAI Projects, InterAccess</dd>
                    <dt class="cv-year-cont">2024</dt><dd>${R("https://ukaiprojects.com/pages/festival",'"Carnival of Shipwreck"')} Cultural Philosophy and New Media workshop series, UKAI Projects</dd>
                    <dt class="cv-year-cont">2024</dt><dd>${R("https://labs.hxouse.com/",'"Habitats"')} Unreal Engine 5 & Cultural Philosophy Workshop, HXOUSE LABS</dd>
                    <dt>2015-2020</dt><dd>BASc., Engineering Science, University of Toronto</dd>
                </dl>
            </div>

            <div class="cv-section">
                <h2>Publications</h2>
                <dl class="main-paragraph cv-grid cv-grid--years">
                    <dt>2025</dt><dd>${R("https://museum.eecs.yorku.ca/anielewicz","Interview with Will Anielewicz")}, Zbigniew Stachniak and Mark Hayward, York University Computer Museum website</dd>
                    <dt>2020</dt><dd>${R(t(P),"eCAADe Conference Proceedings Volume 1")}, Education and research in Computer Aided Architectural Design in Europe</dd>
                </dl>
            </div>
`}
        </div>
    </div>
`},n=(a("800sp"),a("800sp")),u=a("baa6D"),N=a("4tNTI"),z=a("3Kl6i");let W={name:17,sub:12,mark:19,pad:12,gap:4,maxH:62},U={name:15,sub:11,mark:17,pad:14,gap:4};var H=a("5e0F5"),n=a("800sp");let F=(e,t)=>{let i;return(0,n.html)`
    <span class="pm" style="--pm:${i=e.color,`rgb(${i[0]}, ${i[1]}, ${i[2]})`}; --pm-size:${t}px" title=${e.name} aria-hidden="true">${e.glyph}</span>
`};var K=a("lqnKT"),n=a("800sp"),u=a("baa6D"),z=a("3Kl6i"),H=a("5e0F5");let V='a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])',q=e=>null!==e.offsetParent||"fixed"===getComputedStyle(e).position;function G(e,t){if(!e)return;let i=t&&[...e.querySelectorAll(t)].find(q)||[...e.querySelectorAll(V)].find(q);i&&i.focus({preventScroll:!0})}function _(e,t){if("Tab"!==e.key||!t)return!1;let i=[...t.querySelectorAll(V)].filter(q);if(!i.length)return!1;let o=i[0],s=i[i.length-1],a=t.contains(document.activeElement);if(e.shiftKey&&(document.activeElement===o||!a))s.focus();else{if(e.shiftKey||document.activeElement!==s&&a)return!1;o.focus()}return e.preventDefault(),!0}var n=a("800sp");class X{constructor(e,t){this.host=e,this.selector=t,this.state=null,this.sync=this.sync.bind(this),this.wheel={handleEvent:e=>this.onWheel(e),passive:!1},this.load={handleEvent:this.sync,capture:!0},this.resizer=new ResizeObserver(this.sync),e.addController(this)}get el(){return this.host.querySelector(this.selector)}hostUpdated(){let e=this.el;e!==this.observed&&(this.observed&&this.resizer.unobserve(this.observed),e&&this.resizer.observe(e),this.observed=e),this.sync()}hostDisconnected(){this.resizer.disconnect(),this.observed=null}reset(){let e=this.el;e&&(e.scrollLeft=0)}sync(){let e=this.el,t=e?e.scrollWidth-e.clientWidth:0,i=t>1?{size:e.clientWidth/e.scrollWidth,pos:Math.min(1,Math.max(0,e.scrollLeft/t))}:null,o=this.state;(i||o)&&(i&&o&&.001>Math.abs(i.size-o.size)&&.001>Math.abs(i.pos-o.pos)||(this.state=i,this.host.requestUpdate()))}onWheel(e){let t=e.currentTarget,i=t.scrollWidth-t.clientWidth;if(i<=1||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;let o=1===e.deltaMode?16:2===e.deltaMode?t.clientWidth:1,s=e.deltaY*o;s<0&&t.scrollLeft<=0||s>0&&t.scrollLeft>=i-1||(t.scrollLeft+=s,e.preventDefault())}page(e){let t=this.el;if(!t)return;let i=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({left:e*t.clientWidth*.8,behavior:i?"smooth":"auto"})}onTrackDown(e){let t=this.el,i=e.currentTarget;if(!t||!this.state)return;e.preventDefault();let o=i.getBoundingClientRect(),s=o.width*this.state.size,a=e.target.classList.contains("wc-thumb")?e.clientX-e.target.getBoundingClientRect().left:s/2,r=e=>{let i=o.width-s;t.scrollLeft=(i>0?Math.min(1,Math.max(0,(e-o.left-a)/i)):0)*(t.scrollWidth-t.clientWidth)};r(e.clientX),i.setPointerCapture(e.pointerId),i.classList.add("dragging");let n=e=>r(e.clientX),l=()=>{i.classList.remove("dragging"),i.removeEventListener("pointermove",n),i.removeEventListener("pointerup",l),i.removeEventListener("pointercancel",l)};i.addEventListener("pointermove",n),i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l)}render(){let e=this.state;return e?(0,n.html)`
            <div class="wc-rail">
                <button class="wc-arrow" aria-label="Scroll gallery left" ?disabled=${e.pos<=.001} @click=${()=>this.page(-1)}>◀</button>
                <div class="wc-track" aria-hidden="true" @pointerdown=${e=>this.onTrackDown(e)}>
                    <span class="wc-thumb" style="width:${100*e.size}%; left:${e.pos*(1-e.size)*100}%"></span>
                </div>
                <button class="wc-arrow" aria-label="Scroll gallery right" ?disabled=${e.pos>=.999} @click=${()=>this.page(1)}>▶</button>
            </div>
        `:n.nothing}}let J="/interactive/works",Y={"site-specific":"SITE-SPECIFIC",portable:"PORTABLE",performance:"PERFORMANCE"},Z=new Map(H.pillars.map(e=>[e.id,e])),Q=(0,z.getTreeOrder)(H.works);class ee extends n.LitElement{static properties={slug:{type:String},lightbox:{state:!0}};constructor(){super(),this.slug="",this.lightbox=null,this.onKey=this.onKey.bind(this),this.rail=new X(this,".wc-gallery"),this.observed=new WeakSet,this.observer=new IntersectionObserver(e=>{for(let t of e){let e=t.target;t.isIntersecting?(e.preload="auto",e.play().catch(()=>{})):e.pause()}},{threshold:.5})}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.returnFocus=document.activeElement,this.setOverlay(!0),window.addEventListener("keydown",this.onKey)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.closeTimer),window.removeEventListener("keydown",this.onKey),this.observer.disconnect(),this.querySelectorAll("video").forEach(e=>e.pause()),this.setOverlay(!1);let e=document.querySelector(`.wt-node[data-slug="${this.slug}"]`)||(this.returnFocus&&this.returnFocus.isConnected?this.returnFocus:null);e&&e.focus({preventScroll:!0})}firstUpdated(){let e=this.querySelector(".wc-panel");e&&e.focus({preventScroll:!0})}willUpdate(e){e.has("slug")&&void 0!==e.get("slug")&&(this.lightbox=null)}get work(){return(0,z.findWork)(H.works,this.slug)}setOverlay(e){document.body.style.overscrollBehavior=e?"none":"";let t=document.getElementById("breadcrumb-container");for(let i of(e&&(0,u.widthCheck)(window.innerWidth)&&t&&(t.style.display="none",this.hidBreadcrumb=!0),!e&&this.hidBreadcrumb&&t&&(t.style.display="block",this.hidBreadcrumb=!1),["links-container","contact-container"])){let t=document.getElementById(i);t&&(t.style.display=e?"none":"block")}let i=document.querySelector('meta[name="theme-color"]');i&&(i.content=e?"#000000":"#171717")}go(e){this.lightbox=null,window.appRouter.navigate(`${J}/${e}`,{instant:!0,replace:!0})}close(){if(this.closing)return;this.closing=!0;let e=this.querySelector(".wc-backdrop");e&&e.classList.add("closing"),this.closeTimer=setTimeout(()=>{this.closing=!1,window.appRouter.navigate(J,{instant:!0})},300)}onKey(e){if(this.closing||window.contactPopupOpen)return;if("Tab"===e.key)return void _(e,this.querySelector(null!==this.lightbox?".wc-lightbox":".wc-backdrop"));if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let t=e.target;if(t&&("INPUT"===t.tagName||"TEXTAREA"===t.tagName||"VIDEO"===t.tagName||t.isContentEditable))return;let i=this.work;if(!i)return;let o=(0,z.galleryItems)(i.images);if("Escape"===e.key)null!==this.lightbox?this.lightbox=null:this.close();else{if("ArrowLeft"!==e.key&&"ArrowRight"!==e.key)return;let t="ArrowLeft"===e.key?-1:1;null!==this.lightbox&&o.length>1?this.lightbox=(this.lightbox+t+o.length)%o.length:null===this.lightbox&&this.go((0,z.getNeighbor)(H.works,i.slug,t))}e.preventDefault()}updated(e){if(this.querySelectorAll(".wc-gallery video").forEach(e=>{this.observed.has(e)||(this.observed.add(e),this.observer.observe(e))}),e.has("lightbox")&&(null!==this.lightbox&&null===e.get("lightbox")&&G(this.querySelector(".wc-lightbox"),".wd-close"),null===this.lightbox&&null!==e.get("lightbox")&&void 0!==e.get("lightbox"))){let e=this.querySelector(".wc-panel");e&&e.focus({preventScroll:!0})}if(e.has("slug")&&void 0!==e.get("slug")){let e=this.querySelector(".wc-panel");e&&(e.scrollTop=0);let t=this.querySelector(".wc-content");t&&(t.scrollTop=0),this.rail.reset()}}renderMedia(e,t,i){let o=(0,u.getMediaPath)(t),s=()=>{this.lightbox=i};if((0,u.isVideoFile)(o)){if((0,u.isDesktopOnly)()){let a=e.thumbnails&&e.thumbnails[t];return(0,n.html)`<button class="wc-media" aria-label="Open video ${i+1}" @click=${s}>
                    <video .muted=${!0} loop playsinline preload="none" poster=${a||n.nothing} src=${o}></video>
                </button>`}let a=e.thumbnails&&e.thumbnails[t];return(0,n.html)`<button class="wc-media wc-video" aria-label="Play video ${i+1}" @click=${s}>
                ${a?(0,n.html)`<img src=${a} alt="" loading="lazy">`:n.nothing}<span class="wc-play">▶</span>
            </button>`}return(0,n.html)`<button class="wc-media" aria-label="Open image ${i+1}" @click=${s}>
            <img src=${o} alt="${e.name} ${i+1}" loading="lazy">
        </button>`}renderLightbox(e){let t=(0,z.galleryItems)(e.images),i=t[this.lightbox];if(void 0===i)return n.nothing;let o=(0,u.getMediaPath)(i),s=e=>{this.lightbox=(this.lightbox+e+t.length)%t.length};return(0,n.html)`
            <div class="wd-lightbox wc-lightbox" role="dialog" aria-modal="true" aria-label="${e.name} media ${this.lightbox+1} of ${t.length}" @click=${e=>{e.target===e.currentTarget&&(this.lightbox=null)}}>
                ${(0,u.isVideoFile)(o)?(0,n.html)`<video controls autoplay playsinline src=${o}></video>`:(0,n.html)`<img src=${o} alt="${e.name} ${this.lightbox+1}">`}
                ${t.length>1?(0,n.html)`
                    <div class="wc-nav">
                        <button class="wc-arrow" aria-label="Previous" @click=${()=>s(-1)}>◀</button>
                        <span class="wc-count">${this.lightbox+1} / ${t.length}</span>
                        <button class="wc-arrow" aria-label="Next" @click=${()=>s(1)}>▶</button>
                    </div>
                `:n.nothing}
                <button class="x-btn wd-close" aria-label="Close" @click=${()=>{this.lightbox=null}}></button>
            </div>
        `}render(){let e=this.work;if(!e)return n.nothing;let t=Q.indexOf(e.slug),i=[...(0,z.getParents)(H.works,e.slug).map(e=>({...e,arrow:"←"})),...(0,z.getChildren)(H.works,e.slug).map(e=>({...e,arrow:"→"}))],o=e.specs||{},s=[["TYPE",e.type],["YEAR",e.year],["LOCATION",e.location],["EXHIBITED",o.exhibited],["TOOLS",o.tools],["FOOTPRINT",o.footprint]].filter(([,e])=>e),a=(e.pillars||[]).map(e=>Z.get(e)).filter(Boolean),r=(0,z.galleryItems)(e.images);return(0,n.html)`
            <div class="wc-backdrop" @click=${e=>{e.target===e.currentTarget&&this.close()}}>
                <article class="wc-panel hud-frame" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="wc-title">
                    ${r.length?(0,n.html)`
                        <div class="wc-gallery" @wheel=${this.rail.wheel} @scroll=${this.rail.sync} @load=${this.rail.load} @loadedmetadata=${this.rail.load}>${r.map((t,i)=>this.renderMedia(e,t,i))}</div>
                        ${this.rail.render()}
                    `:n.nothing}
                    <div class="wc-content">
                    <header class="wc-head">
                        <h2 id="wc-title">${e.name}</h2>
                        ${Y[e.delivery]?(0,n.html)`<span class="wc-badge">${Y[e.delivery]}</span>`:n.nothing}
                    </header>
                    ${e.hook?(0,n.html)`<p class="wc-hook">${e.hook}</p>`:n.nothing}
                    <div class="wc-body">
                        <div class="wc-concept">
                            ${(e.description||"").split(/\n\s*\n/).filter(Boolean).map(e=>(0,n.html)`<p>${e}</p>`)}
                        </div>
                        <dl class="wc-spec">
                            ${s.map(([e,t])=>(0,n.html)`<dt>${e}</dt><dd>${t}</dd>`)}
                            ${a.length?(0,n.html)`<dt>PILLARS</dt><dd class="wc-pillars">${a.map(e=>(0,n.html)`<span>${F(e,14)}${e.name}</span>`)}</dd>`:n.nothing}
                            ${i.length?(0,n.html)`<dt>LINEAGE</dt><dd class="wc-lineage">${i.map(e=>(0,n.html)`
                                <a href="#${J}/${e.slug}" @click=${t=>{t.preventDefault(),this.go(e.slug)}}>${e.arrow} ${(e.name||e.slug).toUpperCase()}</a>
                            `)}</dd>`:n.nothing}
                        </dl>
                    </div>
                    </div>
                </article>
                <div class="wc-nav wc-card-nav">
                    <button class="wc-arrow" aria-label="Previous work" @click=${()=>this.go((0,z.getNeighbor)(H.works,e.slug,-1))}>◀</button>
                    ${t>=0?(0,n.html)`<span class="wc-count">${t+1} / ${Q.length}</span>`:n.nothing}
                    <button class="wc-arrow" aria-label="Next work" @click=${()=>this.go((0,z.getNeighbor)(H.works,e.slug,1))}>▶</button>
                    <button class="x-btn wc-nav-close" aria-label="Close" @click=${()=>this.close()}></button>
                </div>
                ${null!==this.lightbox?this.renderLightbox(e):n.nothing}
            </div>
        `}}customElements.define("work-card",ee);let et={desktop:76},ei=new Map(H.pillars.map(e=>[e.id,e])),eo=new Map(H.works.map(e=>[e.slug,e])),es=(e,t=1)=>`rgba(${e[0]}, ${e[1]}, ${e[2]}, ${t})`,ea=null,er=e=>(ea||(ea=document.createElement("canvas").getContext("2d")),ea.font=`800 ${W.name}px BPdotsSquareVF`,ea.measureText(ec(e)).width),en=e=>e.locked?(e.teaser||"IN DEVELOPMENT").toUpperCase():[e.year,(e.delivery||"").toUpperCase()].filter(Boolean).join(" · "),el=e=>(ea||(ea=document.createElement("canvas").getContext("2d")),ea.font=`600 ${W.sub}px BPdotsSquareVF`,ea.measureText(en(e)).width),ec=e=>e.locked?"LOCKED":(e.name||e.slug).toUpperCase(),ed=e=>(e.pillars||[]).map(e=>ei.get(e)).filter(Boolean);class eh extends n.LitElement{static properties={project:{type:String},lens:{state:!0},hoverLens:{state:!0},hoverSlug:{state:!0},size:{state:!0}};constructor(){for(let e of(super(),this.project="",this.lens=null,this.hoverLens=null,this.hoverSlug=null,this.size={w:window.innerWidth,h:window.innerHeight},this.onResize=()=>{clearTimeout(this.resizeTimer),this.resizeTimer=setTimeout(()=>{this.size={w:window.innerWidth,h:window.innerHeight}},120)},this.layout=(0,N.computeLayout)(H.works),this.sols=(0,u.daysSince)("2024-08-14"),(0,z.validateWorks)(H.works,H.pillars)))console.warn(`works-data: ${e}`)}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this.onResize),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this.onResize),clearTimeout(this.resizeTimer)}get mobile(){return(0,u.widthCheck)(this.size.w)}get side(){return!this.mobile&&this.size.w>=1200?{w:Math.min(380,Math.round(.24*this.size.w))}:null}litSets(){let e=this.hoverLens||this.lens;if(e&&"all"!==e)return{...(0,z.getLensSets)(H.works,e),soft:!1};if(this.hoverSlug&&!this.project){let e=new Set([this.hoverSlug]),t=new Set;for(let i of this.layout.edges)(i.from===this.hoverSlug||i.to===this.hoverSlug)&&(e.add(i.from),e.add(i.to),t.add(`${i.from}>${i.to}`));return{nodes:e,edges:t,soft:!0}}return null}dimClass(e,t,i){return!e||e[t].has(i)?"":e.soft?"wt-soft":"wt-dim"}open(e){let t=eo.get(e);t&&!t.locked&&(this.hoverSlug=null,window.appRouter.navigate(`/interactive/works/${e}`,{instant:!0}))}setLens(e){this.lens="all"===e||this.lens===e?null:e}renderHud(){let{w:e,h:t}=this.size,i=(0,K.hudFrameLines)(e,t,this.mobile),o=H.works.filter(e=>!e.unlisted);return(0,n.html)`
            <svg class="wt-hud" viewBox="0 0 ${e} ${t}" aria-hidden="true">
                ${i.map(([e,t,i,o])=>(0,n.svg)`<line x1=${e} y1=${t} x2=${i} y2=${o}></line>`)}
            </svg>
            ${this.mobile?n.nothing:(0,n.html)`
                <div class="wt-status" aria-hidden="true">
                    <span>SYS: NOMINAL</span><span>SOL: ${this.sols}</span>
                    <span>NODES: ${o.filter(e=>!e.locked).length}</span><span>LINKS: ${this.layout.edges.length}</span>
                </div>
            `}
        `}renderLenses(e){let t=this.hoverLens||this.lens,i=this.lens,o=[{id:"all",pillar:null,name:"ALL"},...H.pillars.map(e=>({id:e.id,pillar:e,name:e.name}))];return(0,n.html)`
            <div class="wt-lenses ${e?"vertical":""}" role="group" aria-label="Filter by pillar">
                ${o.map(e=>{let o=e.pillar?t===e.id:!t||"all"===t,s=e.pillar?e.pillar.color:[230,230,230];return(0,n.html)`
                        <button class="wt-lens ${o?"on":""} ${t&&"all"!==t&&!o?"off":""}"
                            style="--lc:${es(s)}; --lc-bg:${es(s,e.pillar?.18:.09)}"
                            aria-pressed=${e.pillar?i===e.id:!i}
                            @click=${()=>this.setLens(e.id)}
                            @mouseenter=${()=>{this.mobile||(this.hoverLens=e.id)}}
                            @mouseleave=${()=>{this.hoverLens=null}}>
                            ${e.pillar?F(e.pillar,18):n.nothing}<span>${e.name}</span>
                        </button>
                    `})}
            </div>
        `}nodeContent(e,t,i=n.nothing){let o=ed(e);return(0,n.html)`
            <span class="wt-name">${ec(e)}</span>
            <span class="wt-node-bottom">
                <span class="wt-sub">${en(e)}</span>
                ${o.length?(0,n.html)`<span class="wt-marks">${o.map(e=>F(e,t.mark))}</span>`:n.nothing}
            </span>
            ${i}
        `}renderDesktopTree(e){let t=this.side,i=(t?this.size.w-60-(t.w+70+56):this.size.w-120)-12,o=this.size.h-(t?108:et.desktop)-90,s=function(e,t,{measureTitle:i,measureSub:o=()=>0,pillarCount:s,areaWidth:a,viewHeight:r}){let n=new Map(t.map(e=>[e.slug,e])),l=Math.max(Math.min(110,r/Math.max(e.rows,1)),66),c=Math.min(W.maxH,l-10),d=new Map;for(let[t,i]of e.nodes){let e=i.family??0;d.has(e)||d.set(e,[]),d.get(e).push([t,i])}let h=new Map,p=0;for(let[e,t]of d){let r=Math.max(1,Math.ceil(Math.max(...t.map(([,e])=>e.col+1)))),l=Array(r).fill(200);for(let[e,a]of t){let t=n.get(e),c=Math.min(r-1,Math.floor(a.col));l[c]=Math.max(l[c],Math.min(420,Math.max(i(t),o(t)+function(e,t=W){return e?e*(t.mark+t.gap)+6:0}(s(t)))+2*W.pad+6))}let c=l.reduce((e,t)=>e+t,0),d=r>1?Math.max(32,Math.min(64,(a-c)/(r-1))):64,u=a-d*(r-1),m=c>u?function(e,t){let i=new Set;for(;;){let o=t-160*i.size,s=e.reduce((e,t,o)=>i.has(o)?e:e+t,0),a=e.map((e,t)=>i.has(t)||s<=0?160:e*o/s),r=a.findIndex((e,t)=>!i.has(t)&&e<160);if(r<0)return a;i.add(r)}}(l,u):l,g=[],v=0;m.forEach(e=>{g.push(v),v+=e+d}),h.set(e,{cols:r,widths:m,xs:g,gap:d}),p=Math.max(p,v-d)}let u=Math.max(0,(a-p)/2),m=e.rows*l,g=m<r?(r-m)/2:0,v=new Map;for(let[t,i]of e.nodes){let{cols:e,widths:o,xs:s,gap:a}=h.get(i.family??0),r=Math.min(e-1,Math.floor(i.col)),n=o[r],d=u+s[r]+(i.col-r)*(n+a),p=g+(i.row+.5)*l;v.set(t,{x:d,y:p-c/2,w:n,h:c})}return{nodes:v,rowSpacing:l,left:u,totalW:p,width:Math.max(a,u+p),height:Math.max(m,r)}}(this.layout,H.works,{measureTitle:er,measureSub:el,pillarCount:e=>ed(e).length,areaWidth:i,viewHeight:t?o:Math.max(o-200,300)});if(this.sideLeft=null,t&&this.size.w-70-t.w-(66+s.left+s.totalW)>150){let e=Math.max(66,(this.size.w-(s.totalW+150+t.w))/2),i=e-(66+s.left);for(let e of s.nodes.values())e.x+=i;this.sideLeft=e+s.totalW+150-28}let a=this.layout.edges.map(t=>{let i=s.nodes.get(t.from),o=s.nodes.get(t.to);if(!i||!o)return null;let a="hardware"===t.kind,r=`${t.from}>${t.to}`,n=i.x+i.w,l=i.y+i.h/2,c=o.x;return{hw:a,key:r,x1:n,y1:l,x2:c,y2:o.y+o.h/2,mx:(n+c)/2,label:a?(t.label||"SHARED HW").toUpperCase():null,cls:this.dimClass(e,"edges",r)}}).filter(Boolean),r=this.renderPreview(s);return(0,n.html)`
            <div class="wt-tree" style="width:${s.width}px; height:${s.height}px">
                <svg class="wt-edges" width=${s.width} height=${s.height} aria-hidden="true">
                    ${a.map(e=>(0,n.svg)`
                        <g class="wt-edge ${e.hw?"hw":""} ${e.cls}">
                            <polyline points="${e.x1},${e.y1} ${e.mx},${e.y1} ${e.mx},${e.y2} ${e.x2},${e.y2}"></polyline>
                            <polygon points="${e.x2},${e.y2} ${e.x2-7},${e.y2-4} ${e.x2-7},${e.y2+4}"></polygon>
                            <rect class="start" x=${e.x1+.5} y=${e.y1-3} width="6" height="6"></rect>
                        </g>
                    `)}
                </svg>
                ${a.filter(e=>e.label).map(e=>(0,n.html)`
                    <span class="wt-edge-label ${e.cls}" style="left:${e.mx}px; top:${1>Math.abs(e.y1-e.y2)?e.y1-12:(e.y1+e.y2)/2}px">${e.label}</span>
                `)}
                ${[...s.nodes.entries()].map(([t,i])=>{let o=eo.get(t),s=i.w-2*W.pad-6,a=er(o),r=a>s?Math.max(.8*W.name,W.name*s/a):W.name;return(0,n.html)`
                        <button class="wt-node ${o.locked?"locked":""} ${this.hoverSlug===t?"hover":""} ${this.dimClass(e,"nodes",t)}" data-slug=${t}
                            style="left:${i.x}px; top:${i.y}px; width:${i.w}px; height:${i.h}px; --name-size:${r}px"
                            ?disabled=${o.locked}
                            aria-label=${o.locked?"Locked work in development":`${o.name}, open project`}
                            @click=${()=>this.open(t)}
                            @mouseenter=${()=>{o.locked||(this.hoverSlug=t)}}
                            @mouseleave=${()=>{this.hoverSlug===t&&(this.hoverSlug=null)}}
                            @focus=${()=>{o.locked||(this.hoverSlug=t)}}
                            @blur=${()=>{this.hoverSlug===t&&(this.hoverSlug=null)}}>
                            ${this.nodeContent(o,W)}
                        </button>
                    `})}
                ${r}
            </div>
        `}renderPreview(e){if(!this.hoverSlug||this.project)return n.nothing;let t=eo.get(this.hoverSlug),i=e.nodes.get(this.hoverSlug);if(!t||!i)return n.nothing;let o=t.hook||t.type||"";if(!t.previewThumbnail&&!o)return n.nothing;let s=i.x+i.w+16+220<=e.width?i.x+i.w+16:i.x-220-16;return(0,n.html)`
            <div class="wt-preview" style="left:${s}px; top:${i.y+i.h/2}px; width:${220}px" aria-hidden="true">
                ${t.previewThumbnail?(0,n.html)`<img src=${t.previewThumbnail} alt="">`:n.nothing}
                ${o?(0,n.html)`<p>${o}</p>`:n.nothing}
            </div>
        `}renderMobileList(e){return(0,n.html)`
            <div class="wt-list">
                ${(function(e){let t=[...e.nodes.entries()].sort((e,t)=>e[1].row-t[1].row||e[1].col-t[1].col),i=new Map(t.map(([e])=>[e,new Set]));for(let t of e.edges)i.get(t.from).add(t.to),i.get(t.to).add(t.from);let o=new Set,s=[];for(let[a]of t){if(o.has(a))continue;let t=[],r=[a];for(o.add(a);r.length;){let e=r.pop();for(let s of(t.push(e),i.get(e)))o.has(s)||(o.add(s),r.push(s))}t.sort((t,i)=>e.nodes.get(t).col-e.nodes.get(i).col||e.nodes.get(t).row-e.nodes.get(i).row);let n=t.length>1,l=Math.min(...t.map(t=>e.nodes.get(t).col));s.push({family:n,members:t.map(t=>({slug:t,depth:n?Math.min(3,Math.round(e.nodes.get(t).col-l)):0}))})}return s})(this.layout).map(t=>(0,n.html)`
                    <div class="wt-family ${t.family?"family":""}">
                        ${t.members.map((i,o)=>{var s,a,r;let l=eo.get(i.slug),c=(s=this.layout.edges,a=H.works,r=i.slug,s.filter(e=>e.to===r).map(e=>{let t=a.find(t=>t.slug===e.from),i=(t.name||t.slug).toUpperCase(),o="hardware"===e.kind;return{text:`\u{2190} ${o?(e.label||"SHARED HW").toUpperCase():"EVOLVED"} FROM ${i}`,hw:o,key:`${e.from}>${e.to}`}})),d=c.length&&c.every(e=>e.hw),h=c.length?(0,n.html)`<span class="wt-lineage">${c.map(e=>(0,n.html)`<span class=${e.hw?"hw":""}>${e.text}</span>`)}</span>`:n.nothing;return(0,n.html)`
                                <div class="wt-row ${c.length?"child":"root"} ${d?"hw":""} ${this.dimClass(e,"nodes",i.slug)}" style="--depth:${i.depth}">
                                    ${t.family&&o<t.members.length-1?(0,n.html)`<span class="wt-spine"></span>`:n.nothing}
                                    <button class="wt-node ${l.locked?"locked":""}" data-slug=${i.slug} ?disabled=${l.locked}
                                        aria-label=${l.locked?"Locked work in development":`${l.name}, open project`}
                                        @click=${()=>this.open(i.slug)}>
                                        ${this.nodeContent(l,U,h)}
                                    </button>
                                </div>
                            `})}
                    </div>
                `)}
            </div>
        `}updated(){let e=this.querySelector(".wt-preview"),t=this.querySelector(".wt-scroll");if(!e||!t)return;e.style.marginTop="0px";let i=e.getBoundingClientRect(),o=t.getBoundingClientRect(),s=Math.max(o.top+4,0),a=Math.min(o.bottom,window.innerHeight)-8;for(let e of[".breadcrumb-nav",".links-button",".contact-button"]){let t=document.querySelector(e),o=t&&t.getBoundingClientRect();o&&o.width&&o.height&&o.right>i.left&&o.left<i.right&&o.top<a&&(a=o.top-8)}let r=0;i.bottom>a&&(r=a-i.bottom),i.top+r<s&&(r=s-i.top),r&&(e.style.marginTop=`${r}px`)}render(){let e=this.litSets(),t=this.side,i=this.mobile;return(0,n.html)`
            <div class="wt ${i?"wt-m":""} ${t?"wt-with-side":""} ${e?"wt-lit":""}" style="--side-w:${t?t.w:0}px">
                ${this.renderHud()}
                <header class="hud-head wt-head"><h1 class="hud-title">WORKS</h1></header>
                <div class="wt-scroll">
                    ${t?n.nothing:(0,n.html)`
                        <div class="wt-top">
                            ${i?this.renderLenses(!1):n.nothing}
                            ${H.intro?(0,n.html)`<p class="wt-intro">${H.intro}</p>`:n.nothing}
                            ${i?n.nothing:this.renderLenses(!1)}
                        </div>
                    `}
                    ${i?this.renderMobileList(e):this.renderDesktopTree(e)}
                </div>
                ${t?(0,n.html)`
                    <aside class="wt-side" style=${null!==this.sideLeft?`left:${this.sideLeft}px; right:auto`:""}>
                        ${H.intro?(0,n.html)`<p class="wt-intro">${H.intro}</p>`:n.nothing}
                        <span class="wt-filter-label">FILTER BY PILLAR</span>
                        ${this.renderLenses(!0)}
                    </aside>
                `:n.nothing}
                ${this.project&&eo.get(this.project)&&!eo.get(this.project).locked?(0,n.html)`<work-card .slug=${this.project}></work-card>`:n.nothing}
            </div>
        `}}customElements.define("works-tree",eh);var ep=e=>(0,n.html)`
    <works-tree .project=${e&&e.project||""}></works-tree>
`,m=a("jJTNo"),eu=a("d9MMf"),em=e=>{let t={};e&&e.collection&&(t.collection=e.collection),e&&e.skipAnimations&&(t.skipAnimations=e.skipAnimations);let i=e?.collection,o=i?(0,eu.findCollectionBySlug)(e.collection):null;return(0,m.html)`
        <!-- p5-element handles decorations, title, and lightbox -->
        <p5-element id="bg" sketch="photo" .options=${t} .skipAnimations=${e?.skipAnimations}></p5-element>
        
        ${i&&o?(0,m.html)`
            <!-- HTML-native gallery grid -->
            <div class="photo-gallery-container">
                <div class="photo-gallery-grid">
                    ${o.images.map((e,t)=>(0,m.html)`
                        <div class="photo-gallery-item" data-index="${t}">
                            <img 
                                src="${e}" 
                                alt="${o.name} ${t+1}"
                                class="photo-gallery-image"
                                data-lightbox-index="${t}"
                                loading="lazy"
                                onload="this.classList.add('loaded');"
                            />
                        </div>
                    `)}
                </div>
            </div>
        `:""}
    `},m=(a("jJTNo"),a("jJTNo"),a("jJTNo"),a("jJTNo"));let{I:eg}=m._$LH,ev={},ef=g(class extends v{constructor(){super(...arguments),this.key=m.nothing}render(e,t){return this.key=e,t}update(e,[t,i]){return t!==this.key&&(((e,t=ev)=>e._$AH=t)(e),this.key=t),i}});var m=a("jJTNo"),c=a("5xHwJ"),ew=a("jzsv9"),eb=a("hbH95");let ey="null@blap64.com",ek=e=>`rgb(${e[0]}, ${e[1]}, ${e[2]})`,ex=(e,t=eb.links)=>{for(let i of t){if(i.id===e)return i;if(i.links){let t=ex(e,i.links);if(t)return t}}return null},eT=e=>window.appRouter.navigate(`/workshops/${e}`,{instant:!0}),e$=(e,t)=>(0,m.html)`
    <div class="ws-sec-h"><h2>${e}</h2><span>${t}</span></div>
`,eS=e=>(0,m.html)`
    <span class="ws-level" title="Level ${e} of 3">${"●".repeat(e)}<s>${"●".repeat(3-e)}</s></span>
`;function eA(e){let t=e.currentTarget,i=t.dataset.topic,o=t.closest(".ws-catalogue");o.querySelectorAll(".ws-chip").forEach(e=>e.classList.toggle("on",e===t)),o.querySelectorAll(".ws-card").forEach(e=>e.classList.toggle("off","all"!==i&&e.dataset.topic!==i))}let eI=e=>{let t=c.workshops.find(t=>t.slug===e.workshop),{year:i,month:o,day:s}=(0,ew.sessionDateParts)(e.date),a=[e.online?"Online":e.venue,e.time,e.price,e.seats].filter(Boolean).join(" · ");return(0,m.html)`
        <div class="ws-session">
            <div class="ws-date"><b>${s}</b><span>${o} ${i}</span></div>
            <div class="ws-session-info">
                <div class="ws-name">${t?t.title:e.workshop}</div>
                <div class="ws-meta">${a}${t?(0,m.html)` · Level ${eS(t.level)}`:""}</div>
            </div>
            <a class="ws-btn" href=${e.register} target="_blank" rel="noopener">REGISTER ↗</a>
        </div>
    `},eC=e=>{let t=c.topics.find(t=>t.id===e.topic),i=encodeURIComponent(`Workshop enquiry: ${e.title}`);return(0,m.html)`
        <div class="ws-card" data-topic=${e.topic} role="link" tabindex="0" aria-label="${e.title}: more details"
            @click=${t=>{t.target.closest("a")||eT(e.slug)}}
            @keydown=${t=>{"Enter"!==t.key||t.target.closest("a")||eT(e.slug)}}>
            <div class="ws-card-top">
                <span class="ws-topic"><i style="background:${ek(t.color)}"></i>${t.label.toUpperCase()}</span>
                ${eS(e.level)}
            </div>
            <div class="ws-name">${e.title}</div>
            <p>${e.oneLiner}</p>
            <dl class="ws-spec">
                <div><dt>LENGTH</dt><dd>${e.length}</dd></div>
                <div><dt>FORMAT</dt><dd>${e.format}</dd></div>
                <div><dt>GROUP</dt><dd>${e.groupSize} people</dd></div>
            </dl>
            ${e.pastSessions&&e.pastSessions.length?(0,m.html)`<div class="ws-past">${(0,ew.pastSummary)(e.pastSessions)}</div>`:m.nothing}
            <a class="ws-ask" href="mailto:${ey}?subject=${i}">INQUIRE →</a>
        </div>
    `};var m=a("jJTNo"),c=a("5xHwJ"),eP={};eP=import.meta.resolve("bRFO2");var eM={};eM=import.meta.resolve("eg05t");var eL={};eL=import.meta.resolve("35CsJ");var eE={};eE=import.meta.resolve("4Pkvw");var eO={};eO=import.meta.resolve("kRsYC");let eD={"talk-ctrlshift-1":t(eP),"talk-ctrlshift-2":t(eM),"talk-program-1":t(eL),"talk-program-2":t(eE),"talk-viewsfromthemachine":t(eO)};var n=a("800sp");class ej extends n.LitElement{static properties={photos:{attribute:!1},open:{state:!0}};constructor(){super(),this.photos=[],this.open=null,this.rail=new X(this,".ps-strip"),this.onKey=this.onKey.bind(this)}createRenderRoot(){return this}disconnectedCallback(){super.disconnectedCallback(),this.close()}show(e){null===this.open&&(this.returnFocus=document.activeElement,this.setOverlay(!0),window.addEventListener("keydown",this.onKey)),this.open=e}close(){null!==this.open&&(this.open=null,this.setOverlay(!1),window.removeEventListener("keydown",this.onKey),this.returnFocus&&this.returnFocus.isConnected&&this.returnFocus.focus({preventScroll:!0}))}setOverlay(e){for(let t of["links-container","contact-container"]){let i=document.getElementById(t);i&&(i.style.display=e?"none":"block")}let t=document.querySelector('meta[name="theme-color"]');t&&(t.content=e?"#000000":"#171717")}onKey(e){if(null===this.open||window.contactPopupOpen)return;if("Tab"===e.key)return void _(e,this.querySelector(".wd-lightbox"));let t=this.photos.length;if("Escape"===e.key)this.close();else if("ArrowLeft"===e.key)this.open=(this.open-1+t)%t;else{if("ArrowRight"!==e.key)return;this.open=(this.open+1)%t}e.preventDefault()}updated(e){e.has("open")&&null!==this.open&&null===e.get("open")&&G(this.querySelector(".wd-lightbox"),".wd-close")}render(){let e=(this.photos||[]).filter(e=>e.src);if(!e.length)return n.nothing;let t=null!==this.open?e[this.open]:null;return(0,n.html)`
            <div class="wd-gallery ps-strip" @wheel=${this.rail.wheel} @scroll=${this.rail.sync} @load=${this.rail.load}>
                ${e.map((e,t)=>(0,n.html)`<button class="wd-shot" @click=${()=>this.show(t)}>
                    <img src=${e.src} alt=${e.alt||e.caption||""} loading="lazy">
                    ${e.caption?(0,n.html)`<span>${e.caption}</span>`:n.nothing}
                </button>`)}
            </div>
            ${this.rail.render()}
            ${t?(0,n.html)`
                <div class="wd-lightbox" role="dialog" aria-modal="true" aria-label=${t.caption||"Photo"} @click=${e=>{e.target===e.currentTarget&&this.close()}}>
                    <img src=${t.src} alt=${t.alt||""}>
                    ${t.caption?(0,n.html)`<span>${t.caption}</span>`:n.nothing}
                    <button class="x-btn wd-close" aria-label="Close photo" @click=${()=>this.close()}></button>
                </div>
            `:n.nothing}
        `}}customElements.define("photo-strip",ej);let eR="null@blap64.com",eB=(e,t)=>(0,m.html)`
    <div class="ws-sec-h"><h2>${e}</h2><span>${t}</span></div>
`;var n=a("800sp"),u=a("baa6D"),c=a("5xHwJ"),ew=a("jzsv9"),eN={};eN=import.meta.resolve("6XhUm");var ez={};ez=import.meta.resolve("5Lviq");var eW={};eW=import.meta.resolve("2ZU66");var eU={};eU=import.meta.resolve("kNTIR");var eH={};eH=import.meta.resolve("lHOyf");var eF={};eF=import.meta.resolve("1x8qs");var eK={};eK=import.meta.resolve("2OOBL");var eV={};eV=import.meta.resolve("5mgVF");var eq={};eq=import.meta.resolve("9aLaE");var eG={};eG=import.meta.resolve("6N58u");var e_={};e_=import.meta.resolve("XoeNk");var eX={};eX=import.meta.resolve("cu8Am");var eJ={};eJ=import.meta.resolve("4w9uy");var eY={};eY=import.meta.resolve("aqyE5");var eZ={};eZ=import.meta.resolve("kepkF");var eQ={};eQ=import.meta.resolve("aX7Dl");var e0={};e0=import.meta.resolve("tVByS");var e2={};e2=import.meta.resolve("fwTiD");var e1={};e1=import.meta.resolve("aPT2H");let e5={"vftm-BEN05839":t(eN),"vftm-BEN05883":t(ez),"vftm-BEN05886":t(eW),"vftm-BEN05897":t(eU),"vftm-BEN05900":t(eH),"vftm-BEN05914":t(eF),"ic-05775":t(eK),"ic-05776":t(eV),"ic-05794":t(eq),"ic-05798":t(eG),"td101-07263":t(e_),"td101-07372":t(eX),"td101-07396":t(eJ),"td101-07440":t(eY),"td101-07481":t(eZ),"td101-08071":t(eQ),"td101-08083":t(e0),"ic-08122":t(e2),"ic-08124":t(e1)},e3=(e=[])=>e.map(e=>({...e,src:e.photo?e5[e.photo]:void 0})).filter(e=>e.src),e4=e=>(0,n.html)`
    <span class="ws-level" title="Level ${e} of 3">${"●".repeat(e)}<s>${"●".repeat(3-e)}</s></span>
`,e6=e=>(0,n.html)`<ul class="wd-list">${e.map(e=>(0,n.html)`<li>${e}</li>`)}</ul>`;class e8 extends n.LitElement{static properties={slug:{type:String},lightbox:{state:!0}};constructor(){super(),this.slug="",this.lightbox=null,this.onKey=this.onKey.bind(this),this.rail=new X(this,".wd-gallery")}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.returnFocus=document.activeElement,this.setOverlay(!0),window.addEventListener("keydown",this.onKey)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.closeTimer),window.removeEventListener("keydown",this.onKey),this.setOverlay(!1),this.returnFocus&&this.returnFocus.isConnected&&this.returnFocus.focus({preventScroll:!0})}firstUpdated(){let e=this.querySelector(".wd-panel");e&&e.focus({preventScroll:!0})}willUpdate(e){e.has("slug")&&void 0!==e.get("slug")&&(this.lightbox=null)}get workshop(){return c.workshops.find(e=>e.slug===this.slug)}setOverlay(e){let t=document.getElementById("breadcrumb-container");for(let i of(e&&(0,u.widthCheck)(window.innerWidth)&&t&&(t.style.display="none",this.hidBreadcrumb=!0),!e&&this.hidBreadcrumb&&t&&(t.style.display="block",this.hidBreadcrumb=!1),["links-container","contact-container"])){let t=document.getElementById(i);t&&(t.style.display=e?"none":"block")}let i=document.querySelector('meta[name="theme-color"]');i&&(i.content=e?"#000000":"#171717")}go(e){this.lightbox=null,window.appRouter.navigate(`/workshops/${e}`,{instant:!0,replace:!0})}close(){if(this.closing)return;this.closing=!0;let e=this.querySelector(".wd-backdrop");e&&e.classList.add("closing"),this.closeTimer=setTimeout(()=>{this.closing=!1,window.appRouter.navigate("/workshops",{instant:!0})},300)}onKey(e){if(this.closing||window.contactPopupOpen)return;if("Tab"===e.key)return void _(e,this.querySelector(null!==this.lightbox?".wd-lightbox":".wd-backdrop"));let t=this.workshop;if(t){if("Escape"===e.key)null!==this.lightbox?this.lightbox=null:this.close();else{if("ArrowLeft"!==e.key&&"ArrowRight"!==e.key)return;let i="ArrowLeft"===e.key?-1:1;if(null!==this.lightbox){let e=e3(t.images);this.lightbox=(this.lightbox+i+e.length)%e.length}else{let[e,o]=(0,ew.workshopNeighbors)(c.workshops,t.slug);this.go((i<0?e:o).slug)}}e.preventDefault()}}updated(e){if(e.has("slug")&&void 0!==e.get("slug")){let e=this.querySelector(".wd-backdrop");e&&(e.scrollTop=0),this.rail.reset()}}render(){let e,t=this.workshop;if(!t)return n.nothing;let i=c.topics.find(e=>e.id===t.topic),[o,s]=(0,ew.workshopNeighbors)(c.workshops,t.slug),a=encodeURIComponent(`Workshop enquiry: ${t.title}`),r=e3(t.images);return(0,n.html)`
            <div class="wd-backdrop" @click=${e=>{e.target===e.currentTarget&&this.close()}}>
                <article class="wd-panel hud-frame" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="wd-title">
                    <header class="wd-head">
                        <div class="wd-meta">
                            <span class="ws-topic"><i style="background:${e=i.color,`rgb(${e[0]}, ${e[1]}, ${e[2]})`}"></i>${i.label.toUpperCase()}</span>
                            ${e4(t.level)}
                        </div>
                        <h2 id="wd-title" class="wd-title">${t.title}</h2>
                        <p class="wd-lead">${t.oneLiner}</p>
                        <nav class="wd-nav">
                            <button class="wd-step" @click=${()=>this.go(o.slug)}><b>←</b><span>${o.title}</span></button>
                            <button class="wd-step wd-step-next" @click=${()=>this.go(s.slug)}><span>${s.title}</span><b>→</b></button>
                        </nav>
                        <button class="x-btn wd-close" aria-label="Close" @click=${()=>this.close()}></button>
                    </header>

                    ${r.length?(0,n.html)`
                        <div class="wd-gallery" @wheel=${this.rail.wheel} @scroll=${this.rail.sync} @load=${this.rail.load}>
                            ${r.map((e,t)=>(0,n.html)`<button class="wd-shot" @click=${()=>{this.lightbox=t}}>
                                <img src=${e.src} alt=${e.alt||e.caption||""} loading="lazy">
                                ${e.caption?(0,n.html)`<span>${e.caption}</span>`:n.nothing}
                            </button>`)}
                        </div>
                        ${this.rail.render()}
                    `:n.nothing}

                    <div class="wd-body">
                        <div class="wd-main">
                            ${(t.description||[]).map(e=>(0,n.html)`<p>${e}</p>`)}
                            ${t.credit?(0,n.html)`<p class="wd-credit">${t.credit}</p>`:n.nothing}
                            ${t.outcomes&&t.outcomes.length?(0,n.html)`
                                <h3>WHAT YOU'LL LEAVE WITH</h3>
                                ${e6(t.outcomes)}
                            `:n.nothing}
                            ${t.outline&&t.outline.length?(0,n.html)`
                                <h3>OUTLINE</h3>
                                <ol class="wd-outline">
                                    ${t.outline.map(e=>(0,n.html)`<li><b>${e.title}</b><span>${e.detail}</span></li>`)}
                                </ol>
                            `:n.nothing}
                        </div>
                        <aside class="wd-spec">
                            ${t.formats&&t.formats.length?(0,n.html)`
                                <h3>FORMATS</h3>
                                <dl class="wd-formats">
                                    ${t.formats.map(e=>(0,n.html)`<div><dt>${e.label}${e.length?(0,n.html)` <em>${e.length}</em>`:n.nothing}</dt>${e.note?(0,n.html)`<dd>${e.note}</dd>`:n.nothing}</div>`)}
                                </dl>
                            `:n.nothing}
                            <dl class="wd-facts">
                                <div><dt>LEVEL</dt><dd>${e4(t.level)}</dd></div>
                                <div><dt>GROUP</dt><dd>${t.groupSize} people</dd></div>
                                ${t.audience?(0,n.html)`<div><dt>FOR</dt><dd>${t.audience}</dd></div>`:n.nothing}
                                ${t.prerequisites?(0,n.html)`<div><dt>BEFORE YOU COME</dt><dd>${t.prerequisites}</dd></div>`:n.nothing}
                            </dl>
                            ${t.bring&&t.bring.length?(0,n.html)`<h3>PARTICIPANTS BRING</h3>${e6(t.bring)}`:n.nothing}
                            ${t.hostProvides&&t.hostProvides.length?(0,n.html)`<h3>HOST PROVIDES</h3>${e6(t.hostProvides)}`:n.nothing}
                            ${t.pastSessions&&t.pastSessions.length?(0,n.html)`<h3>PAST SESSIONS</h3>${e6(t.pastSessions.map(ew.pastLine))}`:n.nothing}
                        </aside>
                    </div>

                    <footer class="wd-cta">
                        <a class="ws-btn" href="mailto:${"null@blap64.com"}?subject=${a}">INQUIRE ABOUT THIS WORKSHOP</a>
                        <a class="ws-btn wd-ghost" href="https://zcal.co/blap64" target="_blank" rel="noopener">BOOK A CALL ↗</a>
                    </footer>
                </article>

                ${null!==this.lightbox&&r[this.lightbox]?(0,n.html)`
                    <div class="wd-lightbox" @click=${e=>{e.target===e.currentTarget&&(this.lightbox=null)}}>
                        <img src=${r[this.lightbox].src} alt=${r[this.lightbox].alt||""}>
                        ${r[this.lightbox].caption?(0,n.html)`<span>${r[this.lightbox].caption}</span>`:n.nothing}
                        <button class="x-btn wd-close" aria-label="Close photo" @click=${()=>{this.lightbox=null}}></button>
                    </div>
                `:n.nothing}
            </div>
        `}}customElements.define("workshop-detail",e8);let e7=e=>()=>window.appRouter.navigate(e,{instant:!0});var e9=e=>{let t=!!(e&&e.speaking),i=t?(()=>{let e=c.talks.history.map(e=>parseInt(e.year,10)).filter(Number.isFinite),t=e.length?` SINCE ${Math.min(...e)}`:"";return{intro:(0,m.html)`
            <p class="ws-lead">I speak about building with technologies at their breaking points: how machines perceive us and how we perceive them, how the work itself gets made, and running your own small infrastructure instead of renting big tech's.</p>
        `,aside:(0,m.html)`
            <section class="ws-sec ws-side-sec">
                <div class="ws-hire ws-invite">
                    <div>
                        <h3>INVITE ME TO SPEAK</h3>
                        <p>Festivals, conferences, schools and galleries. Send the date, audience and format, and I'll reply within 48 hours.</p>
                    </div>
                    <div class="ws-acts">
                        <a class="ws-btn" href="mailto:${eR}?subject=${encodeURIComponent("Speaking invitation")}">INVITE ME TO SPEAK</a>
                        <a class="ws-mail" href="mailto:${eR}?subject=${encodeURIComponent("Speaking invitation")}">${eR}</a>
                    </div>
                </div>
            </section>

            <section class="ws-sec">
                ${eB("FORMATS","IN PERSON · ONLINE")}
                <div class="ws-formats">${c.talks.formats.map(e=>(0,m.html)`<span>${e.toUpperCase()}</span>`)}</div>
            </section>
        `,main:(0,m.html)`
            <section class="ws-sec">
                ${eB("TALKS I GIVE",`${c.talks.topics.length} TOPICS`)}
                <ol class="ws-topics">
                    ${c.talks.topics.map((e,t)=>(0,m.html)`
                        <li><span class="ws-no">T.${String(t+1).padStart(2,"0")}</span><div><div class="ws-name">${e.title}</div><p>${e.blurb}</p></div></li>
                    `)}
                </ol>
            </section>

            ${c.talks.photos&&c.talks.photos.length?(0,m.html)`
                <section class="ws-sec">
                    ${eB("IN THE ROOM",`${c.talks.photos.length} PHOTOS`)}
                    <photo-strip .photos=${c.talks.photos.map(e=>({...e,src:eD[e.photo]}))}></photo-strip>
                </section>
            `:m.nothing}

            ${c.talks.history.length?(0,m.html)`
                <section class="ws-sec">
                    ${eB("PAST TALKS & PANELS",`${c.talks.history.length}${t}`)}
                    <dl class="ws-hist">
                        ${c.talks.history.map(e=>(0,m.html)`<dt>${e.year}</dt><dd><b>${e.title}</b> <span>· ${e.role} · ${e.place}</span></dd>`)}
                    </dl>
                </section>
            `:m.nothing}
        `}})():(()=>{let e=(0,ew.upcomingSessions)(c.sessions,(0,ew.todayISO)()),t=["tube","patreon","discord"].map(e=>ex(e)).filter(Boolean);return{intro:(0,m.html)`
        <p class="ws-lead">I teach artists, technologists and the curious to build realtime systems with TouchDesigner, sensors, computer vision, networks and AI. Sessions are hands-on and playful, because moving your body through a system is the fastest way to understand it.</p>
        `,aside:(0,m.html)`
        <section class="ws-sec ws-side-sec">
            <div class="ws-hire">
                <div>
                    <h3>NEED SOMETHING ELSE?</h3>
                    <p>Custom curricula, intensives for schools and studios, and 1:1 mentorship. Toronto-based, happy to travel or teach online.</p>
                </div>
                <div class="ws-acts">
                    <a class="ws-btn" href="https://zcal.co/blap64" target="_blank" rel="noopener">BOOK A CALL ↗</a>
                    <a class="ws-mail" href="mailto:${ey}?subject=${encodeURIComponent("Workshop enquiry")}">${ey}</a>
                </div>
            </div>
        </section>

        <section class="ws-sec">
            ${e$("LEARN ON YOUR OWN","FREE & MEMBER RESOURCES")}
            <div class="ws-res">
                ${t.map(e=>(0,m.html)`<a href=${e.url} target="_blank" rel="noopener">${e.title}<span>${e.description}</span></a>`)}
            </div>
        </section>
        `,main:(0,m.html)`
        <section class="ws-sec">
            ${e$("NEXT SESSIONS","SELF-HOSTED · OPEN TO ANYONE")}
            ${e.length?e.map(eI):(0,m.html)`<p class="ws-empty">No public sessions scheduled right now. <a href="https://blap64.com/newsletter/">Join the newsletter</a> to hear about the next one.</p>`}
        </section>

        <section class="ws-sec ws-catalogue">
            ${e$("BRING A WORKSHOP TO YOUR SPACE",`${c.workshops.length} WORKSHOPS \xb7 CUSTOM ON REQUEST`)}
            <div class="ws-formats"><span>WORKSHOPS 2–4 H</span><span>MULTI-SESSION COURSES</span><span>1:1 MENTORSHIP</span></div>
            <div class="ws-chips">
                <button class="ws-chip on" data-topic="all" @click=${eA}>ALL</button>
                ${(0,ew.topicsInUse)(c.topics,c.workshops).map(e=>(0,m.html)`
                    <button class="ws-chip" data-topic=${e.id} @click=${eA}><i style="background:${ek(e.color)}"></i>${e.label.toUpperCase()}</button>
                `)}
            </div>
            <div class="ws-grid">${c.workshops.map(eC)}</div>
        </section>

        <section class="ws-sec">
            ${e$("WHERE I'VE TAUGHT","SINCE 2014")}
            <div class="ws-where">
                <div><b>Toronto</b>INTERACCESS · OCAD U · NEW STADIUM</div>
                <div><b>Hsinchu</b>TAIWAN</div>
                <div><b>Online</b>WORLDWIDE</div>
            </div>
            <dl class="ws-hist">
                ${c.history.map(e=>(0,m.html)`<dt>${e.year}</dt><dd><b>${e.title}</b> <span>· ${e.org} · ${e.place}</span></dd>`)}
            </dl>
        </section>
        `}})();return ef(t,(0,m.html)`
        <div class="ws-page ${t?"speaking":""}">
            <div class="ws-inner">
                <div class="ws-side">
                    <div class="ws-intro">
                        <h1 class="ws-title">${t?"SPEAKING":"WORKSHOPS"}</h1>
                        <div class="cv-toggle ws-toggle">
                            <button class="cv-toggle-button ${t?"":"active"}" @click=${e7("/workshops")}>WORKSHOPS</button>
                            <button class="cv-toggle-button ${t?"active":""}" @click=${e7("/workshops/speaking")}>SPEAKING</button>
                        </div>
                        ${i.intro}
                    </div>
                    <div class="ws-aside">${i.aside}</div>
                </div>
                <div class="ws-main">${i.main}</div>
            </div>
            ${!t&&e&&e.workshop?(0,m.html)`<workshop-detail .slug=${e.workshop}></workshop-detail>`:""}
        </div>
    `)},n=(a("800sp"),a("800sp")),u=a("baa6D"),te=a("3Synm"),tt={};tt=import.meta.resolve("qscz9");var ti={};ti=import.meta.resolve("1LLaY");var to={};to=import.meta.resolve("2XGnM");var ts={};ts=import.meta.resolve("i3bF3");var ta={};ta=import.meta.resolve("1V8Wc");var tr={};tr=import.meta.resolve("7WTk1");var tn={};tn=import.meta.resolve("20Pfl");var tl={};tl=import.meta.resolve("4YbRJ");var tc={};tc=import.meta.resolve("6OptT");var td={};td=import.meta.resolve("jyXRl");var th={};th=import.meta.resolve("8vxyS");var tp={};tp=import.meta.resolve("9EnPj");var tu={};tu=import.meta.resolve("10hXY");var tm={};tm=import.meta.resolve("blINC");var tg={};tg=import.meta.resolve("flPQA");var tv={};tv=import.meta.resolve("dFP3b");var tf={};tf=import.meta.resolve("5YrcA");var tw={};tw=import.meta.resolve("fIruB");var tb={};tb=import.meta.resolve("lpz14");var ty={};ty=import.meta.resolve("iwWUQ");var tk={};tk=import.meta.resolve("ht1c5");var tx={};tx=import.meta.resolve("lBVn2");var tT={};tT=import.meta.resolve("3YjxM");var t$={};t$=import.meta.resolve("fvwWO");var tS={};tS=import.meta.resolve("8yXqR");var tA={};tA=import.meta.resolve("5zqaK");var tI={};tI=import.meta.resolve("ihIyQ");var tC={};tC=import.meta.resolve("5IG6h");var tP={};tP=import.meta.resolve("d7IVe");var tM={};tM=import.meta.resolve("luaBD");var tL={};tL=import.meta.resolve("akWZI");var tE={};tE=import.meta.resolve("jEz23");var tO={};tO=import.meta.resolve("d5xWe");var tD={};tD=import.meta.resolve("94vdx");var tj={};tj=import.meta.resolve("20Sxz");var tR={};tR=import.meta.resolve("jeMlr");var tB={};tB=import.meta.resolve("87c72");var tN={};tN=import.meta.resolve("d5sWV");var tz={};tz=import.meta.resolve("d7oBb");var tW={};tW=import.meta.resolve("4G4PW");var tU={};tU=import.meta.resolve("3Bwki");var tH={};tH=import.meta.resolve("eUhv9");var tF={};tF=import.meta.resolve("eeTDY");var tK={};tK=import.meta.resolve("5gvN7");let tV={ascii3d:{preview:t(ti),poster:t(tt)},blobanalyzer:{preview:t(ts),poster:t(to)},brain0:{preview:t(tr),poster:t(ta)},brain1:{preview:t(tl),poster:t(tn)},"chromaflow-1":{preview:t(td),poster:t(tc)},"chromaflow-2":{poster:t(th),image:t(tp)},"chromaflow-3":{poster:t(tu),image:t(tm)},"chromaflow-4":{preview:t(tv),poster:t(tg)},"chromaflow-5":{poster:t(tf),image:t(tw)},"chromaflow-6":{preview:t(ty),poster:t(tb)},"chromaflow-7":{poster:t(tk),image:t(tx)},dbopenstudio:{preview:t(t$),poster:t(tT)},deadcicada:{preview:t(tA),poster:t(tS)},multixy0:{preview:t(tC),poster:t(tI)},multixysplice:{preview:t(tM),poster:t(tP)},nightcall:{preview:t(tE),poster:t(tL)},"olivia-god-parasite-1":{preview:t(tD),poster:t(tO)},"olivia-god-parasite-2":{poster:t(tj),image:t(tR)},swans:{preview:t(tN),poster:t(tB)},td101poster:{preview:t(tW),poster:t(tz)},"thief-dreams-of-gold":{preview:t(tH),poster:t(tU)},"uesc-marathon":{preview:t(tK),poster:t(tF)}};function tq(e,t){let i=Array.from({length:t},()=>[]);return e.forEach((e,o)=>i[o%t].push(e)),i}function tG(e,t){if(t<=0)return 0;let i=(e%t+t)%t;return 0===i?0:i-t}function t_(e){return Array.isArray(e.items)?e.items.map(e=>e.video?{kind:"video",key:e.video,poster:e.video,full:e.full||""}:{kind:"image",key:e.image,poster:e.image,full:""}):[{kind:"video",key:e.preview,poster:e.poster,full:e.full||""}]}let tX=[16,-24,12,-20],tJ={portrait:9/16,landscape:16/9,square:1},tY=e=>(tV[e.key]||{}).preview,tZ=e=>(tV[e.poster]||{}).poster,tQ=e=>t_(e)[0];class t0 extends n.LitElement{static properties={viewer:{state:!0},size:{state:!0},shot:{state:!0},muted:{state:!0}};constructor(){super(),this.viewer=null,this.shot=null,this.muted=!1,this.size={w:window.innerWidth,h:window.innerHeight},this.rowState=[],this.layoutKey="",this.raf=0,this.lastTime=0,this.reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.onResize=()=>{this.size={w:window.innerWidth,h:window.innerHeight}},this.onVisibility=()=>{document.hidden&&this.pauseAll()},this.tick=this.tick.bind(this),this.onKey=this.onKey.bind(this),this.fullTimer=0,this.wheelListener={handleEvent:e=>this.onWheel(e),passive:!1},this.dialHover=!1,this.dialDrag=null,this.fullEl=document.createElement("video"),this.fullEl.className="rv-video rv-full",this.fullEl.playsInline=!0,this.fullEl.loop=!0,this.fullEl.preload="auto",this.fullEl.disablePictureInPicture=!0,this.fullEl.addEventListener("playing",()=>this.swapFull()),this.fullEl.addEventListener("timeupdate",e=>{this.fullEl.classList.contains("on")&&this.progress(e)})}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),document.documentElement.classList.add("page-locked"),window.addEventListener("resize",this.onResize),document.addEventListener("visibilitychange",this.onVisibility),this.reduced||(this.raf=requestAnimationFrame(this.tick)),this.playTimer=setInterval(()=>this.updatePlayback(),250)}disconnectedCallback(){super.disconnectedCallback(),document.documentElement.classList.remove("page-locked"),window.removeEventListener("resize",this.onResize),document.removeEventListener("visibilitychange",this.onVisibility),cancelAnimationFrame(this.raf),clearInterval(this.playTimer),this.closeViewer(!0),this.querySelectorAll("video").forEach(e=>{e.pause(),e.removeAttribute("src"),e.load()}),this.fullEl.removeAttribute("src"),this.fullEl.load(),delete this.fullEl.dataset.src}get mobile(){return(0,u.widthCheck)(this.size.w)}get filtered(){return te.clips}layout(){let{w:e,h:t}=this.size,i=this.mobile,o=i?8:12,s=t-2*(i?96:104),a=this.filtered,r=i?110:120,n=function(e,t,i,o=4){for(let s=o;s>1;s--)if(s*t+(s-1)*i<=e)return s;return 1}(s,r,o),l=function(e,t,i,o,s=4){let a=e.length?Math.max(...e):0;for(let r=Math.max(1,s);r>=1;r--){let s=i(r),n=Math.min(...tq(e,r).map(e=>e.reduce((e,t)=>e+t*s+o,0)));if(e.length&&n>=t+a*s+o)return{rows:r,rowH:s,loop:!0}}return{rows:1,rowH:i(1),loop:!1}}(a.map(e=>tJ[e.aspect]),e,e=>Math.max(r,Math.min(i?180:260,(s-o*(e-1))/e)),o,n);return{gap:o,...l}}render(){let e=this.filtered,{gap:t,rows:i,rowH:o,loop:s}=this.layout();this.loop=s&&!this.reduced;let a=tq(e,i);return this.pendingKey=`${i}|${Math.round(o)}|${this.size.w}|${this.loop}`,(0,n.html)`
            <div class="reel ${this.reduced?"reel-still":""} ${!this.loop&&!this.reduced?"reel-static":""}" @wheel=${this.wheelListener}>
                <header class="hud-head reel-head"><h1 class="hud-title">TOUCHDESIGNER REEL</h1></header>
                <div class="reel-rows" style="--row-h:${o}px; --gap:${t}px; --head-h:${this.mobile?96:104}px">
                    ${a.map((e,i)=>(0,n.html)`
                        <div class="reel-row" data-row=${i}
                            @pointerdown=${e=>this.onDown(e,i)}
                            @pointermove=${e=>this.onMove(e,i)}
                            @pointerup=${e=>this.onUp(e,i)}
                            @pointercancel=${e=>this.onUp(e,i,!0)}
                            @pointerenter=${e=>this.onHover(e,i,!0)}
                            @pointerleave=${e=>this.onHover(e,i,!1)}
                            @scroll=${()=>this.drawDial()}>
                            <div class="reel-track">
                                ${Array.from({length:(e=>{if(!this.loop)return 1;let i=e.reduce((e,i)=>e+o*tJ[i.aspect]+t,0);return i>0?Math.max(2,Math.ceil(this.size.w/i)+1):1})(e)},(t,i)=>e.map(e=>this.tile(e,o,i)))}
                            </div>
                        </div>
                    `)}
                </div>
                ${!this.mobile&&(this.loop||this.reduced)?(0,n.html)`
                    <canvas class="reel-dial" aria-hidden="true" style="top:calc(50% + ${Math.round((i*o+(i-1)*t)/2)+22}px)"
                        @pointerdown=${e=>this.dialDown(e)}
                        @pointermove=${e=>this.dialMove(e)}
                        @pointerup=${e=>this.dialUp(e)}
                        @pointercancel=${e=>this.dialUp(e)}
                        @pointerenter=${e=>{"mouse"===e.pointerType&&(this.dialHover=!0,this.drawDial())}}
                        @pointerleave=${()=>{this.dialHover=!1,this.drawDial()}}></canvas>
                `:n.nothing}
                ${this.renderOverlay()}
            </div>
        `}tile(e,t,i){let o=tQ(e),s=t_(e).length;return(0,n.html)`
            <div class="reel-tile" data-slug=${e.slug} data-copy=${i} style="width:${Math.round(t*tJ[e.aspect])}px">
                ${"image"===o.kind?(0,n.html)`<img src=${tZ(o)} alt=${e.title} loading="lazy" decoding="async" draggable="false">`:(0,n.html)`<video .muted=${!0} playsinline loop preload="none" disablepictureinpicture
                        poster=${tZ(o)} src=${tY(o)}></video>`}
                ${s>1?(0,n.html)`<span class="reel-count">1/${s}</span>`:n.nothing}
                <span class="reel-tile-info"><b>${e.title}</b>${e.date}</span>
            </div>
        `}renderOverlay(){if(!this.viewer)return n.nothing;let{list:e,index:t}=this.viewer,i=e[t];return this.mobile?this.renderFeed(i,e,t):this.renderViewer(i,e,t)}renderFeed(e,t,i){return(0,n.html)`
            <div class="reel-feed" role="dialog" aria-label=${e.title}
                @pointerdown=${e=>this.feedDown(e)}
                @pointermove=${e=>this.feedMove(e)}
                @pointerup=${e=>this.feedUp(e)}
                @pointercancel=${e=>this.feedUp(e,!0)}>
                <div class="rf-slide">
                    ${ef(`${e.slug}:${this.shotOf(e)}`,this.renderStage(e))}
                    <div class="rf-info" @click=${e=>e.currentTarget.classList.toggle("open")}>
                        <span class="rv-count">${i+1} / ${t.length} · ${e.date}</span>
                        <h2>${e.title}</h2>
                        ${e.description?(0,n.html)`<p>${e.description}</p>`:n.nothing}
                    </div>
                </div>
                <button class="x-btn rf-close" aria-label="Close" @pointerdown=${e=>e.stopPropagation()} @click=${()=>this.closeViewer()}></button>
            </div>
        `}feedDown(e){if(0!==e.button)return;this.feedDrag={x:e.clientX,y:e.clientY,last:e.clientY,lastT:performance.now(),v:0,id:e.pointerId,axis:null};let t=this.querySelector(".rf-slide");t&&(t.style.transition="none");try{e.currentTarget.setPointerCapture(e.pointerId)}catch(e){}}feedMove(e){let t=this.feedDrag;if(!t||t.id!==e.pointerId)return;let i=e.clientX-t.x,o=e.clientY-t.y;if(!t.axis&&Math.max(Math.abs(i),Math.abs(o))>10){let e=this.viewer&&this.viewer.list[this.viewer.index];t.axis=Math.abs(i)>Math.abs(o)&&e&&t_(e).length>1?"x":"y"}if("x"===t.axis){let e=this.querySelector(".reel-feed .rv-frame");e&&(e.style.transform=`translate3d(${i}px, 0, 0)`);return}let s=performance.now();t.v=(e.clientY-t.last)/Math.max(1,s-t.lastT),t.last=e.clientY,t.lastT=s;let a=this.querySelector(".rf-slide");a&&(a.style.transform=`translate3d(0, ${e.clientY-t.y}px, 0)`)}feedUp(e,t=!1){let i=this.feedDrag;if(!i||i.id!==e.pointerId)return;if(this.feedDrag=null,"x"===i.axis){let o=this.querySelector(".reel-feed .rv-frame");o&&(o.style.transform="");let s=e.clientX-i.x,a=this.viewer&&this.viewer.list[this.viewer.index];!t&&a&&Math.abs(s)>50&&this.moveShot(a,s<0?1:-1);return}let o=e.clientY-i.y,s=this.querySelector(".rf-slide");if(!s)return;let a=!t&&(Math.abs(o)>80||Math.abs(i.v)>.5);if(s.style.transition="transform 0.25s ease",!a){s.style.transform="translate3d(0, 0, 0)";return}let r=o<0?1:-1;s.style.transform=`translate3d(0, ${r>0?"-100%":"100%"}, 0)`,setTimeout(()=>{this.viewer&&(this.step(r),s.style.transition="none",s.style.transform="translate3d(0, 0, 0)")},250)}renderViewer(e,t,i){let o=Array.from({length:Math.min(5,t.length-1)},(e,o)=>{var s;return((i+(o+1))%(s=t.length)+s)%s});return(0,n.html)`
            <div class="reel-viewer" role="dialog" aria-label=${e.title} @click=${e=>{e.target===e.currentTarget&&this.closeViewer()}}>
                <aside class="rv-info">
                    <span class="rv-count">${i+1} / ${t.length}</span>
                    <h2>${e.title}</h2>
                    <span class="rv-date">${e.date}</span>
                    ${e.description?(0,n.html)`<p>${e.description}</p>`:n.nothing}
                    ${e.tools?(0,n.html)`<span class="rv-tools">${e.tools}</span>`:n.nothing}
                    <div class="rv-links">
                        ${e.instagram?(0,n.html)`<a href=${e.instagram} target="_blank" rel="noopener">INSTAGRAM ↗</a>`:n.nothing}
                        ${e.work?(0,n.html)`<a href="#/interactive/works/${e.work}">PROJECT →</a>`:n.nothing}
                    </div>
                </aside>
                ${ef(`${e.slug}:${this.shotOf(e)}`,this.renderStage(e))}
                <aside class="rv-queue">
                    <span class="rv-count">UP NEXT</span>
                    ${o.map(e=>(0,n.html)`
                        <button class="rv-next" @click=${()=>this.jump(e)}>
                            <img src=${tZ(tQ(t[e]))} alt="">
                            <span><b>${t[e].title}</b>${t[e].date}</span>
                        </button>
                    `)}
                </aside>
                <button class="x-btn rv-close" aria-label="Close" @click=${()=>this.closeViewer()}></button>
            </div>
        `}renderStage(e){let t=t_(e),i=Math.min(this.shotOf(e),t.length-1),o=t[i];return(0,n.html)`
            <div class="rv-stage">
                <div class="rv-frame hud-corners accent" style="aspect-ratio:${tJ[e.aspect]}">
                    ${"image"===o.kind?this.renderImage(o,e):this.renderVideo(o)}
                </div>
                <div class="rv-controls">
                    ${t.length>1?(0,n.html)`
                        <button class="wc-arrow rv-shot" aria-label="Previous" @pointerdown=${e=>e.stopPropagation()} @click=${t=>{t.stopPropagation(),this.moveShot(e,-1)}}>◀</button>
                        <div class="rv-dots" aria-label="${i+1} of ${t.length}">${t.map((e,t)=>(0,n.html)`<i class=${t===i?"on":""}></i>`)}</div>
                        <button class="wc-arrow rv-shot" aria-label="Next" @pointerdown=${e=>e.stopPropagation()} @click=${t=>{t.stopPropagation(),this.moveShot(e,1)}}>▶</button>
                    `:n.nothing}
                    ${"video"===o.kind?(0,n.html)`
                        <button class="rv-mute ${this.muted?"":"on"}" aria-pressed=${String(!this.muted)} @pointerdown=${e=>e.stopPropagation()} @click=${e=>this.toggleSound(e)}>SOUND ${this.muted?"OFF":"ON"}</button>
                    `:n.nothing}
                </div>
            </div>
        `}renderImage(e,t){return(0,n.html)`<img class="rv-video rv-image" src=${(tV[e.key]||{}).image} alt=${t.title} draggable="false">`}renderVideo(e){var t,i;let o=(t=te.mediaBase,i=e.full,t&&i?t.replace(/\/+$/,"")+"/"+i.replace(/^\/+/,""):null);return(0,n.html)`
            <video class="rv-video rv-preview" .muted=${!0} playsinline loop autoplay poster=${tZ(e)} src=${tY(e)}
                data-full=${o||""} @timeupdate=${e=>this.progress(e)}></video>
            <span class="rv-loading" hidden>LOADING FULL CLIP</span>
            <div class="rv-progress"><i></i></div>
        `}progress(e){let t=e.currentTarget,i=t.closest(".rv-frame").querySelector(".rv-progress i");i&&t.duration&&(i.style.width=`${t.currentTime/t.duration*100}%`)}startStage(){let e=this.querySelector(".rv-frame");if(!e)return;e!==this.stageFrame&&(clearTimeout(this.fullTimer),this.stageFrame=e);let t=e.querySelector(".rv-preview");t&&t.paused&&!e.dataset.swapped&&t.play().catch(()=>{});let i=t&&t.dataset.full,o=this.fullEl;if(!i)return void this.detachFull();o.parentNode!==e&&(o.pause(),o.classList.remove("on"),e.insertBefore(o,e.querySelector(".rv-loading")),o.dataset.src!==i?(o.dataset.src=i,o.src=i):o.currentTime=0,o.muted=this.muted,this.playFull(),this.fullTimer=setTimeout(()=>{let t=e.querySelector(".rv-loading");t&&!e.dataset.swapped&&(t.hidden=!1)},3e3))}detachFull(){let e=this.fullEl;e.pause(),e.classList.remove("on"),e.parentNode&&e.remove()}playFull(){let e=this.fullEl;e.play().catch(t=>{t&&"NotAllowedError"===t.name&&!e.muted&&(e.muted=!0,this.muted=!0,e.play().catch(()=>{}))})}swapFull(){let e=this.fullEl,t=e.parentNode;if(!t||!t.classList||!t.classList.contains("rv-frame")||t.dataset.swapped)return;t.dataset.swapped="1",clearTimeout(this.fullTimer);let i=t.querySelector(".rv-preview");i&&(i.pause(),i.hidden=!0),e.classList.add("on");let o=t.querySelector(".rv-loading");o&&(o.hidden=!0)}toggleSound(e){e.stopPropagation(),this.muted=!this.muted;let t=this.fullEl;t.parentNode&&(t.muted=this.muted,t.play().catch(()=>{}))}shotOf(e){return this.shot&&this.shot.slug===e.slug?this.shot.i:0}moveShot(e,t){let i=t_(e).length;!(i<2)&&(clearTimeout(this.fullTimer),this.querySelectorAll(".rv-frame video").forEach(e=>e.pause()),this.shot={slug:e.slug,i:((this.shotOf(e)+t)%i+i)%i})}jump(e){this.viewer&&!this.closing&&(this.viewer={list:this.viewer.list,index:e})}onKey(e){if(this.viewer){if("Escape"===e.key)this.closeViewer();else if("ArrowRight"===e.key||"ArrowDown"===e.key)this.step(1);else{if("ArrowLeft"!==e.key&&"ArrowUp"!==e.key)return;this.step(-1)}e.preventDefault()}}setOverlay(e){document.body.style.overscrollBehavior=e?"none":"";let t=document.getElementById("breadcrumb-container");for(let i of(e&&this.mobile&&t&&(t.style.display="none",this.hidBreadcrumb=!0),!e&&this.hidBreadcrumb&&t&&(t.style.display="block",this.hidBreadcrumb=!1),["links-container","contact-container"])){let t=document.getElementById(i);t&&(t.style.display=e?"none":"block")}let i=document.querySelector('meta[name="theme-color"]');i&&(i.content=e?"#000000":"#171717")}updated(){this.viewer&&this.startStage();let e=[...this.querySelectorAll(".reel-track")];(this.pendingKey!==this.layoutKey||this.rowState.length!==e.length)&&(this.layoutKey=this.pendingKey,this.rowState=e.map((e,t)=>{let i=new Set([...e.children].map(e=>e.dataset.copy)).size||1;return{track:e,span:e.scrollWidth/i,offset:0,speed:this.loop?tX[t%tX.length]:0,ease:1,hover:!1,drag:null,vel:0}}),this.rowState.forEach(e=>this.apply(e)),this.updatePlayback()),this.drawDial()}dirOf(e){return(this.rowState.length-1-this.rowState.indexOf(e))%2==0?1:-1}onWheel(e){if(this.viewer)return;let t=1===e.deltaMode?16:2===e.deltaMode?window.innerWidth:1,i=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*t;if(!i)return;let o=e.target.closest(".reel-row");if(this.reduced){let t=[...this.querySelectorAll(".reel-row")];(o?[o]:t).forEach(e=>{e.scrollLeft+=o?i:i*((t.length-1-t.indexOf(e))%2==0?1:-1)}),e.preventDefault();return}if(this.loop)for(let t of(e.preventDefault(),o?[this.rowState[Number(o.dataset.row)]]:this.rowState)){if(!t)continue;let e=o?1:this.dirOf(t);t.vel=Math.max(-60,Math.min(60,t.vel-i*e*.08))}}dialPhase(){if(this.reduced){let e=this.querySelectorAll(".reel-row"),t=e[e.length-1];return t?-t.scrollLeft/30:0}let e=this.rowState[this.rowState.length-1];return e?e.offset/30:0}drawDial(){let e=this.querySelector(".reel-dial");if(!e)return;let t=window.devicePixelRatio||1,i=e.clientWidth,o=e.clientHeight;if(!i||!o)return;(e.width!==Math.round(i*t)||e.height!==Math.round(o*t))&&(e.width=Math.round(i*t),e.height=Math.round(o*t));let s=e.getContext("2d");s.setTransform(t,0,0,t,0,0),s.clearRect(0,0,i,o);let a=this.dialHover||this.dialDrag?1.6:1;for(let e of function(e,t){let i=(e%1+1)%1;return Array.from({length:36},(e,t)=>{let o=(t+.5+i)/36*2-1,s=o>1?o-2:o;return{x:(s+2*s*s*s)/3,a:Math.pow(1-Math.abs(s),1.5)}})}(this.dialPhase(),36)){let t=Math.round(i/2+e.x*(i/2-1))+.5,r=o*(.45+.55*e.a);s.strokeStyle=`rgba(230, 230, 230, ${Math.min(1,.7*e.a*a)})`,s.lineWidth=1,s.beginPath(),s.moveTo(t,(o-r)/2),s.lineTo(t,(o+r)/2),s.stroke()}}dialGain(){let e=this.querySelector(".reel-dial");return 3240/(e?e.clientWidth:400)}dialDown(e){if(0===e.button){this.dialDrag={x:e.clientX,last:e.clientX,lastT:performance.now(),id:e.pointerId,starts:this.rowState.map(e=>e.offset),scroll:[...this.querySelectorAll(".reel-row")].map(e=>e.scrollLeft)},this.rowState.forEach(e=>{e.vel=0});try{e.currentTarget.setPointerCapture(e.pointerId)}catch(e){}e.currentTarget.classList.add("dragging"),this.drawDial()}}dialMove(e){let t=this.dialDrag;if(!t||t.id!==e.pointerId)return;let i=(e.clientX-t.x)*this.dialGain();if(this.reduced){let e=[...this.querySelectorAll(".reel-row")];e.forEach((o,s)=>{o.scrollLeft=t.scroll[s]-i*((e.length-1-s)%2==0?1:-1)});return}let o=performance.now(),s=(e.clientX-t.last)*this.dialGain()/Math.max(1,o-t.lastT)*(1e3/60);t.last=e.clientX,t.lastT=o,this.rowState.forEach((e,o)=>{e.offset=tG(t.starts[o]+i*this.dirOf(e),e.span),e.vel=s*this.dirOf(e),this.apply(e)}),this.drawDial()}dialUp(e){let t=this.dialDrag;t&&t.id===e.pointerId&&(this.dialDrag=null,e.currentTarget.classList.remove("dragging"),this.rowState.forEach(e=>{e.vel=Math.max(-60,Math.min(60,e.vel))}),this.drawDial())}apply(e){e.track.style.transform=this.loop?`translate3d(${e.offset}px, 0, 0)`:""}tick(e){let t=this.lastTime?Math.min(.1,(e-this.lastTime)/1e3):0;if(this.lastTime=e,!document.hidden&&!this.viewer&&this.loop){for(let e of this.rowState){let i=e.hover||e.drag||this.dialHover||this.dialDrag?0:1;e.ease+=(i-e.ease)*Math.min(1,7*t),e.drag||this.dialDrag||(e.offset=tG(e.offset+e.speed*t*e.ease+e.vel,e.span),e.vel*=.92,.01>Math.abs(e.vel)&&(e.vel=0)),this.apply(e)}this.drawDial()}this.raf=requestAnimationFrame(this.tick)}onHover(e,t,i){"mouse"===e.pointerType&&this.rowState[t]&&(this.rowState[t].hover=i)}onDown(e,t){let i=this.rowState[t];if(!i||0!==e.button)return;let o=e.target.closest(".reel-tile");if(i.drag={x:e.clientX,y:e.clientY,start:i.offset,last:e.clientX,lastT:performance.now(),moved:0,slug:o&&o.dataset.slug,id:e.pointerId},i.vel=0,this.loop)try{e.currentTarget.setPointerCapture(e.pointerId)}catch(e){}}onMove(e,t){let i=this.rowState[t];if(!i||!i.drag||i.drag.id!==e.pointerId)return;let o=e.clientX-i.drag.x;if(i.drag.moved=Math.max(i.drag.moved,Math.abs(o),Math.abs(e.clientY-i.drag.y)),!this.loop)return;let s=performance.now();i.vel=(e.clientX-i.drag.last)/Math.max(1,s-i.drag.lastT)*(1e3/60),i.drag.last=e.clientX,i.drag.lastT=s,i.offset=tG(i.drag.start+o,i.span),this.apply(i)}onUp(e,t,i=!1){let o=this.rowState[t];if(!o||!o.drag)return;let{moved:s,slug:a}=o.drag;if(o.drag=null,"mouse"!==e.pointerType&&(o.hover=!1),!i&&s<6&&a){o.vel=0;let e=this.filtered,t=e.findIndex(e=>e.slug===a);t>=0&&this.openViewer(e,t)}}updatePlayback(){if(document.hidden||this.viewer)return;let e=[...this.querySelectorAll(".reel-tile")],t=window.innerWidth,i=new Set(function(e,t,i){let o=(t.left+t.right)/2;return e.filter(e=>e.right>t.left&&e.left<t.right).filter(e=>void 0===t.top||void 0===e.top||e.bottom>t.top&&e.top<t.bottom).map(e=>({id:e.id,d:Math.abs((e.left+e.right)/2-o)})).sort((e,t)=>e.d-t.d).slice(0,i).map(e=>e.id)}(e.map((e,t)=>{let i=e.getBoundingClientRect();return{id:t,left:i.left,right:i.right,top:i.top,bottom:i.bottom}}),{left:0,right:t,top:0,bottom:window.innerHeight},this.mobile?4:10));e.forEach((e,t)=>{let o=e.querySelector("video");o&&(i.has(t)?o.paused&&(o.preload="auto",o.play().catch(()=>{})):o.paused||o.pause())})}pauseAll(){this.querySelectorAll(".reel-tile video").forEach(e=>e.pause())}openViewer(e,t){this.pauseAll(),this.shot=null,this.viewer||(this.setOverlay(!0),window.addEventListener("keydown",this.onKey)),this.viewer={list:e,index:t}}closeViewer(e=!1){if(!this.viewer||this.closing&&!e)return;clearTimeout(this.fullTimer),this.querySelectorAll(".reel-viewer video, .reel-feed video").forEach(e=>e.pause()),this.detachFull(),window.removeEventListener("keydown",this.onKey);let t=()=>{clearTimeout(this.closeTimer),this.closing=!1,this.setOverlay(!1),this.viewer=null,this.isConnected&&setTimeout(()=>this.updatePlayback(),0)};if(e)return void t();this.closing=!0;let i=this.querySelector(".reel-viewer, .reel-feed");i&&i.classList.add("closing"),this.closeTimer=setTimeout(t,300)}step(e){var t;if(!this.viewer||this.closing)return;let{list:i,index:o}=this.viewer;this.viewer={list:i,index:((o+e)%(t=i.length)+t)%t}}}customElements.define("signal-wall",t0);let t2=window.location.hash.substr(1),t1="/contact"===(t2.startsWith("/")?t2:"/"+t2);t1&&window.history.replaceState(null,"",window.location.pathname+"#/");let t5=(e=>{let t=new h(e,document.getElementById("app"));return document.addEventListener("DOMContentLoaded",e=>{document.querySelectorAll("[route]").forEach(e=>e.addEventListener("click",e=>{e.preventDefault(),t.navigate(e.target.getAttribute("route"))},!1))}),window.addEventListener("hashchange",e=>{let i=!t.is_navigating,o=e.target.location.hash.substr(1),s=o&&""!==o?o.startsWith("/")?o:"/"+o:"/";if("/contact"===s){window.history.replaceState(null,"",window.location.pathname+(t.path?"#"+t.path:"")),document.dispatchEvent(new CustomEvent("open-contact-popup"));return}i&&t.navigate(s,{skipAnimations:!0})}),t})([new p("works-project","/interactive/works/:project",ep),new p("works","/interactive/works",ep),new p("tdreel","/interactive/td-reel",()=>(0,n.html)`
    <p5-element id="bg" sketch="reel"></p5-element>
    <signal-wall></signal-wall>
`),new p("codeart","/interactive",e=>(0,n.html)`
    <!-- p5-element is a custom element that allows us to easily put a p5 sketch as the background of this page -->
    <!-- The custom element itself handles choosing the sketch based on the page property provided below -->
    <p5-element id="bg" sketch="codeart"></p5-element>
`),new p("webexperiences","/interactive/web",T.default),new p("links-subgroup","/links/:parent/:group",I),new p("links-group","/links/:group",I),new p("links","/links",I),new p("photo-collection","/photo/:collection",em),new p("photo","/photo",em),new p("about-resume","/about/resume",e=>B({...e,resume:!0})),new p("about","/about",B),new p("workshops-speaking","/workshops/speaking",e=>e9({...e,speaking:!0})),new p("workshop-detail","/workshops/:workshop",e9),new p("workshops","/workshops",e9),new p("oops","/oops",e=>(0,m.html)`
    <div class="horizontal-center vertical-center">
        <h1 class="text-center">oops<br />How did you get here?</h1>
    </div>
    <!-- p5-element is a custom element that allows us to easily put a p5 sketch as the background of this page -->
    <!-- The custom element itself handles choosing the sketch based on the page property provided below -->
    <p5-element id="bg" sketch="oops"></p5-element>
`),new p("home","/",e=>(0,n.html)`
    <div class="vertical-center">
        <!-- <p class="main-paragraph unselectable">
            blap64<br />under construction <3
        </p> -->
    </div>
    <!-- p5-element is a custom element that allows us to easily put a p5 sketch as the background of this page -->
    <!-- The custom element itself handles choosing the sketch based on the page property provided below -->
    <p5-element id="bg" sketch="home" .skipAnimations=${e?.skipAnimations}></p5-element>
`)]);window.appRouter=t5;let t3=document.getElementById("breadcrumb-container");if(t3){let e=window.location.hash.substr(1),t=e&&""!==e?e.startsWith("/")?e:"/"+e:"/";(0,n.render)((0,l.createBreadcrumbNav)(t),t3)}let t4=document.getElementById("contact-container");t4&&(0,n.render)((window.contactButtonInitialized||(document.addEventListener("keydown",function(e){"Escape"===e.key&&y&&k(e)}),window.contactButtonInitialized=!0),(0,m.html)`
        <div class="contact-button" @click=${k}>
            <span class="contact-button-icon">!</span>
        </div>

        <!-- Popup overlay -->
        <div id="contact-overlay" class="contact-overlay" @click=${function(e){"contact-overlay"===e.target.id&&k(e)}}>
            <div id="contact-popup" class="contact-popup">
                <div class="contact-popup-header">
                    <h2>CONTACT & SERVICES</h2>
                    <button class="x-btn contact-popup-close" aria-label="Close" @click=${k}></button>
                </div>
                <div class="contact-popup-content">
                    ${b.map(e=>(0,m.html)`
                        <div class="contact-section">
                            <div class="contact-section-title">${e.title}</div>
                            <div class="contact-section-content">${w(e.content)}</div>
                        </div>
                    `)}
                </div>
            </div>
        </div>
    `),t4);let t6=document.getElementById("links-container");t6&&(0,n.render)((0,m.html)`
    <a class="links-button" href="#/links" aria-label="Links" title="Links" @click=${function(e){e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||0!==e.button||(e.preventDefault(),window.appRouter&&window.appRouter.navigate("/links"))}}>
        ${function(e,t=.75){let i=Math.max(...e.map(e=>e.length)),o=e.length;return(0,n.svg)`<svg class="dot-icon" viewBox="0 0 ${i} ${o}" fill="currentColor" aria-hidden="true">${(function(e){let t=[];return e.forEach((e,i)=>{[...e].forEach((e,o)=>{"X"===e&&t.push({x:o,y:i})})}),t})(e).map(e=>(0,n.svg)`<rect x=${e.x} y=${e.y} width=${t} height=${t}></rect>`)}</svg>`}([".........",".XXX.XXX.","X...X...X","X..X.X..X","X...X...X",".XXX.XXX.","........."],.9)}
    </a>
`,t6),document.addEventListener("navigate-to",e=>{t5&&e.detail&&e.detail.path&&t5.navigate(e.detail.path)}),document.addEventListener("open-contact-popup",()=>{x()}),t1&&setTimeout(()=>x(),400),(0,u.mobileCheck)()&&(document.getElementById("mainNav").className="nav-mobile",document.querySelectorAll("[route]").forEach(e=>e.classList.add("route-mobile")));
//# sourceMappingURL=blap64.7cb62c87.js.map
