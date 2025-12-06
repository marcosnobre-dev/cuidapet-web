/**
 * Formata preços no padrão brasileiro ABNT2
 * - Ponto apenas para separador de milhares (ex: 1.999,99)
 * - Vírgula para separador decimal
 * - Sempre duas casas decimais
 */
export const formatBrazilianPrice = (price) => {
  if (!Number.isFinite(Number(price))) return 'N/A';
  
  const priceNumber = Number(price);
  
  // Converte para string com 2 casas decimais
  const priceString = priceNumber.toFixed(2);
  
  // Separa parte inteira da decimal
  const [integerPart, decimalPart] = priceString.split('.');
  
  // Adiciona pontos a cada 3 dígitos da direita para esquerda (separador de milhares)
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  
  // Retorna no formato brasileiro (vírgula para decimais)
  return `${formattedInteger},${decimalPart}`;
};

/**
 * Formata preço com símbolo de moeda (R$)
 */
export const formatCurrency = (price) => {
  const formattedPrice = formatBrazilianPrice(price);
  return formattedPrice === 'N/A' ? 'N/A' : `R$ ${formattedPrice}`;
};