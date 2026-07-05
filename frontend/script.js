const form = document.getElementById('readme-form');
const generateBtn = document.getElementById('generate-btn');
const outputContent = document.getElementById('output-content');
const copyBtn = document.getElementById('copy-btn');
const downloadBtn = document.getElementById('download-btn');

const API_URL = '/api/generate';

let currentReadme = '';

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    projectName: document.getElementById('projectName').value.trim(),
    description: document.getElementById('description').value.trim(),
    techStack: document.getElementById('techStack').value.trim(),
    features: document.getElementById('features').value.trim(),
    installation: document.getElementById('installation').value.trim(),
    usage: document.getElementById('usage').value.trim(),
    license: document.getElementById('license').value.trim(),
  };

  if (!payload.projectName) {
    alert('Project name is required.');
    return;
  }

  setLoading(true);

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong.');
    }

    currentReadme = data.readme;
    outputContent.textContent = currentReadme;
    copyBtn.disabled = false;
    downloadBtn.disabled = false;
  } catch (err) {
    outputContent.textContent = `Error: ${err.message}`;
  } finally {
    setLoading(false);
  }
});

copyBtn.addEventListener('click', async () => {
  await navigator.clipboard.writeText(currentReadme);
  copyBtn.textContent = 'Copied!';
  setTimeout(() => (copyBtn.textContent = 'Copy'), 1500);
});

downloadBtn.addEventListener('click', () => {
  const blob = new Blob([currentReadme], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'README.md';
  a.click();
  URL.revokeObjectURL(url);
});

function setLoading(isLoading) {
  generateBtn.disabled = isLoading;
  generateBtn.textContent = isLoading ? 'Generating...' : '✨ Generate README';
}