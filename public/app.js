// Form submission handler
document.getElementById('submitFormBtn').addEventListener('click', async () => {
    const yearsOfExperience = document.querySelector('input[name="yearsOfExperience"]:checked')?.value;
    const automationTools = Array.from(document.querySelectorAll('input[name="automationTools"]:checked'))
        .map(cb => cb.value);

    if (!yearsOfExperience) {
        showMessage('formMessage', 'Please select your years of experience', 'error');
        return;
    }

    if (automationTools.length === 0) {
        showMessage('formMessage', 'Please select at least one automation tool', 'error');
        return;
    }

    try {
        const response = await fetch('/api/form/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                yearsOfExperience,
                automationTools
            })
        });

        const data = await response.json();

        if (data.success) {
            showMessage('formMessage', `Form submitted successfully! Experience: ${yearsOfExperience}, Tools: ${automationTools.join(', ')}`, 'success');
            // Reset form
            setTimeout(() => {
                document.querySelectorAll('input[name="yearsOfExperience"]').forEach(r => r.checked = false);
                document.querySelectorAll('input[name="automationTools"]').forEach(c => c.checked = false);
            }, 1500);
        } else {
            showMessage('formMessage', data.message || 'Error submitting form', 'error');
        }
    } catch (error) {
        showMessage('formMessage', 'Network error. Please try again.', 'error');
        console.error('Error:', error);
    }
});

// File input handler - Browse button click
document.getElementById('browseBtn').addEventListener('click', () => {
    document.getElementById('fileInput').click();
});

// File input handler - File selected
document.getElementById('fileInput').addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        document.getElementById('fileName').value = file.name;
    }
});

// File upload handler
document.getElementById('uploadBtn').addEventListener('click', async () => {
    const fileInput = document.getElementById('fileInput');
    const file = fileInput.files[0];

    if (!file) {
        showMessage('uploadMessage', 'Please select a file first', 'error');
        return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await fetch('/api/file/upload', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            showMessage('uploadMessage', `File "${data.data.fileName}" uploaded successfully! (${formatFileSize(data.data.fileSize)})`, 'success');
            // Reset file input
            setTimeout(() => {
                document.getElementById('fileInput').value = '';
                document.getElementById('fileName').value = '';
            }, 1500);
        } else {
            showMessage('uploadMessage', data.message || 'Error uploading file', 'error');
        }
    } catch (error) {
        showMessage('uploadMessage', 'Network error. Please try again.', 'error');
        console.error('Error:', error);
    }
});

// Utility function to show messages
function showMessage(elementId, message, type) {
    const messageElement = document.getElementById(elementId);
    messageElement.textContent = message;
    messageElement.className = `message ${type}`;
    
    setTimeout(() => {
        messageElement.className = 'message';
    }, 5000);
}

// Utility function to format file size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}
