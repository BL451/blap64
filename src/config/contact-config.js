// Contact Configuration
// Edit this file to customize the contact popup content

export const contactConfig = [
    {
        title: "Contact",
        content: `
            <p>What can I do for you?</p>
            <p><strong>Email:</strong> <a href="mailto:null@blap64.com">null@blap64.com</a></p>
            <p><strong>Book a call:</strong> <a href="https://zcal.co/blap64" target="_blank" rel="noopener">zcal.co/blap64</a>, a free 30-minute discovery call</p>
            <p><strong>Location:</strong> Toronto, Canada is home. Work is global. Will travel and collaborate across all timezones.</p>
            <p><strong>Response Time:</strong> Within 48 hours</p>
        `
    },
    {
        title: "Services",
        content: `
            <h3>Commissions & Installations</h3>
            <p>New realtime work for exhibitions, events and permanent spaces, built to respond to the people in front of it: computer vision, networked hardware, custom electronics and TouchDesigner. <a href="#/interactive/works">See the works →</a></p>

            <h3>Existing Works & Performances</h3>
            <p>Several pieces travel. Portable works can be installed at your venue, and performance works can be booked for an event. Both are marked on the Works page.</p>

            <h3>Workshops</h3>
            <p>Six hands-on workshops, from TouchDesigner 101 to running AI on your own machine, for schools, studios, festivals and teams. <a href="#/workshops">Browse workshops →</a></p>

            <h3>Speaking</h3>
            <p>Artist talks and presentations: Perceiving Perception, Patch Notes, and Tiny Infrastructures. <a href="#/workshops/speaking">Talks →</a></p>

            <h3>Web Development</h3>
            <p>Custom websites and web applications with a focus on creative expression and unique user experiences.</p>

            <h3>Creative Technology Consulting</h3>
            <p>Technical guidance for artists, galleries, and cultural institutions. From concept development to implementation strategy.</p>

            <h3>Photography</h3>
            <p>Creative portrait photography and live performance documentation. Specializing in capturing authentic moments and dynamic energy in controlled and natural environments. <a href="#/photo">Collections →</a></p>
        `
    },
    {
        title: "Process",
        content: `
            <h3>1. Initial Consultation</h3>
            <p>Free 30-minute discovery call (<a href="https://zcal.co/blap64" target="_blank" rel="noopener">book here</a>) to discuss your project goals, timeline, and budget.</p>

            <h3>2. Proposal & Planning</h3>
            <p>Detailed project proposal with timeline, deliverables, and technical specifications.</p>

            <h3>3. Development & Iteration</h3>
            <p>Collaborative development process with regular check-ins and feedback sessions.</p>

            <h3>4. Launch & Support</h3>
            <p>Deployment assistance and ongoing technical support as needed.</p>
        `
    }
];

// Helper functions for programmatic content management
export const addContactItem = (title, content) => {
    contactConfig.push({ title, content });
};

export const updateContactItem = (index, title, content) => {
    if (index >= 0 && index < contactConfig.length) {
        contactConfig[index] = { title, content };
    }
};

export const removeContactItem = (index) => {
    if (index >= 0 && index < contactConfig.length) {
        contactConfig.splice(index, 1);
    }
};
