class CognixPopup {
    constructor() {
        // UI Elements
        this.enhanceBtn = document.getElementById('enhanceBtn');
        this.statusText = document.getElementById('statusText');
        this.statusIndicator = document.getElementById('statusIndicator');
        this.enhancedElements = document.getElementById('enhancedElements');
        this.timesSaved = document.getElementById('timesSaved');
        
        // Advanced Features
        this.isVoiceEnabled = false;
        this.currentTab = null;
        this.realTimeStats = {
            sessionsToday: 0,
            elementsEnhanced: 0,
            timeSaved: 0,
            userSatisfaction: 0
        };
        this.notifications = [];
        this.animationQueue = [];
        
        // Performance Monitoring
        this.performanceMetrics = {
            popupLoadTime: 0,
            enhancementSpeed: 0,
            memoryUsage: 0
        };
        
        this.init();
    }

    async init() {
        const startTime = performance.now();
        
        try {
            // Initialize UI event listeners
            this.setupEventListeners();
            
            // Load user data and preferences
            await this.loadUserData();
            
            // Initialize advanced features
            await this.initializeAdvancedFeatures();
            
            // Setup real-time communication
            this.setupMessageHandling();
            
            // Initialize analytics
            this.initializeAnalytics();
            
            // Setup keyboard shortcuts
            this.setupKeyboardShortcuts();
            
            // Start real-time updates
            this.startRealTimeUpdates();
            
            // Show welcome animation
            this.playWelcomeAnimation();
            
            // Record performance metrics
            this.performanceMetrics.popupLoadTime = performance.now() - startTime;
            
            console.log('🎉 Cognix Popup initialized with advanced features');
            
        } catch (error) {
            console.error('Popup initialization failed:', error);
            this.handleInitializationError(error);
        }
    }

    // Setup event listeners
    setupEventListeners() {
        this.enhanceBtn.addEventListener('click', () => this.enhancePage());
        
        // Setup toggle listeners
        document.querySelectorAll('input[type="checkbox"]').forEach(input => {
            input.addEventListener('change', () => this.saveSettings());
        });
        
        // Setup slider listener
        const levelSlider = document.getElementById('levelSlider');
        if (levelSlider) {
            levelSlider.addEventListener('input', () => this.saveSettings());
        }
    }

    // Initialize advanced features
    async initializeAdvancedFeatures() {
        try {
            console.log('🚀 Advanced features initialized');
        } catch (error) {
            console.error('Failed to initialize advanced features:', error);
        }
    }

