const daySelect = document.getElementById('daySelect');
const predictBtn = document.getElementById('predictBtn');
const analysisSection = document.getElementById('analysisSection');
const selectedDay = document.getElementById('selectedDay');
const loadingText = document.getElementById('loadingText');
const result = document.getElementById('result');
const predictionResult = document.getElementById('predictionResult');


const nextDayMap = {
    'Monday': 'Tuesday',
    'Tuesday': 'Wednesday',
    'Wednesday': 'Thursday',
    'Thursday': 'Friday',
    'Friday': 'Saturday',
    'Saturday': 'Sunday',
    'Sunday': 'Monday'
};


const loadingMessages = [
    'Initializing quantum calendar matrix...',
    'Analyzing temporal patterns...',
    'Consulting with AI chronology experts...',
    'Processing multidimensional time data...',
    'Calibrating future prediction algorithms...',
    'Cross-referencing universal calendar database...',
    'Finalizing prediction calculations...'
];


daySelect.addEventListener('change', function() {
    if (this.value) {
        predictBtn.disabled = false;
    } else {
        predictBtn.disabled = true;
    }
});


predictBtn.addEventListener('click', function() {
    const selected = daySelect.value;
    if (!selected) return;


    selectedDay.textContent = `Day Selected: ${selected}`;
    analysisSection.classList.remove('hidden');
    result.classList.add('hidden');

    analysisSection.scrollIntoView({ behavior: 'smooth' });

    let messageIndex = 0;
    
    const loadingInterval = setInterval(() => {
        if (messageIndex < loadingMessages.length) {
            loadingText.textContent = loadingMessages[messageIndex];
            messageIndex++;
        } else {
            clearInterval(loadingInterval);
            showResult(selected);
        }
    }, 1000);
});

function showResult(selectedDay) {
    const nextDay = nextDayMap[selectedDay];
    
   
    document.querySelector('.loading-container').style.display = 'none';
    result.classList.remove('hidden');
    
    predictionResult.innerHTML = `The next day is <strong>${nextDay}</strong> `;
    
    // Scroll to result
    result.scrollIntoView({ behavior: 'smooth' });
}

