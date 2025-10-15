// Admin Panel JavaScript for Designz Scope Website

document.addEventListener('DOMContentLoaded', function() {
    initializeAdminPanel();
});

// Current editing states
let currentEditingBanner = null;
let currentEditingService = null;
let currentEditingGallery = null;
let currentEditingStaff = null;
let currentEditingTender = null;

// Admin pagination
let currentAdminTenderPage = 1;
const ADMIN_TENDERS_PER_PAGE = 10;

function initializeAdminPanel() {
    // Show dashboard by default
    showSection('dashboard');
    
    // Load all data
    loadDashboardStats();
    loadAdminBanners();
    loadAdminServices();
    loadAdminGallery();
    loadAdminStaff();
    loadAdminTenders();
    
    // Setup form handlers
    setupFormHandlers();
}

// Navigation
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show selected section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update navigation
    const navLinks = document.querySelectorAll('.admin-sidebar a');
    navLinks.forEach(link => link.classList.remove('active'));
    
    const activeLink = document.querySelector(`[onclick="showSection('${sectionName}')"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Load section-specific data
    switch(sectionName) {
        case 'dashboard':
            loadDashboardStats();
            break;
        case 'banners':
            loadAdminBanners();
            break;
        case 'services':
            loadAdminServices();
            break;
        case 'gallery':
            loadAdminGallery();
            break;
        case 'staff':
            loadAdminStaff();
            break;
        case 'tenders':
            loadAdminTenders();
            break;
    }
}

function viewMainWebsite() {
    window.open('index.html', '_blank');
}

// Dashboard Statistics
function loadDashboardStats() {
    const data = getData();
    
    document.getElementById('bannerCount').textContent = data.banners.length;
    document.getElementById('serviceCount').textContent = data.services.length;
    document.getElementById('galleryCount').textContent = data.gallery.length;
    document.getElementById('staffCount').textContent = data.staff.length;
    document.getElementById('tenderCount').textContent = data.tenders.filter(t => t.status !== 'closed').length;
}

// Banner Management
function loadAdminBanners() {
    const banners = getBanners();
    const container = document.getElementById('adminBannersGrid');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    banners.forEach(banner => {
        const bannerCard = createAdminBannerCard(banner);
        container.appendChild(bannerCard);
    });
}

function createAdminBannerCard(banner) {
    const card = document.createElement('div');
    card.className = 'admin-card';
    
    let imageUrl = banner.image;
    if (imageUrl && !/^https?:\/\//.test(imageUrl)) {
        imageUrl = `http://localhost/1i/${imageUrl.replace(/^\/?/, '')}`;
    }
    card.innerHTML = `
        <img src="${imageUrl}" alt="${banner.title}" 
             onerror="this.src='https://images.pexels.com/photos/3862379/pexels-photo-3862379.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop'">
        <div class="admin-card-content">
            <h3>${banner.title}</h3>
            <p>${banner.description}</p>
            <div class="admin-card-actions">
                <button class="btn-edit" onclick="editBanner(${banner.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn-danger" onclick="deleteBannerConfirm(${banner.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function openBannerModal(bannerId = null) {
    const modal = document.getElementById('bannerModal');
    const form = document.getElementById('bannerForm');
    const title = document.getElementById('bannerModalTitle');
    
    currentEditingBanner = bannerId;
    
    if (bannerId) {
        // Edit mode
        const banner = getBanners().find(b => b.id == bannerId);
        title.textContent = 'Edit Banner';
        document.getElementById('bannerTitle').value = banner.title;
        document.getElementById('bannerDescription').value = banner.description;
        
        // Show current image
        const preview = document.getElementById('bannerImagePreview');
        preview.innerHTML = `<img src="${banner.image}" alt="Current banner">`;
        
        // Make image field optional for editing
        document.getElementById('bannerImage').required = false;
    } else {
        // Add mode
        title.textContent = 'Add Banner';
        form.reset();
        document.getElementById('bannerImagePreview').innerHTML = '';
        document.getElementById('bannerImage').required = true;
    }
    
    modal.style.display = 'block';
}

function closeBannerModal() {
    document.getElementById('bannerModal').style.display = 'none';
    currentEditingBanner = null;
}

function editBanner(id) {
    openBannerModal(id);
}

function deleteBannerConfirm(id) {
    if (confirm('Are you sure you want to delete this banner?')) {
        deleteBanner(id);
        loadAdminBanners();
        loadDashboardStats();
        showNotification('Banner deleted successfully', 'success');
    }
}

// Service Management
function loadAdminServices() {
    const services = getServices();
    const container = document.getElementById('adminServicesGrid');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    services.forEach(service => {
        const serviceCard = createAdminServiceCard(service);
        container.appendChild(serviceCard);
    });
}

function createAdminServiceCard(service) {
    const card = document.createElement('div');
    card.className = 'service-admin-card';
    
    card.innerHTML = `
        <i class="${service.icon}"></i>
        <h3>${service.title}</h3>
        <p>${service.description}</p>
        <div class="admin-card-actions">
            <button class="btn-edit" onclick="editService(${service.id})">
                <i class="fas fa-edit"></i> Edit
            </button>
            <button class="btn-danger" onclick="deleteServiceConfirm(${service.id})">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `;
    
    return card;
}

function openServiceModal(serviceId = null) {
    const modal = document.getElementById('serviceModal');
    const form = document.getElementById('serviceForm');
    const title = document.getElementById('serviceModalTitle');
    
    currentEditingService = serviceId;
    
    if (serviceId) {
        // Edit mode
        const service = getServices().find(s => s.id == serviceId);
        title.textContent = 'Edit Service';
        document.getElementById('serviceTitle').value = service.title;
        document.getElementById('serviceIcon').value = service.icon;
        document.getElementById('serviceDescription').value = service.description;
    } else {
        // Add mode
        title.textContent = 'Add Service';
        form.reset();
    }
    
    modal.style.display = 'block';
}

function closeServiceModal() {
    document.getElementById('serviceModal').style.display = 'none';
    currentEditingService = null;
}

function editService(id) {
    openServiceModal(id);
}

function deleteServiceConfirm(id) {
    if (confirm('Are you sure you want to delete this service?')) {
        deleteService(id);
        loadAdminServices();
        loadDashboardStats();
        showNotification('Service deleted successfully', 'success');
    }
}

// Gallery Management
function loadAdminGallery() {
    const gallery = getGallery();
    const container = document.getElementById('adminGalleryGrid');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    gallery.forEach(item => {
        const galleryCard = createAdminGalleryCard(item);
        container.appendChild(galleryCard);
    });
}

function createAdminGalleryCard(item) {
    const card = document.createElement('div');
    card.className = 'admin-card';
    card.setAttribute('data-gallery-id', item.id);
    // Ensure the image path is a full URL
    let imageUrl = item.image;
    if (imageUrl && !/^https?:\/\//.test(imageUrl)) {
        imageUrl = `http://localhost/1i/${imageUrl.replace(/^\/?/, '')}`;
    }
    card.innerHTML = `
        <img src="${imageUrl}" alt="${item.title}"
             onerror="this.src='https://images.pexels.com/photos/3862061/pexels-photo-3862061.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop'">
        <div class="admin-card-content">
            <h3>${item.title}</h3>
            <div class="admin-card-actions">
                <button class="btn-edit" onclick="editGalleryItem(${item.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn-danger" onclick="deleteGalleryItemConfirm(${item.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `;
    return card;
}

