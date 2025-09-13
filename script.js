// Global Variables
let currentStep = 1;
let studentData = {};
let chatbotMinimized = false;
let recommendations = null;

// Career Data - Comprehensive Database
const careerDatabase = {
    pcm: {
        careers: [
            {
                name: "Computer Science Engineering",
                description: "Software development, AI, machine learning, and technology innovation",
                salaryRange: "₹4-50 LPA",
                exams: ["JEE Main", "JEE Advanced", "BITSAT", "VITEEE"],
                colleges: ["IIT Delhi", "IIT Bombay", "BITS Pilani", "VIT Vellore"],
                path: ["12th PCM", "JEE Preparation", "B.Tech CSE", "Software Engineer/Data Scientist"]
            },
            {
                name: "Mechanical Engineering",
                description: "Design and manufacture of machines, engines, and mechanical systems",
                salaryRange: "₹3-25 LPA",
                exams: ["JEE Main", "JEE Advanced", "BITSAT"],
                colleges: ["IIT Delhi", "IIT Kanpur", "NIT Trichy", "BITS Pilani"],
                path: ["12th PCM", "JEE Preparation", "B.Tech Mechanical", "Design Engineer/Project Manager"]
            }
        ]
    },
    pcb: {
        careers: [
            {
                name: "Medicine (MBBS)",
                description: "Diagnose and treat diseases, save lives and improve health outcomes",
                salaryRange: "₹6-100+ LPA",
                exams: ["NEET UG", "AIIMS", "JIPMER"],
                colleges: ["AIIMS Delhi", "CMC Vellore", "JIPMER", "KGMU"],
                path: ["12th PCB", "NEET Preparation", "MBBS", "Doctor/Specialist"]
            }
        ]
    },
    commerce: {
        careers: [
            {
                name: "Chartered Accountancy",
                description: "Financial auditing, taxation, and business advisory services",
                salaryRange: "₹6-50+ LPA",
                exams: ["CA Foundation", "CA Inter", "CA Final"],
                colleges: ["ICAI Centers", "Top Commerce Colleges"],
                path: ["12th Commerce", "CA Foundation", "CA Articleship", "Chartered Accountant"]
            }
        ]
    },
    arts: {
        careers: [
            {
                name: "Civil Services (IAS/IPS)",
                description: "Administrative roles in government, policy making, and public service",
                salaryRange: "₹7-30 LPA + Benefits",
                exams: ["UPSC CSE", "State PSC"],
                colleges: ["DU", "JNU", "Presidency College", "St. Stephens"],
                path: ["12th Arts", "BA/B.Sc", "UPSC Preparation", "IAS/IPS Officer"]
            }
        ]
    }
};

const collegeDatabase = {
    engineering: [
        { name: "IIT Delhi", ranking: "NIRF Rank 2", fees: "₹2-10 LPA", location: "Delhi" },
        { name: "IIT Bombay", ranking: "NIRF Rank 3", fees: "₹2-10 LPA", location: "Mumbai" },
        { name: "BITS Pilani", ranking: "Private Rank 1", fees: "₹15-20 LPA", location: "Rajasthan" }
    ],
    medical: [
        { name: "AIIMS Delhi", ranking: "NIRF Rank 1", fees: "₹1-5 LPA", location: "Delhi" },
        { name: "CMC Vellore", ranking: "NIRF Rank 3", fees: "₹10-15 LPA", location: "Tamil Nadu" }
    ],
    management: [
        { name: "IIM Ahmedabad", ranking: "NIRF Rank 1", fees: "₹25-30 LPA", location: "Gujarat" },
        { name: "IIM Bangalore", ranking: "NIRF Rank 2", fees: "₹25-30 LPA", location: "Karnataka" }
    ]
};

const scholarshipDatabase = [
    {
        name: "National Scholarship Portal (NSP)",
        amount: "₹10,000-₹2,00,000",
        eligibility: "Merit and means based",
        criteria: "Family income < ₹6 LPA, Good academic record",
        type: "Government"
    },
    {
        name: "Inspire Scholarship",
        amount: "₹80,000 per year",
        eligibility: "Top 1% in Class 12th",
        criteria: "Pursuing Science stream, KVPY qualification",
        type: "Government"
    }
];

