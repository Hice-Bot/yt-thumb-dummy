document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const form = document.getElementById('settings-form');
    const thumbnailDrop = document.getElementById('thumbnail-drop');
    const thumbnailInput = document.getElementById('thumbnail');
    const thumbnailPreview = document.getElementById('thumbnail-preview');
    
    const avatarDrop = document.getElementById('avatar-drop');
    const avatarInput = document.getElementById('avatar');
    const avatarPreview = document.getElementById('avatar-preview');
    
    const titleInput = document.getElementById('title');
    const channelInput = document.getElementById('channel');
    const viewsInput = document.getElementById('views');
    const timeInput = document.getElementById('time');
    
    const statusMsg = document.getElementById('status');
    const clearBtn = document.getElementById('clear-btn');

    let currentThumbnailBase64 = '';
    let currentAvatarBase64 = '';

    // Load saved data
    chrome.storage.local.get([
        'thumbnail', 'avatar', 'title', 'channel', 'views', 'time'
    ], (result) => {
        if (result.thumbnail) {
            currentThumbnailBase64 = result.thumbnail;
            thumbnailPreview.src = result.thumbnail;
            thumbnailPreview.style.display = 'block';
        }
        if (result.avatar) {
            currentAvatarBase64 = result.avatar;
            avatarPreview.src = result.avatar;
            avatarPreview.style.display = 'block';
        }
        if (result.title) titleInput.value = result.title;
        if (result.channel) channelInput.value = result.channel;
        if (result.views) viewsInput.value = result.views;
        if (result.time) timeInput.value = result.time;
    });

    // Helper: Setup file upload interactions
    function setupFileUpload(dropZone, input, preview, base64Setter) {
        dropZone.addEventListener('click', () => input.click());
        
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        });
        
        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('dragover');
        });
        
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleFile(e.dataTransfer.files[0]);
            }
        });
        
        input.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                handleFile(e.target.files[0]);
            }
        });

        function handleFile(file) {
            if (!file.type.startsWith('image/')) return;
            
            const reader = new FileReader();
            reader.onload = (e) => {
                const base64 = e.target.result;
                preview.src = base64;
                preview.style.display = 'block';
                base64Setter(base64);
            };
            reader.readAsDataURL(file);
        }
    }

    setupFileUpload(thumbnailDrop, thumbnailInput, thumbnailPreview, (val) => { currentThumbnailBase64 = val; });
    setupFileUpload(avatarDrop, avatarInput, avatarPreview, (val) => { currentAvatarBase64 = val; });

    // Show status message
    function showStatus(text, isError = false) {
        statusMsg.textContent = text;
        statusMsg.className = 'status-message show' + (isError ? ' error' : '');
        setTimeout(() => {
            statusMsg.classList.remove('show');
        }, 3000);
    }

    // Save form
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const data = {
            thumbnail: currentThumbnailBase64,
            avatar: currentAvatarBase64,
            title: titleInput.value,
            channel: channelInput.value,
            views: viewsInput.value,
            time: timeInput.value
        };
        
        // Disable save button to show loading state if needed
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = 'Saving...';
        btn.disabled = true;

        chrome.storage.local.set(data, () => {
            btn.innerHTML = originalText;
            btn.disabled = false;
            
            if (chrome.runtime.lastError) {
                showStatus('Error saving details!', true);
            } else {
                showStatus('Settings saved successfully!');
            }
        });
    });

    // Clear data
    clearBtn.addEventListener('click', () => {
        if(confirm('Are you sure you want to clear all data?')) {
            chrome.storage.local.clear(() => {
                currentThumbnailBase64 = '';
                currentAvatarBase64 = '';
                thumbnailPreview.style.display = 'none';
                avatarPreview.style.display = 'none';
                form.reset();
                showStatus('All data cleared!');
            });
        }
    });
});
