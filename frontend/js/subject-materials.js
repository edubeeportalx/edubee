/* Subject Materials Page JavaScript */

let currentBranch = '';
let currentSubject = null;
let currentSubjectId = '';
let allPdfs = [];
let filteredPdfs = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    currentBranch = urlParams.get('branch') || 'civil';
    currentSubjectId = urlParams.get('subject');

    loadSubjectMaterials();
});

function loadSubjectMaterials() {
    const branch = courseDatabase[currentBranch];
    currentSubject = currentSubjectId ? getSubjectById(currentBranch, currentSubjectId) : null;

    if (!branch) {
        showAlert('Branch not found', 'danger');
        window.location.href = 'courses.html';
        return;
    }

    if (!currentSubject) {
        renderSubjectList(branch);
        return;
    }

    // Update page title and breadcrumb
    document.title = currentSubject.name + ' - GATE Courses';
    document.getElementById('breadcrumb-branch').textContent = branch.name;
    document.getElementById('breadcrumb-subject').textContent = currentSubject.name;
    document.getElementById('subject-title').innerHTML = currentSubject.icon + ' ' + currentSubject.name;
    document.getElementById('subject-description').textContent = currentSubject.description;

    // Load PDFs
    allPdfs = currentSubject.pdfs || [];
    filteredPdfs = [...allPdfs];
    renderPdfs();
    loadRelatedSubjects();
}

function renderSubjectList(branch) {
    document.title = branch.name + ' Subjects - GATE Courses';
    document.getElementById('breadcrumb-branch').textContent = branch.name;
    document.getElementById('breadcrumb-subject').textContent = 'All Subjects';
    document.getElementById('subject-title').textContent = branch.name;
    document.getElementById('subject-description').textContent = 'Select a Civil subject to view available PDFs.';

    const container = document.getElementById('pdfs-container');
    const noResults = document.getElementById('no-results');
    const relatedSection = document.querySelector('.related-subjects-section');

    relatedSection.style.display = 'none';
    noResults.style.display = 'none';

    const subjectsHtml = branch.subjects.map(subject => `
        <div class="subject-card">
            <div class="subject-card-header">
                <h3>${subject.name}</h3>
            </div>
            <div class="subject-card-body">
                <p>${subject.description}</p>
                <p><strong>${subject.pdfs.length}</strong> PDFs available</p>
            </div>
            <div class="subject-card-footer">
                <button class="btn-view-subject" onclick="navigateToSubject(${subject.id})">View Materials</button>
            </div>
        </div>
    `).join('');

    container.innerHTML = subjectsHtml;
}

function renderPdfs() {
    const container = document.getElementById('pdfs-container');
    const noResults = document.getElementById('no-results');

    if (filteredPdfs.length === 0) {
        container.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    container.innerHTML = filteredPdfs.map(pdf => createPdfCard(pdf)).join('');
}

function createPdfCard(pdf) {
    return `
        <div class="pdf-card">
            <div class="pdf-card-header">
                <div class="pdf-icon">📄</div>
                <h3 class="pdf-card-title">${pdf.title}</h3>
            </div>
            <div class="pdf-card-body">
                <div class="pdf-card-footer">
                    <button class="btn-view" onclick="openPdf(${pdf.id})">👁️ View PDF</button>
                    <button class="btn-download" onclick="downloadPdf(${pdf.id}, '${pdf.title}')">⬇️ Download</button>
                </div>
            </div>
        </div>
    `;
}

function openPdf(pdfId) {
    window.location.href = `pdf-viewer.html?branch=${currentBranch}&subject=${currentSubjectId}&pdf=${pdfId}`;
}

function downloadPdf(pdfId, title) {
    showAlert('Download started: ' + title + '.pdf', 'success');
    recordDownload(pdfId);
}

function recordDownload(pdfId) {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    if (!user.token) return;
    
    fetch(`http://localhost:5000/api/pdfs/${pdfId}/download`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.token}`
        }
    })
    .catch(error => console.warn('Download recording skipped:', error));
}

function filterPdfs() {
    const query = document.getElementById('search-pdfs').value.toLowerCase();
    filteredPdfs = allPdfs.filter(pdf => 
        pdf.title.toLowerCase().includes(query) ||
        (pdf.author && pdf.author.toLowerCase().includes(query))
    );
    const sortValue = document.getElementById('sort-select').value || 'newest';
    applySort(sortValue);
    renderPdfs();
}

function applySort(sortBy) {
    const sortFunctions = {
        newest: (a, b) => new Date(b.uploadDate) - new Date(a.uploadDate),
        oldest: (a, b) => new Date(a.uploadDate) - new Date(b.uploadDate),
        name: (a, b) => a.title.localeCompare(b.title),
        pages: (a, b) => (b.pages || 0) - (a.pages || 0),
        size: (a, b) => (parseInt(b.size) || 0) - (parseInt(a.size) || 0)
    };
    if (sortFunctions[sortBy]) {
        filteredPdfs.sort(sortFunctions[sortBy]);
    }
}

function sortPdfs(sortBy) {
    if (!sortBy) {
        sortBy = document.getElementById('sort-select').value || 'newest';
    }
    applySort(sortBy);
    renderPdfs();
}

function loadRelatedSubjects() {
    const branch = courseDatabase[currentBranch];
    const relatedContainer = document.getElementById('related-subjects');

    // Get all subjects except current one
    const relatedSubjects = branch.subjects.filter(s => s.id !== currentSubject.id).slice(0, 4);

    relatedContainer.innerHTML = relatedSubjects.map(subject => `
        <div class="related-subject-card" onclick="navigateToSubject(${subject.id})">
            <div class="related-subject-icon">${subject.icon}</div>
            <h3>${subject.name}</h3>
            <p>${subject.pdfs ? subject.pdfs.length + ' PDFs' : '0 PDFs'}</p>
        </div>
    `).join('');
}

function navigateToSubject(subjectId) {
    window.location.href = `subject-materials.html?branch=${currentBranch}&subject=${subjectId}`;
}

// Login check on page load
window.addEventListener('load', function() {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    // Optional: Add user info to page
    if (user.token) {
        console.log('User logged in:', user.name);
    }
});
