// Resume Builder Application
class ResumeBuilder {
    constructor() {
        this.resumeData = {
            personal: {
                fullName: '',
                email: '',
                phone: '',
                location: '',
                linkedin: ''
            },
            summary: '',
            experience: [],
            education: [],
            skills: []
        };
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.initializeFirstItems();
        this.updatePreview();
    }

    bindEvents() {
        // Tab navigation
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Personal information fields
        const personalFields = ['fullName', 'email', 'phone', 'location', 'linkedin'];
        personalFields.forEach(field => {
            const element = document.getElementById(field);
            if (element) {
                element.addEventListener('input', (e) => {
                    this.resumeData.personal[field] = e.target.value;
                    this.updatePreview();
                });
            }
        });

        // Summary field
        const summaryField = document.getElementById('summary');
        if (summaryField) {
            summaryField.addEventListener('input', (e) => {
                this.resumeData.summary = e.target.value;
                this.updatePreview();
            });
        }

        // Add experience button
        document.getElementById('add-experience')?.addEventListener('click', () => {
            this.addExperience();
        });

        // Add education button
        document.getElementById('add-education')?.addEventListener('click', () => {
            this.addEducation();
        });

        // Skills input
        const skillsInput = document.getElementById('skills-input');
        skillsInput?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.target.value.trim()) {
                e.preventDefault();
                this.addSkill(e.target.value.trim());
                e.target.value = '';
            }
        });

        // ATS Analysis button
        document.getElementById('analyze-resume')?.addEventListener('click', () => {
            this.analyzeResume();
        });

        // Export buttons
        document.getElementById('download-pdf')?.addEventListener('click', () => {
            this.downloadPDF();
        });

        document.getElementById('print-resume')?.addEventListener('click', () => {
            this.printResume();
        });
    }

    switchTab(tabName) {
        // Remove active class from all tabs and panels
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));

        // Add active class to selected tab and panel
        document.querySelector(`[data-tab="${tabName}"]`)?.classList.add('active');
        document.getElementById(tabName)?.classList.add('active');

        // Update preview when switching to preview tab
        if (tabName === 'preview') {
            this.updateFullPreview();
        }
    }

    initializeFirstItems() {
        this.addExperience();
        this.addEducation();
    }

    addExperience() {
        const experienceId = Date.now();
        const experienceItem = {
            id: experienceId,
            title: '',
            company: '',
            startDate: '',
            endDate: '',
            description: ''
        };

        this.resumeData.experience.push(experienceItem);

        const container = document.getElementById('experience-container');
        const experienceElement = this.createExperienceElement(experienceItem);
        container.appendChild(experienceElement);

        this.updatePreview();
    }

    createExperienceElement(experienceItem) {
        const div = document.createElement('div');
        div.className = 'experience-item';
        div.innerHTML = `
            <button type="button" class="remove-btn" onclick="resumeBuilder.removeExperience(${experienceItem.id})">×</button>
            <div class="form-row">
                <input type="text" placeholder="Job Title" class="form-input" data-field="title" value="${experienceItem.title}">
                <input type="text" placeholder="Company" class="form-input" data-field="company" value="${experienceItem.company}">
            </div>
            <div class="form-row">
                <input type="month" placeholder="Start Date" class="form-input" data-field="startDate" value="${experienceItem.startDate}">
                <input type="month" placeholder="End Date" class="form-input" data-field="endDate" value="${experienceItem.endDate}">
            </div>
            <textarea placeholder="Job description and achievements" class="form-textarea" data-field="description">${experienceItem.description}</textarea>
        `;

        // Bind input events
        div.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', (e) => {
                const field = e.target.dataset.field;
                experienceItem[field] = e.target.value;
                this.updatePreview();
            });
        });

        return div;
    }

    removeExperience(id) {
        this.resumeData.experience = this.resumeData.experience.filter(exp => exp.id !== id);
        document.getElementById('experience-container').innerHTML = '';
        
        this.resumeData.experience.forEach(exp => {
            const container = document.getElementById('experience-container');
            const experienceElement = this.createExperienceElement(exp);
            container.appendChild(experienceElement);
        });

        this.updatePreview();
    }

    addEducation() {
        const educationId = Date.now();
        const educationItem = {
            id: educationId,
            degree: '',
            school: '',
            graduationDate: '',
            description: ''
        };

        this.resumeData.education.push(educationItem);

        const container = document.getElementById('education-container');
        const educationElement = this.createEducationElement(educationItem);
        container.appendChild(educationElement);

        this.updatePreview();
    }

    createEducationElement(educationItem) {
        const div = document.createElement('div');
        div.className = 'education-item';
        div.innerHTML = `
            <button type="button" class="remove-btn" onclick="resumeBuilder.removeEducation(${educationItem.id})">×</button>
            <div class="form-row">
                <input type="text" placeholder="Degree" class="form-input" data-field="degree" value="${educationItem.degree}">
                <input type="text" placeholder="School/University" class="form-input" data-field="school" value="${educationItem.school}">
            </div>
            <div class="form-row">
                <input type="month" placeholder="Graduation Date" class="form-input" data-field="graduationDate" value="${educationItem.graduationDate}">
                <input type="text" placeholder="Additional info (optional)" class="form-input" data-field="description" value="${educationItem.description}">
            </div>
        `;

        // Bind input events
        div.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', (e) => {
                const field = e.target.dataset.field;
                educationItem[field] = e.target.value;
                this.updatePreview();
            });
        });

        return div;
    }

    removeEducation(id) {
        this.resumeData.education = this.resumeData.education.filter(edu => edu.id !== id);
        document.getElementById('education-container').innerHTML = '';
        
        this.resumeData.education.forEach(edu => {
            const container = document.getElementById('education-container');
            const educationElement = this.createEducationElement(edu);
            container.appendChild(educationElement);
        });

        this.updatePreview();
    }

    addSkill(skillText) {
        if (skillText && !this.resumeData.skills.includes(skillText)) {
            this.resumeData.skills.push(skillText);
            this.renderSkills();
            this.updatePreview();
        }
    }

    removeSkill(skillText) {
        this.resumeData.skills = this.resumeData.skills.filter(skill => skill !== skillText);
        this.renderSkills();
        this.updatePreview();
    }

    renderSkills() {
        const container = document.getElementById('skills-container');
        container.innerHTML = '';

        this.resumeData.skills.forEach(skill => {
            const skillElement = document.createElement('div');
            skillElement.className = 'skill-tag';
            skillElement.innerHTML = `
                ${skill}
                <button type="button" class="skill-remove" onclick="resumeBuilder.removeSkill('${skill}')">×</button>
            `;
            container.appendChild(skillElement);
        });
    }

    formatDate(dateString) {
        if (!dateString) return '';
        const [year, month] = dateString.split('-');
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return `${monthNames[parseInt(month) - 1]} ${year}`;
    }

    updatePreview() {
        const previewContainer = document.getElementById('resume-preview');
        previewContainer.innerHTML = this.generateResumeHTML();
    }

    updateFullPreview() {
        const fullPreviewContainer = document.getElementById('full-preview');
        fullPreviewContainer.innerHTML = this.generateResumeHTML();
    }

    generateResumeHTML() {
        const { personal, summary, experience, education, skills } = this.resumeData;

        let html = `
            <div class="resume-header">
                <div class="resume-name">${personal.fullName || 'Your Name'}</div>
                <div class="resume-contact">
                    ${personal.email ? `${personal.email}` : ''}
                    ${personal.phone ? ` • ${personal.phone}` : ''}
                    ${personal.location ? ` • ${personal.location}` : ''}
                    ${personal.linkedin ? ` • ${personal.linkedin}` : ''}
                </div>
            </div>
        `;

        if (summary) {
            html += `
                <div class="resume-section">
                    <h3>Professional Summary</h3>
                    <p>${summary}</p>
                </div>
            `;
        }

        if (experience.some(exp => exp.title || exp.company)) {
            html += `
                <div class="resume-section">
                    <h3>Work Experience</h3>
            `;

            experience.forEach(exp => {
                if (exp.title || exp.company) {
                    html += `
                        <div class="resume-item">
                            <div class="resume-item-header">
                                <div>
                                    <div class="resume-item-title">${exp.title || 'Job Title'}</div>
                                    <div class="resume-item-company">${exp.company || 'Company Name'}</div>
                                </div>
                                <div class="resume-item-date">
                                    ${this.formatDate(exp.startDate)} ${exp.endDate ? '- ' + this.formatDate(exp.endDate) : '- Present'}
                                </div>
                            </div>
                            ${exp.description ? `<div class="resume-item-description">${exp.description}</div>` : ''}
                        </div>
                    `;
                }
            });

            html += `</div>`;
        }

        if (education.some(edu => edu.degree || edu.school)) {
            html += `
                <div class="resume-section">
                    <h3>Education</h3>
            `;

            education.forEach(edu => {
                if (edu.degree || edu.school) {
                    html += `
                        <div class="resume-item">
                            <div class="resume-item-header">
                                <div>
                                    <div class="resume-item-title">${edu.degree || 'Degree'}</div>
                                    <div class="resume-item-school">${edu.school || 'School Name'}</div>
                                </div>
                                <div class="resume-item-date">${this.formatDate(edu.graduationDate)}</div>
                            </div>
                            ${edu.description ? `<div class="resume-item-description">${edu.description}</div>` : ''}
                        </div>
                    `;
                }
            });

            html += `</div>`;
        }

        if (skills.length > 0) {
            html += `
                <div class="resume-section">
                    <h3>Skills</h3>
                    <div class="resume-skills">
                        ${skills.map(skill => `<span class="resume-skill">${skill}</span>`).join('')}
                    </div>
                </div>
            `;
        }

        return html;
    }

    analyzeResume() {
        const analysis = this.performATSAnalysis();
        this.displayATSResults(analysis);
    }

    performATSAnalysis() {
        let score = 0;
        const results = [];
        const suggestions = [];

        // Check for complete contact information
        const { personal } = this.resumeData;
        const contactFields = [personal.fullName, personal.email, personal.phone, personal.location];
        const contactComplete = contactFields.filter(field => field && field.trim()).length;

        if (contactComplete >= 3) {
            score += 20;
            results.push({
                type: 'good',
                icon: 'fas fa-check-circle',
                text: 'Complete contact information provided'
            });
        } else {
            results.push({
                type: 'error',
                icon: 'fas fa-exclamation-circle',
                text: 'Missing essential contact information'
            });
            suggestions.push({
                title: 'Complete Contact Information',
                description: 'Include your full name, email, phone number, and location for better ATS parsing.'
            });
        }

        // Check for professional summary
        if (this.resumeData.summary && this.resumeData.summary.length > 50) {
            score += 15;
            results.push({
                type: 'good',
                icon: 'fas fa-check-circle',
                text: 'Professional summary included'
            });
        } else {
            results.push({
                type: 'warning',
                icon: 'fas fa-exclamation-triangle',
                text: 'Professional summary missing or too short'
            });
            suggestions.push({
                title: 'Add Professional Summary',
                description: 'Include a 2-3 sentence summary highlighting your key qualifications and career objectives.'
            });
        }

        // Check work experience
        const validExperience = this.resumeData.experience.filter(exp => 
            exp.title && exp.company && exp.description && exp.description.length > 50
        );

        if (validExperience.length >= 2) {
            score += 25;
            results.push({
                type: 'good',
                icon: 'fas fa-check-circle',
                text: `${validExperience.length} detailed work experiences provided`
            });
        } else if (validExperience.length === 1) {
            score += 15;
            results.push({
                type: 'warning',
                icon: 'fas fa-exclamation-triangle',
                text: 'Only one detailed work experience'
            });
            suggestions.push({
                title: 'Add More Work Experience',
                description: 'Include at least 2-3 relevant work experiences with detailed descriptions.'
            });
        } else {
            results.push({
                type: 'error',
                icon: 'fas fa-exclamation-circle',
                text: 'Work experience section needs improvement'
            });
            suggestions.push({
                title: 'Improve Work Experience',
                description: 'Add job titles, companies, dates, and detailed descriptions of your achievements.'
            });
        }

        // Check education
        const validEducation = this.resumeData.education.filter(edu => edu.degree && edu.school);
        if (validEducation.length >= 1) {
            score += 15;
            results.push({
                type: 'good',
                icon: 'fas fa-check-circle',
                text: 'Education information provided'
            });
        } else {
            results.push({
                type: 'warning',
                icon: 'fas fa-exclamation-triangle',
                text: 'Education section incomplete'
            });
            suggestions.push({
                title: 'Complete Education Section',
                description: 'Include your degree, school name, and graduation date.'
            });
        }

        // Check skills
        if (this.resumeData.skills.length >= 5) {
            score += 20;
            results.push({
                type: 'good',
                icon: 'fas fa-check-circle',
                text: `${this.resumeData.skills.length} skills listed`
            });
        } else if (this.resumeData.skills.length >= 3) {
            score += 10;
            results.push({
                type: 'warning',
                icon: 'fas fa-exclamation-triangle',
                text: 'Consider adding more relevant skills'
            });
            suggestions.push({
                title: 'Add More Skills',
                description: 'Include 5-8 relevant technical and soft skills to improve keyword matching.'
            });
        } else {
            results.push({
                type: 'error',
                icon: 'fas fa-exclamation-circle',
                text: 'Skills section needs more content'
            });
            suggestions.push({
                title: 'Build Skills Section',
                description: 'Add relevant technical skills, software proficiencies, and industry-specific competencies.'
            });
        }

        // Keyword density check
        const allText = `${this.resumeData.summary} ${this.resumeData.experience.map(exp => exp.description).join(' ')}`.toLowerCase();
        const commonKeywords = ['managed', 'developed', 'created', 'improved', 'increased', 'decreased', 'achieved', 'led', 'collaborated'];
        const keywordCount = commonKeywords.filter(keyword => allText.includes(keyword)).length;

        if (keywordCount >= 5) {
            score += 5;
            results.push({
                type: 'good',
                icon: 'fas fa-check-circle',
                text: 'Good use of action verbs and keywords'
            });
        } else {
            suggestions.push({
                title: 'Use More Action Verbs',
                description: 'Include action verbs like "managed," "developed," "achieved" to make your resume more impactful.'
            });
        }

        return { score: Math.min(100, score), results, suggestions };
    }

    displayATSResults(analysis) {
        // Update score
        document.getElementById('ats-score').textContent = analysis.score;

        // Update results
        const resultsContainer = document.getElementById('ats-results');
        resultsContainer.innerHTML = analysis.results.map(result => `
            <div class="analysis-item ${result.type}">
                <i class="${result.icon}"></i>
                <span>${result.text}</span>
            </div>
        `).join('');

        // Update suggestions
        const suggestionsContainer = document.getElementById('ats-suggestions');
        suggestionsContainer.innerHTML = analysis.suggestions.map(suggestion => `
            <div class="suggestion-item">
                <h4>${suggestion.title}</h4>
                <p>${suggestion.description}</p>
            </div>
        `).join('');

        if (analysis.suggestions.length === 0) {
            suggestionsContainer.innerHTML = '<p class="no-results">Great job! Your resume looks ATS-friendly.</p>';
        }
    }

    async downloadPDF() {
        try {
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF();
            
            const element = document.getElementById('full-preview');
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                allowTaint: true
            });
            
            const imgData = canvas.toDataURL('image/png');
            const imgWidth = 210;
            const pageHeight = 295;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;
            
            let position = 0;
            
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
            
            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }
            
            const fileName = this.resumeData.personal.fullName 
                ? `${this.resumeData.personal.fullName.replace(/\s+/g, '_')}_Resume.pdf`
                : 'Resume.pdf';
            
            pdf.save(fileName);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('There was an error generating the PDF. Please try again.');
        }
    }

    printResume() {
        const printWindow = window.open('', '_blank');
        const resumeHTML = this.generateResumeHTML();
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Resume - ${this.resumeData.personal.fullName || 'Resume'}</title>
                <style>
                    body { font-family: 'Times New Roman', serif; margin: 0; padding: 20px; }
                    .resume-header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 15px; margin-bottom: 20px; }
                    .resume-name { font-size: 24px; font-weight: bold; margin-bottom: 5px; }
                    .resume-contact { font-size: 14px; color: #666; }
                    .resume-section { margin-bottom: 20px; }
                    .resume-section h3 { color: #333; font-size: 16px; font-weight: bold; margin-bottom: 10px; text-transform: uppercase; border-bottom: 1px solid #ccc; padding-bottom: 3px; }
                    .resume-item { margin-bottom: 15px; }
                    .resume-item-header { display: flex; justify-content: space-between; margin-bottom: 5px; }
                    .resume-item-title { font-weight: bold; }
                    .resume-item-company, .resume-item-school { font-style: italic; color: #666; }
                    .resume-item-date { color: #666; }
                    .resume-item-description { margin-top: 5px; }
                    .resume-skills { display: flex; flex-wrap: wrap; gap: 8px; }
                    .resume-skill { background: #f0f0f0; padding: 2px 8px; border-radius: 10px; font-size: 12px; }
                </style>
            </head>
            <body>
                ${resumeHTML}
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 500);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.resumeBuilder = new ResumeBuilder();
});