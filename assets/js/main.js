/**
 * Unique Hospitals & Unique Surgicalcare Centre
 * Client-side interactivity: WhatsApp Appointment builder, Address Copy, Smooth Scroll
 */

document.addEventListener('DOMContentLoaded', function () {
  // Setup Hero CTA scroll and focus
  const heroCtaBtn = document.getElementById('hero-book-btn');
  if (heroCtaBtn) {
    heroCtaBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const targetSection = document.getElementById('surgicalcare-section');
      const patientNameInput = document.getElementById('patient-name');
      
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(function () {
          if (patientNameInput) {
            patientNameInput.focus();
          }
        }, 600);
      }
    });
  }

  // Setup Quick Appointment Form
  const appointmentForm = document.getElementById('quick-appointment-form');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', function (e) {
      e.preventDefault();
      
      const nameInput = document.getElementById('patient-name');
      const dateInput = document.getElementById('preferred-date');
      const timingInput = document.getElementById('preferred-timing');
      const reasonInput = document.getElementById('visit-reason');

      const name = nameInput ? nameInput.value.trim() : '';
      const date = dateInput && dateInput.value ? dateInput.value : 'Flexible / Next Available';
      const timing = timingInput ? timingInput.value : 'Any Available Slot';
      const reason = reasonInput && reasonInput.value.trim() ? reasonInput.value.trim() : 'General Surgical Consultation';

      if (!name) {
        if (nameInput) {
          nameInput.focus();
          nameInput.classList.add('border-red-500');
        }
        showToast('Please enter the patient name');
        return;
      }

      // Format WhatsApp message
      const text = `Hello Unique Surgicalcare Centre,%0A%0AI would like to confirm an outpatient appointment with the following details:%0A• Patient Name: ${encodeURIComponent(name)}%0A• Preferred Date: ${encodeURIComponent(date)}%0A• Preferred Timing: ${encodeURIComponent(timing)}%0A• Reason for Visit: ${encodeURIComponent(reason)}%0A%0APlease let me know the available consultation slot.`;

      const whatsappUrl = `https://wa.me/919972699001?text=${text}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });

    // Reset red border on input
    const nameInput = document.getElementById('patient-name');
    if (nameInput) {
      nameInput.addEventListener('input', function() {
        this.classList.remove('border-red-500');
      });
    }
  }

  // Setup Copy Address Button
  const copyAddressBtn = document.getElementById('copy-address-btn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', function () {
      const addressText = "Unique Surgicalcare Centre, Yelahanka New Town, Bengaluru, Karnataka 560064";
      
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addressText).then(function () {
          showToast('✓ Address copied to clipboard');
        }).catch(function () {
          fallbackCopyText(addressText);
        });
      } else {
        fallbackCopyText(addressText);
      }
    });
  }

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', function () {
      mobileNav.classList.toggle('hidden');
      const isExpanded = !mobileNav.classList.contains('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when clicking any nav link
    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
});

// Toast notification helper
function showToast(message) {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.className = 'fixed bottom-8 right-8 z-50 bg-[#06123D] text-white px-5 py-3.5 rounded-lg shadow-xl border border-slate-700/60 text-sm font-medium flex items-center space-x-2.5';
    document.body.appendChild(toast);
  }
  
  toast.innerHTML = `
    <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
    </svg>
    <span>${message}</span>
  `;
  
  toast.classList.add('show');
  
  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(function () {
    toast.classList.remove('show');
  }, 3500);
}

// Fallback clipboard copy
function fallbackCopyText(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.top = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast('✓ Address copied to clipboard');
  } catch (err) {
    showToast('Failed to copy address');
  }
  document.body.removeChild(textArea);
}
