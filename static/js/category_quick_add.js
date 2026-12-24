document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-category-create]').forEach((container) => {
        const form = container.closest('form');
        const input = container.querySelector('input[name="new_category"]');
        const button = container.querySelector('button');
        const message = form.querySelector('[data-category-message]');
        const categorySelect = form.querySelector('select[name="category"]');
        // Django requires the form token on this fetch POST.
        const csrfToken = form.querySelector('input[name="csrfmiddlewaretoken"]');

        const showMessage = (text, isError) => {
            message.textContent = text;
            message.classList.toggle('error', isError);
            message.setAttribute('role', isError ? 'alert' : 'status');
        };

        const addCategory = () => {
            if (button.disabled) {
                return;
            }

            button.disabled = true;

            fetch(container.dataset.addCategoryUrl, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
                    'X-CSRFToken': csrfToken.value,
                    'X-Requested-With': 'XMLHttpRequest',
                },
                body: new URLSearchParams({name: input.value.trim()}),
            })
                .then((response) => response.json().then((data) => {
                    if (!response.ok) {
                        const nameErrors = data.errors && data.errors.name;
                        const errorMessage = nameErrors && nameErrors.length
                            ? nameErrors[0].message
                            : 'Could not add category. Please try again.';
                        throw new Error(errorMessage);
                    }
                    return data;
                }))
                .then((category) => {
                    const option = document.createElement('option');
                    option.value = String(category.id);
                    option.textContent = category.name;
                    categorySelect.add(option);
                    categorySelect.value = option.value;
                    input.value = '';
                    showMessage('Category added.', false);
                })
                .catch((error) => {
                    // Request and JSON parsing errors have no field message to show.
                    const errorMessage = error instanceof TypeError || error instanceof SyntaxError
                        ? 'Could not add category. Please try again.'
                        : error.message;
                    showMessage(errorMessage, true);
                })
                .finally(() => {
                    button.disabled = false;
                });
        };

        button.addEventListener('click', addCategory);
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                addCategory();
            }
        });
    });
});
