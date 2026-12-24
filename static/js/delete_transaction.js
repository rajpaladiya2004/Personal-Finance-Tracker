document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('.table-delete-form');

    if (!forms.length) {
        return;
    }

    const showMessage = (text, type) => {
        const container = document.querySelector('main.container');
        let message = container.querySelector('[data-transaction-message]');

        if (!message) {
            message = document.createElement('p');
            message.dataset.transactionMessage = '';
            const heading = container.querySelector('h1');
            heading.parentNode.insertBefore(message, heading.nextSibling);
        }

        message.className = 'message message-' + type;
        message.setAttribute('role', type === 'error' ? 'alert' : 'status');
        message.textContent = text;
    };

    forms.forEach((form) => {
        form.addEventListener('submit', (event) => {
            if (event.defaultPrevented || form.dataset.pending === 'true') {
                return;
            }

            event.preventDefault();

            const button = form.querySelector('button[type="submit"]');
            // Django requires the form token on this fetch POST.
            const csrfToken = form.querySelector('input[name="csrfmiddlewaretoken"]');

            if (!csrfToken) {
                showMessage('Could not delete transaction. Please try again.', 'error');
                return;
            }

            form.dataset.pending = 'true';
            button.disabled = true;

            fetch(form.action, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'X-CSRFToken': csrfToken.value,
                    'X-Requested-With': 'XMLHttpRequest',
                },
            })
                .then((response) => {
                    if (response.status === 404) {
                        throw new Error('Transaction not found.');
                    }
                    if (!response.ok) {
                        throw new Error('Could not delete transaction.');
                    }
                    return response.json();
                })
                .then((data) => {
                    if (!data.success) {
                        throw new Error('Could not delete transaction.');
                    }

                    form.closest('tr').remove();
                    const rows = document.querySelectorAll('.transaction-table tbody tr');

                    rows.forEach((row, index) => {
                        const number = row.querySelector('td[data-label="#"]');
                        if (number) {
                            number.textContent = String(index + 1);
                        }
                    });

                    showMessage('Transaction deleted.', 'success');
                    if (!rows.length) {
                        window.setTimeout(() => window.location.reload(), 1000);
                    }
                })
                .catch((error) => {
                    // Keep the row so the user can retry after a failed request.
                    const message = error.message === 'Transaction not found.'
                        ? error.message
                        : 'Could not delete transaction. Please try again.';
                    showMessage(message, 'error');
                    form.dataset.pending = 'false';
                    button.disabled = false;
                });
        });
    });
});
