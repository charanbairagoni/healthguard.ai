// Wound Scanner JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const fileInfo = document.getElementById('file-info');
    const fileName = document.getElementById('file-name');
    const analyzeBtn = document.getElementById('analyze-btn');
    const analysisResults = document.getElementById('analysis-results');

    let selectedFile = null;

    // Drag and drop functionality
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--secondary)';
    });

    uploadArea.addEventListener('dragleave', function(e) {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary)';
    });

    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary)';

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    });

    // Click to select file
    uploadArea.addEventListener('click', function() {
        fileInput.click();
    });

    fileInput.addEventListener('change', function(e) {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    });

    function handleFileSelect(file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            return;
        }

        // Validate file size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
            alert('File size must be less than 10MB.');
            return;
        }

        selectedFile = file;
        fileName.textContent = file.name;
        fileInfo.style.display = 'block';
        analyzeBtn.disabled = false;

        // Show preview if possible
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                // Could add image preview here if desired
            };
            reader.readAsDataURL(file);
        }
    }

    // Remove file
    window.removeFile = function() {
        selectedFile = null;
        fileInput.value = '';
        fileInfo.style.display = 'none';
        analyzeBtn.disabled = true;
        analysisResults.style.display = 'none';
    };

    // Analyze wound
    analyzeBtn.addEventListener('click', function() {
        if (!selectedFile) return;

        // Show loading state
        analyzeBtn.textContent = 'Analyzing...';
        analyzeBtn.disabled = true;

        // Simulate AI analysis delay
        setTimeout(() => {
            performAnalysis();
            analyzeBtn.textContent = 'Analyze Wound';
            analyzeBtn.disabled = false;
        }, 2000);
    });

    function performAnalysis() {
        // Mock AI analysis results
        const results = generateMockAnalysis();

        // Populate results
        document.getElementById('wound-type').textContent = results.woundType;
        document.getElementById('severity').textContent = results.severity;
        document.getElementById('infection-risk').textContent = results.infectionRisk;

        // Treatment suggestions
        const treatmentList = document.getElementById('treatment-suggestions');
        treatmentList.innerHTML = '';
        results.treatmentSuggestions.forEach(suggestion => {
            const li = document.createElement('li');
            li.textContent = suggestion;
            treatmentList.appendChild(li);
        });

        // Warning signs
        const warningList = document.getElementById('warning-signs');
        warningList.innerHTML = '';
        results.warningSigns.forEach(sign => {
            const li = document.createElement('li');
            li.textContent = sign;
            warningList.appendChild(li);
        });

        // Show results
        analysisResults.style.display = 'block';

        // Scroll to results
        analysisResults.scrollIntoView({ behavior: 'smooth' });
    }

    function generateMockAnalysis() {
        const woundTypes = [
            'Abrasion (Scrape)',
            'Laceration (Cut)',
            'Puncture Wound',
            'Avulsion (Tissue torn away)',
            'Contusion (Bruise)',
            'Burn Wound'
        ];

        const severities = ['Minor', 'Moderate', 'Severe'];
        const infectionRisks = ['Low', 'Medium', 'High'];

        const treatments = {
            'Abrasion (Scrape)': [
                'Clean the wound with mild soap and water',
                'Apply antibiotic ointment',
                'Cover with sterile bandage',
                'Change dressing daily',
                'Watch for signs of infection'
            ],
            'Laceration (Cut)': [
                'Apply pressure to stop bleeding',
                'Clean with hydrogen peroxide or iodine',
                'Apply antibiotic cream',
                'Close wound with butterfly bandages if small',
                'Seek medical attention for deep cuts'
            ],
            'Puncture Wound': [
                'Clean thoroughly with soap and water',
                'Apply antibiotic ointment',
                'Keep wound elevated',
                'Watch for tetanus symptoms',
                'Seek medical care if deep or from animal bite'
            ],
            'Avulsion (Tissue torn away)': [
                'Apply pressure to control bleeding',
                'Do not remove attached tissue',
                'Cover with moist sterile dressing',
                'Seek immediate medical attention',
                'May require surgical repair'
            ],
            'Contusion (Bruise)': [
                'Apply ice pack for 15-20 minutes',
                'Elevate injured area',
                'Rest the area',
                'Use compression bandage',
                'Monitor for increased swelling'
            ],
            'Burn Wound': [
                'Cool burn with running water for 10 minutes',
                'Do not apply ice or ointments',
                'Cover loosely with sterile dressing',
                'Take pain medication if needed',
                'Seek medical help for severe burns'
            ]
        };

        const warnings = [
            'Increased redness around the wound',
            'Warmth or swelling',
            'Pus or discharge',
            'Fever or chills',
            'Red streaks extending from wound',
            'Increased pain or tenderness'
        ];

        const woundType = woundTypes[Math.floor(Math.random() * woundTypes.length)];
        const severity = severities[Math.floor(Math.random() * severities.length)];
        const infectionRisk = infectionRisks[Math.floor(Math.random() * infectionRisks.length)];

        return {
            woundType: woundType,
            severity: severity,
            infectionRisk: infectionRisk,
            treatmentSuggestions: treatments[woundType] || treatments['Abrasion (Scrape)'],
            warningSigns: warnings.slice(0, 4) // Show first 4 warnings
        };
    }

    // Emergency functions
    window.callEmergency = function() {
        if (confirm('This will attempt to call emergency services. Are you sure?')) {
            window.location.href = 'tel:911';
        }
    };

    window.findHospital = function() {
        // In a real app, this would use geolocation and maps API
        alert('Opening nearby hospitals search...');
        window.open('https://www.google.com/maps/search/hospitals+near+me', '_blank');
    };
});