function openGalleryModal(itemId = null) {
    const modal = document.getElementById('galleryModal');
    const form = document.getElementById('galleryForm');
    const title = document.getElementById('galleryModalTitle');
    
    currentEditingGallery = itemId;
    
    if (itemId) {
        // Edit mode
        const item = getGallery().find(g => g.id == itemId);
        title.textContent = 'Edit Gallery Item';
        document.getElementById('galleryTitle').value = item.title;
        
        // Show current image
        const preview = document.getElementById('galleryImagePreview');
        preview.innerHTML = `<img src="${item.image}" alt="Current image">`;
        
        // Make image field optional for editing
        document.getElementById('galleryImage').required = false;
    } else {
        // Add mode
        title.textContent = 'Add Gallery Item';
        form.reset();
        document.getElementById('galleryImagePreview').innerHTML = '';
        document.getElementById('galleryImage').required = true;
    }
    
    modal.style.display = 'block';
}

function closeGalleryModal() {
    document.getElementById('galleryModal').style.display = 'none';
    currentEditingGallery = null;
}

function editGalleryItem(id) {
    openGalleryModal(id);
}

function deleteGalleryItemConfirm(id) {
    if (confirm('Are you sure you want to delete this gallery item?')) {
        deleteGalleryItem(id);
        loadAdminGallery();
        loadDashboardStats();
        showNotification('Gallery item deleted successfully', 'success');
    }
}

