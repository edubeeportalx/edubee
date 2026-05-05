/* Comprehensive Course and PDF Data */

const courseDatabase = {
    civil: {
        name: 'Civil Engineering',
        icon: '🏗️',
        description: 'Complete study materials for Civil Engineering GATE exam',
        subjects: [
            {
                id: 1,
                name: 'Design of Steel Structure',
                icon: '🏗️',
                description: 'Principles and design practice for steel structural systems',
                pdfs: [
                    { id: 101, title: 'Steel Structure Design Basics', filename: 'designofsteelstructure.pdf'}
                ]
            },
            {
                id: 2,
                name: 'Engineering Mechanics',
                icon: '⚙️',
                description: 'Statics, dynamics, and strength of materials fundamentals',
                pdfs: [ 
                    { id: 101, title: 'Steel Structure Design Basics', filename: 'EngineeringMechanics.pdf' }
                ]
            },
            {
                id: 3,
                name: 'Environmental Engineering',
                icon: '🌿',
                description: 'Water, waste, and sustainability concepts for civil engineering',
                pdfs: [
                    { id: 301, title: 'Environmental Engineering Concepts', filename: 'environmentalengineering.pdf' }
                ]
            },
            {
                id: 4,
                name: 'Soil mechanics',
                icon: '🧱',
                description: 'Soil properties, behavior, and geotechnical fundamentals',
                pdfs: [
                    { id: 201, title: 'Soil Mechanics Fundamentals', filename: 'soilmechanics.pdf' }
                ]
            },
            {
                id: 5,
                name: 'Strength of Material',
                icon: '🔩',
                description: 'Material strength, stress-strain analysis, and failure criteria',
                pdfs: [
                    { id: 301, title: 'Strength of Material Concepts', filename: 'strengthofmaterial.pdf' }
                ]
            },
            {
                id: 6,
                name: 'Transportation',
                icon: '🛣️',
                description: 'Basics of transportation planning, highways, and traffic systems',
                pdfs: [
                    { id: 401, title: 'Transportation Engineering Theory', filename: 'transportation.pdf' },
                    { id: 402, title: 'Transportation Engineering Numericals', filename: 'transportation_practice.pdf' }
                ]
            }
        ]
    }
};

function getAllCourses() {
    return Object.keys(courseDatabase).map(key => ({
        id: key,
        ...courseDatabase[key]
    }));
}

function getCourseByBranch(branchId) {
    return courseDatabase[branchId] || null;
}

function getSubjectById(branchId, subjectId) {
    const branch = courseDatabase[branchId];
    if (!branch) return null;
    return branch.subjects.find(s => s.id === parseInt(subjectId));
}

function getPdfById(branchId, subjectId, pdfId) {
    const subject = getSubjectById(branchId, subjectId);
    if (!subject) return null;
    return subject.pdfs.find(p => p.id === parseInt(pdfId));
}

function searchPdfs(query) {
    const lowerQuery = query.toLowerCase();
    const results = [];
    
    Object.values(courseDatabase).forEach(branch => {
        branch.subjects.forEach(subject => {
            if (subject.name.toLowerCase().includes(lowerQuery)) {
                subject.pdfs.forEach(pdf => {
                    results.push({ pdf, subject, branch: branch.name });
                });
            } else {
                subject.pdfs.forEach(pdf => {
                    if (pdf.title.toLowerCase().includes(lowerQuery)) {
                        results.push({ pdf, subject, branch: branch.name });
                    }
                });
            }
        });
    });
    return results;
}
