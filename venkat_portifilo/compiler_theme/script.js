// Portfolio Data

// Prevent any editing or text selection
document.addEventListener('DOMContentLoaded', function() {
    // Disable text selection globally
    document.addEventListener('selectstart', function(e) {
        e.preventDefault();
        return false;
    });
    
    // Disable copy/cut operations
    document.addEventListener('copy', function(e) {
        e.preventDefault();
        return false;
    });
    
    document.addEventListener('cut', function(e) {
        e.preventDefault();
        return false;
    });
    
    // Disable right-click context menu
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        return false;
    });
    
    // Disable drag and drop
    document.addEventListener('dragstart', function(e) {
        e.preventDefault();
        return false;
    });
    
    // Disable keyboard shortcuts for editing
    document.addEventListener('keydown', function(e) {
        // Prevent Ctrl+A (select all)
        if (e.ctrlKey && e.key === 'a') {
            e.preventDefault();
            return false;
        }
        // Prevent Ctrl+C (copy)
        if (e.ctrlKey && e.key === 'c') {
            e.preventDefault();
            return false;
        }
        // Prevent Ctrl+X (cut)
        if (e.ctrlKey && e.key === 'x') {
            e.preventDefault();
            return false;
        }
        // Prevent Ctrl+V (paste)
        if (e.ctrlKey && e.key === 'v') {
            e.preventDefault();
            return false;
        }
        // Prevent Ctrl+Z (undo)
        if (e.ctrlKey && e.key === 'z') {
            e.preventDefault();
            return false;
        }
        // Prevent Ctrl+Y (redo)
        if (e.ctrlKey && e.key === 'y') {
            e.preventDefault();
            return false;
        }
        // Prevent Delete and Backspace
        if (e.key === 'Delete' || e.key === 'Backspace') {
            e.preventDefault();
            return false;
        }
    });
});