// Staff Management
function loadAdminStaff() {
    const staff = getStaff();
    const container = document.getElementById('adminStaffGrid');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    staff.forEach(member => {
        const staffCard = createAdminStaffCard(member);
        container.appendChild(staffCard);
    });
}

function createAdminStaffCard(member) {
    const card = document.createElement('div');
    card.className = 'staff-admin-card';
    
    let imageUrl = member.image;
    if (imageUrl && !/^https?:\/\//.test(imageUrl)) {
        imageUrl = `http://localhost/1i/${imageUrl.replace(/^\/?/, '')}`;
    }
    card.innerHTML = `
        <div class="staff-admin-image">
            <img src="${imageUrl}" alt="${member.name}"
                 onerror="this.src='https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop'">
        </div>
        <h3>${member.name}</h3>
        <div class="staff-designation">${member.designation}</div>
        <p>${member.description}</p>
        <div class="admin-card-actions">
            <button class="btn-edit" onclick="editStaffMember(${member.id})">
                <i class="fas fa-edit"></i> Edit
            </button>
            <button class="btn-danger" onclick="deleteStaffMemberConfirm(${member.id})">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `;
    
    return card;
}

function openStaffModal(staffId = null) {
    const modal = document.getElementById('staffModal');
    const form = document.getElementById('staffForm');
    const title = document.getElementById('staffModalTitle');
    
    currentEditingStaff = staffId;
    
    if (staffId) {
        // Edit mode
        const staff = getStaff().find(s => s.id == staffId);
        title.textContent = 'Edit Staff Member';
        document.getElementById('staffName').value = staff.name;
        document.getElementById('staffDesignation').value = staff.designation;
        document.getElementById('staffDescription').value = staff.description;
        
        // Show current image
        const preview = document.getElementById('staffImagePreview');
        preview.innerHTML = `<img src="${staff.image}" alt="Current image">`;
        
        // Make image field optional for editing
        document.getElementById('staffImage').required = false;
    } else {
        // Add mode
        title.textContent = 'Add Staff Member';
        form.reset();
        document.getElementById('staffImagePreview').innerHTML = '';
        document.getElementById('staffImage').required = true;
    }
    
    modal.style.display = 'block';
}

function closeStaffModal() {
    document.getElementById('staffModal').style.display = 'none';
    currentEditingStaff = null;
}

function editStaffMember(id) {
    openStaffModal(id);
}

function deleteStaffMemberConfirm(id) {
    if (confirm('Are you sure you want to delete this staff member?')) {
        deleteStaffMember(id);
        loadAdminStaff();
        loadDashboardStats();
        showNotification('Staff member deleted successfully', 'success');
    }
}

// Tender Management
function loadAdminTenders() {
    const tenders = getTenders();
    const totalPages = Math.ceil(tenders.length / ADMIN_TENDERS_PER_PAGE);
    const startIndex = (currentAdminTenderPage - 1) * ADMIN_TENDERS_PER_PAGE;
    const endIndex = startIndex + ADMIN_TENDERS_PER_PAGE;
    const currentTenders = tenders.slice(startIndex, endIndex);
    
    displayAdminTenders(currentTenders);
    displayAdminTendersPagination(totalPages, tenders.length);
}

function displayAdminTenders(tenders) {
    const container = document.getElementById('adminTendersList');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    tenders.forEach(tender => {
        const tenderItem = createAdminTenderItem(tender);
        container.appendChild(tenderItem);
    });
}

