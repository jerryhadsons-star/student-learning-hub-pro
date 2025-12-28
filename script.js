// Global Data - IIT Level Topics
const topicsData = {
    cse: [
        {
            title: "Neural Networks",
            prof: "IIT Delhi - Prof. Vinod Vaishampayan",
            preview: "Backpropagation, Activation Functions, CNNs explained",
            videos: 12,
            rating: 4.9,
            students: 1250,
            playlist: "https://www.youtube.com/playlist?list=PLbRMhDVUMngf8AxN_eY2TbQ_ir8-5ZQQQ",
            notes: "Neural Nets - IIT Notes + PYQs.pdf",
            level: "B.Tech Sem 7"
        },
        {
            title: "Deep Learning",
            prof: "IIT Kanpur - Prof. K.S. Rajan",
            preview: "Transformers, GANs, Transfer Learning",
            videos: 15,
            rating: 4.8,
            students: 980,
            playlist: "https://nptel.ac.in/courses/106105077",
            notes: "Deep Learning Complete.pdf",
            level: "Elective"
        },
        {
            title: "Data Structures",
            prof: "IIT Bombay - Prof. Parag Chorppath",
            preview: "Trees, Graphs, Hashing, Sorting Algos",
            videos: 20,
            rating: 5.0,
            students: 2100,
            playlist: "https://www.youtube.com/playlist?list=PLBF3763AF2E307734",
            notes: "DSA Handwritten Notes.pdf",
            level: "Sem 3"
        },
        {
            title: "Web Development",
            prof: "IIT Madras - Prof. R. N. Sheebha",
            preview: "React, Node.js, MongoDB Full Stack",
            videos: 18,
            rating: 4.7,
            students: 850,
            playlist: "https://nptel.ac.in/courses/106106145",
            notes: "MERN Stack Guide.pdf",
            level: "Sem 5"
        }
    ],
    civil: [
        {
            title: "Chain Surveying",
            prof: "IIT Roorkee - Prof. V. K. Jain",
            preview: "IS 1236 Standard, Equipment, Procedures",
            videos: 8,
            rating: 4.9,
            students: 1450,
            playlist: "https://nptel.ac.in/courses/105105050",
            notes: "Surveying Notes + IS Codes.pdf",
            level: "Sem 3"
        },
        {
            title: "RCC Design",
            prof: "IIT Kharagpur - Prof. D. Roy",
            preview: "IS 456:2000, Beam/Slab Design, Limit State",
            videos: 22,
            rating: 4.8,
            students: 1670,
            playlist: "https://www.youtube.com/playlist?list=PLedD2EMQ8cKO5R2nM0I2w6jK2cT5z5z5",
            notes: "RCC Design IS456 Complete.pdf",
            level: "Sem 6"
        },
        {
            title: "Strength of Materials",
            prof: "IIT Delhi - Prof. Arnab Banerjee",
            preview: "Bending Stress, Shear Force, Torsion",
            videos: 25,
            rating: 4.9,
            students: 1890,
            playlist: "https://nptel.ac.in/courses/112105125",
            notes: "SOM Formulas + PYQs.pdf",
            level: "Sem 4"
        },
        {
            title: "Building Construction",
            prof: "IIT Kanpur - Prof. S. R. Gandhi",
            preview: "Bricks, Concrete, Formwork, Standards",
            videos: 16,
            rating: 4.7,
            students: 1120,
            playlist: "https://nptel.ac.in/courses/105106050",
            notes: "Construction Materials.pdf",
            level: "Sem 2"
        }
    ]
};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initThemeToggle();
    initNavbar();
    initQuoteSlider();
    initSearch();
    loadTopics();
    animateStats();
});

// Dark Mode Toggle
function initThemeToggle() {
    const toggle = document.querySelector('.theme-toggle');
    toggle.addEventListener('click', function() {
        document.body.classList.toggle('dark');
        const icon = this.querySelector('i');
        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
        localStorage.setItem('darkMode', document.body.classList.contains('dark'));
    });
    
    // Load saved theme
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark');
        toggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
    }
}

