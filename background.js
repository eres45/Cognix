// Cognix Background Service Worker

class CognixBackground {
    constructor() {
        this.init();
    }

    init() {
        // Handle extension installation
        chrome.runtime.onInstalled.addListener((details) => {
            this.handleInstallation(details);
        });

        // Handle tab updates
        chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
            this.handleTabUpdate(tabId, changeInfo, tab);
        });

        // Handle messages from content scripts and popup
        chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
            this.handleMessage(message, sender, sendResponse);
        });

        // Handle context menu
        this.setupContextMenu();

        console.log('🧠 Cognix background service initialized');
    }

    handleInstallation(details) {
        if (details.reason === 'install') {
            // Set default settings
            chrome.storage.sync.set({
                cognixSettings: {
                    simplifyText: true,
                    generateAltText: true,
                    audioDescriptions: true,
                    navigationHints: true,
                    accessibilityLevel: 2,
                    autoEnhance: false
                }
            });

            // Initialize stats
            chrome.storage.local.set({
                cognixStats: {
                    totalElements: 0,
                    totalTimeSaved: 0,
                    sessionsCount: 0,
                    installDate: Date.now()
                }
            });

            // Open welcome page
            chrome.tabs.create({
                url: chrome.runtime.getURL('welcome.html')
            });

            console.log('🎉 Cognix installed successfully');
        }
    }

    handleTabUpdate(tabId, changeInfo, tab) {
        // Auto-enhance if enabled and page is loaded
        if (changeInfo.status === 'complete' && tab.url && !tab.url.startsWith('chrome://')) {
            chrome.storage.sync.get(['cognixSettings'], (result) => {
                if (result.cognixSettings?.autoEnhance) {
                    // Send auto-enhance message to content script
                    chrome.tabs.sendMessage(tabId, {
                        type: 'AUTO_ENHANCE',
                        settings: result.cognixSettings
                    }).catch(() => {
                        // Ignore errors for pages that don't have content script
                    });
                }
            });
        }
    }

    handleMessage(message, sender, sendResponse) {
        switch (message.type) {
            case 'GET_SETTINGS':
                this.getSettings(sendResponse);
                return true; // Keep message channel open

            case 'UPDATE_STATS':
                this.updateStats(message.data);
                break;

            case 'ENHANCEMENT_COMPLETE':
                this.logEnhancement(message.data, sender.tab);
                break;

            case 'ENHANCEMENT_COMPLETE_ADVANCED':
                this.logEnhancement(message.data, sender.tab);
                break;

            case 'GET_TAB_INFO':
                this.getTabInfo(sender.tab.id, sendResponse);
                return true;

            case 'UPDATE_ANALYTICS':
                this.updateAnalytics(message.data);
                break;

            case 'NEURAL_NAVIGATOR_READY':
                this.handleNavigatorReady(message.capabilities, sender.tab);
                break;

            case 'USER_FEEDBACK':
                this.handleUserFeedback(message.feedback, sender.tab);
                break;

            case 'PERFORMANCE_UPDATE':
                this.updatePerformanceMetrics(message.metrics, sender.tab);
                break;

            case 'ERROR_REPORT':
                this.handleErrorReport(message.error, sender.tab);
                break;

            default:
                console.log('Unknown message type:', message.type);
        }
    }

    // Handle Neural Navigator ready signal
    handleNavigatorReady(capabilities, tab) {
        console.log('🚀 Cognix ready on tab:', tab.url);
        
        // Update extension badge to show ready state
        chrome.action.setBadgeText({
            text: '✓',
            tabId: tab.id
        });

        chrome.action.setBadgeBackgroundColor({
            color: '#28a745',
            tabId: tab.id
        });

        // Clear badge after 3 seconds
        setTimeout(() => {
            chrome.action.setBadgeText({
                text: '',
                tabId: tab.id
            });
        }, 3000);
    }

    // Handle user feedback
    handleUserFeedback(feedback, tab) {
        console.log('📝 User feedback received:', feedback);
        
        // Store feedback for analytics
        chrome.storage.local.get(['neuralNavigatorFeedback'], (result) => {
            const feedbackData = result.neuralNavigatorFeedback || [];
            feedbackData.push({
                ...feedback,
                timestamp: Date.now(),
                tabUrl: tab.url,
                tabTitle: tab.title
            });

            // Keep only last 100 feedback entries
            if (feedbackData.length > 100) {
                feedbackData.splice(0, feedbackData.length - 100);
            }

            chrome.storage.local.set({ neuralNavigatorFeedback: feedbackData });
        });
    }

    // Update performance metrics
    updatePerformanceMetrics(metrics, tab) {
        console.log('📊 Performance metrics updated:', metrics);
        
        chrome.storage.local.get(['neuralNavigatorPerformance'], (result) => {
            const performanceData = result.neuralNavigatorPerformance || {
                sessions: [],
                averageProcessingTime: 0,
                totalSessions: 0
            };

            performanceData.sessions.push({
                ...metrics,
                timestamp: Date.now(),
                tabUrl: tab.url
            });

            // Keep only last 50 sessions
            if (performanceData.sessions.length > 50) {
                performanceData.sessions.splice(0, performanceData.sessions.length - 50);
            }

            // Update averages
            performanceData.totalSessions++;
            const totalTime = performanceData.sessions.reduce((sum, session) => sum + (session.processingTime || 0), 0);
            performanceData.averageProcessingTime = totalTime / performanceData.sessions.length;

            chrome.storage.local.set({ neuralNavigatorPerformance: performanceData });
        });
    }

    // Handle error reports
    handleErrorReport(error, tab) {
        console.error('🚨 Error reported from content script:', error);
        
        // Store error for debugging
        chrome.storage.local.get(['neuralNavigatorErrors'], (result) => {
            const errorData = result.neuralNavigatorErrors || [];
            errorData.push({
                ...error,
                timestamp: Date.now(),
                tabUrl: tab.url,
                tabTitle: tab.title,
                userAgent: navigator.userAgent
            });

            // Keep only last 20 errors
            if (errorData.length > 20) {
                errorData.splice(0, errorData.length - 20);
            }

            chrome.storage.local.set({ neuralNavigatorErrors: errorData });
        });

        // Show error badge briefly
        chrome.action.setBadgeText({
            text: '!',
            tabId: tab.id
        });

        chrome.action.setBadgeBackgroundColor({
            color: '#dc3545',
            tabId: tab.id
        });

        setTimeout(() => {
            chrome.action.setBadgeText({
                text: '',
                tabId: tab.id
            });
        }, 5000);
    }

    // Update analytics data
    updateAnalytics(data) {
        chrome.storage.local.get(['cognixAnalytics'], (result) => {
            const analytics = result.cognixAnalytics || {
                totalUsage: 0,
                dailyUsage: {},
                featureUsage: {},
                userSatisfaction: 0
            };

            analytics.totalUsage++;
            
            const today = new Date().toDateString();
            analytics.dailyUsage[today] = (analytics.dailyUsage[today] || 0) + 1;

            // Update feature usage
            if (data.featuresUsed) {
                data.featuresUsed.forEach(feature => {
                    analytics.featureUsage[feature] = (analytics.featureUsage[feature] || 0) + 1;
                });
            }

            chrome.storage.local.set({ cognixAnalytics: analytics });
        });
    }

    setupContextMenu() {
        chrome.contextMenus.create({
            id: 'neural-enhance-page',
            title: '🧠 Enhance with Cognix',
            contexts: ['page']
        });

        chrome.contextMenus.create({
            id: 'neural-enhance-selection',
            title: '🧠 Simplify selected text',
            contexts: ['selection']
        });

        chrome.contextMenus.onClicked.addListener((info, tab) => {
            switch (info.menuItemId) {
                case 'neural-enhance-page':
                    chrome.tabs.sendMessage(tab.id, {
                        type: 'ENHANCE_PAGE',
                        settings: { simplifyText: true, generateAltText: true, audioDescriptions: true, navigationHints: true, accessibilityLevel: 2 }
                    });
                    break;
                case 'neural-enhance-selection':
                    chrome.tabs.sendMessage(tab.id, {
                        type: 'ENHANCE_SELECTION',
                        text: info.selectionText
                    });
                    break;
            }
        });
    }

    // Get settings for popup
    getSettings(sendResponse) {
        chrome.storage.sync.get(['cognixSettings'], (result) => {
            sendResponse(result.cognixSettings || {
                simplifyText: true,
                generateAltText: true,
                audioDescriptions: true,
                navigationHints: true,
                accessibilityLevel: 2,
                autoEnhance: false
            });
        });
    }

    // Update stats from content script
    updateStats(data) {
        chrome.storage.local.get(['cognixStats'], (result) => {
            const stats = result.cognixStats || {
                totalElements: 0,
                totalTimeSaved: 0,
                sessionsCount: 0
            };

            stats.totalElements += data.elementsProcessed || 0;
            stats.totalTimeSaved += data.timeSaved || 0;
            stats.sessionsCount += 1;

            chrome.storage.local.set({ cognixStats: stats });
        });
    }

    // Log enhancement completion
    logEnhancement(data, tab) {
        console.log('📊 Enhancement logged:', data);
        
        // Update badge with success indicator
        chrome.action.setBadgeText({
            text: data.elementsProcessed?.toString() || '✓',
            tabId: tab.id
        });

        chrome.action.setBadgeBackgroundColor({
            color: '#28a745',
            tabId: tab.id
        });

        // Clear badge after 5 seconds
        setTimeout(() => {
            chrome.action.setBadgeText({
                text: '',
                tabId: tab.id
            });
        }, 5000);

        // Update stats
        this.updateStats(data);
    }

    // Get tab information
    getTabInfo(tabId, sendResponse) {
        chrome.tabs.get(tabId, (tab) => {
            sendResponse({
                url: tab.url,
                title: tab.title,
                id: tab.id
            });
        });
    }
}