function createAdminTenderItem(tender) {
    const item = document.createElement('div');
    item.className = 'tender-admin-item';
    
    const openingDateTime = formatDateTime(tender.openingDate, tender.openingTime);
    const closingDateTime = formatDateTime(tender.closingDate, tender.closingTime);
    const statusClass = getStatusClass(tender.status);
    let fileUrl = tender.file;
    if (fileUrl && !/^https?:\/\//.test(fileUrl)) {
        fileUrl = `http://localhost/1i/${fileUrl.replace(/^\/?/, '')}`;
    }
    const fileIcon = getFileIcon(tender.file || '');
    
    item.innerHTML = `
        <div class="tender-admin-header">
            <div class="tender-admin-title">
                <h3>${tender.heading}</h3>
                <div class="tender-admin-location">
                    <i class="fas fa-map-marker-alt"></i> ${tender.location}
                </div>
            </div>
            <div class="status-badge ${statusClass}">
                ${tender.status}
            </div>
        </div>
        
        <div class="tender-admin-details">
            <div class="tender-detail-item">
                <div class="tender-detail-label">Type</div>
                <div class="tender-detail-value">${tender.type}</div>
            </div>
            <div class="tender-detail-item">
                <div class="tender-detail-label">Value</div>
                <div class="tender-detail-value">${tender.value}</div>
            </div>
            <div class="tender-detail-item">
                <div class="tender-detail-label">Opening</div>
                <div class="tender-detail-value">${openingDateTime}</div>
            </div>
            <div class="tender-detail-item">
                <div class="tender-detail-label">Closing</div>
                <div class="tender-detail-value">${closingDateTime}</div>
            </div>
            ${fileUrl ? `
            <div class="tender-detail-item">
                <div class="tender-detail-label">Document</div>
                <div class="tender-detail-value">
                    <a href="${fileUrl}" target="_blank" class="tender-file-link">
                        ${fileIcon} ${fileUrl.split('/').pop()}
                    </a>
                </div>
            </div>
            ` : ''}
        </div>
        
        <div class="tender-admin-description">
            <h4>Description</h4>
            <p>${tender.description}</p>
        </div>
        
        <div class="tender-admin-actions">
            ${fileUrl ? `
            <button class="btn-primary" onclick="downloadTenderFile('${fileUrl}', '${tender.heading}')">
                <i class="fas fa-download"></i> Download Document
            </button>
            ` : ''}
            <button class="btn-danger" onclick="deleteTenderConfirm(${tender.id})">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `;
    
    return item;
}

function displayAdminTendersPagination(totalPages, totalTenders) {
    const paginationContainer = document.getElementById('adminTendersPagination');
    
    if (!paginationContainer) return;
    
    if (totalPages <= 1) {
        paginationContainer.innerHTML = '';
        return;
    }
    
    paginationContainer.innerHTML = '';
    
    // Add pagination info
    const paginationInfo = document.createElement('div');
    paginationInfo.className = 'pagination-info';
    paginationInfo.innerHTML = `Showing ${((currentAdminTenderPage - 1) * ADMIN_TENDERS_PER_PAGE) + 1} to ${Math.min(currentAdminTenderPage * ADMIN_TENDERS_PER_PAGE, totalTenders)} of ${totalTenders} tenders`;
    paginationContainer.appendChild(paginationInfo);
    
    // Pagination links container
    const paginationLinks = document.createElement('div');
    paginationLinks.className = 'pagination-links';
    
    // Previous button
    if (currentAdminTenderPage > 1) {
        const prevLink = createAdminPaginationLink(currentAdminTenderPage - 1, '&lt; Previous');
        prevLink.className = 'pagination-btn prev-btn';
        paginationLinks.appendChild(prevLink);
    }
    
    // Page numbers (show max 5 pages around current page)
    const startPage = Math.max(1, currentAdminTenderPage - 2);
    const endPage = Math.min(totalPages, currentAdminTenderPage + 2);
    
    if (startPage > 1) {
        const firstLink = createAdminPaginationLink(1, '1');
        firstLink.className = 'pagination-btn page-btn';
        paginationLinks.appendChild(firstLink);
        if (startPage > 2) {
            const ellipsis = document.createElement('span');
            ellipsis.textContent = '...';
            ellipsis.className = 'pagination-ellipsis';
            paginationLinks.appendChild(ellipsis);
        }
    }
    
    for (let i = startPage; i <= endPage; i++) {
        const pageLink = createAdminPaginationLink(i, i.toString());
        pageLink.className = 'pagination-btn page-btn';
        if (i === currentAdminTenderPage) {
            pageLink.classList.add('active');
        }
        paginationLinks.appendChild(pageLink);
    }
    
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            const ellipsis = document.createElement('span');
            ellipsis.textContent = '...';
            ellipsis.className = 'pagination-ellipsis';
            paginationLinks.appendChild(ellipsis);
        }
        const lastLink = createAdminPaginationLink(totalPages, totalPages.toString());
        lastLink.className = 'pagination-btn page-btn';
        paginationLinks.appendChild(lastLink);
    }
    
    // Next button
    if (currentAdminTenderPage < totalPages) {
        const nextLink = createAdminPaginationLink(currentAdminTenderPage + 1, 'Next &gt;');
        nextLink.className = 'pagination-btn next-btn';
        paginationLinks.appendChild(nextLink);
    }
    
    paginationContainer.appendChild(paginationLinks);
}

