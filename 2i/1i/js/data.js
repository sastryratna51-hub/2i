// Data Management System for Designz Scope Website

// Initialize data if not exists
if (!localStorage.getItem('ltWebsiteData')) {
    const initialData = {
        banners: [
            {
                id: 1,
                image: 'images/banner1.jpg',
                title: 'Engineering Excellence Since 1938',
                description: 'Leading the way in construction, engineering, and technology solutions across the globe.'
            },
            {
                id: 2,
                image: 'images/banner2.jpg',
                title: 'Building Tomorrow Today',
                description: 'Innovative infrastructure projects that shape the future of communities worldwide.'
            },
            {
                id: 3,
                image: 'images/banner3.jpg',
                title: 'Technology & Innovation',
                description: 'Pioneering advanced solutions in manufacturing, defense, and digital transformation.'
            }
        ],
        services: [
            {
                id: 1,
                title: 'Construction',
                icon: 'fas fa-building',
                description: 'World-class construction services for residential, commercial, and industrial projects with unmatched quality and precision.'
            },
            {
                id: 2,
                title: 'Engineering',
                icon: 'fas fa-cogs',
                description: 'Comprehensive engineering solutions including design, planning, and execution of complex infrastructure projects.'
            },
            {
                id: 3,
                title: 'Manufacturing',
                icon: 'fas fa-industry',
                description: 'Advanced manufacturing capabilities across multiple sectors including heavy engineering and precision components.'
            },
            {
                id: 4,
                title: 'Technology',
                icon: 'fas fa-microchip',
                description: 'Cutting-edge technology solutions including automation, digitization, and smart infrastructure development.'
            },
            {
                id: 5,
                title: 'Defense',
                icon: 'fas fa-shield-alt',
                description: 'Strategic defense solutions and security systems for national and international requirements.'
            },
            {
                id: 6,
                title: 'Infrastructure',
                icon: 'fas fa-road',
                description: 'Large-scale infrastructure development including transportation, utilities, and urban planning projects.'
            },
            {
                id: 7,
                title: 'Power & Energy',
                icon: 'fas fa-bolt',
                description: 'Renewable and conventional power generation solutions with focus on sustainable energy development.'
            },
            {
                id: 8,
                title: 'Water Treatment',
                icon: 'fas fa-tint',
                description: 'Advanced water treatment and management systems for municipal and industrial applications.'
            }
        ],
        gallery: [
            {
                id: 1,
                image: 'images/gallery1.jpg',
                title: 'Mumbai Metro Construction'
            },
            {
                id: 2,
                image: 'images/gallery2.jpg',
                title: 'Hyderabad Metro Project'
            },
            {
                id: 3,
                image: 'images/gallery3.jpg',
                title: 'Delhi Airport Terminal'
            },
            {
                id: 4,
                image: 'images/gallery4.jpg',
                title: 'Chennai Port Development'
            },
            {
                id: 5,
                image: 'images/gallery5.jpg',
                title: 'Bangalore IT Park'
            },
            {
                id: 6,
                image: 'images/gallery6.jpg',
                title: 'Pune Smart City'
            }
        ],
        staff: [
            {
                id: 1,
                name: 'Rajesh Kumar',
                designation: 'Chief Executive Officer',
                image: 'images/staff1.jpg',
                description: 'Visionary leader with over 25 years of experience in construction and engineering management.'
            },
            {
                id: 2,
                name: 'Priya Sharma',
                designation: 'Chief Technology Officer',
                image: 'images/staff2.jpg',
                description: 'Technology expert driving digital transformation and innovation across all business verticals.'
            },
            {
                id: 3,
                name: 'Amit Patel',
                designation: 'Head of Engineering',
                image: 'images/staff3.jpg',
                description: 'Engineering specialist with expertise in large-scale infrastructure and industrial projects.'
            },
            {
                id: 4,
                name: 'Sunita Reddy',
                designation: 'Project Manager',
                image: 'images/staff4.jpg',
                description: 'Experienced project manager ensuring timely delivery of complex construction projects.'
            },
            {
                id: 5,
                name: 'Vikram Singh',
                designation: 'Quality Assurance Head',
                image: 'images/staff5.jpg',
                description: 'Quality expert maintaining the highest standards in all project deliverables and processes.'
            },
            {
                id: 6,
                name: 'Meera Joshi',
                designation: 'Business Development Manager',
                image: 'images/staff6.jpg',
                description: 'Strategic business developer focusing on new market opportunities and client relationships.'
            },
            {
                id: 7,
                name: 'Arjun Nair',
                designation: 'Safety Officer',
                image: 'images/staff7.jpg',
                description: 'Safety expert ensuring compliance with international safety standards across all operations.'
            },
            {
                id: 8,
                name: 'Kavita Iyer',
                designation: 'Finance Manager',
                image: 'images/staff8.jpg',
                description: 'Financial expert managing budgets, costs, and financial planning for major projects.'
            }
        ],
        tenders: [
            {
                id: 1,
                heading: 'Mumbai-Nagpur Expressway Construction',
                location: 'Maharashtra, India',
                type: 'Highway Construction',
                value: '₹15,000 Crores',
                openingDate: '2025-02-01',
                openingTime: '10:00',
                closingDate: '2025-03-15',
                closingTime: '17:00',
                status: 'open',
                file: 'files/tender1.pdf',
                description: 'Construction of 701-km long Mumbai-Nagpur Super Communication Expressway, India\'s first 8-lane expressway with advanced infrastructure and smart technology integration.'
            },
            {
                id: 2,
                heading: 'Delhi Metro Phase IV Extension',
                location: 'New Delhi, India',
                type: 'Metro Rail',
                value: '₹8,500 Crores',
                openingDate: '2025-01-20',
                openingTime: '09:30',
                closingDate: '2025-02-28',
                closingTime: '16:30',
                status: 'active',
                file: 'files/tender2.pdf',
                description: 'Extension of Delhi Metro Rail with new lines covering Janakpuri West to RK Ashram Marg corridor with modern stations and advanced signaling systems.'
            },
            {
                id: 3,
                heading: 'Bangalore International Airport Terminal 3',
                location: 'Bangalore, Karnataka',
                type: 'Airport Infrastructure',
                value: '₹5,000 Crores',
                openingDate: '2025-01-15',
                openingTime: '11:00',
                closingDate: '2025-02-20',
                closingTime: '15:00',
                status: 'closing soon',
                file: 'files/tender3.pdf',
                description: 'Construction of new Terminal 3 at Kempegowda International Airport with capacity for 25 million passengers annually and state-of-the-art facilities.'
            },
            {
                id: 4,
                heading: 'Chennai Port Expansion Project',
                location: 'Chennai, Tamil Nadu',
                type: 'Port Development',
                value: '₹12,000 Crores',
                openingDate: '2025-02-10',
                openingTime: '10:30',
                closingDate: '2025-03-25',
                closingTime: '17:30',
                status: 'open',
                file: 'files/tender4.pdf',
                description: 'Major expansion of Chennai Port including new container terminals, deepening of channels, and modern cargo handling equipment installation.'
            },
            {
                id: 5,
                heading: 'Hyderabad IT Corridor Development',
                location: 'Hyderabad, Telangana',
                type: 'Urban Infrastructure',
                value: '₹3,500 Crores',
                openingDate: '2025-01-25',
                openingTime: '09:00',
                closingDate: '2025-03-05',
                closingTime: '16:00',
                status: 'active',
                file: 'files/tender5.pdf',
                description: 'Development of integrated IT corridor with office complexes, residential units, and supporting infrastructure in HITEC City area.'
            },
            {
                id: 6,
                heading: 'Pune Smart City Phase 2',
                location: 'Pune, Maharashtra',
                type: 'Smart City',
                value: '₹2,800 Crores',
                openingDate: '2025-02-05',
                openingTime: '10:00',
                closingDate: '2025-03-10',
                closingTime: '17:00',
                status: 'open',
                file: 'files/tender6.pdf',
                description: 'Implementation of smart city solutions including IoT infrastructure, intelligent traffic management, and digital governance systems.'
            }
        ]
    };
    localStorage.setItem('ltWebsiteData', JSON.stringify(initialData));
}

