// Performance Optimization Module

/**
 * Lazy load images
 */
export function lazyLoadImages() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for older browsers
        document.querySelectorAll('img[data-src]').forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

/**
 * Request idle callback wrapper
 */
export function runWhenIdle(callback) {
    if ('requestIdleCallback' in window) {
        requestIdleCallback(callback);
    } else {
        setTimeout(callback, 1);
    }
}

/**
 * Preload critical resources
 */
export function preloadResources(urls) {
    urls.forEach(url => {
        const link = document.createElement('link');
        link.rel = 'preload';
        
        if (url.endsWith('.js')) {
            link.as = 'script';
        } else if (url.endsWith('.css')) {
            link.as = 'style';
        } else if (url.match(/\.(woff2?|ttf|otf)$/)) {
            link.as = 'font';
            link.crossOrigin = 'anonymous';
        } else if (url.match(/\.(jpg|jpeg|png|gif|webp|svg)$/)) {
            link.as = 'image';
        }
        
        link.href = url;
        document.head.appendChild(link);
    });
}

/**
 * Virtual scrolling for large lists
 */
export class VirtualScroller {
    constructor(container, items, itemHeight, renderItem) {
        this.container = container;
        this.items = items;
        this.itemHeight = itemHeight;
        this.renderItem = renderItem;
        this.visibleItems = [];
        this.init();
    }

    init() {
        this.container.style.position = 'relative';
        this.container.style.overflow = 'auto';
        
        // Create spacer
        this.spacer = document.createElement('div');
        this.spacer.style.height = `${this.items.length * this.itemHeight}px`;
        this.container.appendChild(this.spacer);
        
        // Create viewport
        this.viewport = document.createElement('div');
        this.viewport.style.position = 'absolute';
        this.viewport.style.top = '0';
        this.viewport.style.left = '0';
        this.viewport.style.width = '100%';
        this.container.appendChild(this.viewport);
        
        this.container.addEventListener('scroll', () => this.update());
        this.update();
    }

    update() {
        const scrollTop = this.container.scrollTop;
        const containerHeight = this.container.clientHeight;
        
        const startIndex = Math.floor(scrollTop / this.itemHeight);
        const endIndex = Math.ceil((scrollTop + containerHeight) / this.itemHeight);
        
        this.visibleItems = this.items.slice(startIndex, endIndex);
        
        // Clear viewport
        this.viewport.innerHTML = '';
        this.viewport.style.transform = `translateY(${startIndex * this.itemHeight}px)`;
        
        // Render visible items
        this.visibleItems.forEach((item, index) => {
            const element = this.renderItem(item, startIndex + index);
            this.viewport.appendChild(element);
        });
    }
}

/**
 * Debounced resize observer
 */
export class DebouncedResizeObserver {
    constructor(callback, delay = 150) {
        this.callback = callback;
        this.delay = delay;
        this.timeout = null;
        
        this.observer = new ResizeObserver(entries => {
            clearTimeout(this.timeout);
            this.timeout = setTimeout(() => {
                this.callback(entries);
            }, this.delay);
        });
    }

    observe(element) {
        this.observer.observe(element);
    }

    unobserve(element) {
        this.observer.unobserve(element);
    }

    disconnect() {
        this.observer.disconnect();
        clearTimeout(this.timeout);
    }
}

/**
 * Memoize expensive functions
 */
export function memoize(fn) {
    const cache = new Map();
    
    return function(...args) {
        const key = JSON.stringify(args);
        
        if (cache.has(key)) {
            return cache.get(key);
        }
        
        const result = fn.apply(this, args);
        cache.set(key, result);
        
        return result;
    };
}

/**
 * Batch DOM updates
 */
export class DOMBatcher {
    constructor() {
        this.reads = [];
        this.writes = [];
        this.scheduled = false;
    }

    read(fn) {
        this.reads.push(fn);
        this.schedule();
    }

    write(fn) {
        this.writes.push(fn);
        this.schedule();
    }

    schedule() {
        if (!this.scheduled) {
            this.scheduled = true;
            requestAnimationFrame(() => this.flush());
        }
    }

    flush() {
        // Execute all reads first
        this.reads.forEach(fn => fn());
        this.reads = [];
        
        // Then execute all writes
        this.writes.forEach(fn => fn());
        this.writes = [];
        
        this.scheduled = false;
    }
}

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Network status monitoring
 */
export class NetworkMonitor {
    constructor(onOnline, onOffline) {
        this.onOnline = onOnline;
        this.onOffline = onOffline;
        
        window.addEventListener('online', () => this.onOnline?.());
        window.addEventListener('offline', () => this.onOffline?.());
    }

    isOnline() {
        return navigator.onLine;
    }

    getConnection() {
        return navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    }

    getEffectiveType() {
        const conn = this.getConnection();
        return conn?.effectiveType || 'unknown';
    }
}

/**
 * Memory usage monitoring (Chrome only)
 */
export function getMemoryUsage() {
    if (performance.memory) {
        return {
            used: Math.round(performance.memory.usedJSHeapSize / 1048576),
            total: Math.round(performance.memory.totalJSHeapSize / 1048576),
            limit: Math.round(performance.memory.jsHeapSizeLimit / 1048576)
        };
    }
    return null;
}

/**
 * Performance metrics
 */
export function getPerformanceMetrics() {
    const perf = performance.getEntriesByType('navigation')[0];
    
    if (!perf) return null;
    
    return {
        dns: Math.round(perf.domainLookupEnd - perf.domainLookupStart),
        tcp: Math.round(perf.connectEnd - perf.connectStart),
        request: Math.round(perf.responseStart - perf.requestStart),
        response: Math.round(perf.responseEnd - perf.responseStart),
        dom: Math.round(perf.domContentLoadedEventEnd - perf.domContentLoadedEventStart),
        load: Math.round(perf.loadEventEnd - perf.loadEventStart),
        total: Math.round(perf.loadEventEnd - perf.fetchStart)
    };
}

export default {
    lazyLoadImages,
    runWhenIdle,
    preloadResources,
    VirtualScroller,
    DebouncedResizeObserver,
    memoize,
    DOMBatcher,
    prefersReducedMotion,
    NetworkMonitor,
    getMemoryUsage,
    getPerformanceMetrics
};

