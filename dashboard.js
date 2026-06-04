 let currentStudentType = 'national';

        function setStudentType(type) {
            currentStudentType = type;
            
            // Update button active states
            document.querySelectorAll('.student-type-btn').forEach(btn => {
                if((type === 'national' && btn.classList.contains('national')) ||
                   (type === 'international' && btn.classList.contains('international'))) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
            
            // Update sidebar badge
            const badge = document.getElementById('studentTypeBadge');
            if(type === 'national') {
                badge.innerHTML = '🇿🇦 National Student';
                badge.style.color = '#06b6d4';
            } else {
                badge.innerHTML = '🌍 International Student';
                badge.style.color = '#a78bfa';
            }
            
            // Update personalized message
            const messageDiv = document.getElementById('personalizedMessage');
            const recommendationsDiv = document.getElementById('personalizedRecommendations');
            const scholarshipCount = document.getElementById('scholarshipCount');
            const fundingDeadline = document.getElementById('fundingDeadline');
            const fundingListDiv = document.getElementById('fundingList');
            
            if(type === 'national') {
                messageDiv.innerHTML = '<i class="fa fa-lightbulb"></i> 🇿🇦 Showing personalized content for South African students. You qualify for NSFAS, local bursaries, and SA university admissions.';
                recommendationsDiv.innerHTML = `
                    <div class="section-heading"><i class="fa fa-star"></i> Personalized For You (National Student)</div>
                    <div class="activity-item"><div class="activity-dot" style="background:var(--success)"></div><div><div class="activity-text">✅ You qualify for <strong>NSFAS funding</strong> (household income under R350,000)</div><div class="activity-time">Application deadline: 31 December 2025</div></div></div>
                    <div class="activity-item"><div class="activity-dot" style="background:var(--primary)"></div><div><div class="activity-text">🎓 Recommended: <strong>Funza Lushaka Bursary</strong> for teaching programs</div></div></div>
                    <div class="activity-item"><div class="activity-dot" style="background:var(--gold)"></div><div><div class="activity-text">📚 Top universities for your APS: <strong>UCT, Wits, Stellenbosch, UP</strong></div></div></div>
                `;
                scholarshipCount.innerText = '4';
                fundingDeadline.innerText = 'NSFAS Portal';
                if(fundingListDiv) {
                    fundingListDiv.innerHTML = `<div><strong>🇿🇦 NSFAS Bursary</strong><br>Full funding for eligible SA students<br><button class="btn-primary" style="margin-top:8px">Apply Now</button></div>
                                                <div style="margin-top:12px"><strong>Funza Lushaka Bursary</strong><br>For teaching qualifications<br><button class="btn-primary" style="margin-top:8px">Apply Now</button></div>`;
                }
            } else {
                messageDiv.innerHTML = '<i class="fa fa-lightbulb"></i> 🌍 Showing personalized content for International students. You need a study permit, international student fees apply, and specialized scholarships are available.';
                recommendationsDiv.innerHTML = `
                    <div class="section-heading"><i class="fa fa-star"></i> Personalized For You (International Student)</div>
                    <div class="activity-item"><div class="activity-dot" style="background:var(--success)"></div><div><div class="activity-text">📋 <strong>Study Permit Required</strong> - Apply through South African embassy</div><div class="activity-time">Start process 6 months before intake</div></div></div>
                    <div class="activity-item"><div class="activity-dot" style="background:var(--primary)"></div><div><div class="activity-text">💰 <strong>International Scholarships:</strong> Mastercard Foundation, GES, Commonwealth</div></div></div>
                    <div class="activity-item"><div class="activity-dot" style="background:var(--gold)"></div><div><div class="activity-text">🌍 International-friendly universities: <strong>UCT, Wits, Stellenbosch, UJ</strong></div></div></div>
                `;
                scholarshipCount.innerText = '7';
                fundingDeadline.innerText = 'International Scholarships Portal';
                if(fundingListDiv) {
                    fundingListDiv.innerHTML = `<div><strong>🌍 Mastercard Foundation Scholars Program</strong><br>Full scholarship for African international students<br><button class="btn-primary" style="margin-top:8px">Learn More</button></div>
                                                <div style="margin-top:12px"><strong>Commonwealth Scholarship</strong><br>For Commonwealth country citizens<br><button class="btn-primary" style="margin-top:8px">Learn More</button></div>`;
                }
            }
        }

        // Navigation
        const navButtons = document.querySelectorAll('.nav-item');
        const sections = document.querySelectorAll('.section');

        function navigate(sectionId) {
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(`section-${sectionId}`).classList.add('active');
            navButtons.forEach(btn => {
                if(btn.dataset.section === sectionId) btn.classList.add('active');
                else btn.classList.remove('active');
            });
        }

        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const section = btn.dataset.section;
                if(section === 'signout') navigate('signout');
                else if(section) navigate(section);
            });
        });

        // APS Calculator
        const subjects = ['English', 'Mathematics', 'Life Sciences', 'Physical Sciences', 'Geography', 'Life Orientation'];
        function renderAPSSubjects() {
            const container = document.getElementById('apsSubjects');
            if(!container) return;
            container.innerHTML = '';
            subjects.forEach((sub, i) => {
                const div = document.createElement('div');
                div.style.marginBottom = '10px';
                div.innerHTML = `<label style="display:inline-block;width:150px">${sub}</label>
                                 <select id="grade_${i}" class="filter-select" style="width:120px;display:inline-block;margin-left:10px">
                                    <option value="0">Select %</option><option value="90">90%</option><option value="80">80%</option><option value="70">70%</option><option value="60">60%</option><option value="50">50%</option>
                                 </select>`;
                container.appendChild(div);
            });
        }
        
        function calculateAPS() {
            let total = 0;
            for(let i=0; i<subjects.length-1; i++) {
                const val = parseInt(document.getElementById(`grade_${i}`)?.value || 0);
                if(val >= 80) total += 7;
                else if(val >= 70) total += 6;
                else if(val >= 60) total += 5;
                else if(val >= 50) total += 4;
                else if(val >= 40) total += 3;
                else if(val >= 30) total += 2;
                else if(val > 0) total += 1;
            }
            alert(`Your APS Score is: ${total}`);
        }

        // Search universities mock
        const universities = [{name:'University of Cape Town', province:'Western Cape'},{name:'University of the Witwatersrand', province:'Gauteng'},{name:'University of Pretoria', province:'Gauteng'},{name:'Stellenbosch University', province:'Western Cape'}];
        function searchUniversities() {
            const search = document.getElementById('uniSearchInput')?.value.toLowerCase() || '';
            const results = universities.filter(u => u.name.toLowerCase().includes(search));
            const container = document.getElementById('searchResults');
            if(container) container.innerHTML = results.map(u => `<div class="card" style="margin-bottom:10px"><strong>${u.name}</strong><br>${u.province}<br><button class="btn-primary" style="margin-top:8px" onclick="alert('${u.name} added to your list!')">Add to My List</button></div>`).join('');
        }
        
        function uploadDocument() { alert('Document uploaded successfully!'); }
        function renderDocuments() {
            const container = document.getElementById('docList');
            if(container) container.innerHTML = `<div class="activity-item"><i class="fa fa-hourglass-half"></i><div><div>ID Document</div><div class="activity-time">Pending</div></div></div>
                                                  <div class="activity-item"><i class="fa fa-hourglass-half"></i><div><div>Matric Certificate</div><div class="activity-time">Pending</div></div></div>`;
        }

        document.getElementById('uniSearchInput')?.addEventListener('input', searchUniversities);
        
        // Initialize
        renderAPSSubjects();
        renderDocuments();
        searchUniversities();