// Data access functions
function getData() {
    return JSON.parse(localStorage.getItem('ltWebsiteData'));
}

function saveData(data) {
    localStorage.setItem('ltWebsiteData', JSON.stringify(data));
}

function getBanners() {
    return getData().banners;
}

function getServices() {
    return getData().services;
}

function getGallery() {
    return getData().gallery;
}

function getStaff() {
    return getData().staff;
}

function getTenders() {
    return getData().tenders;
}

// CRUD Operations for Banners
function addBanner(banner) {
    const data = getData();
    banner.id = Date.now();
    data.banners.push(banner);
    saveData(data);
    return banner;
}

function updateBanner(id, updatedBanner) {
    const data = getData();
    const index = data.banners.findIndex(banner => banner.id == id);
    if (index !== -1) {
        data.banners[index] = { ...data.banners[index], ...updatedBanner };
        saveData(data);
        return data.banners[index];
    }
    return null;
}

function deleteBanner(id) {
    const data = getData();
    data.banners = data.banners.filter(banner => banner.id != id);
    saveData(data);
}

// CRUD Operations for Services
function addService(service) {
    const data = getData();
    service.id = Date.now();
    data.services.push(service);
    saveData(data);
    return service;
}

function updateService(id, updatedService) {
    const data = getData();
    const index = data.services.findIndex(service => service.id == id);
    if (index !== -1) {
        data.services[index] = { ...data.services[index], ...updatedService };
        saveData(data);
        return data.services[index];
    }
    return null;
}

