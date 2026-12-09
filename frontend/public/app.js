const form = document.querySelector('#todo-form');
const itemNameInput = document.querySelector('#item-name');
const itemDescriptionInput = document.querySelector('#item-description');
const submitButton = document.querySelector('#submit-item');
const statusMessage = document.querySelector('#status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submitButton.disabled = true;
  statusMessage.className = '';
  statusMessage.textContent = 'Submitting your To-Do item…';

  try {
    const response = await fetch('/submittodoitem', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        itemName: itemNameInput.value,
        itemDescription: itemDescriptionInput.value,
      }),
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || `The server returned HTTP ${response.status}.`);
    }

    form.reset();
    statusMessage.textContent = result.message || 'To-Do item submitted successfully.';
  } catch (error) {
    statusMessage.className = 'error';
    statusMessage.textContent = error instanceof Error
      ? error.message
      : 'Unable to submit the To-Do item.';
  } finally {
    submitButton.disabled = false;
  }
});
