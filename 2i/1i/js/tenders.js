// Tenders functionality for Designz Scope Website

document.addEventListener('DOMContentLoaded', function() {
    if (getCurrentPage() === 'tenders') {
        initializeTendersPage();
    }
});

// Pagination configuration
const TENDERS_PER_PAGE = 5;
let currentTenderPage = 1;

function initializeTendersPage() {
    loadTenders();
}

function loadTenders() {
    const tenders = getTenders();
    const totalPages = Math.ceil(tenders.length / TENDERS_PER_PAGE);
    const startIndex = (currentTenderPage - 1) * TENDERS_PER_PAGE;
    const endIndex = startIndex + TENDERS_PER_PAGE;
    const currentTenders = tenders.slice(startIndex, endIndex);
    
    displayTenders(currentTenders);
    displayTendersPagination(totalPages);
}

function displayTenders(tenders) {
    const tendersContainer = document.getElementById('tendersList');
    
    if (!tendersContainer) return;
    
    if (tenders.length === 0) {
        tendersContainer.innerHTML = '<div class="no-tenders"><p>No tenders available at the moment.</p></div>';
        return;
    }
    
    tendersContainer.innerHTML = '';
    
    tenders.forEach(tender => {
        const tenderCard = createTenderCard(tender);
        tendersContainer.appendChild(tenderCard);
    });
}

function createTenderCard(tender) {
    const tenderCard = document.createElement('div');
    tenderCard.className = 'tender-card fade-in';
    
    const openingDateTime = formatDateTime(tender.openingDate, tender.openingTime);
    const closingDateTime = formatDateTime(tender.closingDate, tender.closingTime);
    const statusClass = getStatusClass(tender.status);
    const fileIcon = getFileIcon(tender.file);
    
    tenderCard.innerHTML = `
        <div class="tender-header">
            <div class="tender-title">
                <h3>${tender.heading}</h3>
                <div class="tender-location">
                    <i class="fas fa-map-marker-alt"></i> ${tender.location}
                </div>
            </div>
            <div class="tender-status ${statusClass}">
                ${tender.status}
            </div>
        </div>
        
        <div class="tender-details">
            <div class="detail-item">
                <div class="detail-label">Type</div>
                <div class="detail-value">${tender.type}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Estimated Value</div>
                <div class="detail-value">${tender.value}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Opening Date & Time</div>
                <div class="detail-value">${openingDateTime}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Closing Date & Time</div>
                <div class="detail-value">${closingDateTime}</div>
            </div>
        </div>
        
        <div class="tender-description">
            <h4>Description</h4>
            <p>${tender.description}</p>
        </div>
        
        <div class="tender-actions">
            <a href="#" class="download-btn" onclick="event.preventDefault(); downloadTenderFile('${tender.file}', '${tender.heading}');">
                ${fileIcon}
                Download Document
            </a>
        </div>
    `;
    
    return tenderCard;
}

function formatDateTime(date, time) {
    const dateObj = new Date(date + 'T' + time);
    const dateStr = dateObj.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    const timeStr = dateObj.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
    return `${dateStr} at ${timeStr}`;
}

function getStatusClass(status) {
    switch(status.toLowerCase()) {
        case 'open':
            return 'status-open';
        case 'active':
            return 'status-active';
        case 'closing soon':
            return 'status-closing-soon';
        default:
            return 'status-open';
    }
}

function getFileIcon(filePath) {
    const extension = filePath.split('.').pop().toLowerCase();
    
    switch(extension) {
        case 'pdf':
            return '<i class="fas fa-file-pdf file-icon file-pdf"></i>';
        case 'doc':
        case 'docx':
            return '<i class="fas fa-file-word file-icon file-doc"></i>';
        case 'txt':
            return '<i class="fas fa-file-alt file-icon file-text"></i>';
        case 'jpg':
        case 'jpeg':
        case 'png':
        case 'gif':
            return '<i class="fas fa-file-image file-icon file-image"></i>';
        default:
            return '<i class="fas fa-file file-icon"></i>';
    }
}

