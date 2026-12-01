export type PhysicsArea =
  | 'Eletrostática'
  | 'Eletricidade e Circuitos'
  | 'Magnetismo e Eletromagnetismo'
  | 'Eletromagnetismo e Indução'
  | 'Mecânica'
  | 'Ondas'
  | 'Óptica'
  | 'Termodinâmica'
  | 'Física Moderna'

export type ExperimentIconKey = 'charges' | 'circuit' | 'magnet' | 'generator'

export interface ExperimentGuide {
  phenomenon: string
  objective: string
  howToUse: string[]
  whatToObserve: string[]
  physicalPrinciple: string
}

export interface Experiment {
  slug: string
  title: string
  area: PhysicsArea
  shortDescription: string
  icon: ExperimentIconKey
  embedUrl: string
  sourceUrl: string
  sourceCredit: string
  guide: ExperimentGuide
}

export const EXPERIMENTS: readonly Experiment[] = [
  {
    slug: 'cargas-e-campos',
    title: 'Cargas e Campos Elétricos',
    area: 'Eletrostática',
    shortDescription: 'Posicione cargas positivas e negativas no espaço e visualize o campo elétrico e o potencial em tempo real.',
    icon: 'charges',
    embedUrl: 'https://phet.colorado.edu/sims/html/charges-and-fields/latest/charges-and-fields_all.html?locale=pt_BR',
    sourceUrl: 'https://phet.colorado.edu/pt_BR/simulations/charges-and-fields',
    sourceCredit: 'Cargas e Campos — PhET Interactive Simulations, University of Colorado Boulder',
    guide: {
      phenomenon: 'Toda carga elétrica cria ao seu redor uma região invisível de influência chamada campo elétrico. Cargas positivas empurram para fora e cargas negativas puxam para dentro.',
      objective: 'Visualizar a direção e a intensidade do campo elétrico, mapear linhas equipotenciais e perceber como múltiplas cargas interagem no espaço.',
      howToUse: [
        'Arraste cargas vermelhas (+1 nC) e azuis (-1 nC) da caixa inferior para o quadro escuro.',
        'Coloque o sensor amarelo em diferentes pontos para ver o tamanho e a direção da seta de força elétrica.',
        'Use o medidor de tensão (equipotencial) e clique no lápis para desenhar linhas de mesma voltagem, ou arraste a fita métrica para medir distâncias.',
      ],
      whatToObserve: [
        'As setas brancas apontam para longe da carga positiva e na direção da carga negativa.',
        'Quanto mais perto você aproxima o sensor de uma carga, maior fica a seta do campo elétrico.',
        'Quando você junta uma carga positiva e uma negativa, forma-se um dipolo com linhas curvas elegantes entre elas.',
      ],
      physicalPrinciple: 'Lei de Coulomb e Princípio da Superposição: o campo elétrico diminui com o quadrado da distância e o campo total resulta da soma vetorial de todas as cargas presentes.',
    },
  },
  {
    slug: 'circuitos-dc',
    title: 'Laboratório Virtual de Circuitos DC',
    area: 'Eletricidade e Circuitos',
    shortDescription: 'Monte circuitos elétricos com baterias, fios, interruptores e lâmpadas e observe os elétrons em movimento.',
    icon: 'circuit',
    embedUrl: 'https://phet.colorado.edu/sims/html/circuit-construction-kit-dc-virtual-lab/latest/circuit-construction-kit-dc-virtual-lab_all.html?locale=pt_BR',
    sourceUrl: 'https://phet.colorado.edu/pt_BR/simulations/circuit-construction-kit-dc-virtual-lab',
    sourceCredit: 'Kit para Montar Circuito DC - Laboratório Virtual — PhET Interactive Simulations, University of Colorado Boulder',
    guide: {
      phenomenon: 'A corrente elétrica acontece quando pequenas partículas carregadas (os elétrons) circulam em um caminho fechado impulsionadas pela energia de uma bateria.',
      objective: 'Construir circuitos simples, em série e em paralelo, medir tensão e corrente e testar o que acontece ao mudar a resistência ou a voltagem.',
      howToUse: [
        'Arraste fios, baterias, lâmpadas, resistores e interruptores do painel à esquerda para a bancada e encoste as extremidades para conectar.',
        'Clique em qualquer peça já montada para ajustar a voltagem da bateria ou a resistência da lâmpada, ou clique na junção para cortar a ligação.',
        'Puxe o voltímetro e o amperímetro do painel direito para medir a eletricidade em pontos diferentes do seu circuito.',
      ],
      whatToObserve: [
        'As bolinhas azuis (elétrons animados) começam a correr pelos fios assim que o caminho fica fechado e a lâmpada acende.',
        'Aumentar a voltagem da bateria faz os elétrons correrem mais rápido e a lâmpada brilhar com muito mais força.',
        'Se o interruptor abrir, o caminho é interrompido, os elétrons param imediatamente e a lâmpada se apaga.',
      ],
      physicalPrinciple: 'Lei de Ohm (V = R · I) e Leis de Kirchhoff: a corrente cresce com a tensão aplicada e diminui com a resistência total do circuito fechado.',
    },
  },
  {
    slug: 'imas-e-eletroimas',
    title: 'Ímãs e Eletroímãs',
    area: 'Magnetismo e Eletromagnetismo',
    shortDescription: 'Explore polos magnéticos, bússolas e bobinas ligadas a baterias para descobrir como a eletricidade cria magnetismo.',
    icon: 'magnet',
    embedUrl: 'https://phet.colorado.edu/sims/html/magnets-and-electromagnets/latest/magnets-and-electromagnets_all.html?locale=pt_BR',
    sourceUrl: 'https://phet.colorado.edu/pt_BR/simulations/magnets-and-electromagnets',
    sourceCredit: 'Ímãs e Eletroímãs — PhET Interactive Simulations, University of Colorado Boulder',
    guide: {
      phenomenon: 'Ímãs permanentes possuem polos Norte e Sul que orientam agulhas magnéticas ao redor. Além disso, uma corrente elétrica passando por um fio enrolado (bobina) também funciona como um ímã controlável.',
      objective: 'Investigar a forma do campo magnético de um ímã em barra e comparar com o campo gerado por um eletroímã alimentado por corrente contínua ou alternada.',
      howToUse: [
        'Arraste o ímã em barra ou mova a bússola ao redor dele para ver como a agulha gira acompanhando o campo magnético.',
        "Troque para a aba 'Eletroímã' na parte inferior para observar elétrons circulando em espiras ligadas a uma bateria.",
        'Deslize o controle da bateria para mudar a voltagem ou inverter o sentido da corrente e altere o número de voltas da bobina no painel direito.',
      ],
      whatToObserve: [
        'As pequenas bússolas de fundo formam arcos que saem do polo Norte e entram no polo Sul.',
        'No eletroímã, zerar a bateria faz o campo magnético desaparecer; inverter a bateria inverte imediatamente os polos Norte e Sul.',
        'Adicionar mais voltas na bobina deixa o campo magnético visivelmente mais forte.',
      ],
      physicalPrinciple: 'Eletromagnetismo (Lei de Ampère / Experimento de Oersted): correntes elétricas geram campos magnéticos cuja direção depende do sentido da corrente e cuja intensidade cresce com a corrente e o número de espiras.',
    },
  },
  {
    slug: 'gerador-eletrico',
    title: 'Gerador Elétrico',
    area: 'Eletromagnetismo e Indução',
    shortDescription: 'Gire um ímã com a força da água para acender uma lâmpada e compreender como usinas produzem eletricidade.',
    icon: 'generator',
    embedUrl: 'https://phet.colorado.edu/sims/html/generator/latest/generator_all.html?locale=pt_BR',
    sourceUrl: 'https://phet.colorado.edu/pt_BR/simulations/generator',
    sourceCredit: 'Gerador — PhET Interactive Simulations, University of Colorado Boulder',
    guide: {
      phenomenon: 'Quando um campo magnético muda rapidamente perto de uma bobina de fio, ele empurra os elétrons dentro do fio e gera corrente elétrica — é assim que usinas hidrelétricas e eólicas geram energia.',
      objective: 'Transformar movimento mecânico (água girando a roda d’água) em energia elétrica e observar o que controla o brilho da lâmpada.',
      howToUse: [
        'Puxe o controle azul da torneira para liberar água e fazer a roda com o ímã girar cada vez mais depressa.',
        'No painel lateral, aumente ou diminua a força do ímã, o número de espiras (voltas da bobina) e o tamanho da área da espira.',
        'Alterne entre a lâmpada e o voltímetro e ative a visualização de linhas de campo ou da bússola para acompanhar o giro magnético.',
      ],
      whatToObserve: [
        'Com a torneira fechada, o ímã fica parado e a lâmpada permanece apagada mesmo estando perto da bobina.',
        'Quando a roda gira, os elétrons na bobina oscilam para frente e para trás, acendendo a lâmpada em pulsos conforme os polos passam.',
        'Mais água, ímã mais forte ou mais voltas na bobina fazem a lâmpada brilhar muito mais intensamente.',
      ],
      physicalPrinciple: 'Lei da Indução de Faraday: a tensão induzida em uma bobina é proporcional à rapidez com que o fluxo magnético varia através dela e ao número de espiras.',
    },
  },
]

export function getExperimentBySlug(slug: string): Experiment | undefined {
  return EXPERIMENTS.find((item) => item.slug === slug)
}
