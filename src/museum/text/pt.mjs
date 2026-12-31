// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Museu dos bugs de software',
  description: 'Explore quatro falhas reais. Mude uma entrada, quebre uma promessa e teste uma correção.',
  intro: 'Quatro falhas reais. Você consegue detectá-las com um contrato?',
  open: 'Visitar o museu',
  home: 'Voltar ao Rattlify',
  language: 'Idioma',
  theme: 'Alternar modo claro e escuro',
  share: 'Compartilhar',
  close: 'Fechar',
  gallery: 'Escolha uma peça',
  exhibit: (n) => `Peça ${n}`,
  run: 'Experimente',
  fail: 'Promessa quebrada',
  pass: 'Promessa cumprida',
  skip: 'Chamada excluída',
  fix: 'Testar correção',
  undo: 'Desfazer correção',
  reset: 'Restaurar exemplo',
  playground: 'Abrir no laboratório',
  draft: 'Exemplo do museu',
  next: 'Próxima peça',
  first: 'Primeira peça',
  decrease: 'Diminuir entrada',
  increase: 'Aumentar entrada',
  tiny: 'Estes exemplos simplificados rodam no simulador do Rattlify. Os sistemas originais usavam outros programas.',
  noScript: 'Ative o JavaScript para testar os contratos.',
  badLink: 'O link desta peça é inválido. A visita começa aqui.',
  shareTitle: 'Compartilhar esta peça',
  shareNote: 'O link abre esta peça com a mesma entrada e o mesmo código. Seus carimbos ficam neste navegador.',
  copy: 'Copiar link',
  copied: 'Copiado',
  fallback: 'Selecione o link e copie manualmente.',
  ticket: 'Ingresso do museu',
  stamps: (n, total) => `${n} de ${total} carimbos`,
  earned: 'Carimbo obtido',
  unearned: 'Falta obter',
  hint: 'Quebre a promessa e corrija o problema com a mesma entrada para ganhar um carimbo.',
  complete: 'Visita concluída!',
  finale: 'Você encontrou os quatro bugs. Cada carimbo representa um caso que você testou e corrigiu.',
  print: 'Imprimir ingresso',
  revisit: 'Voltar às peças',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Estouro de inteiro',
      title: 'Um número grande demais',
      history:
        'No primeiro voo do Ariane 5, um valor ultrapassou o intervalo de um inteiro de 16 bits com sinal. O mesmo erro de conversão desligou os dois sistemas de referência inercial.',
      source: 'Investigação do voo 501 (PDF)',
      label: 'Valor acima de 32.700',
      fail: (n, result) =>
        `32.700 + ${n} = ${Number(result).toLocaleString('pt')}. O maior inteiro de 16 bits com sinal é 32.767. Tente 67.`,
      skip: (n) =>
        `O novo requisito exclui ${(32700 + n).toLocaleString('pt')} antes da conversão. Quem chama a função ainda precisa de uma alternativa ou de um tipo mais amplo.`,
      pass: (n, result) =>
        `O resultado é ${Number(result).toLocaleString('pt')}. Ele cabe. Passe de 67 para cruzar o limite.`,
      note: 'Calculamos o valor com u64 e modelamos apenas o limite superior da conversão.',
    },
    mars: {
      name: 'Sonda Mars Climate Orbiter',
      topic: 'Unidades incompatíveis',
      title: 'Faltou uma conversão',
      history:
        'O software em terra enviou os impulsos dos propulsores em libras-força segundo. A navegação esperava newtons segundo e subestimou o efeito por um fator de cerca de 4,45. A NASA perdeu a sonda orbital.',
      source: 'Relatório do acidente da NASA (PDF)',
      label: 'Impulso em lbf·s',
      fail: (n, result, want) =>
        `Ler ${n} lbf·s como ${result} N·s dá um impulso pequeno demais. O modelo espera ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'Zero é igual nas duas unidades. Teste um impulso positivo para ver a diferença.'
          : `Agora a função converte ${n} lbf·s em cerca de ${want} N·s. As unidades estão de acordo.`,
      note: 'Aproximamos o fator por 445 / 100 e usamos múltiplos de 20 para evitar arredondamentos no modelo.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Dia bissexto',
      title: 'A data que nunca existiu',
      history:
        'Em 29 de fevereiro de 2012, o Azure somou um ano para definir o vencimento de um certificado. Não existia 29 de fevereiro de 2013. O erro afetou o serviço.',
      source: 'Relatório do incidente da Microsoft',
      label: 'Dia de fevereiro de 2012',
      fail: () => `Copiar o dia 29 para 2013 gera uma data inválida. Aquele fevereiro teve só 28 dias.`,
      pass: (n, result) =>
        n === 29
          ? 'O modelo usa 28 de fevereiro de 2013, último dia válido do mês.'
          : `O dia ${result} de fevereiro existe nos dois anos. Tente o dia 29.`,
      note: 'Escolhemos o último dia válido. Outra regra de vencimento poderia escolher 1º de março.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Limite de capacidade',
      title: 'Poucos servidores em operação',
      history:
        'Durante uma manutenção no norte da Virgínia, uma entrada incorreta tirou do ar mais servidores que o previsto. Dois subsistemas do S3 precisaram reiniciar, interrompendo o serviço.',
      source: 'Relatório do incidente da AWS',
      label: 'Servidores a desligar',
      fail: (n, result) =>
        `Ao desligar ${n} dos 12, restam ${result}. Este exemplo exige pelo menos 4 em funcionamento.`,
      pass: (n, result) => `O conjunto mantém ${result} dos 12 servidores em operação. Tente desligar mais de 8.`,
      skip: (n) =>
        `A precondição bloqueia o pedido de desligar ${n} servidores. Quem chama a função deve manter pelo menos 4 dos 12 no ar.`,
      note: 'As quantidades são ilustrativas. Após o incidente, a AWS acrescentou verificações de capacidade mínima.',
    },
  },
};
