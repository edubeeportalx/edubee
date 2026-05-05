/* Civil Materials JavaScript */

const civilSubjects = [
    {
        id: 1,
        name: 'Design of Steel Structure',
        pdfs: [
            { id: 101, title: 'Steel Structure Design Basics', filename: 'designofsteelstructure.pdf' }
        ]
    },
    {
        id: 2,
        name: 'Engineering Mechanics',
        pdfs: [
            { id: 101, title: 'Steel Structure Design Basics', filename: 'EngineeringMechanics.pdf' }
        ]
    },
    {
        id: 3,
        name: 'Environmental Engineering',
        pdfs: [
            { id: 301, title: 'Environmental Engineering Concepts', filename: 'environmentalengineering.pdf' }
        ]
    },
    {
        id: 4,
        name: 'Soil mechanics',
        pdfs: [
            { id: 201, title: 'Soil Mechanics Fundamentals', filename: 'soilmechanics.pdf' }
        ]
    },
    {
        id: 5,
        name: 'Strength of Material',
        pdfs: [
            { id: 301, title: 'Strength of Material Concepts', filename: 'strengthofmaterial.pdf' }
        ]
    },
    {
        id: 6,
        name: 'Transportation',
        pdfs: [
            { id: 401, title: 'Transportation Engineering Theory', filename: 'transportation.pdf' },
            { id: 402, title: 'Transportation Engineering Numericals', filename: 'transportation_practice.pdf' }
        ]
    }
];

let currentPDF = null;
let currentZoom = 100;
let allPDFs = [];
let currentPDFIndex = 0;

document.addEventListener('DOMContentLoaded', function() {
    initializeMaterials();
    loadSubjectsFromURL();
});

function initializeMaterials() {
    const subjectsList = document.getElementById('subjects-list');
    
    subjectsList.innerHTML = civilSubjects.map(subject => `
        <div class="subject-group ${subject.name.toLowerCase() === 'soil mechanics' ? 'active' : ''}" data-subject-id="${subject.id}">
            <h4 onclick="toggleSubjectPDFs(${subject.id})">${subject.name}</h4>
            <ul class="pdfs-list" id="pdfs-${subject.id}">
                ${subject.pdfs.map(pdf => `
                    <li>
                        <div class="pdf-item ${subject.name.toLowerCase() === 'soil mechanics' ? 'active' : ''}" onclick="selectPDF(${subject.id}, ${pdf.id}, '${pdf.title}', '${pdf.filename}', event)">
                            <span class="pdf-icon">📄</span>
                            <span>${pdf.title}</span>
                        </div>
                    </li>
                `).join('')}
            </ul>
        </div>
    `).join('');

    // Flatten all PDFs for navigation
    allPDFs = [];
    civilSubjects.forEach(subject => {
        allPDFs = allPDFs.concat(
            subject.pdfs.map(pdf => ({
                ...pdf,
                subjectId: subject.id,
                subjectName: subject.name
            }))
        );
    });

    // Automatically select Soil Mechanics PDF
    const soilMechanicsSubject = civilSubjects.find(s => s.name.toLowerCase() === 'soil mechanics');
    if (soilMechanicsSubject && soilMechanicsSubject.pdfs.length > 0) {
        const pdf = soilMechanicsSubject.pdfs[0];
        selectPDF(soilMechanicsSubject.id, pdf.id, pdf.title, pdf.filename);
    }
}

function toggleSubjectPDFs(subjectId) {
    const group = document.querySelector(`[data-subject-id="${subjectId}"]`);
    group.classList.toggle('active');
}

function selectPDF(subjectId, pdfId, title, filename, event) {
    // Remove previous active indicator
    document.querySelectorAll('.pdf-item.active').forEach(item => {
        item.classList.remove('active');
    });

    // Add active indicator to current PDF
    if (event && event.target) {
        const pdfItem = event.target.closest('.pdf-item');
        if (pdfItem) {
            pdfItem.classList.add('active');
        }
    }

    // Ensure subject group is active
    document.querySelectorAll('.subject-group').forEach(group => {
        group.classList.remove('active');
    });
    document.querySelector(`[data-subject-id="${subjectId}"]`).classList.add('active');

    currentPDF = {
        id: pdfId,
        subjectId: subjectId,
        title: title,
        filename: filename
    };

    // Update current PDF index
    currentPDFIndex = allPDFs.findIndex(pdf => pdf.id === pdfId);

    displayPDF(title, filename, subjectId);
}