    // Setup message handling
    setupMessageHandling() {
        chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
            switch (message.type) {
                case 'ENHANCEMENT_COMPLETE':
                    this.updateEnhancementStatus(message.data);
                    break;
                case 'ENHANCEMENT_COMPLETE_ADVANCED':
                    this.updateEnhancementStatus(message.data);
                    break;
            }
        });
    }

    // Initialize analytics
    initializeAnalytics() {
        this.analyticsData = {
            popupOpenTime: Date.now(),
            interactions: []
        };
    }

    // Setup keyboard shortcuts
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl+Shift+E: Enhance page
            if (e.ctrlKey && e.shiftKey && e.key === 'E') {
                e.preventDefault();
                this.enhancePage();
            }
            
            // Ctrl+Shift+S: Toggle settings
            if (e.ctrlKey && e.shiftKey && e.key === 'S') {
                e.preventDefault();
                this.toggleAdvancedSettings();
            }
            
            // Ctrl+Shift+A: Toggle accessibility level
            if (e.ctrlKey && e.shiftKey && e.key === 'A') {
                e.preventDefault();
                this.cycleAccessibilityLevel();
            }
        });
    }

    // Start real-time updates
    startRealTimeUpdates() {
        setInterval(() => {
            this.updateRealTimeStats();
        }, 5000);
    }

    // Play welcome animation
    playWelcomeAnimation() {
        const container = document.querySelector('.container');
        if (container) {
            container.style.animation = 'containerSlideIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        }
    }

    // Generate session ID
    generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Handle initialization error
    handleInitializationError(error) {
        console.error('Popup initialization error:', error);
        this.setStatusAnimated('Initialization failed', 'error');
    }

    // Handle enhancement error (basic version)
    handleEnhancementError(error) {
        console.error('Enhancement error:', error);
        
        let userMessage = 'Enhancement failed';
        let suggestion = '';

        // Provide specific error messages
        if (error.message.includes('No active tab')) {
            userMessage = 'No active tab found';
            suggestion = 'Please refresh the page and try again';
        } else if (error.message.includes('AI')) {
            userMessage = 'AI service unavailable';
            suggestion = 'Basic enhancements are still available';
        } else if (error.message.includes('network')) {
            userMessage = 'Network error';
            suggestion = 'Check your internet connection';
        }

        this.setStatusAnimated(userMessage, 'error');
        this.resetButtonAnimated();

        // Show detailed error notification
        this.showDetailedErrorNotification(userMessage, suggestion);
    }

    // Animate button to loading
    animateButtonToLoading() {
        this.enhanceBtn.disabled = true;
        this.enhanceBtn.classList.add('loading');
        this.enhanceBtn.innerHTML = '<span class="btn-icon">⚡</span>Processing...';
    }

    // Show success animation
    showSuccessAnimation() {
        console.log('✅ Enhancement successful');
    }

    // Save settings
    async saveSettings() {
        try {
            const settings = await this.getAdvancedSettings();
            await chrome.storage.sync.set({
                cognixSettings: settings
            });
        } catch (error) {
            console.error('Failed to save settings:', error);
        }
    }

    async enhancePage() {
        const enhancementStart = performance.now();
        
        try {
            // Animate button to loading state
            this.animateButtonToLoading();
            
            // Update status with animation
            this.setStatusAnimated('Analyzing page structure...', 'processing');
            
            // Get current tab with error handling
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            this.currentTab = tab;
            
            if (!tab) {
                throw new Error('No active tab found');
            }
            
            // Get user settings and preferences
            const settings = await this.getAdvancedSettings();
            
            // Show progress updates
            setTimeout(() => this.setStatusAnimated('Initializing AI engines...', 'processing'), 500);
            setTimeout(() => this.setStatusAnimated('Processing accessibility enhancements...', 'processing'), 1000);
            
            // Send enhanced message to content script
            const response = await chrome.tabs.sendMessage(tab.id, {
                type: 'ENHANCE_PAGE',
                settings: settings,
                timestamp: Date.now(),
                sessionId: this.generateSessionId()
            });
            
            // Track performance
            this.performanceMetrics.enhancementSpeed = performance.now() - enhancementStart;
            
            // Show success animation
            this.showSuccessAnimation();
            
        } catch (error) {
            console.error('Enhancement failed:', error);
            this.handleEnhancementError(error);
        }
    }

    async getAdvancedSettings() {
        const basicSettings = {
            simplifyText: document.getElementById('simplifyText').checked,
            generateAltText: document.getElementById('generateAltText').checked,
            audioDescriptions: document.getElementById('audioDescriptions').checked,
            navigationHints: document.getElementById('navigationHints').checked,
            accessibilityLevel: parseInt(document.getElementById('levelSlider').value)
        };
        
        // Get advanced preferences from storage
        const advancedPrefs = await chrome.storage.sync.get([
            'cognixAdvanced',
            'cognixPersonalization'
        ]);
        
        return {
            ...basicSettings,
            advanced: advancedPrefs.cognixAdvanced || {
                voiceCommands: true,
                gestureControls: false,
                smartLearning: true,
                contextAwareness: true,
                performanceMode: 'balanced',
                privacyLevel: 'standard'
            },
            personalization: advancedPrefs.cognixPersonalization || {
                preferredLanguage: 'en',
                disabilityProfile: 'general',
                customizations: {},
                learningEnabled: true
            },
            session: {
                tabUrl: this.currentTab?.url,
                timestamp: Date.now(),
                userAgent: navigator.userAgent,
                screenResolution: `${screen.width}x${screen.height}`
            }
        };
    }

    setStatusAnimated(text, type = 'ready') {
        // Animate text change
        this.statusText.style.transform = 'translateY(-10px)';
        this.statusText.style.opacity = '0';
        
        setTimeout(() => {
            this.statusText.textContent = text;
            this.statusText.style.transform = 'translateY(0)';
            this.statusText.style.opacity = '1';
        }, 150);
        
        const statusCard = document.querySelector('.status-card');
        const statusDot = document.querySelector('.status-dot');
        
        // Remove existing classes with animation
        statusCard.classList.remove('processing', 'success', 'error');
        statusDot.classList.remove('processing', 'success', 'error');
        
        // Add new class with delay for smooth transition
        setTimeout(() => {
            if (type !== 'ready') {
                statusCard.classList.add(type);
                statusDot.classList.add(type);
            }
        }, 100);
        
        // Add ripple effect
        this.addRippleEffect(statusCard);
    }

    updateEnhancementStatus(data) {
        // Animate success state
        this.setStatusAnimated(`Enhanced ${data.elementsProcessed} elements`, 'success');
        
        // Animate counter updates
        this.animateCounterUpdate(this.enhancedElements, data.elementsProcessed);
        this.animateCounterUpdate(this.timesSaved, data.timeSaved, 's');
        
        // Update real-time stats
        this.realTimeStats.elementsEnhanced += data.elementsProcessed;
        this.realTimeStats.timeSaved += data.timeSaved;
        this.realTimeStats.sessionsToday += 1;
        
        // Save enhanced stats
        this.saveAdvancedStats(data);
        
        // Show celebration animation
        this.showCelebrationAnimation(data);
        
        // Reset button with animation
        this.resetButtonAnimated();
        
        // Show smart notification
        this.showSmartNotification(data);
        
        // Show feedback prompt for significant enhancements
        this.showFeedbackPrompt(data);
    }

    resetButtonAnimated() {
        // Animate button reset
        this.enhanceBtn.classList.add('success-pulse');
        
        setTimeout(() => {
            this.enhanceBtn.disabled = false;
            this.enhanceBtn.classList.remove('loading', 'success-pulse');
            this.enhanceBtn.innerHTML = '<span class="btn-icon">✨</span>Enhance This Page';
            
            // Add success checkmark briefly
            const checkmark = document.createElement('span');
            checkmark.innerHTML = '✅';
            checkmark.style.cssText = `
                position: absolute;
                top: -10px;
                right: -10px;
                font-size: 20px;
                animation: checkmarkPop 1s ease-out;
            `;
            
            this.enhanceBtn.appendChild(checkmark);
            
            setTimeout(() => checkmark.remove(), 1000);
        }, 500);
    }

    async loadUserData() {
        try {
            const data = await chrome.storage.sync.get([
                'cognixSettings',
                'cognixAdvanced',
                'cognixPersonalization',
                'cognixAnalytics'
            ]);
            
            // Load basic settings
            if (data.cognixSettings) {
                const settings = data.cognixSettings;
                document.getElementById('simplifyText').checked = settings.simplifyText ?? true;
                document.getElementById('generateAltText').checked = settings.generateAltText ?? true;
                document.getElementById('audioDescriptions').checked = settings.audioDescriptions ?? true;
                document.getElementById('navigationHints').checked = settings.navigationHints ?? true;
                document.getElementById('levelSlider').value = settings.accessibilityLevel ?? 2;
            }
            
            // Load analytics data
            if (data.cognixAnalytics) {
                this.realTimeStats = { ...this.realTimeStats, ...data.cognixAnalytics };
            }
            
            // Setup auto-save with debouncing
            this.setupAutoSave();
            
            console.log('📊 User data loaded successfully');
            
        } catch (error) {
            console.error('Failed to load user data:', error);
        }
    }

    async updateRealTimeStats() {
        try {
            const data = await chrome.storage.local.get(['cognixStats']);
            
            if (data.cognixStats) {
                const stats = data.cognixStats;
                
                // Animate counter updates
                this.animateCounterUpdate(this.enhancedElements, stats.totalElements || 0);
                this.animateCounterUpdate(this.timesSaved, stats.totalTimeSaved || 0, 's');
                
                // Update real-time metrics
                this.realTimeStats = {
                    ...this.realTimeStats,
                    elementsEnhanced: stats.totalElements || 0,
                    timeSaved: stats.totalTimeSaved || 0,
                    sessionsToday: stats.sessionsToday || 0,
                    userSatisfaction: stats.userSatisfaction || 0
                };
                
                // Update progress indicators
                this.updateProgressIndicators();
            }
        } catch (error) {
            console.error('Failed to update stats:', error);
        }
    }

    async saveAdvancedStats(newData) {
        try {
            const result = await chrome.storage.local.get(['cognixStats']);
            const currentStats = result.cognixStats || {
                totalElements: 0,
                totalTimeSaved: 0,
                sessionsCount: 0,
                sessionsToday: 0,
                lastSessionDate: null,
                userSatisfaction: 0,
                performanceMetrics: {},
                usagePatterns: {},
                accessibilityImpact: {}
            };

            // Update basic stats
            currentStats.totalElements += newData.elementsProcessed;
            currentStats.totalTimeSaved += newData.timeSaved;
            currentStats.sessionsCount += 1;
            
            // Update daily stats
            const today = new Date().toDateString();
            if (currentStats.lastSessionDate !== today) {
                currentStats.sessionsToday = 1;
                currentStats.lastSessionDate = today;
            } else {
                currentStats.sessionsToday += 1;
            }
            
            // Update performance metrics
            currentStats.performanceMetrics = {
                ...currentStats.performanceMetrics,
                lastEnhancementSpeed: this.performanceMetrics.enhancementSpeed,
                averageProcessingTime: this.calculateAverageProcessingTime(newData.timeSaved),
                memoryUsage: this.performanceMetrics.memoryUsage
            };
            
            // Update usage patterns
            currentStats.usagePatterns = this.updateUsagePatterns(currentStats.usagePatterns, newData);
            
            // Save to storage
            await chrome.storage.local.set({ cognixStats: currentStats });
            
            // Update analytics
            this.updateAnalytics(currentStats);
            
        } catch (error) {
            console.error('Failed to save advanced stats:', error);
        }
    }

    // Missing utility methods implementation
    addRippleEffect(element) {
        if (!element) return;
        
        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        ripple.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }

    animateCounterUpdate(element, targetValue, suffix = '') {
        if (!element) return;
        
        const currentValue = parseInt(element.textContent) || 0;
        const increment = (targetValue - currentValue) / 20;
        let current = currentValue;

        const animation = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= targetValue) || (increment < 0 && current <= targetValue)) {
                current = targetValue;
                clearInterval(animation);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 50);
    }

    showCelebrationAnimation(data) {
        // Simple celebration effect
        const celebration = document.createElement('div');
        celebration.innerHTML = '🎉';
        celebration.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 48px;
            z-index: 10000;
            animation: celebrationPop 1s ease-out;
            pointer-events: none;
        `;
        
        document.body.appendChild(celebration);
        setTimeout(() => celebration.remove(), 1000);
    }

    showSmartNotification(data) {
        const notification = document.createElement('div');
        notification.className = 'smart-notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        
        notification.textContent = `Enhanced ${data.elementsProcessed} elements successfully!`;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    setupAutoSave() {
        let saveTimeout;
        
        document.querySelectorAll('input').forEach(input => {
            input.addEventListener('change', () => {
                clearTimeout(saveTimeout);
                saveTimeout = setTimeout(async () => {
                    await this.saveSettings();
                }, 1000);
            });
        });
    }

    calculateAverageProcessingTime(newTime) {
        return newTime; // Simplified implementation
    }

    updateUsagePatterns(patterns, newData) {
        const hour = new Date().getHours();
        patterns.hourlyUsage = patterns.hourlyUsage || {};
        patterns.hourlyUsage[hour] = (patterns.hourlyUsage[hour] || 0) + 1;
        return patterns;
    }

    updateAnalytics(stats) {
        // Send analytics to background
        chrome.runtime.sendMessage({
            type: 'UPDATE_ANALYTICS',
            data: stats
        }).catch(() => {
            // Ignore errors if background script is not available
        });
    }

    updateProgressIndicators() {
        // Update any progress indicators in the UI
        console.log('Progress indicators updated');
    }

    // Add user feedback system
    showFeedbackPrompt(data) {
        // Only show feedback prompt after successful enhancements
        if (data.elementsProcessed > 5) {
            setTimeout(() => {
                this.createFeedbackModal();
            }, 2000);
        }
    }

    createFeedbackModal() {
        const modal = document.createElement('div');
        modal.className = 'feedback-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10001;
        `;

        modal.innerHTML = `
            <div style="background: white; padding: 20px; border-radius: 12px; max-width: 300px; text-align: center;">
                <h3 style="margin: 0 0 15px 0; color: #333;">How was your experience?</h3>
                <div style="display: flex; gap: 10px; justify-content: center; margin-bottom: 15px;">
                    <button class="feedback-btn" data-rating="5" style="font-size: 24px; background: none; border: none; cursor: pointer;">😍</button>
                    <button class="feedback-btn" data-rating="4" style="font-size: 24px; background: none; border: none; cursor: pointer;">😊</button>
                    <button class="feedback-btn" data-rating="3" style="font-size: 24px; background: none; border: none; cursor: pointer;">😐</button>
                    <button class="feedback-btn" data-rating="2" style="font-size: 24px; background: none; border: none; cursor: pointer;">😕</button>
                    <button class="feedback-btn" data-rating="1" style="font-size: 24px; background: none; border: none; cursor: pointer;">😞</button>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" style="background: #6c757d; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer;">Skip</button>
            </div>
        `;

        // Add feedback handlers
        modal.querySelectorAll('.feedback-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const rating = parseInt(e.target.dataset.rating);
                this.submitFeedback(rating);
                modal.remove();
            });
        });

        document.body.appendChild(modal);
    }

    submitFeedback(rating) {
        chrome.runtime.sendMessage({
            type: 'USER_FEEDBACK',
            feedback: {
                rating: rating,
                timestamp: Date.now(),
                version: '1.0.0'
            }
        });

        // Show thank you message
        this.showThankYouMessage(rating);
    }

    showThankYouMessage(rating) {
        const message = document.createElement('div');
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #28a745;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        
        message.textContent = rating >= 4 ? 
            'Thank you! We\'re glad you enjoyed Cognix! 🎉' : 
            'Thank you for your feedback! We\'ll work to improve your experience.';
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => message.remove(), 300);
        }, 3000);
    }


    showDetailedErrorNotification(message, suggestion) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #dc3545;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 10000;
            max-width: 300px;
            box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);
        `;
        
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px;">
                <span style="font-size: 18px;">⚠️</span>
                <strong>${message}</strong>
            </div>
            ${suggestion ? `<div style="font-size: 12px; opacity: 0.9;">${suggestion}</div>` : ''}
            <button onclick="this.parentElement.remove()" style="position: absolute; top: 5px; right: 8px; background: none; border: none; color: white; font-size: 16px; cursor: pointer;">×</button>
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 8000);
    }



    toggleAdvancedSettings() {
        // Toggle advanced settings panel visibility
        const advancedPanel = document.querySelector('.advanced-settings');
        if (advancedPanel) {
            advancedPanel.style.display = advancedPanel.style.display === 'none' ? 'block' : 'none';
        }
    }

    cycleAccessibilityLevel() {
        const levelSlider = document.getElementById('levelSlider');
        if (levelSlider) {
            let currentLevel = parseInt(levelSlider.value);
            currentLevel = currentLevel >= 4 ? 1 : currentLevel + 1;
            levelSlider.value = currentLevel;
            this.saveSettings();
            
            // Show level change notification
            this.showLevelChangeNotification(currentLevel);
        }
    }

    showLevelChangeNotification(level) {
        const levelNames = {
            1: 'Basic',
            2: 'Standard', 
            3: 'Enhanced',
            4: 'Maximum'
        };
        
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #17a2b8;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
        `;
        
        notification.textContent = `Accessibility Level: ${levelNames[level]}`;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// Initialize popup when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CognixPopup();
});

// Add CSS for dynamic status states
const style = document.createElement('style');
style.textContent = `
    .status-card.processing {
        border-left-color: #ffc107;
        background: #fff8e1;
    }
    
    .status-card.success {
        border-left-color: #28a745;
        background: #d4edda;
    }
    
    .status-card.error {
        border-left-color: #dc3545;
        background: #f8d7da;
    }
    
    .status-dot.processing {
        background: #ffc107;
    }
    
    .status-dot.success {
        background: #28a745;
    }
    
    .status-dot.error {
        background: #dc3545;
    }
`;
document.head.appendChild(style);
