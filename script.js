const form = document.getElementById('image-form');
const promptInput = document.getElementById('prompt-input');
const imageContainer = document.getElementById('image-container');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const prompt = promptInput.value;
    if (!prompt) {
        alert('يرجى إدخال وصف للصورة');
        return;
    }

    imageContainer.innerHTML = '<p>جاري إنشاء الصورة...</p>';

    try {
        const response = await fetch('http://localhost:5000/generate-image', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt }),
        });

        if (!response.ok) {
            throw new Error('Failed to generate image');
        }

        const data = await response.json();
        imageContainer.innerHTML = `<img src="${data.imageUrl}" alt="Generated Image">`;
    } catch (error) {
        console.error(error);
        imageContainer.innerHTML = '<p>حدث خطأ أثناء إنشاء الصورة. يرجى المحاولة مرة أخرى.</p>';
    }
});