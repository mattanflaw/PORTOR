document.getElementById('requestForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  
  const form = e.target;
  const status = document.getElementById('formStatus');
  status.textContent = 'Envoi en cours...';
  status.style.color = '#a0a0ff';

  try {
    // Remplace 'ton-endpoint' par ton ID Formspree (ex: xyzabc123)
    const response = await fetch('https://formspree.io/f/xbdpgjnz', {
      method: 'POST',
      body: new FormData(form),
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      status.textContent = '✅ Demande envoyée ! Je te recontacte rapidement.';
      status.style.color = '#a0ffa0';
      form.reset();
    } else {
      const data = await response.json();
      if (data.errors) {
        status.textContent = data.errors.map(e => e.message).join(', ');
      } else {
        status.textContent = '❌ Erreur, réessaie plus tard.';
      }
      status.style.color = '#ffa0a0';
    }
  } catch (error) {
    status.textContent = '❌ Erreur réseau, vérifie ta connexion.';
    status.style.color = '#ffa0a0';
  }
});