// Initialize background service
new CognixBackground();

// Handle keyboard shortcuts
chrome.commands.onCommand.addListener((command) => {
    switch (command) {
        case 'enhance-page':
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                if (tabs[0]) {
                    chrome.storage.sync.get(['cognixSettings'], (result) => {
                        chrome.tabs.sendMessage(tabs[0].id, {
                            type: 'ENHANCE_PAGE',
                            settings: result.cognixSettings || {}
                        });
                    });
                }
            });
            break;

        case 'toggle-accessibility-level':
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                if (tabs[0]) {
                    chrome.tabs.sendMessage(tabs[0].id, {
                        type: 'TOGGLE_ACCESSIBILITY_LEVEL'
                    });
                }
            });
            break;
    }
});

// Periodic cleanup and maintenance
setInterval(() => {
    // Clean up old data, update stats, etc.
    chrome.storage.local.get(['cognixStats'], (result) => {
        if (result.cognixStats) {
            const stats = result.cognixStats;
            const daysSinceInstall = (Date.now() - (stats.installDate || Date.now())) / (1000 * 60 * 60 * 24);
            
            // Log usage statistics for debugging
            console.log(`📊 Cognix Stats: ${stats.totalElements} elements enhanced, ${stats.totalTimeSaved}s saved, ${Math.floor(daysSinceInstall)} days active`);
        }
    });
}, 60000); // Run every minute