// AI Chatbot Knowledge Base
const chatbotKnowledge = {
    careers: {
        "software engineer": "Software engineering is one of the highest-paying careers in India. Average salary ranges from ₹4-50 LPA. You need to prepare for JEE for top engineering colleges.",
        "software engineering": "Software engineering is one of the highest-paying careers in India. Average salary ranges from ₹4-50 LPA. You need to prepare for JEE for top engineering colleges.",
        "doctor": "To become a doctor in India, you need to qualify NEET UG exam. MBBS takes 5.5 years including internship. Starting salary is ₹6-12 LPA.",
        "medicine": "To become a doctor in India, you need to qualify NEET UG exam. MBBS takes 5.5 years including internship. Starting salary is ₹6-12 LPA.",
        "ca": "Chartered Accountancy is a prestigious career in finance. It takes 3-5 years to complete. Starting salary ranges from ₹6-15 LPA.",
        "chartered accountant": "Chartered Accountancy is a prestigious career in finance. It takes 3-5 years to complete. Starting salary ranges from ₹6-15 LPA.",
        "engineer": "Engineering is a diverse field with many specializations. Popular branches include Computer Science, Mechanical, Electrical, and Civil Engineering. Salary ranges from ₹3-50 LPA depending on the field and college.",
        "engineering": "Engineering is a diverse field with many specializations. Popular branches include Computer Science, Mechanical, Electrical, and Civil Engineering. Salary ranges from ₹3-50 LPA depending on the field and college.",
        "mbbs": "MBBS is the Bachelor of Medicine and Bachelor of Surgery degree. It takes 5.5 years including internship. You need to qualify NEET UG to get admission.",
        "ai": "Artificial Intelligence is a rapidly growing field with high demand. Career options include AI Engineer, Data Scientist, Machine Learning Engineer. Salary ranges from ₹6-60 LPA.",
        "artificial intelligence": "Artificial Intelligence is a rapidly growing field with high demand. Career options include AI Engineer, Data Scientist, Machine Learning Engineer. Salary ranges from ₹6-60 LPA.",
        "data science": "Data Science is a high-demand field that combines statistics, programming, and domain expertise. Career options include Data Analyst, Data Scientist, Business Analyst. Salary ranges from ₹5-40 LPA.",
        "machine learning": "Machine Learning is a subset of AI focusing on algorithms that learn from data. Career options include ML Engineer, Data Scientist, Research Scientist. Salary ranges from ₹7-50 LPA."
    },
    exams: {
        "jee": "JEE Main is conducted by NTA for admission to NITs, IIITs, and CFTIs. JEE Advanced is for IIT admissions. Preparation typically takes 2 years.",
        "jeemain": "JEE Main is conducted by NTA for admission to NITs, IIITs, and CFTIs. It has two attempts per year. The exam has three sections: Physics, Chemistry, and Mathematics.",
        "jeeadvanced": "JEE Advanced is for admission to IITs. Only top 2.5 lakh JEE Main rankers are eligible. The exam is tougher than JEE Main and has two papers.",
        "neet": "NEET UG is for medical/dental admissions in India. It's conducted once a year by NTA. Biology, Physics, and Chemistry are the subjects.",
        "neetug": "NEET UG is for medical/dental admissions in India. It's conducted once a year by NTA. Biology, Physics, and Chemistry are the subjects. The exam has 180 questions for 720 marks.",
        "bitsat": "BITSAT is the entrance exam for BITS Pilani campuses. It has additional English and Logical Reasoning sections. The exam is computer-based and has no negative marking for bonus questions.",
        " viteee": "VITEEE is the entrance exam for VIT University. It's conducted in online mode with questions from Physics, Chemistry, Mathematics/Biology, English, and Aptitude."
    },
    colleges: {
        "iit": "IITs are the premier engineering institutes in India. There are 23 IITs with IIT Bombay, IIT Delhi, and IIT Madras being the top ones. Admission is through JEE Advanced.",
        "nit": "NITs are national level engineering institutes. There are 31 NITs with NIT Trichy, NIT Surathkal, and NIT Warangal being the top ones. Admission is through JEE Main.",
        "aiims": "AIIMS are premier medical institutes in India. There are 7 AIIMS with AIIMS Delhi being the top one. Admission is through NEET UG for MBBS.",
        "bits": "BITS Pilani is a prestigious private engineering institute with campuses in Pilani, Goa, and Hyderabad. Admission is through BITSAT.",
        "vit": "VIT is a well-known private engineering university with campuses in Vellore, Chennai, Bhopal, and Amaravati. Admission is through VITEEE."
    },
    scholarships: {
        "scholarship": "There are various scholarships available for students in India. Some popular ones include National Scholarship Portal (NSP), Inspire Scholarship, and state government scholarships. Eligibility varies based on merit and financial background.",
        "nsp": "National Scholarship Portal (NSP) is a centralized platform for all government scholarships. Students can apply for various scholarships based on their category, course, and financial status.",
        "inspire": "INSPIRE Scholarship is for students pursuing Science courses. It provides ₹80,000 per year for students who are in top 1% of their Class 12 board exams."
    }
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 2000);
    initializeEventListeners();
    toggleChatbot();
});