function createAdminPaginationLink(page, text) {
    const link = document.createElement('a');
    link.href = '#';
    link.innerHTML = text;
    link.addEventListener('click', (e) => {
        e.preventDefault();
        currentAdminTenderPage = page;
        loadAdminTenders();
    });
    return link;
}

function openTenderModal() {
    const modal = document.getElementById('tenderModal');
    const form = document.getElementById('tenderForm');
    const title = document.getElementById('tenderModalTitle');
    
    title.textContent = 'Add Tender';
    form.reset();
    modal.style.display = 'block';
}

function closeTenderModal() {
    document.getElementById('tenderModal').style.display = 'none';
}

function deleteTenderConfirm(id) {
    if (confirm('Are you sure you want to delete this tender?')) {
        deleteTender(id);
        loadAdminTenders();
        loadDashboardStats();
        showNotification('Tender deleted successfully', 'success');
    }
}

// Form Handlers
function setupFormHandlers() {
    // Banner form
    const bannerForm = document.getElementById('bannerForm');
    if (bannerForm) {
        bannerForm.addEventListener('submit', handleBannerSubmit);
    }
    
    // Service form
    const serviceForm = document.getElementById('serviceForm');
    if (serviceForm) {
        serviceForm.addEventListener('submit', handleServiceSubmit);
    }
    
    // Gallery form
    const galleryForm = document.getElementById('galleryForm');
    if (galleryForm) {
        galleryForm.addEventListener('submit', handleGallerySubmit);
    }
    
    // Staff form
    const staffForm = document.getElementById('staffForm');
    if (staffForm) {
        staffForm.addEventListener('submit', handleStaffSubmit);
    }
    
    // Tender form
    const tenderForm = document.getElementById('tenderForm');
    if (tenderForm) {
        tenderForm.addEventListener('submit', handleTenderSubmit);
    }
    
    // Image preview handlers
    setupImagePreviews();
}

function setupImagePreviews() {
    const imageInputs = [
        { input: 'bannerImage', preview: 'bannerImagePreview' },
        { input: 'galleryImage', preview: 'galleryImagePreview' },
        { input: 'staffImage', preview: 'staffImagePreview' }
    ];
    
    imageInputs.forEach(({ input, preview }) => {
        const inputEl = document.getElementById(input);
        const previewEl = document.getElementById(preview);
        
        if (inputEl && previewEl) {
            inputEl.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        previewEl.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
    });
}

async function handleBannerSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const bannerData = {
        title: formData.get('title'),
        description: formData.get('description')
    };
    
    // Handle image
    const imageFile = formData.get('file');
    if (imageFile && imageFile.size > 0) {
        // Upload image to PHP backend
        const uploadForm = new FormData();
        uploadForm.append('file', imageFile);
        uploadForm.append('section', 'banners');
        try {
            const response = await fetch('http://localhost/1i/upload.php', {
                method: 'POST',
                body: uploadForm
            });
            const result = await response.json();
            if (result.success && result.fileUrl) {
                bannerData.image = result.fileUrl;
            } else {
                showNotification(result.error || 'Image upload failed', 'error');
                return;
            }
        } catch (err) {
            showNotification('Image upload error: ' + err.message, 'error');
            return;
        }
    } else if (currentEditingBanner) {
        // Keep existing image when editing
        const existingBanner = getBanners().find(b => b.id == currentEditingBanner);
        bannerData.image = existingBanner.image;
    }
    
    try {
        if (currentEditingBanner) {
            updateBanner(currentEditingBanner, bannerData);
            showNotification('Banner updated successfully', 'success');
        } else {
            addBanner(bannerData);
            showNotification('Banner added successfully', 'success');
        }
        
        closeBannerModal();
        loadAdminBanners();
        loadDashboardStats();
    } catch (error) {
        showNotification('Error saving banner', 'error');
    }
}

