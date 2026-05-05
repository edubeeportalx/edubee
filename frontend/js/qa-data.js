// Q&A data stored separately so it can be edited or replaced easily.
// Each entry should have a `question` and an `answer` property.

const qaData = [
    {
        question: "What is GATE and its benefits?",
        answer: "GATE (Graduate Aptitude Test in Engineering) is a national-level exam conducted for engineering graduates. It's essential for pursuing higher education in prestigious institutions and for many government job placements in sectors like NTPC, BHEL, and PSUs."
    },
    {
        question: "How many times can I appear for GATE?",
        answer: "There is no limit to the number of attempts for GATE. You can appear for GATE as many times as you want throughout your lifetime."
    },
    {
        question: "What is the eligibility criteria for GATE?",
        answer: "You must have a Bachelor's degree in Engineering/Technology/Architecture or a Master's degree in Science with at least 4 years of professional experience. Currently enrolled candidates in their final year can also apply."
    },
    {
        question: "When is GATE conducted?",
        answer: "GATE is typically conducted in January-February every year. There may be multiple sessions on different dates to accommodate a large number of candidates."
    },
    {
        question: "What is the GATE exam pattern?",
        answer: "GATE is a 3-hour online exam with 65 questions. It includes multiple choice questions (MCQs), multiple select questions (MSQs), and numerical answer type (NAT) questions with a total of 100 marks."
    },
    {
        question: "What is negative marking in GATE?",
        answer: "For MCQs, 1/3 mark is deducted for each wrong answer. For MSQs and NAT questions, there is no negative marking. For 2-mark questions with MCQs, 2/3 marks are deducted."
    },
    {
        question: "How is GATE score calculated?",
        answer: "The GATE score is calculated using a formula that normalises the raw marks across all sessions. The score ranges from 0 to 1000 and reflects your performance relative to other candidates. A scorecard is issued to candidates who score above the qualifying cutoff."
    },
    {
        question: "How long is a GATE score valid?",
        answer: "A GATE scorecard is valid for 3 years from the date of announcement of the results. You can use it for M.Tech admissions and PSU recruitment during this period."
    },
    {
        question: "What is the registration fee for GATE?",
        answer: "The registration fee is approximately ₹1,800 for General/OBC-NCL candidates and ₹900 for SC/ST/PwD and Female candidates. The exact fee may vary by year, so always check the official GATE notification."
    },
    {
        question: "How do I register for GATE?",
        answer: "Visit the official GATE website (gate.iit.ac.in or gate2026.iitkgp.ac.in), fill out the application form, upload required documents (photo, signature, degree certificate), and pay the registration fee online. Registration typically opens in August–September."
    },
    {
        question: "What subjects are in GATE Civil Engineering?",
        answer: "GATE Civil Engineering (CE) covers: Engineering Mathematics, General Aptitude, Structural Analysis, Reinforced Concrete (RCC) Structures, Steel Structures, Geotechnical Engineering, Fluid Mechanics & Hydraulics, Environmental Engineering, Transportation Engineering, Geomatics (Surveying), and Irrigation & Water Resources."
    },
    {
        question: "What is General Aptitude in GATE?",
        answer: "General Aptitude (GA) is common to all GATE papers and carries 15 marks (5 questions of 1 mark each + 5 questions of 2 marks each). It tests Verbal Ability (English grammar, vocabulary, reading comprehension) and Numerical Ability (basic maths, reasoning, data interpretation)."
    },
    {
        question: "How should I prepare for GATE?",
        answer: "Key preparation tips: 1) Thoroughly study the official syllabus. 2) Use standard textbooks for each subject. 3) Practice previous years' question papers (at least 10 years). 4) Take full-length mock tests under exam conditions. 5) Revise short notes and formulas regularly. 6) Join a good test series for performance tracking."
    },
    {
        question: "Which books are best for GATE Civil Engineering?",
        answer: "Recommended books: Structural Analysis – Bhavikatti; RCC – Krishna Raju; Steel – Arya, Ajmani & Arya; Geotechnical – Arora; Fluid Mechanics – Modi & Seth; Environmental – Peavy & Rowe; Transportation – Khanna & Justo; Engineering Mathematics – Erwin Kreyszig or B.S. Grewal."
    },
    {
        question: "What PSUs recruit through GATE?",
        answer: "Major PSUs recruiting via GATE: NTPC, BHEL, ONGC, GAIL, IOCL, NHPC, PGCIL (Power Grid), BPCL, HPCL, AAI, DMRC, BARC, and many more. Each PSU shortlists candidates based on their GATE score and then conducts GD/PI rounds."
    },
    {
        question: "What is a good GATE score for IITs?",
        answer: "For admission to top IITs (IIT Bombay, Delhi, Madras, etc.) you typically need a GATE score of 750–900+. For NITs and other institutes, 500–700 is usually sufficient. Scores depend on the paper and program, so check individual institute cutoffs."
    },
    {
        question: "What is GATE cutoff?",
        answer: "GATE cutoff is the minimum marks required to be declared qualified. It varies by paper, category, and year. For General category in GATE CE, it has typically ranged from 25–35 out of 100. OBC cutoff is 90% and SC/ST/PwD cutoff is 66.67% of the General cutoff."
    },
    {
        question: "Can I use GATE score for direct PhD admission?",
        answer: "Yes! Many IITs, IISc, and NITs offer direct PhD admission based on GATE scores. A valid GATE score also makes you eligible for MHRD fellowship of ₹12,400/month (JRF) during your M.Tech/PhD programme at government institutions."
    },
    {
        question: "What is the difference between MCQ MSQ and NAT in GATE?",
        answer: "MCQ (Multiple Choice Questions): One correct answer from 4 options; wrong answer attracts negative marking. MSQ (Multiple Select Questions): One or more correct answers; no negative marking. NAT (Numerical Answer Type): You type a number; no negative marking and no options given."
    },
    {
        question: "How many subjects are the GATE exam conducted for?",
        answer: "This website focuses on Civil Engineering study material. GATE itself is conducted for many papers, but EDUBEE PORTAL currently provides premium PDF notes only for Civil Engineering subjects."
    },
    {
        question: "What is the GATE exam date 2026?",
        answer: "GATE 2026 is tentatively scheduled for February 2026 (exact dates announced by the organising IIT). Registration typically opens in August. Keep an eye on the official GATE 2026 website for updates."
    },
    {
        question: "How can I download my GATE scorecard?",
        answer: "After results are declared, log into the official GATE GOAPS portal using your enrollment ID and password, navigate to the 'Scorecard' section, and download your scorecard as a PDF. The scorecard is available for 3 years."
    },
    {
        question: "Is coaching necessary for GATE?",
        answer: "Coaching is not mandatory for GATE. Many candidates crack GATE through self-study using good textbooks, online resources, and quality study notes (like those on EDUBEE PORTAL). Coaching can provide structure if you struggle with self-discipline, but is not a substitute for hard work."
    },
    {
        question: "What study materials does Edubee provide?",
        answer: "EDUBEE PORTAL provides premium PDF notes for GATE Civil Engineering subjects, curated by experts. Topics include Structural Analysis, RCC, Geotechnical Engineering, Fluid Mechanics, Transportation, Environmental Engineering, and more. Visit our Courses section to browse and access materials."
    },
    {
        question: "How can I access course materials on Edubee?",
        answer: "Simply click on 'Courses' in the navigation bar, then browse the available subjects. Click on any course to see its study materials and PDF notes. You can view them online or download for offline study."
    }
];