function initializeEventListeners() {
    // Remove the generic event listeners that were causing the popup on every click
    // Instead, we'll validate only when the user clicks the navigation buttons
    
    // Add event listener for Enter key in input fields to move to next step
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                // Only trigger next step if we're in the assessment form
                if (document.getElementById('assessment') && !document.getElementById('assessment').classList.contains('hidden')) {
                    nextStep();
                }
            }
        });
    });

    document.getElementById('chat-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

function startAssessment() {
    document.getElementById('home').style.display = 'none';
    document.getElementById('assessment').classList.remove('hidden');
    document.getElementById('assessment').scrollIntoView({ behavior: 'smooth' });
}

function nextStep() {
    if (!validateStep()) return;
    collectStepData();
    
    if (currentStep < 4) {
        document.getElementById(`step-${currentStep}`).classList.remove('active');
        document.querySelector(`[data-step="${currentStep}"]`).classList.remove('active');
        
        currentStep++;
        document.getElementById(`step-${currentStep}`).classList.add('active');
        document.querySelector(`[data-step="${currentStep}"]`).classList.add('active');
    }
}

function prevStep() {
    // Remove any existing validation errors when going back
    const currentStepElement = document.getElementById(`step-${currentStep}`);
    const interestsError = document.getElementById('interests-error');
    const requiredFieldsError = document.getElementById('required-fields-error');
    
    if (interestsError) {
        interestsError.parentNode.removeChild(interestsError);
    }
    if (requiredFieldsError) {
        requiredFieldsError.parentNode.removeChild(requiredFieldsError);
    }
    
    if (currentStep > 1) {
        document.getElementById(`step-${currentStep}`).classList.remove('active');
        document.querySelector(`[data-step="${currentStep}"]`).classList.remove('active');
        
        currentStep--;
        document.getElementById(`step-${currentStep}`).classList.add('active');
        document.querySelector(`[data-step="${currentStep}"]`).classList.add('active');
    }
}

function validateStep() {
    const currentStepElement = document.getElementById(`step-${currentStep}`);
    const requiredFields = currentStepElement.querySelectorAll('[required]');
    
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#ef4444';
            isValid = false;
        } else {
            field.style.borderColor = '#e2e8f0';
        }
    });

    if (currentStep === 2) {
        const checkedInterests = document.querySelectorAll('input[name="interests"]:checked');
        if (checkedInterests.length === 0) {
            // Only show alert once, not on every click
            if (!document.getElementById('interests-error')) {
                const errorDiv = document.createElement('div');
                errorDiv.id = 'interests-error';
                errorDiv.style.color = '#ef4444';
                errorDiv.style.marginTop = '10px';
                errorDiv.style.textAlign = 'center';
                errorDiv.textContent = 'Please select at least one interest area.';
                currentStepElement.appendChild(errorDiv);
                
                // Remove error after 3 seconds
                setTimeout(() => {
                    if (errorDiv.parentNode) {
                        errorDiv.parentNode.removeChild(errorDiv);
                    }
                }, 3000);
            }
            return false;
        } else {
            // Remove error if it exists
            const errorDiv = document.getElementById('interests-error');
            if (errorDiv) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }
    }

    if (!isValid) {
        // Only show alert once, not on every click
        if (!document.getElementById('required-fields-error')) {
            const errorDiv = document.createElement('div');
            errorDiv.id = 'required-fields-error';
            errorDiv.style.color = '#ef4444';
            errorDiv.style.marginTop = '10px';
            errorDiv.style.textAlign = 'center';
            errorDiv.textContent = 'Please fill in all required fields.';
            currentStepElement.appendChild(errorDiv);
            
            // Remove error after 3 seconds
            setTimeout(() => {
                if (errorDiv.parentNode) {
                    errorDiv.parentNode.removeChild(errorDiv);
                }
            }, 3000);
        }
    } else {
        // Remove error if it exists
        const errorDiv = document.getElementById('required-fields-error');
        if (errorDiv) {
            errorDiv.parentNode.removeChild(errorDiv);
        }
    }
    return isValid;
}