function deleteService(id) {
    const data = getData();
    data.services = data.services.filter(service => service.id != id);
    saveData(data);
}

// CRUD Operations for Gallery
function addGalleryItem(item) {
    const data = getData();
    item.id = Date.now();
    data.gallery.push(item);
    saveData(data);
    return item;
}

function updateGalleryItem(id, updatedItem) {
    const data = getData();
    const index = data.gallery.findIndex(item => item.id == id);
    if (index !== -1) {
        data.gallery[index] = { ...data.gallery[index], ...updatedItem };
        saveData(data);
        return data.gallery[index];
    }
    return null;
}

function deleteGalleryItem(id) {
    const data = getData();
    data.gallery = data.gallery.filter(item => item.id != id);
    saveData(data);
}

// CRUD Operations for Staff
function addStaffMember(staff) {
    const data = getData();
    staff.id = Date.now();
    data.staff.push(staff);
    saveData(data);
    return staff;
}

function updateStaffMember(id, updatedStaff) {
    const data = getData();
    const index = data.staff.findIndex(staff => staff.id == id);
    if (index !== -1) {
        data.staff[index] = { ...data.staff[index], ...updatedStaff };
        saveData(data);
        return data.staff[index];
    }
    return null;
}

function deleteStaffMember(id) {
    const data = getData();
    data.staff = data.staff.filter(staff => staff.id != id);
    saveData(data);
}

// CRUD Operations for Tenders
function addTender(tender) {
    const data = getData();
    tender.id = Date.now();
    data.tenders.push(tender);
    saveData(data);
    return tender;
}

function updateTender(id, updatedTender) {
    const data = getData();
    const index = data.tenders.findIndex(tender => tender.id == id);
    if (index !== -1) {
        data.tenders[index] = { ...data.tenders[index], ...updatedTender };
        saveData(data);
        return data.tenders[index];
    }
    return null;
}

function deleteTender(id) {
    const data = getData();
    data.tenders = data.tenders.filter(tender => tender.id != id);
    saveData(data);
}

// File handling utilities
function saveFile(file, type = 'images') {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const fileName = `${type}/${file.name}`;
            // In a real application, you would upload to a server
            // For this demo, we'll use data URLs
            resolve(e.target.result);
        };
        reader.readAsDataURL(file);
    });
}

function deleteFile(filePath) {
    // In a real application, you would delete from server
    console.log('File deleted:', filePath);
}

// Email utilities
function sendEmail(formData, type) {
    // In a real application, you would send to a backend service
    console.log('Email sent:', type, formData);
    
    // Create mailto link for demonstration
    let subject, body;
    
    if (type === 'inquiry') {
        subject = `Inquiry from ${formData.name} - ${formData.inquiryType}`;
        body = `Name: ${formData.name}\nContact: ${formData.contact}\nInquiry Type: ${formData.inquiryType}`;
    } else if (type === 'contact') {
        subject = `Contact Form Submission from ${formData.name}`;
        body = `Name: ${formData.name}\nContact: ${formData.contact}\nEmail: ${formData.email}\nMessage: ${formData.description}`;
    }
    
    const mailtoLink = `mailto:rajeswariaa3@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, '_blank');
    
    return Promise.resolve({ success: true });
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getData,
        saveData,
        getBanners,
        getServices,
        getGallery,
        getStaff,
        getTenders,
        addBanner,
        updateBanner,
        deleteBanner,
        addService,
        updateService,
        deleteService,
        addGalleryItem,
        updateGalleryItem,
        deleteGalleryItem,
        addStaffMember,
        updateStaffMember,
        deleteStaffMember,
        addTender,
        updateTender,
        deleteTender,
        saveFile,
        deleteFile,
        sendEmail
    };
}