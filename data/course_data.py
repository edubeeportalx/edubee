# Course and PDF Data

courseDatabase = {
    'civil': {
        'name': 'Civil Engineering',
        'icon': '🏗️',
        'description': 'Complete study materials for Civil Engineering GATE exam',
        'subjects': [
            {
                'id': 1,
                'name': 'Design of Steel Structure',
                'icon': '🏗️',
                'description': 'Principles and design practice for steel structural systems',
                'pdfs': [
                    {'id': 101, 'title': 'Steel Structure Design Basics', 'filename': 'designofsteelstructure.pdf'}
                ]
            },
            {
                'id': 2,
                'name': 'Engineering Mechanics',
                'icon': '⚙️',
                'description': 'Statics, dynamics, and strength of materials fundamentals',
                'pdfs': [
                    {'id': 102, 'title': 'Engineering Mechanics', 'filename': 'EngineeringMechanics.pdf'}
                ]
            },
            {
                'id': 3,
                'name': 'Environmental Engineering',
                'icon': '🌿',
                'description': 'Water, waste, and sustainability concepts for civil engineering',
                'pdfs': [
                    {'id': 103, 'title': 'Environmental Engineering Concepts', 'filename': 'environmentalengineering.pdf'}
                ]
            },
            {
                'id': 4,
                'name': 'Soil mechanics',
                'icon': '🧱',
                'description': 'Soil properties, behavior, and geotechnical fundamentals',
                'pdfs': [
                    {'id': 104, 'title': 'Soil Mechanics Fundamentals', 'filename': 'soilmechanics.pdf'}
                ]
            },
            {
                'id': 5,
                'name': 'Strength of Material',
                'icon': '🔩',
                'description': 'Material strength, stress-strain analysis, and failure criteria',
                'pdfs': [
                    {'id': 105, 'title': 'Strength of Material Concepts', 'filename': 'strengthofmaterial.pdf'}
                ]
            },
            {
                'id': 6,
                'name': 'Transportation',
                'icon': '🛣️',
                'description': 'Basics of transportation planning, highways, and traffic systems',
                'pdfs': [
                    {'id': 106, 'title': 'Transportation Engineering Theory', 'filename': 'transportation.pdf'},
                    {'id': 107, 'title': 'Transportation Engineering Numericals', 'filename': 'transportation_practice.pdf'}
                ]
            }
        ]
    }
}

def getAllCourses():
    return [{'id': key, **value} for key, value in courseDatabase.items()]

def getCourseByBranch(branchId):
    return courseDatabase.get(branchId, None)

def getSubjectById(branchId, subjectId):
    branch = courseDatabase.get(branchId)
    if not branch:
        return None
    return next((s for s in branch['subjects'] if s['id'] == int(subjectId)), None)

def getPdfById(branchId, subjectId, pdfId):
    subject = getSubjectById(branchId, subjectId)
    if not subject:
        return None
    return next((p for p in subject['pdfs'] if p['id'] == int(pdfId)), None)

def searchPdfs(query):
    lowerQuery = query.lower()
    results = []
    
    for branch_key, branch in courseDatabase.items():
        for subject in branch['subjects']:
            if lowerQuery in subject['name'].lower():
                for pdf in subject['pdfs']:
                    results.append({'pdf': pdf, 'subject': subject, 'branch': branch['name']})
            else:
                for pdf in subject['pdfs']:
                    if lowerQuery in pdf['title'].lower():
                        results.append({'pdf': pdf, 'subject': subject, 'branch': branch['name']})
    
    return results
