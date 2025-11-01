// Advanced Features for Neural Navigator
// This file contains advanced AI-powered accessibility features

class AdvancedAccessibilityEngine {
    constructor(neuralNavigator) {
        this.nn = neuralNavigator;
        this.voiceCommands = new Map();
        this.gestureRecognizer = null;
        this.eyeTracker = null;
        this.smartLearning = new SmartLearningEngine();
        this.contextAnalyzer = new ContextAnalyzer();
        this.performanceOptimizer = new PerformanceOptimizer();
    }

    // Advanced message handling
    handleMessage(message, sender, sendResponse) {
        switch (message.type) {
            case 'ENHANCE_PAGE':
                this.enhancePageAdvanced(message.settings);
                break;
            case 'VOICE_COMMAND':
                this.handleVoiceCommand(message.command);
                break;
            case 'GESTURE_INPUT':
                this.handleGestureInput(message.gesture);
                break;
            case 'LEARN_PREFERENCE':
                this.learnUserPreference(message.preference);
                break;
            case 'GET_ANALYTICS':
                sendResponse(this.getAnalytics());
                break;
            case 'TOGGLE_ACCESSIBILITY_LEVEL':
                this.toggleAccessibilityLevel();
                break;
            case 'AUTO_ENHANCE':
                this.autoEnhancePage(message.settings);
                break;
            default:
                console.log('Unknown message type:', message.type);
        }
    }

    // Load user data and preferences
    async loadUserData() {
        try {
            const data = await chrome.storage.sync.get([
                'neuralNavigatorPreferences',
                'neuralNavigatorLearning',
                'neuralNavigatorAnalytics'
            ]);

            this.userPreferences = data.neuralNavigatorPreferences || {
                preferredAccessibilityLevel: 2,
                autoEnhance: false,
                voiceCommands: true,
                gestureControls: false,
                learningMode: true,
                preferredLanguage: 'en',
                colorBlindnessType: 'none',
                motorImpairmentLevel: 'none',
                cognitiveAssistanceLevel: 'medium'
            };

            this.learningData = new Map(data.neuralNavigatorLearning || []);
            
            console.log('📚 User data loaded successfully');
        } catch (error) {
            console.error('Failed to load user data:', error);
        }
    }

    // Initialize advanced features
    async initializeAdvancedFeatures() {
        try {
            // Initialize voice recognition
            if (this.userPreferences.voiceCommands && 'webkitSpeechRecognition' in window) {
                this.initializeVoiceRecognition();
            }

            // Initialize gesture recognition
            if (this.userPreferences.gestureControls) {
                this.initializeGestureRecognition();
            }

            // Initialize eye tracking (if available)
            if ('EyeDropper' in window) {
                this.initializeEyeTracking();
            }

            // Set up keyboard shortcuts
            this.setupKeyboardShortcuts();

            console.log('🚀 Advanced features initialized');
        } catch (error) {
            console.error('Failed to initialize advanced features:', error);
        }
    }

    // Voice recognition setup
    initializeVoiceRecognition() {
        this.voiceRecognition = new webkitSpeechRecognition();
        this.voiceRecognition.continuous = true;
        this.voiceRecognition.interimResults = true;
        this.voiceRecognition.lang = this.userPreferences.preferredLanguage || 'en-US';

        // Define voice commands
        this.voiceCommands.set('enhance page', () => this.enhancePageAdvanced(this.userPreferences));
        this.voiceCommands.set('simplify text', () => this.simplifyAllText());
        this.voiceCommands.set('read aloud', () => this.readPageAloud());
        this.voiceCommands.set('increase accessibility', () => this.increaseAccessibilityLevel());
        this.voiceCommands.set('decrease accessibility', () => this.decreaseAccessibilityLevel());
        this.voiceCommands.set('focus mode', () => this.enableFocusMode());
        this.voiceCommands.set('navigation help', () => this.showNavigationHelp());

        this.voiceRecognition.onresult = (event) => {
            const command = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
            this.processVoiceCommand(command);
        };

        this.voiceRecognition.onerror = (error) => {
            console.error('Voice recognition error:', error);
        };
    }

