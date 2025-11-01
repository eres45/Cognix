class Cognix {
    constructor() {
        // AI Session Management
        this.aiSession = null;
        this.summarizerSession = null;
        this.writerSession = null;
        this.rewriterSession = null;
        this.translatorSession = null;
        this.proofreaderSession = null;
        
        // Performance Tracking
        this.enhancedElements = 0;
        this.startTime = Date.now();
        this.processingQueue = [];
        this.cache = new Map();
        
        // Advanced Features
        this.userPreferences = {};
        this.learningData = new Map();
        this.voiceRecognition = null;
        this.gestureDetector = null;
        this.performanceMetrics = {
            totalProcessingTime: 0,
            averageResponseTime: 0,
            successRate: 0,
            userSatisfaction: 0
        };
        
        // Accessibility State
        this.currentAccessibilityLevel = 2;
        this.activeEnhancements = new Set();
        this.elementObserver = null;
        
        this.init();
    }

    async init() {
        try {
            // Listen for messages from popup
            chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
                this.handleMessage(message, sender, sendResponse);
            });

            // Initialize AI sessions with retry logic
            await this.initializeAI();
            
            // Load user preferences and learning data
            await this.loadUserData();
            
            // Initialize advanced features
            await this.initializeAdvancedFeatures();
            
            // Set up performance monitoring
            this.setupPerformanceMonitoring();
            
            // Initialize accessibility observer
            this.setupAccessibilityObserver();
            
            console.log('🧠 Cognix initialized with advanced features');
            
            // Send ready signal to popup
            chrome.runtime.sendMessage({
                type: 'NEURAL_NAVIGATOR_READY',
                capabilities: this.getCapabilities()
            });
            
        } catch (error) {
            console.error('Cognix initialization failed:', error);
            this.handleInitializationError(error);
        }
    }

    // Handle messages from popup and background
    handleMessage(message, sender, sendResponse) {
        switch (message.type) {
            case 'ENHANCE_PAGE':
                this.enhancePage(message.settings);
                break;
            case 'AUTO_ENHANCE':
                this.enhancePage(message.settings);
                break;
            case 'ENHANCE_SELECTION':
                this.enhanceSelection(message.text);
                break;
            default:
                console.log('Unknown message type:', message.type);
        }
    }

    // Load user data and preferences
    async loadUserData() {
        try {
            const data = await chrome.storage.sync.get([
                'cognixSettings',
                'cognixAdvanced'
            ]);
            
            this.userPreferences = data.cognixSettings || {};
            console.log('📚 User data loaded successfully');
        } catch (error) {
            console.error('Failed to load user data:', error);
        }
    }

    // Initialize advanced features
    async initializeAdvancedFeatures() {
        try {
            // Initialize basic advanced features
            console.log('🚀 Advanced features initialized');
        } catch (error) {
            console.error('Failed to initialize advanced features:', error);
        }
    }

    // Setup performance monitoring
    setupPerformanceMonitoring() {
        // Monitor page load performance
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.entryType === 'measure' && entry.name.startsWith('neural-navigator')) {
                        this.updatePerformanceMetrics(entry);
                    }
                }
            });
            observer.observe({ entryTypes: ['measure'] });
        }

        // Monitor memory usage periodically
        setInterval(() => {
            if ('memory' in performance) {
                const memoryInfo = performance.memory;
                this.performanceMetrics.memoryUsage = memoryInfo.usedJSHeapSize / 1024 / 1024; // MB
                
                // Report if memory usage is high
                if (this.performanceMetrics.memoryUsage > 100) {
                    chrome.runtime.sendMessage({
                        type: 'PERFORMANCE_UPDATE',
                        metrics: {
                            memoryUsage: this.performanceMetrics.memoryUsage,
                            type: 'memory_warning'
                        }
                    });
                }
            }
        }, 30000); // Every 30 seconds

        console.log('📊 Advanced performance monitoring setup complete');
    }

    // Setup accessibility observer
    setupAccessibilityObserver() {
        this.elementObserver = new MutationObserver((mutations) => {
            // Handle dynamic content changes
        });
        
        if (document.body) {
            this.elementObserver.observe(document.body, {
                childList: true,
                subtree: true
            });
        }
    }

    // Get system capabilities
    getCapabilities() {
        return {
            aiAPIs: {
                languageModel: !!this.aiSession,
                summarizer: !!this.summarizerSession,
                writer: !!this.writerSession,
                rewriter: !!this.rewriterSession,
                translator: !!this.translatorSession,
                proofreader: !!this.proofreaderSession
            }
        };
    }

    // Handle initialization errors
    handleInitializationError(error) {
        console.error('Initialization error:', error);
    }

    // Handle AI initialization failure
    handleAIInitializationFailure(error) {
        console.error('AI initialization failed:', error);
        
        // Report error to background script
        chrome.runtime.sendMessage({
            type: 'ERROR_REPORT',
            error: {
                type: 'AI_INITIALIZATION_FAILURE',
                message: error.message,
                stack: error.stack
            }
        });
        
        // Enable fallback mode
        this.enableFallbackMode();
    }

    // Enable fallback mode when AI is unavailable
    enableFallbackMode() {
        console.log('🔄 Enabling fallback mode without AI');
        this.fallbackMode = true;
        
        // Show user notification
        this.showFallbackNotification();
    }

    // Show fallback notification
    showFallbackNotification() {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ffc107;
            color: #212529;
            padding: 15px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(255, 193, 7, 0.3);
            max-width: 300px;
        `;
        notification.innerHTML = `
            <strong>⚠️ Limited Mode</strong><br>
            AI features are unavailable. Basic accessibility enhancements are still active.
            <button onclick="this.parentElement.remove()" style="float: right; background: none; border: none; font-size: 16px; cursor: pointer;">×</button>
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 8000);
    }

    // Update performance metrics
    updatePerformanceMetrics(entry) {
        this.performanceMetrics.totalProcessingTime += entry.duration;
        this.performanceMetrics.averageResponseTime = 
            (this.performanceMetrics.averageResponseTime + entry.duration) / 2;
        
        // Send metrics to background
        chrome.runtime.sendMessage({
            type: 'PERFORMANCE_UPDATE',
            metrics: {
                processingTime: entry.duration,
                totalTime: this.performanceMetrics.totalProcessingTime,
                averageTime: this.performanceMetrics.averageResponseTime
            }
        });
    }

    async initializeAI() {
        const maxRetries = 3;
        const retryDelay = 1000;
        
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                console.log(`🤖 Initializing AI sessions (attempt ${attempt}/${maxRetries})...`);
                
                // Initialize Prompt API with advanced system prompt
                if ('ai' in window && 'languageModel' in window.ai) {
                    this.aiSession = await window.ai.languageModel.create({
                        systemPrompt: `You are Neural Navigator, an advanced AI accessibility assistant powered by Google's Chrome Built-in AI. Your mission is to make web content universally accessible for people with disabilities.
                        
                        Core Principles:
                        - Prioritize clarity and simplicity
                        - Maintain original meaning while improving accessibility
                        - Consider cognitive, visual, motor, and auditory disabilities
                        - Provide context-aware solutions
                        - Generate concise, actionable improvements
                        
                        Always respond with helpful, clear, and precise accessibility enhancements.`,
                        temperature: 0.3,
                        topK: 40
                    });
                }

                // Initialize Summarizer API with optimized settings
                if ('ai' in window && 'summarizer' in window.ai) {
                    this.summarizerSession = await window.ai.summarizer.create({
                        type: 'key-points',
                        format: 'plain-text',
                        length: 'short',
                        sharedContext: 'web accessibility enhancement'
                    });
                }

                // Initialize Writer API for content generation
                if ('ai' in window && 'writer' in window.ai) {
                    this.writerSession = await window.ai.writer.create({
                        tone: 'neutral',
                        format: 'plain-text',
                        length: 'short',
                        sharedContext: 'accessibility descriptions and alt-text'
                    });
                }

                // Initialize Rewriter API for text simplification
                if ('ai' in window && 'rewriter' in window.ai) {
                    this.rewriterSession = await window.ai.rewriter.create({
                        tone: 'more-casual',
                        format: 'plain-text',
                        length: 'shorter',
                        sharedContext: 'simplifying complex text for cognitive accessibility'
                    });
                }
                
                // Initialize Translator API for multilingual support
                if ('ai' in window && 'translator' in window.ai) {
                    this.translatorSession = await window.ai.translator.create({
                        sourceLanguage: 'en',
                        targetLanguage: 'auto-detect'
                    });
                }
                
                // Initialize Proofreader API for content quality
                if ('ai' in window && 'proofreader' in window.ai) {
                    this.proofreaderSession = await window.ai.proofreader.create({
                        context: 'accessibility content improvement'
                    });
                }

                console.log('🤖 All AI sessions initialized successfully');
                return;
                
            } catch (error) {
                console.error(`AI initialization attempt ${attempt} failed:`, error);
                
                if (attempt === maxRetries) {
                    console.error('Failed to initialize AI after all retries');
                    this.handleAIInitializationFailure(error);
                    return;
                }
                
                // Wait before retry
                await new Promise(resolve => setTimeout(resolve, retryDelay * attempt));
            }
        }
    }

    async enhancePage(settings) {
        console.log('🚀 Starting page enhancement with settings:', settings);
        
        this.enhancedElements = 0;
        this.startTime = Date.now();

        try {
            // Enhance different types of content based on settings
            if (settings.simplifyText) {
                await this.simplifyComplexText();
            }

            if (settings.generateAltText) {
                await this.generateAltText();
            }

            if (settings.audioDescriptions) {
                await this.addAudioDescriptions();
            }

            if (settings.navigationHints) {
                await this.addNavigationHints();
            }

            // Apply accessibility level enhancements
            await this.applyAccessibilityLevel(settings.accessibilityLevel);

            // Calculate time saved (estimated)
            const timeSaved = Math.max(10, this.enhancedElements * 2);

            // Send completion message to popup
            chrome.runtime.sendMessage({
                type: 'ENHANCEMENT_COMPLETE',
                data: {
                    elementsProcessed: this.enhancedElements,
                    timeSaved: timeSaved
                }
            });

            console.log(`✅ Enhancement complete: ${this.enhancedElements} elements processed`);

        } catch (error) {
            console.error('Enhancement failed:', error);
        }
    }

    async simplifyComplexText() {
        console.log('📝 Simplifying complex text...');
        
        // Find complex text elements
        const textElements = document.querySelectorAll('p, div, span, li, td, th, h1, h2, h3, h4, h5, h6');
        
        for (const element of textElements) {
            const text = element.textContent.trim();
            
            // Skip if text is too short or already processed
            if (text.length < 50 || element.hasAttribute('data-neural-simplified')) {
                continue;
            }

            // Check if text is complex (long sentences, technical terms, etc.)
            if (this.isComplexText(text)) {
                try {
                    const simplifiedText = await this.simplifyText(text);
                    if (simplifiedText && simplifiedText !== text) {
                        this.addSimplificationToggle(element, text, simplifiedText);
                        this.enhancedElements++;
                    }
                } catch (error) {
                    console.error('Failed to simplify text:', error);
                }
            }
        }
    }

    isComplexText(text) {
        // Simple heuristics for complex text
        const avgWordsPerSentence = text.split(/[.!?]+/).reduce((acc, sentence) => {
            const words = sentence.trim().split(/\s+/).length;
            return acc + words;
        }, 0) / text.split(/[.!?]+/).length;

        const hasComplexWords = /\b\w{12,}\b/.test(text); // Words longer than 12 characters
        const hasJargon = /\b(pursuant|heretofore|aforementioned|notwithstanding)\b/i.test(text);
        
        return avgWordsPerSentence > 20 || hasComplexWords || hasJargon;
    }

    async simplifyText(text) {
        if (!this.rewriterSession && !this.aiSession) return null;

        try {
            if (this.rewriterSession) {
                return await this.rewriterSession.rewrite(text, {
                    context: 'Make this text easier to understand for people with cognitive disabilities'
                });
            } else if (this.aiSession) {
                const prompt = `Simplify this text to make it easier to understand for people with cognitive disabilities. Keep the same meaning but use simpler words and shorter sentences:\n\n${text}`;
                return await this.aiSession.prompt(prompt);
            }
        } catch (error) {
            console.error('Text simplification failed:', error);
            return null;
        }
    }

    addSimplificationToggle(element, originalText, simplifiedText) {
        element.setAttribute('data-neural-simplified', 'true');
        
        // Create toggle button
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'neural-simplify-toggle';
        toggleBtn.innerHTML = '🧠 Simplified';
        toggleBtn.title = 'Toggle between original and simplified text';
        
        let isSimplified = false;
        
        toggleBtn.addEventListener('click', () => {
            if (isSimplified) {
                element.textContent = originalText;
                toggleBtn.innerHTML = '🧠 Simplified';
                toggleBtn.classList.remove('active');
            } else {
                element.textContent = simplifiedText;
                toggleBtn.innerHTML = '📖 Original';
                toggleBtn.classList.add('active');
            }
            isSimplified = !isSimplified;
        });

        // Insert toggle button before element
        element.parentNode.insertBefore(toggleBtn, element);
    }

    async generateAltText() {
        console.log('🖼️ Generating alt text for images...');
        
        const images = document.querySelectorAll('img:not([alt]), img[alt=""], img[alt=" "]');
        
        for (const img of images) {
            if (img.hasAttribute('data-neural-alt')) continue;
            
            try {
                const altText = await this.generateImageDescription(img);
                if (altText) {
                    img.setAttribute('alt', altText);
                    img.setAttribute('data-neural-alt', 'true');
                    img.title = `AI Generated: ${altText}`;
                    this.enhancedElements++;
                }
            } catch (error) {
                console.error('Failed to generate alt text:', error);
            }
        }
    }

    async generateImageDescription(img) {
        if (!this.writerSession && !this.aiSession) return null;

        try {
            // Use image context clues
            const context = this.getImageContext(img);
            
            if (this.writerSession) {
                return await this.writerSession.write(`Write a brief, descriptive alt text for an image in this context: ${context}`);
            } else if (this.aiSession) {
                const prompt = `Generate a brief, descriptive alt text for an image found ${context}. Keep it under 125 characters and focus on the essential visual information.`;
                return await this.aiSession.prompt(prompt);
            }
        } catch (error) {
            console.error('Image description generation failed:', error);
            return null;
        }
    }

    getImageContext(img) {
        // Get context from surrounding elements
        const parent = img.parentElement;
        const siblings = Array.from(parent.children);
        const textContent = siblings
            .filter(el => el !== img && el.textContent.trim())
            .map(el => el.textContent.trim())
            .join(' ')
            .substring(0, 200);

        const className = img.className || '';
        const src = img.src || '';
        
        return `near text "${textContent}", with class "${className}", source "${src.split('/').pop()}"`;
    }

    async addAudioDescriptions() {
        console.log('🔊 Adding audio descriptions...');
        
        // Find elements that would benefit from audio descriptions
        const mediaElements = document.querySelectorAll('video, audio, canvas, svg');
        const interactiveElements = document.querySelectorAll('button, a, input, select, textarea');
        
        for (const element of [...mediaElements, ...interactiveElements]) {
            if (element.hasAttribute('data-neural-audio')) continue;
            
            try {
                const description = await this.generateAudioDescription(element);
                if (description) {
                    this.addAudioButton(element, description);
                    this.enhancedElements++;
                }
            } catch (error) {
                console.error('Failed to generate audio description:', error);
            }
        }
    }

    async generateAudioDescription(element) {
        if (!this.aiSession) return null;

        try {
            const elementType = element.tagName.toLowerCase();
            const elementText = element.textContent.trim() || element.value || element.placeholder || '';
            const elementRole = element.getAttribute('role') || '';
            
            const prompt = `Create a brief audio description for a ${elementType} element ${elementRole ? `with role ${elementRole}` : ''} that ${elementText ? `contains "${elementText}"` : 'has no visible text'}. Describe what it does and how to interact with it in 1-2 sentences.`;
            
            return await this.aiSession.prompt(prompt);
        } catch (error) {
            console.error('Audio description generation failed:', error);
            return null;
        }
    }

    addAudioButton(element, description) {
        element.setAttribute('data-neural-audio', 'true');
        
        const audioBtn = document.createElement('button');
        audioBtn.className = 'neural-audio-btn';
        audioBtn.innerHTML = '🔊';
        audioBtn.title = 'Play audio description';
        audioBtn.setAttribute('aria-label', 'Play audio description');
        
        audioBtn.addEventListener('click', () => {
            this.speakText(description);
        });

        // Position audio button
        element.style.position = 'relative';
        element.appendChild(audioBtn);
    }

    speakText(text) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.8;
            utterance.pitch = 1;
            speechSynthesis.speak(utterance);
        }
    }

    async addNavigationHints() {
        console.log('🧭 Adding navigation hints...');
        
        // Find navigation elements
        const navElements = document.querySelectorAll('nav, .nav, .navigation, .menu, header, footer');
        const links = document.querySelectorAll('a[href]');
        const buttons = document.querySelectorAll('button, input[type="submit"], input[type="button"]');
        
        // Add keyboard navigation hints
        for (const element of [...navElements, ...links, ...buttons]) {
            if (element.hasAttribute('data-neural-nav')) continue;
            
            try {
                const hint = await this.generateNavigationHint(element);
                if (hint) {
                    this.addNavigationHint(element, hint);
                    this.enhancedElements++;
                }
            } catch (error) {
                console.error('Failed to generate navigation hint:', error);
            }
        }
    }

    async generateNavigationHint(element) {
        if (!this.aiSession) return null;

        try {
            const elementType = element.tagName.toLowerCase();
            const elementText = element.textContent.trim();
            const href = element.getAttribute('href') || '';
            
            const prompt = `Generate a helpful navigation hint for a ${elementType} ${href ? `linking to ${href}` : ''} with text "${elementText}". Explain what it does and any keyboard shortcuts in one short sentence.`;
            
            return await this.aiSession.prompt(prompt);
        } catch (error) {
            console.error('Navigation hint generation failed:', error);
            return null;
        }
    }

    addNavigationHint(element, hint) {
        element.setAttribute('data-neural-nav', 'true');
        element.setAttribute('title', hint);
        
        // Add visual indicator
        const indicator = document.createElement('span');
        indicator.className = 'neural-nav-indicator';
        indicator.innerHTML = '💡';
        indicator.title = hint;
        
        element.style.position = 'relative';
        element.appendChild(indicator);
    }

    async applyAccessibilityLevel(level) {
        console.log(`⚙️ Applying accessibility level: ${level}`);
        
        const body = document.body;
        
        // Remove existing level classes
        body.classList.remove('neural-level-1', 'neural-level-2', 'neural-level-3');
        
        // Apply new level
        body.classList.add(`neural-level-${level}`);
        
        switch (level) {
            case 1: // Basic
                this.applyBasicEnhancements();
                break;
            case 2: // Enhanced
                this.applyEnhancedEnhancements();
                break;
            case 3: // Maximum
                this.applyMaximumEnhancements();
                break;
        }
    }

    applyBasicEnhancements() {
        // Increase font size slightly
        document.documentElement.style.fontSize = '110%';
        
        // Improve focus indicators
        const style = document.createElement('style');
        style.textContent = `
            *:focus {
                outline: 3px solid #007cba !important;
                outline-offset: 2px !important;
            }
        `;
        document.head.appendChild(style);
    }

    applyEnhancedEnhancements() {
        this.applyBasicEnhancements();
        
        // Increase font size more
        document.documentElement.style.fontSize = '125%';
        
        // Improve contrast and spacing
        const style = document.createElement('style');
        style.textContent = `
            body { line-height: 1.6 !important; }
            p, div, span { margin-bottom: 0.5em !important; }
            button, a { padding: 0.75em 1em !important; }
        `;
        document.head.appendChild(style);
    }

    applyMaximumEnhancements() {
        this.applyEnhancedEnhancements();
        
        // Maximum font size
        document.documentElement.style.fontSize = '150%';
        
        // High contrast mode
        const style = document.createElement('style');
        style.textContent = `
            * {
                background: white !important;
                color: black !important;
                border-color: black !important;
            }
            a { color: blue !important; }
            button {
                background: #f0f0f0 !important;
                border: 2px solid black !important;
            }
        `;
        document.head.appendChild(style);
    }

    async enhanceSelection(text) {
        if (!text || !this.aiSession) return;
        
        try {
            const simplifiedText = await this.simplifyText(text);
            if (simplifiedText) {
                // Create a temporary notification showing the simplified text
                const notification = document.createElement('div');
                notification.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    max-width: 300px;
                    background: #667eea;
                    color: white;
                    padding: 15px;
                    border-radius: 8px;
                    z-index: 10000;
                    font-size: 14px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                `;
                notification.innerHTML = `
                    <strong>Simplified Text:</strong><br>
                    ${simplifiedText}
                    <button onclick="this.parentElement.remove()" style="float: right; background: none; border: none; color: white; cursor: pointer;">×</button>
                `;
                
                document.body.appendChild(notification);
                setTimeout(() => notification.remove(), 10000);
            }
        } catch (error) {
            console.error('Failed to enhance selection:', error);
        }
    }

    // Missing accessibility level methods
    async applyAccessibilityLevel(level) {
        switch (level) {
            case 1:
                await this.applyBasicEnhancements();
                break;
            case 2:
                await this.applyStandardEnhancements();
                break;
            case 3:
                await this.applyEnhancedEnhancements();
                break;
            case 4:
                await this.applyMaximumEnhancements();
                break;
        }
    }

    async applyBasicEnhancements() {
        // Basic font size increase
        document.documentElement.style.fontSize = '110%';
        
        // Basic focus indicators
        const style = document.createElement('style');
        style.textContent = `
            *:focus {
                outline: 2px solid #007bff !important;
                outline-offset: 2px !important;
            }
        `;
        document.head.appendChild(style);
    }

    async applyStandardEnhancements() {
        this.applyBasicEnhancements();
        
        // Medium font size increase
        document.documentElement.style.fontSize = '120%';
        
        // Better contrast
        const style = document.createElement('style');
        style.textContent = `
            body {
                background: #fafafa !important;
                color: #333 !important;
            }
            a {
                color: #0056b3 !important;
                text-decoration: underline !important;
            }
        `;
        document.head.appendChild(style);
    }

    async applyEnhancedEnhancements() {
        this.applyStandardEnhancements();
        
        // Large font size
        document.documentElement.style.fontSize = '130%';
        
        // High contrast elements
        const style = document.createElement('style');
        style.textContent = `
            button, input, select, textarea {
                border: 2px solid #333 !important;
                padding: 8px !important;
            }
            h1, h2, h3, h4, h5, h6 {
                color: #000 !important;
                font-weight: bold !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize Neural Navigator when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new Cognix();
    });
} else {
    new Cognix();
}