function collectStepData() {
    const currentStepElement = document.getElementById(`step-${currentStep}`);
    const inputs = currentStepElement.querySelectorAll('input, select');
    
    inputs.forEach(input => {
        if (input.type === 'checkbox') {
            if (!studentData.interests) studentData.interests = [];
            if (input.checked && !studentData.interests.includes(input.value)) {
                studentData.interests.push(input.value);
            }
        } else {
            studentData[input.name] = input.value;
        }
    });
}

function generateRecommendations() {
    if (!validateStep()) return;
    
    collectStepData();
    
    const resultsContent = document.getElementById('results-content');
    resultsContent.innerHTML = `
        <div class="text-center">
            <div class="loading-spinner" style="margin: 2rem auto;"></div>
            <p>Generating your personalized career recommendations...</p>
        </div>
    `;
    
    document.getElementById(`step-${currentStep}`).classList.remove('active');
    document.querySelector(`[data-step="${currentStep}"]`).classList.remove('active');
    currentStep = 4;
    document.getElementById(`step-${currentStep}`).classList.add('active');
    document.querySelector(`[data-step="${currentStep}"]`).classList.add('active');
    
    setTimeout(() => {
        recommendations = generateCareerRecommendations(studentData);
        displayRecommendations(recommendations);
    }, 3000);
}

function generateCareerRecommendations(data) {
    const stream = data.stream;
    const marks = parseFloat(data.class12Marks || data.class10Marks);
    const interests = data.interests || [];
    
    let relevantCareers = careerDatabase[stream]?.careers || [];
    
    relevantCareers = relevantCareers.map(career => {
        let score = 0;
        
        interests.forEach(interest => {
            if (career.name.toLowerCase().includes(interest.replace('_', ' '))) {
                score += 20;
            }
        });
        
        if (marks >= 90) score += 10;
        else if (marks >= 80) score += 5;
        
        return { ...career, score };
    });
    
    relevantCareers.sort((a, b) => b.score - a.score);
    const topCareers = relevantCareers.slice(0, 3);
    
    const relevantColleges = stream === 'pcm' ? collegeDatabase.engineering : 
                           stream === 'pcb' ? collegeDatabase.medical : 
                           collegeDatabase.management;
    
    return {
        student: data,
        careers: topCareers,
        colleges: relevantColleges.slice(0, 4),
        scholarships: scholarshipDatabase.slice(0, 3),
        generated: new Date().toLocaleDateString()
    };
}