async function handleServiceSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const serviceData = {
        title: formData.get('title'),
        icon: formData.get('icon'),
        description: formData.get('description')
    };
    
    try {
        if (currentEditingService) {
            updateService(currentEditingService, serviceData);
            showNotification('Service updated successfully', 'success');
        } else {
            addService(serviceData);
            showNotification('Service added successfully', 'success');
        }
        
        closeServiceModal();
        loadAdminServices();
        loadDashboardStats();
    } catch (error) {
        showNotification('Error saving service', 'error');
    }
}

async function handleGallerySubmit(e) {
    e.preventDefault();
    const form = e.target;
    const saveBtn = form.querySelector('button[type="submit"]');
    if (saveBtn) saveBtn.disabled = true;

    const formData = new FormData(form);
    const galleryData = {
        title: formData.get('title')
    };

    // Handle image
    const imageFile = formData.get('file');
    if (imageFile && imageFile.size > 0) {
        // Validate image type
        if (!imageFile.type.startsWith('image/')) {
            showNotification('Invalid image file type', 'error');
            if (saveBtn) saveBtn.disabled = false;
            return;
        }
        // Upload image to PHP backend
        const uploadForm = new FormData();
        uploadForm.append('file', imageFile);
        uploadForm.append('section', 'gallery');
        try {
            const response = await fetch('http://localhost/1i/upload.php', {
                method: 'POST',
                body: uploadForm
            });
            const result = await response.json();
            if (result.success && result.fileUrl) {
                galleryData.image = result.fileUrl;
            } else {
                showNotification(result.error || 'Image upload failed', 'error');
                if (saveBtn) saveBtn.disabled = false;
                return;
            }
        } catch (err) {
            showNotification('Image upload error: ' + err.message, 'error');
            if (saveBtn) saveBtn.disabled = false;
            return;
        }
    } else if (currentEditingGallery) {
        // Keep existing image when editing
        const existingItem = getGallery().find(g => g.id == currentEditingGallery);
        galleryData.image = existingItem.image;
    }

    try {
        if (currentEditingGallery) {
            updateGalleryItem(currentEditingGallery, galleryData);
            showNotification('Gallery item updated successfully', 'success');
            // Update only the edited card in the grid
            const card = document.querySelector(`[data-gallery-id='${currentEditingGallery}']`);
            if (card) {
                card.querySelector('img').src = galleryData.image;
                card.querySelector('h3').textContent = galleryData.title;
            } else {
                loadAdminGallery();
            }
        } else {
            const newItem = addGalleryItem(galleryData);
            showNotification('Gallery item added successfully', 'success');
            // Add only the new card to the grid
            const container = document.getElementById('adminGalleryGrid');
            if (container && newItem) {
                const newCard = createAdminGalleryCard(newItem);
                container.appendChild(newCard);
            } else {
                loadAdminGallery();
            }
        }

        closeGalleryModal();
        loadDashboardStats();
    } catch (error) {
        showNotification('Error saving gallery item', 'error');
    } finally {
        if (saveBtn) saveBtn.disabled = false;
    }
}

