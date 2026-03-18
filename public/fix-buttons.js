function addLinksToButtons() {
  document.querySelectorAll('button').forEach((btn) => {
    if (btn.parentElement?.tagName === 'A') return;
    
    const text = btn.textContent.trim();

    let href = '';
    
    // TEXTOS CORRETOS (do seu teste)
    if (text === 'Escolher e-CNPJ A1') {
      href = 'https://loja.infinitepay.io/wisasistemas/asi9738-certificado-digital-a1-e-cnpj-validade-1';
    } 
    else if (text === 'Escolher e-CNPJ A3 Token') {
      href = 'https://loja.infinitepay.io/wisasistemas/itq0677-certificado-digital-e-cnpj-a3-validade-3-a';
    } 
    else if (text === 'Escolher e-CNPJ A3 Cartão') {
      href = 'https://loja.infinitepay.io/wisasistemas/iwm1834-certificado-digital-e-cnpj-a3-validade-3-a';
    }
    else {
      return; // Não é botão InfinitePay
    }

    // ✅ CENTRALIZADO + INVISÍVEL
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.cssText = `
      display: block !important;
      margin: 12px auto !important;
      max-width: 300px !important;
      text-decoration: none !important;
    `;
    
    link.appendChild(btn.cloneNode(true));
    btn.replaceWith(link);
  });
}

// 🚀 Executa 3x pra garantir
addLinksToButtons();
setTimeout(addLinksToButtons, 100);
setTimeout(addLinksToButtons, 500);

// MutationObserver
const observer = new MutationObserver(addLinksToButtons);
observer.observe(document.body, { childList: true, subtree: true });

// Backup interval
setInterval(addLinksToButtons, 500);
