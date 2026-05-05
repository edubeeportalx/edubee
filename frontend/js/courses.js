/* Courses Page JavaScript */

document.addEventListener('DOMContentLoaded', function() {
    loadFeaturedSubjects();
});

const branches = {
    civil: {
        name: 'Civil Engineering',
        icon: '🏗️'
    }
};

const subjects = {
    civil: [
        { id: 1, name: 'Design of Steel Structure', pdfCount: 1 },
        { id: 2, name: 'Engineering Mechanics', pdfCount: 0 },
        { id: 3, name: 'Environmental Engineering', pdfCount: 0 },
        { id: 4, name: 'Soil mechanics', pdfCount: 1 },
        { id: 5, name: 'Strength of Material', pdfCount: 1 },
        { id: 6, name: 'Transportation', pdfCount: 0 }
    ]
};

function navigateToBranch(branchId) {
    const branch = courseDatabase[branchId];
    if (branch && branch.subjects.length > 0) {
        window.location.href = `subject-materials.html?branch=${branchId}`;
    } else {
        showAlert('No materials available for this branch yet!', 'info');
    }
}

function loadFeaturedSubjects() {
    const container = document.getElementById('featured-subjects');
    if (!container) return;

    const civilSubjects = subjects.civil.map(subject => ({
        ...subject,
        branch: 'civil',
        branchName: branches.civil.name
    }));

    container.innerHTML = civilSubjects.map(subject => `
        <div class="subject-item" onclick="viewSubject('${subject.branch}', ${subject.id})">
            <span class="subject-badge">${subject.branchName}</span>
            <h4>${subject.name}</h4>
            <p><span class="pdf-count">${subject.pdfCount}</span> PDFs available</p>
            <button class="btn btn-secondary" style="width: 100%; font-size: 0.9rem;">View Materials</button>
        </div>
    `).join('');
}

function viewSubject(branch, subjectId) {
    window.location.href = `subject-materials.html?branch=${branch}&subject=${subjectId}`;
}