    // Process voice commands with fuzzy matching
    processVoiceCommand(command) {
        let bestMatch = null;
        let bestScore = 0;

        for (const [voiceCommand, action] of this.voiceCommands) {
            const similarity = this.calculateSimilarity(command, voiceCommand);
            if (similarity > bestScore && similarity > 0.7) {
                bestScore = similarity;
                bestMatch = action;
            }
        }

        if (bestMatch) {
            bestMatch();
            this.showVoiceCommandFeedback(`Executed: ${command}`);
        }
    }

    // Calculate string similarity for fuzzy matching
    calculateSimilarity(str1, str2) {
        const longer = str1.length > str2.length ? str1 : str2;
        const shorter = str1.length > str2.length ? str2 : str1;
        
        if (longer.length === 0) return 1.0;
        
        const editDistance = this.levenshteinDistance(longer, shorter);
        return (longer.length - editDistance) / longer.length;
    }

    // Levenshtein distance for string similarity
    levenshteinDistance(str1, str2) {
        const matrix = [];
        
        for (let i = 0; i <= str2.length; i++) {
            matrix[i] = [i];
        }
        
        for (let j = 0; j <= str1.length; j++) {
            matrix[0][j] = j;
        }
        
        for (let i = 1; i <= str2.length; i++) {
            for (let j = 1; j <= str1.length; j++) {
                if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
                    matrix[i][j] = matrix[i - 1][j - 1];
                } else {
                    matrix[i][j] = Math.min(
                        matrix[i - 1][j - 1] + 1,
                        matrix[i][j - 1] + 1,
                        matrix[i - 1][j] + 1
                    );
                }
            }
        }
        
        return matrix[str2.length][str1.length];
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