const portfolioData = {
    help: {
        title: "Available Commands",
        content: `
            <p>Available commands:</p>
            <ul>
                <li><strong>about</strong> - Learn about me</li>
                <li><strong>projects</strong> - View my projects</li>
                <li><strong>skills</strong> - See my technical skills</li>
                <li><strong>experience</strong> - Check my work experience</li>
                <li><strong>contact</strong> - Get my contact information</li>
                <li><strong>education</strong> - View my educational background</li>
                <li><strong>certifications</strong> - See my certifications</li>
                <li><strong>leadership</strong> - Learn about my leadership roles</li>
                <li><strong>sudo</strong> - Admin access (just kidding!)</li>
                <li><strong>clear</strong> - Clear the terminal</li>
            </ul>
            <p>Type any command to continue...</p>
        `
    },
    about: {
        title: "About Me",
        content: `
            <p>
              I'm a passionate B.Tech CSE student with a strong focus on Artificial Intelligence, Machine Learning, and Automation. I’m deeply interested in building AI-driven solutions and smart agents that can simplify lives and drive innovation.
            </p>
          
            <p>
              Alongside my core interests, I actively work on Web and App Development, as well as Data Analytics—transforming ideas into intuitive, user-friendly applications that address real-world problems.
            </p>
          
            <p>
              I love exploring new technologies, collaborating on impactful projects, and pushing the boundaries of what's possible. Whether it's designing clean UI/UX or training intelligent systems, my goal is to make technology more accessible, efficient, and meaningful.
            </p>
          
            <p>
              Let’s connect, innovate, and shape the future of tech together.
            </p>
        `
    },
    projects: {
        title: "My Projects",
        content: `
            <h3>Featured Projects</h3>
            <ul>
                <li><strong>AI Chatbot Platform</strong> - Built with Python and TensorFlow</li>
                <li><strong>E-commerce Website</strong> - Full-stack development with React and Node.js</li>
                <li><strong>Data Analytics Dashboard</strong> - Real-time data visualization</li>
                <li><strong>Mobile App</strong> - Cross-platform development with Flutter</li>
            </ul>
        `
    },
    skills: {
        title: "Technical Skills",
        content: `
            <h3>Tech Stack</h3>
            <ul>
                <li><strong>HTML5</strong></li>
                <li><strong>CSS</strong></li>
                <li><strong>C</strong></li>
                <li><strong>C++</strong></li>
                <li><strong>JavaScript</strong></li>
                <li><strong>Python</strong></li>
                <li><strong>SQL</strong></li>
                <li><strong>Excel</strong></li>
                <li><strong>Tableau</strong></li>
                <li><strong>Power BI</strong></li>
                <li><strong>AWS Cloud</strong></li>
            </ul>
            
            <h3>Soft Skills</h3>
            <ul>
                <li>Communication Skills</li>
                <li>Teamwork & Collaboration</li>
                <li>Adaptability</li>
                <li>Time Management</li>
                <li>Critical Thinking</li>
                <li>Leadership</li>
                <li>Work Ethic</li>
                <li>Conflict Resolution</li>
                <li>Emotional Intelligence</li>
            </ul>
            
            <h3>Core Subjects</h3>
            <ul>
                <li>Data Structures & Algorithms</li>
                <li>Operating Systems</li>
                <li>Database Management Systems</li>
                <li>Computer Networks</li>
                <li>Mobile Computing</li>
                <li>Compiler Design</li>
            </ul>
        `
    },
    
    experience: {
        title: "Work Experience",
        content: `
            <h3>100 Days of Code Challenge</h3>
            <p><strong>Self-Learning Initiative</strong> | 2025 - Present</p>
            <p>Building various projects daily for 100 days, focusing on mastering syntax, semantics, and applying knowledge in real-world applications.</p>
            
            <h3>Web Development Intern</h3>
            <p><strong>Vault of Codes</strong> | 2024</p>
            <p>Gained hands-on experience in frontend development by building responsive and interactive web projects.</p>
            
            <h3>Python Development Intern</h3>
            <p><strong>Vault of Codes</strong> | 2024</p>
            <p>Learned Python fundamentals and applied them to develop and deploy Python-based projects.</p>
        `
    },
    
    contact: {
        title: "Contact Information",
        content: `
            <p>Get in touch with <strong>Venkatasai</strong>:</p>
            <ul>
                <li><strong>Email:</strong> venkatasai@email.com</li>
                <li><strong>LinkedIn:</strong> linkedin.com/in/venkatasai</li>
                <li><strong>GitHub:</strong> github.com/venkatasai</li>
                <li><strong>Phone:</strong> +1 (555) 123-4567</li>
            </ul>
            <p>I'm always open to discussing new opportunities and collaborations!</p>
        `
    },
    education: {
        title: "Education",
        content: `
            <h3>Bachelor of Technology in Computer Science and Engineering</h3>
            <p><strong>Vaagdevi College of Engineering</strong> | 2023 - 2027</p>
            <p>Explored various technologies and gained experience in building complex programming solutions.</p>
            
            <h3>Intermediate Education (MPC Stream)</h3>
            <p><strong>Shine Junior College</strong> | 2021 - 2023</p>
            <p>Studied Mathematics, Physics, and Chemistry, developing strong analytical and problem-solving skills.</p>
            
            <h3>Secondary Education</h3>
            <p><strong>MJPTBCWRIES</strong> | 2014 - 2021</p>
            <p>Developed leadership qualities and participated in various extracurricular and academic activities.</p>
        `
    } ,
    certifications: {
        title: "Certifications",
        content: `
            <h3>Professional Certifications</h3>
            <ul>
                <li><strong>AWS Certified Solutions Architect</strong> - 2023</li>
                <li><strong>Google Cloud Professional Developer</strong> - 2022</li>
                <li><strong>Microsoft Azure Developer Associate</strong> - 2021</li>
                <li><strong>Certified Scrum Master (CSM)</strong> - 2020</li>
            </ul>
        `
    },
    leadership: {
        title: "Leadership Experience",
        content: `
            <h3>Team Lead</h3>
            <p><strong>AI Development Team</strong> | 2022 - Present</p>
            <p>Leading a team of 8 developers in building AI-powered applications.</p>
            
            <h3>Project Manager</h3>
            <p><strong>Innovation Initiative</strong> | 2021 - 2022</p>
            <p>Managed cross-functional teams and delivered projects on time.</p>
        `
    },
    sudo: {
        title: "Sudo Access",
        content: `
            <p>Access denied! 😄</p>
            <p>Just kidding, <strong>Venkatasai</strong> doesn't need sudo privileges.</p>
            <p>But if you're interested in system administration, I do have experience with Linux servers and DevOps tools!</p>
        `
    }
};

// DOM Elements
const terminalOutput = document.getElementById('terminalOutput');
const footerTime = document.getElementById('footerTime');
const navLinks = document.querySelectorAll('.terminal-nav a');
const idCardContainer = document.querySelector('.id-card-container');
const idCard = document.querySelector('.id-card');
const cardPhoto = document.querySelector('.card-photo');
const profilePhotoImg = document.querySelector('.profile-photo');
const photoOverlay = document.getElementById('photoOverlay');
const overlayPhoto = document.getElementById('overlayPhoto');
const overlayUpdateBtn = document.getElementById('overlayUpdateBtn');
const overlayCloseBtn = document.getElementById('overlayCloseBtn');

// Command history
let commandHistory = [];
let historyIndex = -1;
let currentCommand = '';
let isTyping = false;

