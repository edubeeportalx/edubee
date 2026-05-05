/* PDF Viewer JavaScript - actual PDF.js rendering */

let pdfDoc = null;
let currentPage = 1;
let numPages = 1;
let zoomLevel = 1.0;
let currentBranch, currentSubject, currentPdfId;
let currentPdfData = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    currentBranch = urlParams.get('branch');
    currentSubject = urlParams.get('subject');
    currentPdfId = urlParams.get('pdf');

    if (currentBranch && currentSubject && currentPdfId) {
        currentPdfData = getPdfById(currentBranch, currentSubject, currentPdfId);
    }

    if (!currentPdfData) {
        console.warn('PDF not found or parameters invalid, loading default viewer content.');
        loadDefaultPdf();
        return;
    }

    loadPdfInfo();
    loadPdfDocument();
});

function loadDefaultPdf() {
    const defaultBranch = Object.keys(courseDatabase)[0];
    const defaultSubject = courseDatabase[defaultBranch].subjects[0];
    const defaultPdf = defaultSubject.pdfs[0];

    currentBranch = defaultBranch;
    currentSubject = defaultSubject.id;
    currentPdfId = defaultPdf.id;
    currentPdfData = defaultPdf;

    loadPdfInfo();
    loadPdfDocument();
}

function loadPdfInfo() {
    const subject = getSubjectById(currentBranch, currentSubject);
    const branch = courseDatabase[currentBranch];

    if (!currentPdfData || !subject || !branch) {
        console.warn('PDF details not found');
        return;
    }

    document.title = `${currentPdfData.title} - PDF Viewer`;
    const viewerTitle = document.querySelector('.viewer-header h1');
    if (viewerTitle) viewerTitle.textContent = currentPdfData.title;

    const subtitle = document.querySelector('.viewer-header .subtitle');
    if (subtitle) subtitle.textContent = `${branch.name} · ${subject.name}`;
}

async function loadPdfDocument() {
    if (!currentPdfData) return;

    const pdfPath = `../pdfs/${currentPdfData.filename}`;
    showLoading(true);

    try {
        const loadingTask = pdfjsLib.getDocument(pdfPath);
        pdfDoc = await loadingTask.promise;
        numPages = pdfDoc.numPages;
        document.getElementById('page-count').textContent = ` / ${numPages}`;
        currentPage = 1;
        renderPage(currentPage);
    } catch (error) {
        console.error('Failed to load PDF:', error);
        showAlert('Could not load the selected PDF. Please check the file and try again.', 'danger');
        showLoading(false);
    }
}

async function renderPage(pageNum) {
    if (!pdfDoc) return;

    showLoading(true);
    const page = await pdfDoc.getPage(pageNum);
    const viewport = page.getViewport({ scale: zoomLevel });
    const canvas = document.getElementById('pdf-canvas');
    const context = canvas.getContext('2d');

    canvas.width = viewport.width;
    canvas.height = viewport.height;
    canvas.style.maxWidth = '100%';

    const renderContext = {
        canvasContext: context,
        viewport: viewport
    };

    await page.render(renderContext).promise;
    document.getElementById('page-num').value = pageNum;
    showLoading(false);
}

function nextPage() {
    if (currentPage < numPages) {
        currentPage++;
        renderPage(currentPage);
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderPage(currentPage);
    }
}

function goToPage(pageNum) {
    const input = document.getElementById('page-num');
    const page = pageNum ? parseInt(pageNum) : parseInt(input.value);
    if (Number.isInteger(page) && page >= 1 && page <= numPages) {
        currentPage = page;
        renderPage(currentPage);
    } else {
        input.value = currentPage;
        alert('Please enter a valid page number');
    }
}

function zoomIn() {
    zoomLevel = Math.min(zoomLevel + 0.1, 2.0);
    updateZoom();
}

function zoomOut() {
    zoomLevel = Math.max(zoomLevel - 0.1, 0.5);
    updateZoom();
}

function updateZoom() {
    document.getElementById('zoom-percent').textContent = `${Math.round(zoomLevel * 100)}%`;
    renderPage(currentPage);
}

function showLoading(show) {
    const spinner = document.getElementById('loading-spinner');
    if (spinner) spinner.style.display = show ? 'flex' : 'none';
}

// Keyboard Shortcuts
document.addEventListener('keydown', function(event) {
    if (event.ctrlKey || event.metaKey) {
        if (event.key === '+' || event.key === '=') {
            event.preventDefault();
            zoomIn();
        }
        if (event.key === '-') {
            event.preventDefault();
            zoomOut();
        }
    }

    if (event.key === 'ArrowLeft') prevPage();
    if (event.key === 'ArrowRight') nextPage();
});
