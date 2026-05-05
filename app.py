import streamlit as st
import os
from pathlib import Path
import json

# Page config
st.set_page_config(
    page_title="EDUBEE PORTAL - Premium Study Materials",
    page_icon="🐝",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Load course data
from data.course_data import courseDatabase, getSubjectById, getPdfById, getAllCourses

# Custom CSS
st.markdown("""
<style>
    .main-header { font-size: 3rem; color: #4F46E5; font-weight: bold; }
    .section-title { font-size: 2rem; color: #4F46E5; margin-top: 2rem; }
    .subject-card { padding: 1.5rem; border-radius: 0.5rem; border-left: 4px solid #FFD700; background: #f8f9fa; }
    .pdf-card { padding: 1rem; border-radius: 0.5rem; background: #f8f9fa; border: 1px solid #ddd; }
    .faq-item { padding: 1rem; margin: 0.5rem 0; border-radius: 0.5rem; background: #f8f9fa; }
</style>
""", unsafe_allow_html=True)

# Navigation
nav = st.sidebar.radio(
    "Navigate",
    ["Home", "Courses", "Subjects", "Civil Materials", "FAQ"],
    index=0
)

# Home Page
if nav == "Home":
    st.markdown('<h1 class="main-header">🐝 EDUBEE PORTAL</h1>', unsafe_allow_html=True)
    st.markdown("### Premium Study Materials for GATE Exam Preparation")
    
    col1, col2, col3 = st.columns(3)
    with col1:
        st.metric("📘", "Clear Notes", "Exam-focused summaries")
    with col2:
        st.metric("🧠", "Smart Revision", "Topic-wise organization")
    with col3:
        st.metric("🎯", "High Yield", "Formulas & examples")
    
    st.markdown("---")
    
    st.markdown('<h2 class="section-title">Why Choose EDUBEE?</h2>', unsafe_allow_html=True)
    st.markdown("""
    - ✅ Curated by GATE experts
    - ✅ Structured learning path
    - ✅ PDF notes for offline study
    - ✅ Civil Engineering focused
    - ✅ Free and accessible
    """)
    
    col1, col2 = st.columns(2)
    with col1:
        if st.button("📚 Explore Courses", use_container_width=True):
            st.switch_page("pages/courses.py")
    with col2:
        if st.button("🏗️ View Civil Materials", use_container_width=True):
            st.switch_page("pages/civil_materials.py")

# Courses Page
elif nav == "Courses":
    st.markdown('<h2 class="section-title">📚 Course Library</h2>', unsafe_allow_html=True)
    
    courses = getAllCourses()
    for course in courses:
        st.markdown(f'<div class="subject-card">', unsafe_allow_html=True)
        st.markdown(f"### {course['icon']} {course['name']}")
        st.markdown(f"*{course['description']}*")
        
        col1, col2 = st.columns(2)
        with col1:
            if st.button(f"View {course['name']}", key=f"course_{course['id']}", use_container_width=True):
                st.session_state.selected_branch = course['id']
                st.switch_page("pages/subjects.py")
        with col2:
            st.markdown(f"**{len(course.get('subjects', []))}** subjects available")
        st.markdown('</div>', unsafe_allow_html=True)

# Subjects Page
elif nav == "Subjects":
    st.markdown('<h2 class="section-title">📖 Select a Subject</h2>', unsafe_allow_html=True)
    
    branch = st.selectbox("Select Branch", ["civil"])
    
    if branch in courseDatabase:
        subjects = courseDatabase[branch]['subjects']
        
        cols = st.columns(2)
        for idx, subject in enumerate(subjects):
            with cols[idx % 2]:
                st.markdown(f'<div class="subject-card">', unsafe_allow_html=True)
                st.markdown(f"### {subject['icon']} {subject['name']}")
                st.markdown(subject['description'])
                st.markdown(f"**{len(subject['pdfs'])}** PDFs available")
                
                if st.button(f"View {subject['name']}", key=f"subject_{subject['id']}", use_container_width=True):
                    st.session_state.selected_subject = subject['id']
                    st.switch_page("pages/pdf_viewer.py")
                st.markdown('</div>', unsafe_allow_html=True)

# Civil Materials Page
elif nav == "Civil Materials":
    st.markdown('<h2 class="section-title">🏗️ Civil Engineering Materials</h2>', unsafe_allow_html=True)
    
    if 'civil' in courseDatabase:
        branch = courseDatabase['civil']
        
        # Subject tabs
        tabs = st.tabs([f"{subj['icon']} {subj['name']}" for subj in branch['subjects']])
        
        for tab, subject in zip(tabs, branch['subjects']):
            with tab:
                st.markdown(f"### {subject['name']}")
                st.markdown(subject['description'])
                
                if subject['pdfs']:
                    st.markdown("#### 📚 Available PDFs:")
                    cols = st.columns(1)
                    for pdf in subject['pdfs']:
                        st.markdown(f'<div class="pdf-card">', unsafe_allow_html=True)
                        col1, col2 = st.columns([3, 1])
                        with col1:
                            st.markdown(f"**📄 {pdf['title']}")
                        with col2:
                            if st.button("👁️ View", key=f"pdf_{pdf['id']}", use_container_width=True):
                                pdf_path = Path(f"frontend/pdfs/{pdf['filename']}")
                                if pdf_path.exists():
                                    with open(pdf_path, "rb") as f:
                                        st.download_button(
                                            label="⬇️ Download PDF",
                                            data=f.read(),
                                            file_name=pdf['filename']
                                        )
                        st.markdown('</div>', unsafe_allow_html=True)
                else:
                    st.info("No PDFs available for this subject yet.")

# FAQ Page
elif nav == "FAQ":
    st.markdown('<h2 class="section-title">❓ Frequently Asked Questions</h2>', unsafe_allow_html=True)
    
    from data.qa_data import qaData
    
    for idx, item in enumerate(qaData[:15]):
        with st.expander(f"**Q: {item['question']}**", expanded=False):
            st.markdown(f"**A:** {item['answer']}")

# Footer
st.markdown("---")
st.markdown("""
<div style="text-align: center; color: #666; font-size: 0.9rem;">
    <p>© 2026 EDUBEE PORTAL. All rights reserved.</p>
    <p>Premium study materials for GATE exam preparation</p>
    <p>📧 edubeeportal@gmail.com</p>
</div>
""", unsafe_allow_html=True)
