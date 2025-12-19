(function() {
    'use strict';

    const RESERVED_SUFFIXES = ['localhost', 'local', 'lan', 'test', 'example', 'invalid', 'localdomain'];
    const DOMAIN_TEXT_REGEX = /\b((?:xn--)?[a-z0-9-]{1,63}(?:\.(?:xn--)?[a-z0-9-]{1,63})+)\b/gi;

    function isIpAddress(host) {
        if (!host) return false;
        return /^(?:\d{1,3}\.){3}\d{1,3}$/.test(host) || /^\[?[a-f0-9:]+\]?$/i.test(host);
    }

    function normalizeDomain(raw) {
        if (!raw) return '';
        const withoutProtocol = raw.replace(/^https?:\/\//i, '');
        const withoutPath = withoutProtocol.split(/[\/#?]/)[0] || '';
        const withoutPort = withoutPath.split(':')[0] || '';
        return withoutPort.trim().toLowerCase().replace(/\.$/, '');
    }

    function isLikelyDomain(host) {
        if (!host || host.indexOf('.') === -1) return false;
        if (isIpAddress(host)) return false;
        if (RESERVED_SUFFIXES.some(suffix => host === suffix || host.endsWith(`.${suffix}`))) return false;
        const labelPattern = /^(?:xn--)?[a-z0-9-]{1,63}$/;
        return host.split('.').every(part => labelPattern.test(part));
    }

    function addDomain(targetSet, rawDomain) {
        const normalized = normalizeDomain(rawDomain);
        if (isLikelyDomain(normalized)) {
            targetSet.add(normalized);
        }
    }

    const whoisCache = new Map();

    // Extract all domains from the page
    function extractDomains() {
        const domains = new Set();
        const collectFromUrl = (rawUrl) => {
            try {
                const url = new URL(rawUrl, window.location.href);
                addDomain(domains, url.hostname);
            } catch (e) {
                addDomain(domains, rawUrl);
            }
        };

        document.querySelectorAll('a[href]').forEach(link => collectFromUrl(link.href));
        document.querySelectorAll('img[src], source[src], video[src], audio[src], iframe[src]').forEach(el => collectFromUrl(el.src));

        const textContent = document.body.innerText || '';
        let match;
        while ((match = DOMAIN_TEXT_REGEX.exec(textContent)) !== null) {
            addDomain(domains, match[1]);
        }

        return Array.from(domains).sort();
    }

    // Create modal UI
    function createModal(domains) {
        // Remove existing modal if any
        const existing = document.getElementById('domain-whois-modal');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.id = 'domain-whois-modal';
        modal.innerHTML = `<style>
                #domain-whois-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.5);
                    z-index: 999999;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
                }
                #domain-whois-content {
                    background: white;
                    width: 95%;
                    max-width: 1400px;
                    height: 90vh;
                    border-radius: 12px;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
                }
                #domain-whois-header {
                    padding: 20px 30px;
                    background: white;
                    border-bottom: 1px solid #e5e7eb;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                #domain-whois-header h2 {
                    font-size: 20px;
                    font-weight: 600;
                    color: #111827;
                    margin: 0;
                }
                #domain-whois-header p {
                    font-size: 14px;
                    color: #6b7280;
                    margin: 4px 0 0 0;
                }
                #domain-whois-close {
                    background: #f3f4f6;
                    border: none;
                    color: #6b7280;
                    font-size: 20px;
                    width: 32px;
                    height: 32px;
                    border-radius: 6px;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                #domain-whois-close:hover {
                    background: #e5e7eb;
                    color: #111827;
                }
                #domain-whois-body {
                    flex: 1;
                    overflow-y: auto;
                    background: #f9fafb;
                }
                .domain-table {
                    width: 100%;
                    border-collapse: collapse;
                    background: white;
                }
                .domain-row {
                    border-bottom: 1px solid #f3f4f6;
                    transition: background 0.15s;
                }
                .domain-row:hover {
                    background: #f9fafb;
                }
                .domain-row.expanded {
                    background: #eff6ff;
                }
                .domain-cell {
                    padding: 16px 20px;
                    vertical-align: middle;
                    font-size: 14px;
                }
                .cell-expand {
                    width: 40px;
                    cursor: pointer;
                    color: #9ca3af;
                }
                .cell-expand:hover {
                    color: #4b5563;
                }
                .expand-icon {
                    transition: transform 0.2s;
                    display: inline-block;
                }
                .expand-icon.expanded {
                    transform: rotate(90deg);
                }
                .cell-checkbox {
                    width: 50px;
                }
                .cell-checkbox input {
                    width: 16px;
                    height: 16px;
                    cursor: pointer;
                }
                .cell-index {
                    width: 60px;
                    color: #6b7280;
                    font-weight: 500;
                }
                .cell-favicon {
                    width: 60px;
                }
                .domain-favicon {
                    width: 20px;
                    height: 20px;
                    border-radius: 4px;
                }
                .cell-domain {
                    min-width: 250px;
                }
                .domain-name {
                    color: #2563eb;
                    font-weight: 500;
                    text-decoration: none;
                }
                .domain-name:hover {
                    text-decoration: underline;
                }
                .cell-date {
                    width: 180px;
                    color: #059669;
                    font-weight: 500;
                }
                .cell-category {
                    min-width: 200px;
                    color: #6b7280;
                }
                .category-icon {
                    margin-right: 6px;
                    vertical-align: middle;
                }
                .cell-extra {
                    width: 80px;
                    text-align: center;
                    color: #6b7280;
                }
                .domain-details-row {
                    display: none;
                }
                .domain-details-row.show {
                    display: table-row;
                }
                .domain-details-cell {
                    padding: 0;
                    background: #f9fafb;
                    border-bottom: 1px solid #e5e7eb;
                }
                .domain-details {
                    padding: 24px 80px;
                    background: white;
                    margin: 8px 20px;
                    border-radius: 8px;
                    border: 1px solid #e5e7eb;
                }
                .loading {
                    color: #9ca3af;
                    font-style: italic;
                    font-size: 14px;
                }
                .error {
                    color: #dc2626;
                    font-size: 14px;
                }
                .whois-info {
                    line-height: 1.8;
                }
                .whois-row {
                    display: flex;
                    margin-bottom: 10px;
                    font-size: 14px;
                }
                .whois-label {
                    font-weight: 600;
                    min-width: 180px;
                    color: #374151;
                }
                .whois-value {
                    color: #6b7280;
                    flex: 1;
                }
            </style>
            <div id="domain-whois-content">
                <div id="domain-whois-header">
                    <div>
                        <h2>Domain WHOIS Information</h2>
                        <p>Found ${domains.length} domains on this page</p>
                    </div>
                    <button id="domain-whois-close">✕</button>
                </div>
                <div id="domain-whois-body">
                    <table class="domain-table">
                        <tbody id="domain-tbody"></tbody>
                    </table>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Close button
        document.getElementById('domain-whois-close').onclick = () => modal.remove();
        modal.onclick = (e) => {
            if (e.target === modal) modal.remove();
        };

        return document.getElementById('domain-tbody');
    }

    // Render domain list
    function renderDomains(tbody, domains) {
        domains.forEach((domain, index) => {
            // Main row
            const row = document.createElement('tr');
            row.className = 'domain-row';
            row.id = `row-${index}`;
            row.innerHTML = `
                <td class="domain-cell cell-expand">
                    <span class="expand-icon" id="expand-${index}">▶</span>
                </td>
                <td class="domain-cell cell-checkbox">
                    <input type="checkbox" id="check-${index}">
                </td>
                <td class="domain-cell cell-index">${index + 1}</td>
                <td class="domain-cell cell-favicon">
                    <img class="domain-favicon" src="https://www.google.com/s2/favicons?sz=32&domain=${domain}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2220%22 height=%2220%22%3E%3Crect width=%2220%22 height=%2220%22 fill=%22%23e5e7eb%22 rx=%223%22/%3E%3C/svg%3E'">
                </td>
                <td class="domain-cell cell-domain">
                    <a href="https://${domain}" target="_blank" class="domain-name">${domain}</a>
                </td>
                <td class="domain-cell cell-date">
                    <span id="date-${index}"></span>
                </td>
                <td class="domain-cell cell-category">
                    <span id="category-${index}"></span>
                </td>
                <td class="domain-cell cell-extra">
                    <span id="extra-${index}"></span>
                </td>
            `;
            tbody.appendChild(row);

            // Details row
            const detailsRow = document.createElement('tr');
            detailsRow.className = 'domain-details-row';
            detailsRow.id = `details-row-${index}`;
            detailsRow.innerHTML = `
                <td colspan="8" class="domain-details-cell">
                    <div class="domain-details" id="details-${index}">
                        <div class="loading">Loading WHOIS information...</div>
                    </div>
                </td>
            `;
            tbody.appendChild(detailsRow);

            // Toggle details
            const expandCell = row.querySelector('.cell-expand');
            const expandIcon = document.getElementById(`expand-${index}`);
            expandCell.onclick = () => {
                const isExpanded = detailsRow.classList.toggle('show');
                row.classList.toggle('expanded');
                expandIcon.classList.toggle('expanded');

                const details = document.getElementById(`details-${index}`);
                if (isExpanded && details.innerHTML.includes('Loading')) {
                    fetchWhoisInfo(domain, details, index);
                }
            };
        });
    }

    async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), timeoutMs);
        try {
            return await fetch(url, { ...options, signal: controller.signal });
        } finally {
            clearTimeout(id);
        }
    }

    // Get domain category based on domain name
    function getDomainCategory(domain) {
        const categories = {
            'google.com': { icon: '🔍', text: 'Search Engine' },
            'youtube.com': { icon: '📺', text: 'Video Streaming' },
            'facebook.com': { icon: '👥', text: 'Social Media' },
            'twitter.com': { icon: '🐦', text: 'Social Media' },
            'instagram.com': { icon: '📷', text: 'Social Media' },
            'reddit.com': { icon: '💬', text: 'Forum' },
            'amazon.com': { icon: '🛒', text: 'E-commerce' },
            'github.com': { icon: '💻', text: 'Development Platform' },
            'stackoverflow.com': { icon: '💡', text: 'Q&A Community' },
            'cloudflare.com': { icon: '☁️', text: 'Cloud Services' },
            'pornhub.org': { icon: '🔞', text: 'Adult Content' },
            'netflix.com': { icon: '🎬', text: 'Streaming Service' },
            'linkedin.com': { icon: '💼', text: 'Professional Network' }
        };

        // Check exact match
        if (categories[domain]) {
            return categories[domain];
        }

        // Check domain patterns
        if (domain.includes('porn') || domain.includes('xxx') || domain.includes('sex')) {
            return { icon: '🔞', text: 'Adult Content' };
        }
        if (domain.includes('shop') || domain.includes('store') || domain.includes('buy')) {
            return { icon: '🛒', text: 'E-commerce' };
        }
        if (domain.includes('blog') || domain.includes('news')) {
            return { icon: '📰', text: 'News & Media' };
        }
        if (domain.includes('game')) {
            return { icon: '🎮', text: 'Gaming' };
        }
        if (domain.includes('tv') || domain.includes('video') || domain.includes('movie')) {
            return { icon: '📺', text: 'Video & Entertainment' };
        }
        if (domain.includes('cloud') || domain.includes('host')) {
            return { icon: '☁️', text: 'Cloud & Hosting' };
        }

        return { icon: '🌐', text: 'Website' };
    }

    // Fetch WHOIS info
    async function fetchWhoisInfo(domain, detailsDiv, index) {
        const cached = whoisCache.get(domain);
        if (cached) {
            const { dateHtml, extraText, categoryHtml, html } = cached;
            if (dateHtml) {
                const dateEl = document.getElementById(`date-${index}`);
                if (dateEl) dateEl.innerHTML = dateHtml;
            }
            if (extraText) {
                const extraEl = document.getElementById(`extra-${index}`);
                if (extraEl) extraEl.textContent = extraText;
            }
            if (categoryHtml) {
                const categoryEl = document.getElementById(`category-${index}`);
                if (categoryEl) categoryEl.innerHTML = categoryHtml;
            }
            detailsDiv.innerHTML = html;
            return;
        }

        let categoryHtml = '';
        let categoryEl;
        try {
            // Set category immediately
            const category = getDomainCategory(domain);
            categoryEl = document.getElementById(`category-${index}`);
            if (categoryEl) {
                categoryEl.innerHTML = `<span class="category-icon">${category.icon}</span>${category.text}`;
                categoryHtml = categoryEl.innerHTML;
            }

            // Method 1: Using free RDAP API (Recommended)
            const response = await fetchWithTimeout(`https://rdap.org/domain/${domain}`);

            if (!response.ok) {
                throw new Error('WHOIS lookup failed');
            }

            const data = await response.json();

            // Extract registration date
            const regDate = data.events?.find(e => e.eventAction === 'registration')?.eventDate;
            let dateHtml = '';
            let extraText = '';
            if (regDate) {
                const dateEl = document.getElementById(`date-${index}`);
                if (dateEl) {
                    const regDateObj = new Date(regDate);
                    const year = regDateObj.getFullYear();
                    const month = String(regDateObj.getMonth() + 1).padStart(2, '0');
                    const daysOld = Math.floor((new Date() - regDateObj) / (1000 * 60 * 60 * 24));
                    dateHtml = `<span style="color:#16a34a;font-weight:600">(${year}.${month})</span> ${domain}`;
                    dateEl.innerHTML = dateHtml;

                    // Set extra info (days)
                    const extraEl = document.getElementById(`extra-${index}`);
                    if (extraEl) {
                        extraText = `${daysOld}d`;
                        extraEl.textContent = extraText;
                        extraEl.title = `${daysOld} days old`;
                    }
                }
            }

            // Display WHOIS information
            let html = '<div class="whois-info">';

            // Domain name
            html += `<div class="whois-row"><span class="whois-label">🌐 Domain Name:</span><span class="whois-value">${data.ldhName || domain}</span></div>`;

            // Status
            if (data.status) {
                const statusText = data.status.map(s => s.replace(/^client|^server/, '')).join(', ');
                html += `<div class="whois-row"><span class="whois-label">📊 Status:</span><span class="whois-value">${statusText}</span></div>`;
            }

            // Events (dates)
            if (data.events) {
                const eventIcons = {
                    'registration': '📅',
                    'last changed': '🔄',
                    'last update of RDAP database': '💾',
                    'expiration': '⏰'
                };

                data.events.forEach(event => {
                    const eventName = event.eventAction.replace(/([A-Z])/g, ' $1').trim();
                    const eventLabel = eventName.charAt(0).toUpperCase() + eventName.slice(1);
                    const icon = eventIcons[eventName.toLowerCase()] || '📌';
                    const date = new Date(event.eventDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                    });
                    html += `<div class="whois-row"><span class="whois-label">${icon} ${eventLabel}:</span><span class="whois-value">${date}</span></div>`;
                });
            }

            // Nameservers
            if (data.nameservers && data.nameservers.length > 0) {
                const ns = data.nameservers.map(n => n.ldhName).join('<br>');
                html += `<div class="whois-row"><span class="whois-label">🖥️ Nameservers:</span><span class="whois-value">${ns}</span></div>`;
            }

            // Entities (registrar, registrant)
            if (data.entities) {
                const entityIcons = {
                    'registrar': '🏢',
                    'registrant': '👤',
                    'administrative': '👔',
                    'technical': '🔧',
                    'abuse': '🚨'
                };

                data.entities.forEach(entity => {
                    if (entity.roles && entity.roles.length > 0) {
                        const role = entity.roles[0].toLowerCase();
                        const icon = entityIcons[role] || '📝';
                        const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);
                        const name = entity.vcardArray?.[1]?.find(v => v[0] === 'fn')?.[3] || entity.handle;
                        if (name) {
                            html += `<div class="whois-row"><span class="whois-label">${icon} ${roleLabel}:</span><span class="whois-value">${name}</span></div>`;
                        }
                    }
                });
            }

            html += '</div>';
            detailsDiv.innerHTML = html;
            whoisCache.set(domain, {
                html,
                dateHtml,
                extraText,
                categoryHtml
            });

        } catch (error) {
            // Fallback: Try alternative API
            try {
                const response = await fetch(`https://api.domainsdb.info/v1/domains/search?domain=${domain}&zone=com`);
                const data = await response.json();

                if (data.domains && data.domains.length > 0) {
                    const domainInfo = data.domains[0];
                    let html = '<div class="whois-info">';
                    html += `<div class="whois-row"><span class="whois-label">🌐 Domain:</span><span class="whois-value">${domainInfo.domain}</span></div>`;
                    let dateHtml = '';
                    let extraText = '';
                    if (domainInfo.create_date) {
                        html += `<div class="whois-row"><span class="whois-label">📅 Created:</span><span class="whois-value">${domainInfo.create_date}</span></div>`;

                        // Update date in header
                        const dateEl = document.getElementById(`date-${index}`);
                        if (dateEl) {
                            const regDateObj = new Date(domainInfo.create_date);
                            const year = regDateObj.getFullYear();
                            const month = String(regDateObj.getMonth() + 1).padStart(2, '0');
                            const daysOld = Math.floor((new Date() - regDateObj) / (1000 * 60 * 60 * 24));
                            dateHtml = `<span style="color:#16a34a;font-weight:600">(${year}.${month})</span> ${domain}`;
                            dateEl.innerHTML = dateHtml;

                            const extraEl = document.getElementById(`extra-${index}`);
                            if (extraEl) {
                                extraText = `${daysOld}d`;
                                extraEl.textContent = extraText;
                            }
                        }
                    }
                    if (domainInfo.update_date) {
                        html += `<div class="whois-row"><span class="whois-label">🔄 Updated:</span><span class="whois-value">${domainInfo.update_date}</span></div>`;
                    }
                    html += '</div>';
                    detailsDiv.innerHTML = html;
                    whoisCache.set(domain, {
                        html,
                        dateHtml,
                        extraText,
                        categoryHtml
                    });
                } else {
                    throw new Error('No data found');
                }
            } catch (fallbackError) {
                const reason = fallbackError?.name === 'AbortError' ? 'Request timed out or was blocked' : 'Domain may not be registered or API is unavailable';
                detailsDiv.innerHTML = `<div class="error">❌ Failed to fetch WHOIS information. ${reason}.</div>
                    <div style="margin-top: 12px; font-size: 13px; color: #6b7280;">
                        <a href="https://who.is/whois/${domain}" target="_blank" style="color: #2563eb; text-decoration: none;">🔗 Check on who.is →</a>
                    </div>`;
                whoisCache.set(domain, {
                    html: detailsDiv.innerHTML,
                    dateHtml: '',
                    extraText: '',
                    categoryHtml
                });
            }
        }
    }

    // Main execution
    const domains = extractDomains();
    if (domains.length === 0) {
        alert('No domains found on this page.');
        return;
    }

    const container = createModal(domains);
    renderDomains(container, domains);

})();