// Sticky Navbar
function initNavbar() {
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255,255,255,0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255,255,255,0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Quote Slider
function initQuoteSlider() {
    const quotes = document.querySelectorAll('.quote');
    let current = 0;
    
    setInterval(() => {
        quotes[current].classList.remove('active');
        current = (current + 1) % quotes.length;
        quotes[current].classList.add('active');
    }, 5000);
}

// Search Functionality
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const globalSearch = document.getElementById('globalSearch');
    
    function performSearch(query) {
        query = query.toLowerCase();
        let results = [];
        
        Object.keys(topicsData).forEach(branch => {
            topicsData[branch].forEach(topic => {
                if (topic.title.toLowerCase().includes(query) || 
                    topic.prof.toLowerCase().includes(query) ||
                    query.includes('iit') || 
                    query.includes('nptel')) {
                    results.push({...topic, branch});
                }
            });
        });
        
        showSearchResults(results);
    }
    
    searchInput.addEventListener('input', (e) => {
        if (e.target.value.length > 2) {
            performSearch(e.target.value);
        }
    });
    
    // Popular searches
    document.querySelectorAll('.popular-searches span').forEach(tag => {
        tag.addEventListener('click', function() {
            searchInput.value = this.textContent;
            performSearch(this.textContent);
        });
    });
}

// Load Topics
function loadTopics() {
    // CSE Topics
    const cseContainer = document.getElementById('cseTopics');
    topicsData.cse.forEach((topic, index) => {
        cseContainer.innerHTML += createTopicCard(topic, 'cse', index);
    });
    
    // Civil Topics
    const civilContainer = document.getElementById('civilTopics');
    topicsData.civil.forEach((topic, index) => {
        civilContainer.innerHTML += createTopicCard(topic, 'civil', index);
    });
}

// Create Topic Card
function createTopicCard(topic, branch, index) {
    return `
    <div class="topic-card" onclick="showTopicDetails('${topic.title}', '${branch}')">
        <div class="topic-header">
            <h3>${topic.title}</h3>
            <div class="topic-meta">
                <span class="prof">${topic.prof}</span>
                <span class="level">${topic.level}</span>
            </div>
        </div>
        <p class="preview">${topic.preview}</p>
        <div class="topic-stats">
            <span><i class="fas fa-play"></i> ${topic.videos} Videos</span>
            <span><i class="fas fa-star"></i> ${topic.rating}</span>
            <span>${topic.students.toLocaleString()} Students</span>
        </div>
        <div class="topic-actions">
            <a href="${topic.playlist}" target="_blank" class="playlist-btn">
                <i class="fab fa-youtube"></i> Watch Playlist
            </a>
            <button class="read-more-btn">📄 Read More</button>
        </div>
    </div>
    `;
}

// Show Course Topics
function showTopics(branch) {
    document.getElementById('courseGrid').style.display = 'none';
    document.getElementById('topicsSection').classList.remove('hidden');
    document.getElementById('topicsTitle').textContent = branch.toUpperCase() + ' Topics';
    
    // Load branch topics
    const container = document.getElementById('topicsContainer');
    container.innerHTML = '';
    topicsData[branch].forEach((topic, index) => {
        container.innerHTML += createTopicCard(topic, branch, index);
    });
}

// Show Courses Again
function showCourses() {
    document.getElementById('topicsSection').classList.add('hidden');
    document.getElementById('courseGrid').style.display = 'grid';
}

// Show Topic Details (Read More)
function showTopicDetails(title, branch) {
    const topic = topicsData[branch].find(t => t.title === title);
    alert(`📚 ${topic.title}\n👨‍🏫 ${topic.prof}\n▶ ${topic.videos} Video Playlist\n📄 Notes + PYQs Available\n\nClick Playlist button to watch!`);
}

// Search Results
function showSearchResults(results) {
    const container = document.getElementById('topicsContainer');
    container.innerHTML = '';
    
    if (results.length === 0) {
        container.innerHTML = '<div class="no-results">No topics found. Try "Chain Surveying" or "Neural Networks"</div>';
        return;
    }
    
    results.forEach(result => {
        container.innerHTML += createTopicCard(result, result.branch, 0);
    });
}

// Scroll to Courses
function scrollToCourses() {
    document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
}

// Animate Stats
function animateStats() {
    const stats = document.querySelectorAll('.hero-stats .stat h3');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const final = parseInt(entry.target.textContent);
                let count = 0;
                const increment = final / 100;
                const timer = setInterval(() => {
                    count += increment;
                    if (count >= final) {
                        entry.target.textContent = final.toLocaleString() + (final > 10 ? 'K+' : '');
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(count).toLocaleString();
                    }
                }, 20);
            }
        });
    });
    
    stats.forEach(stat => observer.observe(stat));
}

// Mobile Menu Toggle
document.querySelector('.hamburger').addEventListener('click', function() {
    document.querySelector('.nav-menu').classList.toggle('active');
});

// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});