// Active prompt references
let currentInputSpan = null;
let currentCursorSpan = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Show welcome message
    addOutput(`
        <p>Hi, I'm <strong>Venkatasai</strong>, a Software & AI Engineer.</p>
        <p>Welcome to my interactive  portfolio terminal!</p>
        <p>Type 'help' to see available commands.</p>
    `);

    // Create the first prompt line
    addNewPrompt();

    // Focus on terminal output
    terminalOutput.focus();
    // Ensure native caret does not appear
    terminalOutput.setAttribute('contenteditable', 'false');
    
    // Update time
    updateTime();
    setInterval(updateTime, 1000);

    // Enable drag for ID card container
    enableIdCardDrag();
    // Enable tilt-on-move effect
    enableIdCardTilt();
    // Enable photo upload on click
    enablePhotoUpload();
    enablePhotoFullscreen();
});

// Event Listeners for terminal output
terminalOutput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        executeCurrentCommand();
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        navigateHistory('up');
        updateInputDisplay();
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        navigateHistory('down');
        updateInputDisplay();
    } else if (e.key === 'Backspace') {
        if (isTyping) {
            currentCommand = currentCommand.slice(0, -1);
            updateInputDisplay();
        }
    } else if (e.key.length === 1) {
        if (!isTyping) {
            isTyping = true;
            currentCommand = '';
        }
        currentCommand += e.key;
        updateInputDisplay();
    }
});

// Navigation menu event listeners
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const command = this.getAttribute('data-command');
        executeCommandFromNav(command);
        
        // Update active state
        navLinks.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Execute current command
function executeCurrentCommand() {
    const command = currentCommand.trim().toLowerCase();
    
    if (command === '') return;
    
    // Add to history
    commandHistory.push(command);
    historyIndex = commandHistory.length;
    
    // Finalize the current prompt line (keep text, remove cursor)
    finalizePromptLine();
    
    // Execute command
    if (portfolioData[command]) {
        addOutput(portfolioData[command].content);
    } else if (command === 'clear') {
        clearTerminal();
    } else {
        addOutput(`
            <p>Command '${command}' not found. Type 'help' to see available commands.</p>
        `);
    }
    
    // Reset typing state and add new prompt
    currentCommand = '';
    isTyping = false;
    
    // Add new prompt after command execution (except 'clear' which already adds a prompt)
    if (command !== 'clear') {
        setTimeout(() => {
            addNewPrompt();
        }, 300);
    }
}

// Execute command from navigation
function executeCommandFromNav(command) {
    if (command === '') return;
    
    // Finalize any active prompt line
    finalizePromptLine();

    // Add to history
    commandHistory.push(command);
    historyIndex = commandHistory.length;
    
    // Add command line to terminal output
    addCommandLine(command);
    
    // Execute command
    if (portfolioData[command]) {
        addOutput(portfolioData[command].content);
    } else if (command === 'clear') {
        clearTerminal();
    } else {
        addOutput(`
            <p>Command '${command}' not found. Type 'help' to see available commands.</p>
        `);
    }
    
    // Add new prompt after command execution (except 'clear')
    if (command !== 'clear') {
        setTimeout(() => {
            addNewPrompt();
        }, 300);
    }
    
    // Focus on terminal
    terminalOutput.focus();
}

// Add command line to terminal output
function addCommandLine(command) {
    const commandLine = document.createElement('div');
    commandLine.className = 'command-line';
    commandLine.innerHTML = `
        <span class="prompt">venkatasai@portfolio:~$</span>
        <span class="command">${command}</span>
    `;
    terminalOutput.appendChild(commandLine);
    
    // Scroll to bottom to show new command
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

// Add output to terminal
function addOutput(content) {
    const output = document.createElement('div');
    output.className = 'output';
    output.innerHTML = content;
    terminalOutput.appendChild(output);
    
    // Scroll to bottom to show new output
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

// Add new prompt below the result
function addNewPrompt() {
    const promptLine = document.createElement('div');
    promptLine.className = 'command-line prompt-line';

    const promptSpan = document.createElement('span');
    promptSpan.className = 'prompt';
    promptSpan.textContent = 'venkatasai@portfolio:~$';

    const inputSpan = document.createElement('span');
    inputSpan.className = 'input';
    inputSpan.textContent = '';

    const cursorSpan = document.createElement('span');
    cursorSpan.className = 'cursor';
    cursorSpan.textContent = '█';

    promptLine.appendChild(promptSpan);
    promptLine.appendChild(document.createTextNode(' '));
    promptLine.appendChild(inputSpan);
    promptLine.appendChild(cursorSpan);
    terminalOutput.appendChild(promptLine);

    // Save refs for live updates
    currentInputSpan = inputSpan;
    currentCursorSpan = cursorSpan;

    // Scroll to bottom to show new prompt
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
    
    // Focus on terminal
    terminalOutput.focus();
}

// Clear terminal
function clearTerminal() {
    terminalOutput.innerHTML = '';
    
    // Add new prompt after clearing
    setTimeout(() => {
        addNewPrompt();
    }, 100);
}

// Navigate command history
function navigateHistory(direction) {
    if (commandHistory.length === 0) return;
    
    if (direction === 'up') {
        if (historyIndex > 0) {
            historyIndex--;
            currentCommand = commandHistory[historyIndex];
            isTyping = true;
        }
    } else if (direction === 'down') {
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            currentCommand = commandHistory[historyIndex];
            isTyping = true;
        } else if (historyIndex === commandHistory.length - 1) {
            historyIndex++;
            currentCommand = '';
            isTyping = false;
        }
    }
}

// Update footer time
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleDateString() + ', ' + now.toLocaleTimeString();
    footerTime.textContent = timeString;
}