        // Monitor memory usage
        setInterval(() => {
            if ('memory' in performance) {
                const memoryInfo = performance.memory;
                this.logMemoryUsage(memoryInfo);
            }
        }, 30000); // Every 30 seconds
    }

    // Setup accessibility observer for dynamic content
    setupAccessibilityObserver() {
        this.elementObserver = new MutationObserver((mutations) => {
            const addedNodes = [];
            
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        addedNodes.push(node);
                    }
                });
            });

            if (addedNodes.length > 0) {
                this.enhanceNewElements(addedNodes);
            }
        });

        this.elementObserver.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class', 'id', 'role', 'aria-label']
        });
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
            },
            advancedFeatures: {
                voiceRecognition: !!this.voiceRecognition,
                gestureRecognition: !!this.gestureRecognizer,
                eyeTracking: !!this.eyeTracker,
                smartLearning: true,
                performanceMonitoring: true
            },
            accessibility: {
                wcagCompliance: 'AAA',
                screenReaderOptimized: true,
                keyboardNavigation: true,
                highContrast: true,
                textScaling: true
            }
        };
    }

    // Handle initialization errors gracefully
    handleInitializationError(error) {
        console.error('Initialization error:', error);
        
        // Show user-friendly error message
        this.showErrorNotification('Neural Navigator encountered an issue during initialization. Some features may be limited.');
        
        // Attempt fallback initialization
        this.initializeFallbackMode();
    }

    // Handle AI initialization failure
    handleAIInitializationFailure(error) {
        console.error('AI initialization failed:', error);
        
        // Enable fallback mode without AI
        this.enableFallbackMode();
        
        // Notify user
        this.showErrorNotification('AI features are temporarily unavailable. Basic accessibility enhancements are still active.');
    }

    // Enhanced page enhancement with advanced algorithms
    async enhancePageAdvanced(settings) {
        performance.mark('neural-navigator-enhance-start');
        
        try {
            console.log('🚀 Starting advanced page enhancement...');
            
            // Pre-analysis phase
            const pageAnalysis = await this.analyzePageStructure();
            const userContext = await this.getUserContext();
            
            // Parallel processing for better performance
            const enhancementPromises = [];
            
            if (settings.simplifyText) {
                enhancementPromises.push(this.simplifyComplexTextAdvanced(pageAnalysis));
            }
            
            if (settings.generateAltText) {
                enhancementPromises.push(this.generateAltTextAdvanced(pageAnalysis));
            }
            
            if (settings.audioDescriptions) {
                enhancementPromises.push(this.addAudioDescriptionsAdvanced(pageAnalysis));
            }
            
            if (settings.navigationHints) {
                enhancementPromises.push(this.addNavigationHintsAdvanced(pageAnalysis));
            }
            
            // Wait for all enhancements to complete
            const results = await Promise.allSettled(enhancementPromises);
            
            // Apply accessibility level
            await this.applyAccessibilityLevelAdvanced(settings.accessibilityLevel, pageAnalysis);
            
            // Learn from user interactions
            if (this.userPreferences.learningMode) {
                this.learnFromEnhancement(settings, results);
            }
            
            performance.mark('neural-navigator-enhance-end');
            performance.measure('neural-navigator-enhance', 'neural-navigator-enhance-start', 'neural-navigator-enhance-end');
            
            // Calculate and report metrics
            const metrics = this.calculateEnhancementMetrics(results);
            
            chrome.runtime.sendMessage({
                type: 'ENHANCEMENT_COMPLETE_ADVANCED',
                data: metrics
            });
            
            console.log('✅ Advanced enhancement complete:', metrics);
            
        } catch (error) {
            console.error('Advanced enhancement failed:', error);
            this.handleEnhancementError(error);
        }
    }

    // Analyze page structure for better AI processing
    async analyzePageStructure() {
        const analysis = {
            pageType: this.detectPageType(),
            complexity: this.calculatePageComplexity(),
            language: this.detectLanguage(),
            readingLevel: this.calculateReadingLevel(),
            accessibilityScore: this.calculateAccessibilityScore(),
            keyElements: this.identifyKeyElements(),
            userFlow: this.analyzeUserFlow()
        };
        
        console.log('📊 Page analysis complete:', analysis);
        return analysis;
    }

    // Detect page type for context-aware enhancements
    detectPageType() {
        const url = window.location.href;
        const title = document.title.toLowerCase();
        const content = document.body.textContent.toLowerCase();
        
        const pageTypes = {
            'e-commerce': /shop|store|cart|buy|product|price/,
            'news': /news|article|blog|post/,
            'government': /gov\.|government|official|policy/,
            'education': /edu\.|school|university|course|learn/,
            'healthcare': /health|medical|doctor|hospital/,
            'social': /social|community|forum|discussion/,
            'documentation': /docs|documentation|api|guide/,
            'form': /form|register|signup|login|contact/
        };
        
        for (const [type, pattern] of Object.entries(pageTypes)) {
            if (pattern.test(url) || pattern.test(title) || pattern.test(content)) {
                return type;
            }
        }
        
        return 'general';
    }

    // Calculate page complexity for processing optimization
    calculatePageComplexity() {
        const elements = document.querySelectorAll('*').length;
        const textLength = document.body.textContent.length;
        const images = document.querySelectorAll('img').length;
        const forms = document.querySelectorAll('form').length;
        const interactive = document.querySelectorAll('button, a, input, select, textarea').length;
        
        const complexity = {
            elements,
            textLength,
            images,
            forms,
            interactive,
            score: Math.min(100, (elements / 100) + (textLength / 10000) + (images / 10) + (forms * 5) + (interactive / 20))
        };
        
        return complexity;
    }

    // Show voice command feedback
    showVoiceCommandFeedback(message) {
        const feedback = document.createElement('div');
        feedback.className = 'neural-voice-feedback';
        feedback.textContent = message;
        feedback.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(feedback);
        
        setTimeout(() => {
            feedback.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => feedback.remove(), 300);
        }, 2000);
    }

    // Show error notification
    showErrorNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'neural-error-notification';
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 18px;">⚠️</span>
                <span>${message}</span>
            </div>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #ff4757;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            z-index: 10001;
            box-shadow: 0 4px 12px rgba(255, 71, 87, 0.3);
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.5s ease-in';
            setTimeout(() => notification.remove(), 500);
        }, 5000);
    }
}

// Smart Learning Engine for user preference adaptation
class SmartLearningEngine {
    constructor() {
        this.userInteractions = new Map();
        this.preferenceWeights = new Map();
        this.adaptationThreshold = 0.7;
    }

