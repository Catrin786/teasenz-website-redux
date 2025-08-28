  <script>
    document.addEventListener('DOMContentLoaded', function() {
      const emailInput = document.getElementById('email-input');
      const form = document.getElementById('email-form');
      
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = emailInput.value.trim();
        
        if (email) {
          alert(`Thank you for subscribing with: ${email}`);
          emailInput.value = '';
        } else {
          alert('Please enter a valid email address');
        }
      });
    });
  </script>