async function handleStaffSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const staffData = {
        name: formData.get('name'),
        designation: formData.get('designation'),
        description: formData.get('description')
    };
    
    // Handle image
    const imageFile = formData.get('file');
    if (imageFile && imageFile.size > 0) {
        // Upload image to PHP backend
        const uploadForm = new FormData();
        uploadForm.append('file', imageFile);
        uploadForm.append('section', 'staff');
        try {
            const response = await fetch('http://localhost/1i/upload.php', {
                method: 'POST',
                body: uploadForm
            });
            const result = await response.json();
            if (result.success && result.fileUrl) {
                staffData.image = result.fileUrl;
            } else {
                showNotification(result.error || 'Image upload failed', 'error');
                return;
            }
        } catch (err) {
            showNotification('Image upload error: ' + err.message, 'error');
            return;
        }
    } else if (currentEditingStaff) {
        // Keep existing image when editing
        const existingStaff = getStaff().find(s => s.id == currentEditingStaff);
        staffData.image = existingStaff.image;
    }
    
    try {
        if (currentEditingStaff) {
            updateStaffMember(currentEditingStaff, staffData);
            showNotification('Staff member updated successfully', 'success');
        } else {
            addStaffMember(staffData);
            showNotification('Staff member added successfully', 'success');
        }
        
        closeStaffModal();
        loadAdminStaff();
        loadDashboardStats();
    } catch (error) {
        showNotification('Error saving staff member', 'error');
    }
}

async function handleTenderSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const tenderData = {
        heading: formData.get('heading'),
        location: formData.get('location'),
        type: formData.get('type'),
        value: formData.get('value'),
        openingDate: formData.get('openingDate'),
        openingTime: formData.get('openingTime'),
        closingDate: formData.get('closingDate'),
        closingTime: formData.get('closingTime'),
        status: formData.get('status'),
        description: formData.get('description')
    };
    
    // Handle file
    const file = formData.get('file');
    if (file && file.size > 0) {
        // Validate file type (allow pdf, doc, docx, etc.)
        const allowedTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'image/jpeg', 'image/png', 'image/gif'
        ];
        if (!allowedTypes.includes(file.type)) {
            showNotification('Invalid file type. Only PDF, DOC, DOCX, JPG, PNG, GIF allowed.', 'error');
            return;
        }
        // Upload file to PHP backend
        const uploadForm = new FormData();
        uploadForm.append('file', file);
        try {
            const response = await fetch('http://localhost/1i/upload.php', {
                method: 'POST',
                body: uploadForm
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            if (result.success && result.fileUrl) {
                tenderData.file = result.fileUrl;
            } else {
                showNotification(result.error || 'File upload failed', 'error');
                return;
            }
        } catch (err) {
            console.error('File upload error:', err);
            showNotification('File upload error: ' + err.message, 'error');
            return;
        }
    }
    
    try {
        addTender(tenderData);
        showNotification('Tender added successfully', 'success');
        closeTenderModal();
        loadAdminTenders();
        loadDashboardStats();
    } catch (error) {
        showNotification('Error saving tender', 'error');
    }
}

// Utility functions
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
    if (!filePath) return '<i class="fas fa-file"></i>';
    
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

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.admin-notification');
    existingNotifications.forEach(n => n.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `admin-notification notification-${type}`;
    
    const icon = type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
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
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 3000);
}

function downloadTenderFile(filePath, tenderName) {
    // Create a download link
    const link = document.createElement('a');
    link.href = filePath;
    link.download = `${tenderName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${filePath.split('.').pop()}`;
    link.target = '_blank';
    link.style.display = 'none';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('Document download started', 'success');
}

// Make functions globally available
if (typeof window !== 'undefined') {
    window.showSection = showSection;
    window.viewMainWebsite = viewMainWebsite;
    window.openBannerModal = openBannerModal;
    window.closeBannerModal = closeBannerModal;
    window.editBanner = editBanner;
    window.deleteBannerConfirm = deleteBannerConfirm;
    window.openServiceModal = openServiceModal;
    window.closeServiceModal = closeServiceModal;
    window.editService = editService;
    window.deleteServiceConfirm = deleteServiceConfirm;
    window.openGalleryModal = openGalleryModal;
    window.closeGalleryModal = closeGalleryModal;
    window.editGalleryItem = editGalleryItem;
    window.deleteGalleryItemConfirm = deleteGalleryItemConfirm;
    window.openStaffModal = openStaffModal;
    window.closeStaffModal = closeStaffModal;
    window.editStaffMember = editStaffMember;
    window.deleteStaffMemberConfirm = deleteStaffMemberConfirm;
    window.openTenderModal = openTenderModal;
    window.closeTenderModal = closeTenderModal;
    window.deleteTenderConfirm = deleteTenderConfirm;
    window.downloadTenderFile = downloadTenderFile;
}