// Make the ID card container draggable (pointer events)
function enableIdCardDrag() {
    if (!idCardContainer) return;
    let isDragging = false;
    let startX = 0, startY = 0;
    let originX = 0, originY = 0;

    const onPointerDown = (e) => {
        isDragging = true;
        idCardContainer.classList.add('dragging');
        startX = e.clientX;
        startY = e.clientY;
        const style = getComputedStyle(idCardContainer);
        const matrix = new DOMMatrixReadOnly(style.transform);
        originX = matrix.m41 || 0;
        originY = matrix.m42 || 0;
        idCardContainer.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        idCardContainer.style.setProperty('--dragX', `${originX + dx}px`);
        idCardContainer.style.setProperty('--dragY', `${originY + dy}px`);
    };

    const onPointerUp = (e) => {
        isDragging = false;
        idCardContainer.classList.remove('dragging');
        try { idCardContainer.releasePointerCapture(e.pointerId); } catch {}
    };

    idCardContainer.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
}

// Subtle tilt based on pointer position within the card area
function enableIdCardTilt() {
    if (!idCard) return;
    const maxTilt = 12; // degrees
    idCard.addEventListener('mousemove', (e) => {
        const rect = idCard.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width; // 0..1
        const py = (e.clientY - rect.top) / rect.height; // 0..1
        const tiltX = (py - 0.5) * -maxTilt; // invert for natural feel
        const tiltY = (px - 0.5) * maxTilt;
        idCard.style.setProperty('--tiltX', `${tiltX}deg`);
        idCard.style.setProperty('--tiltY', `${tiltY}deg`);
    });
    idCard.addEventListener('mouseleave', () => {
        idCard.style.removeProperty('--tiltX');
        idCard.style.removeProperty('--tiltY');
    });
}

// Allow user to upload a new profile photo by clicking the photo area
function enablePhotoUpload() {
    if (!cardPhoto || !profilePhotoImg) return;
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    document.body.appendChild(fileInput);

    // Hint text
    const hint = document.createElement('div');
    hint.className = 'upload-hint';
    hint.textContent = 'Click to view • Update inside';
    cardPhoto.appendChild(hint);

    cardPhoto.style.cursor = 'pointer';
    cardPhoto.addEventListener('click', () => openPhotoOverlay());
    fileInput.addEventListener('change', () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            profilePhotoImg.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

// Fullscreen viewing overlay for the profile photo
function enablePhotoFullscreen() {
    if (!photoOverlay || !overlayPhoto || !profilePhotoImg) return;
    const hiddenFile = document.createElement('input');
    hiddenFile.type = 'file';
    hiddenFile.accept = 'image/*';
    hiddenFile.style.display = 'none';
    document.body.appendChild(hiddenFile);

    overlayUpdateBtn.addEventListener('click', () => hiddenFile.click());
    hiddenFile.addEventListener('change', () => {
        const file = hiddenFile.files && hiddenFile.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            profilePhotoImg.src = e.target.result;
            overlayPhoto.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
    overlayCloseBtn.addEventListener('click', closePhotoOverlay);
    photoOverlay.addEventListener('click', (e) => {
        if (e.target === photoOverlay) closePhotoOverlay();
    });
}

function openPhotoOverlay() {
    if (!photoOverlay || !overlayPhoto || !profilePhotoImg) return;
    overlayPhoto.src = profilePhotoImg.src;
    photoOverlay.classList.add('active');
}

function closePhotoOverlay() {
    if (!photoOverlay) return;
    photoOverlay.classList.remove('active');
}

// Reflect currentCommand on the active prompt line
function updateInputDisplay() {
    if (!currentInputSpan) return;
    currentInputSpan.textContent = currentCommand;
    if (currentCursorSpan) {
        currentCursorSpan.style.display = 'inline';
    }
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

// Remove the blinking cursor from the current prompt line
function finalizePromptLine() {
    if (currentCursorSpan && currentCursorSpan.parentElement) {
        currentCursorSpan.remove();
    }
    currentCursorSpan = null;
    currentInputSpan = null;
}




