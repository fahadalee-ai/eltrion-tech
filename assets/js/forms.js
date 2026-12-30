/**
 * ELTRION TECH — Form Validation & Submission Handler
 * Configure FORM_ENDPOINT (e.g., Formspree URL) before launching.
 * While empty, forms operate in Demo Mode and clearly notify the user.
 */
const FORM_ENDPOINT = '';

(function () {
  'use strict';

  function showStatus(form, type, message) {
    let statusBox = form.querySelector('.form-status-msg');
    if (!statusBox) {
      statusBox = document.createElement('div');
      statusBox.className = 'form-status-msg mt-3';
      statusBox.setAttribute('role', 'status');
      statusBox.setAttribute('aria-live', 'polite');
      form.appendChild(statusBox);
    }

    if (type === 'demo') {
      statusBox.className = 'form-status-msg form-demo-notice mt-3';
      statusBox.innerHTML =
        '<strong>Demo mode: form not connected.</strong> ' + message;
    } else if (type === 'success') {
      statusBox.className = 'form-status-msg alert alert-success mt-3 mb-0';
      statusBox.textContent = message;
    } else {
      statusBox.className = 'form-status-msg alert alert-danger mt-3 mb-0';
      statusBox.textContent = message;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form[data-eltrion-form]');
    forms.forEach((form) => {
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        event.stopPropagation();

        // Honeypot check
        const honeypot = form.querySelector('input[name="_gotcha"]');
        if (honeypot && honeypot.value.trim() !== '') {
          return;
        }

        if (!form.checkValidity()) {
          form.classList.add('was-validated');
          return;
        }

        form.classList.add('was-validated');
        const submitBtn = form.querySelector('[type="submit"]');
        const originalText = submitBtn ? submitBtn.innerHTML : '';

        if (!FORM_ENDPOINT) {
          showStatus(
            form,
            'demo',
            'Your input validated successfully, but no backend endpoint is configured in assets/js/forms.js.'
          );
          return;
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>Sending...';
        }

        try {
          const formData = new FormData(form);
          const response = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            body: formData,
            headers: { Accept: 'application/json' }
          });

          if (response.ok) {
            form.reset();
            form.classList.remove('was-validated');
            showStatus(form, 'success', 'Thank you. Your request has been submitted.');
            if (form.dataset.redirect) {
              window.location.href = form.dataset.redirect;
            }
          } else {
            showStatus(form, 'error', 'We could not send your request. Please try again later.');
          }
        } catch (err) {
          showStatus(form, 'error', 'Network error while submitting the form. Please try again.');
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
          }
        }
      });
    });
  });
})();
