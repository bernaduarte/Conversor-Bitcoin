async function converter() {
    const input = document.querySelector('.conversor-input');
    const resultado = document.querySelector('.resultado');
    const valorBRL = parseFloat(input.value);
  
    if (!valorBRL || isNaN(valorBRL)) {
      resultado.textContent = 'Digite um valor válido!';
      return;
    }
  
    try {
      const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl');
      const data = await response.json();
      const precoBTC = data.bitcoin.brl;
      const valorBTC = valorBRL / precoBTC;
      
      resultado.innerHTML = `
        R$ ${valorBRL.toFixed(2)} = <span>${valorBTC.toFixed(8)} BTC</span><br>
        <small>1 BTC = R$ ${precoBTC.toLocaleString('pt-BR')}</small>
      `;
    } catch (error) {
      resultado.textContent = 'Erro ao converter. Tente novamente.';
      console.error(error);
    }
  }