    learnFromInteraction(interaction) {
        const key = `${interaction.type}_${interaction.element}`;
        const current = this.userInteractions.get(key) || { count: 0, satisfaction: 0 };
        
        current.count++;
        current.satisfaction = (current.satisfaction + interaction.satisfaction) / 2;
        
        this.userInteractions.set(key, current);
        
        // Update preference weights
        this.updatePreferenceWeights(interaction);
    }

    updatePreferenceWeights(interaction) {
        const feature = interaction.feature;
        const current = this.preferenceWeights.get(feature) || 0.5;
        const adjustment = interaction.satisfaction > 0.5 ? 0.1 : -0.1;
        
        this.preferenceWeights.set(feature, Math.max(0, Math.min(1, current + adjustment)));
    }

    getRecommendations() {
        const recommendations = [];
        
        for (const [feature, weight] of this.preferenceWeights) {
            if (weight > this.adaptationThreshold) {
                recommendations.push({
                    feature,
                    confidence: weight,
                    suggestion: `Enable ${feature} by default`
                });
            }
        }
        
        return recommendations;
    }
}

// Context Analyzer for intelligent enhancement decisions
class ContextAnalyzer {
    constructor() {
        this.contextFactors = new Map();
    }

    analyzeContext() {
        return {
            timeOfDay: this.getTimeOfDay(),
            deviceType: this.getDeviceType(),
            networkSpeed: this.getNetworkSpeed(),
            batteryLevel: this.getBatteryLevel(),
            ambientLight: this.getAmbientLight(),
            userActivity: this.getUserActivity()
        };
    }

    getTimeOfDay() {
        const hour = new Date().getHours();
        if (hour < 6) return 'night';
        if (hour < 12) return 'morning';
        if (hour < 18) return 'afternoon';
        return 'evening';
    }

    getDeviceType() {
        const userAgent = navigator.userAgent;
        if (/Mobile|Android|iPhone|iPad/.test(userAgent)) return 'mobile';
        if (/Tablet/.test(userAgent)) return 'tablet';
        return 'desktop';
    }

    getNetworkSpeed() {
        if ('connection' in navigator) {
            const connection = navigator.connection;
            return {
                effectiveType: connection.effectiveType,
                downlink: connection.downlink,
                rtt: connection.rtt
            };
        }
        return null;
    }

    getBatteryLevel() {
        if ('getBattery' in navigator) {
            return navigator.getBattery().then(battery => ({
                level: battery.level,
                charging: battery.charging
            }));
        }
        return null;
    }
}

// Performance Optimizer for efficient processing
class PerformanceOptimizer {
    constructor() {
        this.processingQueue = [];
        this.isProcessing = false;
        this.maxConcurrentTasks = 3;
        this.taskPriorities = new Map();
    }

    addTask(task, priority = 'normal') {
        this.processingQueue.push({ task, priority, timestamp: Date.now() });
        this.taskPriorities.set(task.id, priority);
        this.processQueue();
    }

    async processQueue() {
        if (this.isProcessing) return;
        
        this.isProcessing = true;
        
        // Sort by priority and timestamp
        this.processingQueue.sort((a, b) => {
            const priorityOrder = { 'high': 3, 'normal': 2, 'low': 1 };
            const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
            return priorityDiff !== 0 ? priorityDiff : a.timestamp - b.timestamp;
        });

        const activeTasks = [];
        
        while (this.processingQueue.length > 0 && activeTasks.length < this.maxConcurrentTasks) {
            const { task } = this.processingQueue.shift();
            activeTasks.push(this.executeTask(task));
        }

        if (activeTasks.length > 0) {
            await Promise.allSettled(activeTasks);
        }

        this.isProcessing = false;
        
        // Continue processing if there are more tasks
        if (this.processingQueue.length > 0) {
            setTimeout(() => this.processQueue(), 10);
        }
    }

    async executeTask(task) {
        try {
            performance.mark(`task-${task.id}-start`);
            const result = await task.execute();
            performance.mark(`task-${task.id}-end`);
            performance.measure(`task-${task.id}`, `task-${task.id}-start`, `task-${task.id}-end`);
            return result;
        } catch (error) {
            console.error(`Task ${task.id} failed:`, error);
            throw error;
        }
    }
}

// Export for use in main content script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AdvancedAccessibilityEngine, SmartLearningEngine, ContextAnalyzer, PerformanceOptimizer };
}