function displayTendersPagination(totalPages) {
    const paginationContainer = document.getElementById('tendersPagination');
    
    if (!paginationContainer || totalPages <= 1) {
        if (paginationContainer) paginationContainer.innerHTML = '';
        return;
    }
    
    paginationContainer.innerHTML = '';
    
    // Previous button
    if (currentTenderPage > 1) {
        const prevLink = createPaginationLink(currentTenderPage - 1, '&lt;');
        paginationContainer.appendChild(prevLink);
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageLink = createPaginationLink(i, i.toString());
        if (i === currentTenderPage) {
            pageLink.classList.add('active');
        }
        paginationContainer.appendChild(pageLink);
    }
    
    // Next button
    if (currentTenderPage < totalPages) {
        const nextLink = createPaginationLink(currentTenderPage + 1, '&gt;');
        paginationContainer.appendChild(nextLink);
    }
}

function createPaginationLink(page, text) {
    const link = document.createElement('a');
    link.href = '#';
    link.innerHTML = text;
    link.addEventListener('click', (e) => {
        e.preventDefault();
        currentTenderPage = page;
        loadTenders();
        
        // Scroll to top of tenders section
        document.querySelector('.tenders-page').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
    return link;
}

function downloadTenderFile(filePath, tenderName) {
    console.log(`Downloading file: ${filePath} for tender: ${tenderName}`);

    // Create a download link that forces download instead of navigation
    const link = document.createElement('a');
    link.href = filePath;
    link.download = `${tenderName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${filePath.split('.').pop()}`;
    link.target = '_blank';
    link.style.display = 'none';

    // Add to DOM, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show feedback to user
    showNotification('Document download started', 'success');
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 10px;
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Update tender status based on dates
function updateTenderStatuses() {
    const tenders = getTenders();
    const currentDate = new Date();
    let updated = false;
    
    tenders.forEach(tender => {
        const closingDate = new Date(tender.closingDate + 'T' + tender.closingTime);
        const timeDiff = closingDate.getTime() - currentDate.getTime();
        const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
        
        let newStatus = tender.status;
        
        if (timeDiff < 0) {
            newStatus = 'closed';
        } else if (daysDiff <= 7) {
            newStatus = 'closing soon';
        } else if (tender.status !== 'active') {
            newStatus = 'open';
        }
        
        if (newStatus !== tender.status) {
            tender.status = newStatus;
            updated = true;
        }
    });
    
    if (updated) {
        const data = getData();
        data.tenders = tenders;
        saveData(data);
    }
}

// Initialize status update on page load
document.addEventListener('DOMContentLoaded', () => {
    if (getCurrentPage() === 'tenders') {
        updateTenderStatuses();
    }
});

// Filter tenders by status
function filterTendersByStatus(status) {
    const allTenders = getTenders();
    let filteredTenders;
    
    if (status === 'all') {
        filteredTenders = allTenders;
    } else {
        filteredTenders = allTenders.filter(tender => tender.status === status);
    }
    
    currentTenderPage = 1; // Reset to first page
    const totalPages = Math.ceil(filteredTenders.length / TENDERS_PER_PAGE);
    const currentTenders = filteredTenders.slice(0, TENDERS_PER_PAGE);
    
    displayTenders(currentTenders);
    displayTendersPagination(totalPages);
}

// Search tenders
function searchTenders(query) {
    const allTenders = getTenders();
    const filteredTenders = allTenders.filter(tender => 
        tender.heading.toLowerCase().includes(query.toLowerCase()) ||
        tender.location.toLowerCase().includes(query.toLowerCase()) ||
        tender.type.toLowerCase().includes(query.toLowerCase()) ||
        tender.description.toLowerCase().includes(query.toLowerCase())
    );
    
    currentTenderPage = 1; // Reset to first page
    const totalPages = Math.ceil(filteredTenders.length / TENDERS_PER_PAGE);
    const currentTenders = filteredTenders.slice(0, TENDERS_PER_PAGE);
    
    displayTenders(currentTenders);
    displayTendersPagination(totalPages);
}

// Export functions for use in admin panel
if (typeof window !== 'undefined') {
    window.tenderFunctions = {
        updateTenderStatuses,
        filterTendersByStatus,
        searchTenders,
        downloadTenderFile
    };
}