function displayPDF(title, filename, subjectId) {
    const viewer = document.getElementById('pdf-viewer');
    const titleElement = document.getElementById('current-pdf-title');
    const subjectElement = document.getElementById('current-pdf-subject');
    
    titleElement.textContent = title;
    const subject = civilSubjects.find(s => s.id === subjectId);
    subjectElement.textContent = `${subject.name} • PDF Viewer`;

    // Create iframe for PDF display (using PDF.js would require actual PDF files)
    // For now, we'll show a placeholder with download option
    const pdfPath = `../pdfs/${filename}`;
    
    viewer.innerHTML = `
        <div style="width: 100%; height: 100%; display: flex; flex-direction: column;">
            <div style="padding: 1rem; border-bottom: 1px solid #e5e7eb; background: #f9fafb;">
                <h3 style="margin: 0; color: var(--text-color);">${title}</h3>
            </div>
            <iframe src="${pdfPath}" style="flex: 1; width: 100%; border: none;" title="${title}"></iframe>
        </div>
    `;

    // Update download button
    const downloadBtn = document.getElementById('download-btn');
    downloadBtn.onclick = function() {
        const a = document.createElement('a');
        a.href = pdfPath;
        a.download = filename;
        a.click();
    };

    // Update navigation buttons
    updateNavigationButtons();
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-pdf-btn');
    const nextBtn = document.getElementById('next-pdf-btn');

    prevBtn.disabled = currentPDFIndex === 0;
    nextBtn.disabled = currentPDFIndex === allPDFs.length - 1;

    prevBtn.style.opacity = prevBtn.disabled ? '0.5' : '1';
    nextBtn.style.opacity = nextBtn.disabled ? '0.5' : '1';
    prevBtn.style.cursor = prevBtn.disabled ? 'not-allowed' : 'pointer';
    nextBtn.style.cursor = nextBtn.disabled ? 'not-allowed' : 'pointer';
}

function previousPDF() {
    if (currentPDFIndex > 0) {
        currentPDFIndex--;
        const pdf = allPDFs[currentPDFIndex];
        selectPDF(pdf.subjectId, pdf.id, pdf.title, pdf.filename);
    }
}

function nextPDF() {
    if (currentPDFIndex < allPDFs.length - 1) {
        currentPDFIndex++;
        const pdf = allPDFs[currentPDFIndex];
        selectPDF(pdf.subjectId, pdf.id, pdf.title, pdf.filename);
    }
}

function zoomIn() {
    if (currentZoom < 200) {
        currentZoom += 10;
        updateZoom();
    }
}

function zoomOut() {
    if (currentZoom > 50) {
        currentZoom -= 10;
        updateZoom();
    }
}

function updateZoom() {
    document.getElementById('zoom-level').textContent = currentZoom + '%';
    const viewer = document.getElementById('pdf-viewer');
    viewer.style.zoom = (currentZoom / 100).toString();
}

function downloadPDF() {
    if (currentPDF) {
        const a = document.createElement('a');
        a.href = `../pdfs/${currentPDF.filename}`;
        a.download = currentPDF.filename;
        a.click();
        showAlert('PDF download started!', 'success');
    }
}

function loadSubjectsFromURL() {
    const params = new URLSearchParams(window.location.search);
    const subjectId = params.get('subject');
    
    if (subjectId) {
        const subject = civilSubjects.find(s => s.id === parseInt(subjectId));
        if (subject && subject.pdfs.length > 0) {
            const firstPDF = subject.pdfs[0];
            selectPDF(subject.id, firstPDF.id, firstPDF.title, firstPDF.filename);
        }
    }
}

// Enable keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') previousPDF();
    if (event.key === 'ArrowRight') nextPDF();
    if (event.key === '+' || event.key === '=') zoomIn();
    if (event.key === '-') zoomOut();
});
