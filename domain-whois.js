(function() {
    'use strict';

    // Extract all domains from the page
    function extractDomains() {
        const domains = new Set();
        const domainRegex = /(?:https?:\/\/)?(?:www\.)?([a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)/gi;
        
        // Extract from links
        document.querySelectorAll('a[href]').forEach(link => {
            const href = link.href;
            const match = href.match(/^https?:\/\/([^\/\?#:]+)/);
            if (match) domains.add(match[1]);
        });
        
        // Extract from text content
        const textContent = document.body.innerText;
        let match;
        while ((match = domainRegex.exec(textContent)) !== null) {
            domains.add(match[1]);
        }
        
        // Extract from images
        document.querySelectorAll('img[src]').forEach(img => {
            const match = img.src.match(/^https?:\/\/([^\/\?#:]+)/);
            if (match) domains.add(match[1]);
        });
        
        return Array.from(domains).filter(d => d.includes('.'));
    }

    // Create modal UI
    function createModal(domains) {
        // Remove existing modal if any
        const existing = document.getElementById('domain-whois-modal');
        if (existing) existing.remove();

        const modal = document.createElement('div');
        modal.id = 'domain-whois-modal';
        modal.innerHTML = `
            <style>
                #domain-whois-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.7);
                    z-index: 999999;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
                }
                #domain-whois-content {
                    background: white;
                    width: 90%;
                    max-width: 1200px;
                    height: 80vh;
                    border-radius: 8px;
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
                }
                #domain-whois-header {
                    padding: 20px;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                #domain-whois-close {
                    background: rgba(255,255,255,0.2);
                    border: none;
                    color: white;
                    font-size: 24px;
                    width: 32px;
                    height: 32px;
                    border-radius: 4px;
                    cursor: pointer;
                }
                #domain-whois-close:hover {
                    background: rgba(255,255,255,0.3);
                }
                #domain-whois-body {
                    flex: 1;
                    overflow-y: auto;
                    padding: 20px;
                }
                .domain-item {
                    border: 1px solid #e0e0e0;
                    border-radius: 6px;
                    margin-bottom: 12px;
                    overflow: hidden;
                    transition: box-shadow 0.2s;
                }
                .domain-item:hover {
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }
                .domain-header {
                    padding: 12px 16px;
                    background: #f5f5f5;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
                .domain-header:hover {
                    background: #efefef;
                }
                .domain-index {
                    font-weight: bold;
                    color: #666;
                    min-width: 40px;
                }
                .domain-favicon {
                    width: 16px;
                    height: 16px;
                    flex-shrink: 0;
                }
                .domain-name {
                    flex: 1;
                    font-weight: 500;
                    color: #1976d2;
                }
                .domain-date {
                    color: #2e7d32;
                    font-size: 14px;
                }
                .domain-category {
                    color: #666;
                    font-size: 14px;
                }
                .domain-details {
                    padding: 16px;
                    background: white;
                    display: none;
                    border-top: 1px solid #e0e0e0;
                }
                .domain-details.show {
                    display: block;
                }
                .loading {
                    color: #999;
                    font-style: italic;
                }
                .error {
                    color: #d32f2f;
                }
                .whois-info {
                    line-height: 1.6;
                }
                .whois-row {
                    display: flex;
                    margin-bottom: 8px;
                }
                .whois-label {
                    font-weight: 600;
                    min-width: 150px;
                    color: #555;
                }
                .whois-value {
                    color: #333;
                }
            </style>
            <div id="domain-whois-content">
                <div id="domain-whois-header">
                    <div>
                        <h2 style="margin: 0;">Domain WHOIS Information</h2>
                        <p style="margin: 5px 0 0 0; opacity: 0.9;">Found ${domains.length} domains</p>
                    </div>
                    <button id="domain-whois-close">&times;</button>
                </div>
                <div id="domain-whois-body"></div>
            </div>
        `;

        document.body.appendChild(modal);

        // Close button
        document.getElementById('domain-whois-close').onclick = () => modal.remove();
        modal.onclick = (e) => {
            if (e.target === modal) modal.remove();
        };

        return document.getElementById('domain-whois-body');
    }

    // Render domain list
    function renderDomains(container, domains) {
        domains.forEach((domain, index) => {
            const item = document.createElement('div');
            item.className = 'domain-item';
            item.innerHTML = `
                <div class="domain-header" data-domain="${domain}">
                    <span class="domain-index">${index + 1}</span>
                    <img class="domain-favicon" src="https://www.google.com/s2/favicons?domain=${domain}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22%3E%3Crect width=%2216%22 height=%2216%22 fill=%22%23ccc%22/%3E%3C/svg%3E'">
                    <span class="domain-name">${domain}</span>
                    <span class="domain-date" id="date-${index}"></span>
                    <span class="domain-category" id="category-${index}"></span>
                </div>
                <div class="domain-details" id="details-${index}">
                    <div class="loading">Loading WHOIS information...</div>
                </div>
            `;
            container.appendChild(item);

            // Toggle details
            const header = item.querySelector('.domain-header');
            const details = item.querySelector('.domain-details');
            header.onclick = () => {
                const isShown = details.classList.toggle('show');
                if (isShown && details.innerHTML.includes('Loading')) {
                    fetchWhoisInfo(domain, details, index);
                }
            };
        });
    }

    // Fetch WHOIS info
    async function fetchWhoisInfo(domain, detailsDiv, index) {
        try {
            // Method 1: Using free RDAP API (Recommended)
            const response = await fetch(`https://rdap.org/domain/${domain}`);

            if (!response.ok) {
                throw new Error('WHOIS lookup failed');
            }

            const data = await response.json();

            // Extract registration date
            const regDate = data.events?.find(e => e.eventAction === 'registration')?.eventDate;
            if (regDate) {
                const dateEl = document.getElementById(`date-${index}`);
                if (dateEl) {
                    const year = new Date(regDate).getFullYear();
                    const daysOld = Math.floor((new Date() - new Date(regDate)) / (1000 * 60 * 60 * 24));
                    dateEl.textContent = `(${year}.${String(new Date(regDate).getMonth() + 1).padStart(2, '0')}) ${daysOld} days`;
                }
            }

            // Display WHOIS information
            let html = '<div class="whois-info">';

            // Domain name
            html += `<div class="whois-row"><span class="whois-label">Domain:</span><span class="whois-value">${data.ldhName || domain}</span></div>`;

            // Status
            if (data.status) {
                html += `<div class="whois-row"><span class="whois-label">Status:</span><span class="whois-value">${data.status.join(', ')}</span></div>`;
            }

            // Events (dates)
            if (data.events) {
                data.events.forEach(event => {
                    const eventName = event.eventAction.replace(/([A-Z])/g, ' $1').trim();
                    const date = new Date(event.eventDate).toLocaleDateString();
                    html += `<div class="whois-row"><span class="whois-label">${eventName.charAt(0).toUpperCase() + eventName.slice(1)}:</span><span class="whois-value">${date}</span></div>`;
                });
            }

            // Nameservers
            if (data.nameservers) {
                const ns = data.nameservers.map(n => n.ldhName).join(', ');
                html += `<div class="whois-row"><span class="whois-label">Nameservers:</span><span class="whois-value">${ns}</span></div>`;
            }

            // Entities (registrar, registrant)
            if (data.entities) {
                data.entities.forEach(entity => {
                    const role = entity.roles ? entity.roles.join(', ') : 'Entity';
                    const name = entity.vcardArray?.[1]?.find(v => v[0] === 'fn')?.[3] || entity.handle;
                    if (name) {
                        html += `<div class="whois-row"><span class="whois-label">${role}:</span><span class="whois-value">${name}</span></div>`;
                    }
                });
            }

            html += '</div>';
            detailsDiv.innerHTML = html;

        } catch (error) {
            // Fallback: Try alternative API
            try {
                const response = await fetch(`https://api.domainsdb.info/v1/domains/search?domain=${domain}&zone=com`);
                const data = await response.json();

                if (data.domains && data.domains.length > 0) {
                    const domainInfo = data.domains[0];
                    let html = '<div class="whois-info">';
                    html += `<div class="whois-row"><span class="whois-label">Domain:</span><span class="whois-value">${domainInfo.domain}</span></div>`;
                    if (domainInfo.create_date) {
                        html += `<div class="whois-row"><span class="whois-label">Created:</span><span class="whois-value">${domainInfo.create_date}</span></div>`;

                        // Update date in header
                        const dateEl = document.getElementById(`date-${index}`);
                        if (dateEl) {
                            const year = new Date(domainInfo.create_date).getFullYear();
                            const daysOld = Math.floor((new Date() - new Date(domainInfo.create_date)) / (1000 * 60 * 60 * 24));
                            dateEl.textContent = `(${year}.${String(new Date(domainInfo.create_date).getMonth() + 1).padStart(2, '0')}) ${daysOld} days`;
                        }
                    }
                    if (domainInfo.update_date) {
                        html += `<div class="whois-row"><span class="whois-label">Updated:</span><span class="whois-value">${domainInfo.update_date}</span></div>`;
                    }
                    html += '</div>';
                    detailsDiv.innerHTML = html;
                } else {
                    throw new Error('No data found');
                }
            } catch (fallbackError) {
                detailsDiv.innerHTML = `<div class="error">Failed to fetch WHOIS information. Domain may not be registered or API is unavailable.</div>
                    <div style="margin-top: 10px; font-size: 12px; color: #666;">
                        <a href="https://who.is/whois/${domain}" target="_blank" style="color: #1976d2;">Check on who.is →</a>
                    </div>`;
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