function displayRecommendations(recommendations) {
    const resultsContent = document.getElementById('results-content');
    
    const html = `
        <div class="recommendation-card">
            <h3>🎉 Congratulations ${recommendations.student.studentName}!</h3>
            <p>Based on your profile analysis, here are your personalized career recommendations:</p>
        </div>
        
        <div class="section-title">
            <h3>🎯 Top Career Paths for You</h3>
        </div>
        <div class="career-paths">
            ${recommendations.careers.map(career => `
                <div class="career-path">
                    <h4>${career.name}</h4>
                    <div class="salary-range">${career.salaryRange}</div>
                    <div class="description">${career.description}</div>
                    <div class="path-steps">
                        ${career.path.map(step => `
                            <div class="path-step">
                                <i class="fas fa-arrow-right"></i>
                                ${step}
                            </div>
                        `).join('')}
                    </div>
                    <div style="margin-top: 1rem;">
                        <strong>Key Exams:</strong> ${career.exams.join(', ')}
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="colleges-section">
            <h3>🏛️ Recommended Colleges</h3>
            <div class="colleges-grid">
                ${recommendations.colleges.map(college => `
                    <div class="college-card">
                        <h4>${college.name}</h4>
                        <div class="college-ranking">${college.ranking}</div>
                        <div><strong>Fees:</strong> ${college.fees}</div>
                        <div><strong>Location:</strong> ${college.location}</div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="scholarships-section">
            <h3>💰 Scholarship Opportunities</h3>
            <div class="scholarships-grid">
                ${recommendations.scholarships.map(scholarship => `
                    <div class="scholarship-card">
                        <h4>${scholarship.name}</h4>
                        <div class="scholarship-amount">${scholarship.amount}</div>
                        <div><strong>Type:</strong> ${scholarship.type}</div>
                        <div><strong>Criteria:</strong> ${scholarship.criteria}</div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="report-actions">
            <button class="btn-download" onclick="downloadReport()">
                <i class="fas fa-download"></i>
                Download Report
            </button>
            <button class="btn-share" onclick="shareReport()">
                <i class="fas fa-share"></i>
                Share Report
            </button>
        </div>
        
        <div style="margin-top: 2rem; padding: 1rem; background: #f0f8ff; border-radius: 10px; text-align: center;">
            <p><strong>Generated on:</strong> ${recommendations.generated}</p>
            <p style="margin-top: 0.5rem;"><em>Made by Ansh Patel - This report is personalized based on your inputs.</em></p>
        </div>
    `;
    
    resultsContent.innerHTML = html;
}

// Chatbot Functions
function toggleChatbot() {
    const chatbot = document.getElementById('chatbot-container');
    chatbotMinimized = !chatbotMinimized;
    
    if (chatbotMinimized) {
        chatbot.classList.add('minimized');
    } else {
        chatbot.classList.remove('minimized');
    }
}

function sendMessage() {
    const chatInput = document.getElementById('chat-input');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    setTimeout(() => {
        const response = generateChatbotResponse(message);
        addChatMessage(response, 'bot');
    }, 1000);
}

function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}-message`;
    
    const avatar = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
    
    messageDiv.innerHTML = `
        <div class="message-avatar">
            ${avatar}
        </div>
        <div class="message-content">
            <p>${message}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateChatbotResponse(message) {
    const lowerMessage = message.toLowerCase().trim();
    
    // Handle empty messages
    if (!lowerMessage) {
        return "Please ask me something! I can help you with career guidance, college information, exam details, and scholarships.";
    }
    
    // Check for specific keywords in the expanded knowledge base
    for (const [category, data] of Object.entries(chatbotKnowledge)) {
        for (const [keyword, response] of Object.entries(data)) {
            if (lowerMessage.includes(keyword.toLowerCase())) {
                return response;
            }
        }
    }
    
    // Enhanced keyword matching
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return "Hello! I'm your AI Career Mentor. I can help you with career guidance, college information, exam details, and scholarship opportunities in India. What would you like to know?";
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
        return "I can help you with: 1) Career guidance and recommendations, 2) Information about colleges and universities, 3) Details about entrance exams like JEE, NEET, BITSAT, 4) Scholarship opportunities, 5) Salary information for different careers. What specific information are you looking for?";
    }
    
    if (lowerMessage.includes('salary') || lowerMessage.includes('package')) {
        return "Salary packages vary by field: Software Engineering (₹4-50 LPA), Medicine (₹6-100+ LPA), CA (₹6-50+ LPA), Data Science (₹5-40 LPA), AI/ML (₹7-60 LPA), Mechanical Engineering (₹3-25 LPA). Which field interests you?";
    }
    
    if (lowerMessage.includes('thank')) {
        return "You're welcome! Feel free to ask if you have more questions about your career path.";
    }
    
    if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
        return "Goodbye! Remember, I'm here whenever you need career guidance. All the best for your future!";
    }
    
    // More specific career guidance based on common questions
    if (lowerMessage.includes('best career') || lowerMessage.includes('which career')) {
        return "The best career depends on your interests, skills, and goals. Popular high-paying careers in India include Software Engineering, Medicine, Chartered Accountancy, Data Science, and AI/ML. I recommend taking our career assessment to get personalized recommendations!";
    }
    
    if (lowerMessage.includes('how to become')) {
        if (lowerMessage.includes('doctor') || lowerMessage.includes('medical')) {
            return "To become a doctor in India: 1) Complete 12th with PCB, 2) Qualify NEET UG, 3) Complete MBBS (5.5 years), 4) Optional MD/MS specialization. Total time: 6+ years.";
        } else if (lowerMessage.includes('engineer')) {
            return "To become an engineer in India: 1) Complete 12th with PCM, 2) Qualify JEE Main, 3) Optionally JEE Advanced for IITs, 4) Complete B.Tech (4 years). Total time: 4-5 years.";
        } else if (lowerMessage.includes('ca')) {
            return "To become a Chartered Accountant: 1) Complete CA Foundation, 2) Pass CA Intermediate, 3) Complete 3-year articleship, 4) Pass CA Final. Total time: 4-5 years.";
        }
    }
    
    // Provide information about the career assessment
    if (lowerMessage.includes('assessment') || lowerMessage.includes('test') || lowerMessage.includes('recommendation')) {
        return "You can get personalized career recommendations by taking our career assessment! Just click on 'Start Your Journey' on the homepage and fill out the form with your academic details, interests, and preferences.";
    }
    
    // Default response with helpful suggestions
    return "That's a great question! I specialize in career guidance, college information, entrance exams, and scholarships in India. You can ask me about specific careers like 'software engineering', exams like 'JEE', colleges like 'IIT', or scholarships. What would you like to know more about?";
}

// Report Generation Functions
function downloadReport() {
    if (!recommendations) {
        alert('No recommendations available to download.');
        return;
    }
    
    const reportContent = generateTextReport(recommendations);
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `Career_Report_${recommendations.student.studentName}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    URL.revokeObjectURL(url);
}

function generateTextReport(data) {
    return `
CAREER ADVISOR REPORT
====================
Generated on: ${data.generated}
Made by: Ansh Patel (ioansh.co@gmail.com)

STUDENT PROFILE
===============
Name: ${data.student.studentName}
Class 10th Marks: ${data.student.class10Marks}%
Class 12th Marks: ${data.student.class12Marks}%
Stream: ${data.student.stream.toUpperCase()}
Interests: ${data.student.interests ? data.student.interests.join(', ') : 'Not specified'}

TOP CAREER RECOMMENDATIONS
==========================
${data.careers.map((career, index) => `
${index + 1}. ${career.name}
   Salary Range: ${career.salaryRange}
   Description: ${career.description}
   Key Exams: ${career.exams.join(', ')}
`).join('')}

RECOMMENDED COLLEGES
====================
${data.colleges.map((college, index) => `
${index + 1}. ${college.name} - ${college.ranking}
   Location: ${college.location}
`).join('')}

This report is generated by Career Advisor platform.
Made by: Ansh Patel
Email: ioansh.co@gmail.com
`;
}

function shareReport() {
    if (!recommendations) {
        alert('No recommendations available to share.');
        return;
    }
    
    const shareText = `🎓 Just got my personalized Career Report! 

Top recommended careers:
${recommendations.careers.slice(0, 2).map(career => `• ${career.name} (${career.salaryRange})`).join('\n')}

Generated by Career Advisor - Made by Ansh Patel

#CareerGuidance #Education #FutureReady`;
    
    if (navigator.share) {
        navigator.share({
            title: 'My Career Report',
            text: shareText
        });
    } else {
        navigator.clipboard.writeText(shareText).then(() => {
            alert('Report copied to clipboard! You can now paste it on social media.');
        });
    }
}