window.onload = function() {
    console.log("JS Loaded and Ready");

    const canvasElement = document.getElementById('analysisChart');

    // 1. Safety Check: Only run if the canvas exists
    if (!canvasElement) {
        console.error("Error: Could not find the canvas with ID 'analysisChart'!");
        return; 
    }

    const ctx = canvasElement.getContext('2d');
    
    let myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Mathematics', 'Science', 'English', 'History'],
            datasets: [{
                label: 'Students Passed',
                data: [0, 0, 0, 0],
                backgroundColor: 'rgba(99, 102, 241, 0.7)',
                borderRadius: 5
            }]
        },
        options: {
            scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
        }
    });

    // 2. Form Logic
    const form = document.getElementById('student-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const studentData = {
                name: document.getElementById('studentName').value,
                subject: document.getElementById('subject').value,
                marks: document.getElementById('marks').value
            };

            fetch('/add_result', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(studentData)
            })
            .then(res => res.json())
            .then(record => {
                updateTable(record);
                refreshChartData(myChart);
                form.reset();
            });
        });
    }
};

function updateTable(record) {
    const tableBody = document.querySelector('#resultsTable tbody');
    if (tableBody) {
        const row = `<tr>
            <td>${record.name}</td>
            <td>${record.subject}</td>
            <td>${record.marks}</td>
            <td><strong>${record.status}</strong></td>
        </tr>`;
        tableBody.insertAdjacentHTML('beforeend', row);
    }
}

function refreshChartData(chart) {
    fetch('/get_data')
    .then(res => res.json())
    .then(data => {
        const subjects = ['Mathematics', 'Science', 'English', 'History'];
        const counts = subjects.map(s => data.filter(r => r.subject === s && r.status === 'Pass').length);
        chart.data.datasets[0].data = counts;
        chart.update();
    });
}