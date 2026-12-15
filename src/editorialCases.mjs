const accent="#6532ac"
const cases={
  "quanto-custa-criar-um-site-o-que-faz-o-valor-mudar": {
    "title": "Duas propostas para a mesma loja",
    "context": "A loja precisa trocar a vitrine todo mês. Uma proposta inclui as trocas e outra cobra por pedido.",
    "steps": [
      [
        "Criação",
        "A cobra R$ 2.000 e B cobra R$ 2.600."
      ],
      [
        "Atualizações",
        "A soma 12 × R$ 80. B inclui as 12 trocas."
      ],
      [
        "Primeiro ano",
        "A chega a R$ 2.960 e B fica em R$ 2.600."
      ]
    ],
    "lesson": "Com sete trocas, A ainda custa menos. A oitava muda a escolha. Confira o limite de alterações no contrato."
  },
  "site-institucional-ou-landing-page-qual-escolher": {
    "title": "Um curso com duas portas de entrada",
    "context": "Uma escola abre inscrições para uma turma de sábado e também recebe famílias que querem conhecer a unidade.",
    "steps": [
      [
        "Anúncio",
        "Leve quem clicou em “turma de sábado” direto à data, ao preço e à inscrição."
      ],
      [
        "Pesquisa pela escola",
        "Mostre a unidade, os cursos e os professores no site institucional."
      ],
      [
        "Encontro",
        "Ligue a página do curso à inscrição da turma certa."
      ]
    ],
    "lesson": "Teste no celular se o visitante consegue confirmar o dia da aula antes de informar o telefone."
  },
  "checklist-para-contratar-quem-vai-criar-seu-site": {
    "title": "Ensaio de entrega do site",
    "context": "Uma oficina muda o horário de sábado. O fornecedor que publicou o site está de férias.",
    "steps": [
      [
        "Acesso",
        "A gerente entra com a própria conta."
      ],
      [
        "Edição",
        "Ela muda o horário e confere a página em uma janela privada."
      ],
      [
        "Recuperação",
        "Outra pessoa da equipe restaura o horário anterior."
      ]
    ],
    "lesson": "Inclua esse teste na entrega e registre quem controla o domínio e a renovação."
  },
  "landing-page-para-anuncio-o-que-incluir-para-converter": {
    "title": "O anúncio promete instalação amanhã",
    "context": "Uma assistência anuncia instalação rápida, mas o prazo depende do bairro.",
    "steps": [
      [
        "Promessa",
        "Repita o serviço e deixe a condição de cobertura visível."
      ],
      [
        "Consulta",
        "Peça o CEP antes dos dados de contato."
      ],
      [
        "Próxima ação",
        "Mostre os horários disponíveis ou ofereça aviso de nova vaga."
      ]
    ],
    "lesson": "Conte quantos visitantes com cobertura chegam a escolher um horário. Separe os CEPs fora da área."
  },
  "formulario-de-contato-que-funciona-o-que-conferir": {
    "title": "O formulário agradeceu. A equipe recebeu?",
    "context": "Uma marcenaria vê envios no site e nenhum orçamento na caixa de entrada.",
    "steps": [
      [
        "Envio",
        "Use um pedido de teste com uma referência única."
      ],
      [
        "Registro",
        "Procure a referência na lista de solicitações."
      ],
      [
        "Entrega",
        "Confira a caixa da pessoa responsável e o filtro de spam."
      ]
    ],
    "lesson": "Se o registro existe, investigue a notificação antes de pedir ao cliente que preencha tudo de novo."
  },
  "app-nativo-hibrido-ou-pwa-diferencas-em-termos-simples": {
    "title": "Um aplicativo para vistorias em galpões",
    "context": "A equipe precisa fotografar defeitos dentro de um galpão sem sinal.",
    "steps": [
      [
        "Sem rede",
        "Abra a vistoria e salve duas fotos em modo avião."
      ],
      [
        "Reabertura",
        "Feche o aplicativo e confira se o rascunho continua lá."
      ],
      [
        "Sincronização",
        "Reconecte e confira se existe uma vistoria com duas fotos."
      ]
    ],
    "lesson": "Repita o teste em cada aparelho previsto. Use o resultado para comparar o protótipo web com a versão instalada."
  },
  "mvp-de-aplicativo-o-que-entra-na-primeira-versao": {
    "title": "O primeiro pedido de uma feira local",
    "context": "Antes de construir um marketplace, os feirantes querem saber se os clientes retiram cestas reservadas.",
    "steps": [
      [
        "Escolha",
        "Ofereça uma cesta e um horário de retirada."
      ],
      [
        "Reserva",
        "Registre o pedido e confirme manualmente."
      ],
      [
        "Retirada",
        "Marque quais reservas viraram entregas."
      ]
    ],
    "lesson": "Se 12 pessoas reservam e 7 aparecem, converse com as outras 5 antes de investir num programa de pontos."
  },
  "fluxo-de-atendimento-no-whatsapp-como-montar-o-primeiro": {
    "title": "Do primeiro “oi” ao orçamento",
    "context": "Uma gráfica recebe “quanto custa um cartão?” e precisa distinguir uma tiragem comum de um pedido especial.",
    "steps": [
      [
        "Pergunta",
        "“Quantos cartões você precisa e para qual dia?”"
      ],
      [
        "Pedido padrão",
        "Com quantidade e prazo definidos, mostre as opções do catálogo."
      ],
      [
        "Exceção",
        "Se houver acabamento especial, envie o resumo ao orçamentista."
      ]
    ],
    "lesson": "Teste com “quero falar com alguém” logo na abertura. A pessoa deve conseguir sair do roteiro."
  },
  "orcamento-automatico-no-whatsapp-como-estruturar": {
    "title": "Quando o preço pode sair na hora",
    "context": "Uma estamparia cobra R$ 30 por camiseta padrão e cobra a entrega à parte.",
    "steps": [
      [
        "Quantidade",
        "O cliente pede 8 unidades."
      ],
      [
        "Subtotal",
        "8 × R$ 30 = R$ 240 antes do frete."
      ],
      [
        "Exceção",
        "Uma segunda estampa exige revisão da equipe."
      ]
    ],
    "lesson": "Mostre o que está incluído e peça aceite do total atualizado antes de fechar o pedido."
  },
  "automacao-de-atendimento-erros-que-fazem-o-cliente-desistir": {
    "title": "A conversa que volta ao início",
    "context": "Depois de escolher “troca”, o comprador recebe o mesmo menu ao enviar uma foto.",
    "steps": [
      [
        "Reprodução",
        "Faça o caminho com um pedido de teste."
      ],
      [
        "Saída",
        "Encaminhe o anexo e a opção escolhida a uma pessoa."
      ],
      [
        "Verificação",
        "Veja se o atendente consegue continuar sem repetir a pergunta."
      ]
    ],
    "lesson": "Registre quantas conversas retornam ao menu após um anexo e confira a mesma sequência após a correção."
  },
  "quanto-custa-manter-um-chatbot-custos-alem-da-criacao": {
    "title": "O custo por conversa resolvida",
    "context": "Uma loja quer comparar dois meses com volumes diferentes. Os valores são fictícios.",
    "steps": [
      [
        "Mês A",
        "R$ 600 para 300 conversas resolvidas."
      ],
      [
        "Mês B",
        "R$ 720 para 480 conversas resolvidas."
      ],
      [
        "Por resolução",
        "A custa R$ 2,00 e B custa R$ 1,50."
      ]
    ],
    "lesson": "Use o mesmo critério de resolução nos dois meses. Desconte casos reabertos e inclua os mesmos tipos de despesa."
  },
  "planilha-ou-sistema-quando-e-hora-de-trocar": {
    "title": "Duas vendas para a última unidade",
    "context": "Balcão e loja online enxergam a mesma peça disponível.",
    "steps": [
      [
        "Leitura",
        "Os dois vendedores consultam o saldo 1."
      ],
      [
        "Disputa",
        "Ambos tentam reservar a peça ao mesmo tempo."
      ],
      [
        "Teste de aceite",
        "Uma reserva vence e a outra recebe aviso de indisponibilidade."
      ]
    ],
    "lesson": "Peça uma demonstração com duas sessões abertas antes de decidir pela migração."
  },
  "painel-de-indicadores-quais-numeros-acompanhar": {
    "title": "Por que o painel mostra mais pedidos e menos vendas?",
    "context": "Uma loja conta carrinhos iniciados e pagamentos confirmados na mesma semana.",
    "steps": [
      [
        "Semana A",
        "40 pagamentos em 100 carrinhos."
      ],
      [
        "Semana B",
        "45 pagamentos em 150 carrinhos."
      ],
      [
        "Conversão",
        "A taxa cai de 40% para 30%, apesar dos 5 pagamentos extras."
      ]
    ],
    "lesson": "Separe os números por canal para localizar onde aumentou o abandono."
  },
  "migrar-da-planilha-para-um-sistema-novo-passo-a-passo": {
    "title": "O código que perdeu os zeros",
    "context": "Um catálogo usa o identificador 0042. Na importação de teste, ele vira 42.",
    "steps": [
      [
        "Origem",
        "Separe itens com zeros, acentos e campos vazios."
      ],
      [
        "Importação",
        "Configure o código como texto e carregue uma cópia."
      ],
      [
        "Conferência",
        "Procure 0042 e compare saldo e preço com a origem."
      ]
    ],
    "lesson": "Uma contagem idêntica de linhas pode esconder códigos alterados. Confira também se cada pedido aponta para o produto certo."
  },
  "quais-processos-automatizar-primeiro-na-sua-empresa": {
    "title": "Qual rotina merece o primeiro teste?",
    "context": "Uma distribuidora compara a digitação de pedidos com a emissão de um relatório semanal.",
    "steps": [
      [
        "Pedidos",
        "60 cópias de 3 minutos consomem 180 minutos por semana."
      ],
      [
        "Relatório",
        "Uma execução leva 90 minutos."
      ],
      [
        "Exceções",
        "Se metade dos pedidos exige revisão integral, sobram 90 minutos de cópia automatizável."
      ]
    ],
    "lesson": "Com o mesmo potencial bruto, comece pelo processo mais fácil de conferir e desfazer. Desconte o tempo de revisão do piloto."
  },
  "site-em-wordpress-ou-sob-medida-como-decidir": {
    "title": "O mais barato na entrega continua barato em dois anos?",
    "context": "Uma empresa compara um site em WordPress com plugins pagos e um site sob medida para páginas institucionais.",
    "steps": [
      [
        "Criação",
        "WordPress sai por R$ 1.800. Sob medida sai por R$ 3.800."
      ],
      [
        "24 meses",
        "WordPress soma 24 × R$ 150 em plugins e suporte (R$ 3.600). Sob medida soma 24 × R$ 40 de hospedagem (R$ 960)."
      ],
      [
        "Total em 2 anos",
        "WordPress chega a R$ 5.400. Sob medida fecha em R$ 4.760."
      ]
    ],
    "lesson": "Some criação, licenças e manutenção em 24 meses antes de assinar. Se a equipe publica artigos todo dia, avalie também a autonomia do editor."
  },
  "loja-virtual-propria-ou-marketplace-o-que-compensa": {
    "title": "Onde sobra mais margem em 100 pedidos no mês?",
    "context": "Uma loja vende 100 pedidos de R$ 120 (R$ 12.000 de faturamento) e compara vender no marketplace ou em loja própria.",
    "steps": [
      [
        "Marketplace",
        "Comissão de 16% consome R$ 1.920 sem exigir verba fixa de divulgação."
      ],
      [
        "Loja própria",
        "Soma R$ 350 de plataforma, R$ 480 de taxa de pagamento (4%) e R$ 600 de anúncios."
      ],
      [
        "Comparação",
        "Loja própria custa R$ 1.430 no mês, mas depende de trazer o próprio tráfego."
      ]
    ],
    "lesson": "Teste com seu ticket médio e sua taxa real de comissão. Se o anúncio dobrar para vender os mesmos 100 pedidos, o marketplace volta a empatar."
  },
  "aplicativo-proprio-para-empresa-quando-realmente-vale": {
    "title": "Quantos clientes realmente voltariam ao aplicativo?",
    "context": "Uma loja atende 200 clientes por mês e avalia se investe em um aplicativo instalado no celular.",
    "steps": [
      [
        "Frequência",
        "170 clientes (85%) compram uma vez por ano. Só 30 (15%) compram todo mês."
      ],
      [
        "Atrito",
        "Quem compra raramente evita baixar um aplicativo só para um pedido."
      ],
      [
        "Alternativa",
        "Um site rápido no celular atende os 200 sem exigir instalação."
      ]
    ],
    "lesson": "Conte quantos clientes compram de você mais de uma vez por trimestre. Sem uso recorrente, o site costuma resolver antes do aplicativo."
  },
  "ideia-de-app-como-validar-antes-de-gastar-com-codigo": {
    "title": "Quanto custa descobrir que o cliente não pagaria?",
    "context": "Um empreendedor compara programar o aplicativo inteiro logo de início com testar a demanda usando um protótipo clicável.",
    "steps": [
      [
        "Teste enxuto",
        "Protótipo e formulário custam R$ 800 e ficam prontos em duas semanas."
      ],
      [
        "Entrevistas",
        "De 40 potenciais clientes entrevistados, só 3 aceitam pagar pelo serviço."
      ],
      [
        "Diferença",
        "Evitar o desenvolvimento inicial de R$ 28.000 preserva R$ 27.200 para ajustar a oferta."
      ]
    ],
    "lesson": "Antes de contratar programação, mostre telas simples a 20 clientes reais e peça um compromisso concreto, como pré-cadastro ou reserva."
  },
  "whatsapp-business-ou-api-oficial-qual-escolher": {
    "title": "Quando um único celular trava o atendimento?",
    "context": "Uma loja recebe 45 conversas simultâneas na segunda-feira de manhã e tem três pessoas no comercial.",
    "steps": [
      [
        "WhatsApp Business",
        "Os três disputam a mesma tela e mensagens ficam sem dono claro."
      ],
      [
        "API oficial",
        "As 45 conversas se dividem em três filas de 15, com registro por atendente."
      ],
      [
        "Custo fixo",
        "A API exige ferramenta de atendimento e cobrança por conversas iniciadas pela empresa."
      ]
    ],
    "lesson": "Meça quantas conversas esperam mais de 15 minutos no horário de pico. Se uma pessoa dá conta sozinha, o aplicativo gratuito ainda atende."
  },
  "erp-crm-ou-sistema-sob-medida-qual-escolher": {
    "title": "Comprar pronto ou mandar fazer do zero?",
    "context": "Uma empresa de serviços precisa emitir propostas, controlar parcelas e acompanhar clientes no primeiro ano.",
    "steps": [
      [
        "Sistema pronto",
        "Assinatura de R$ 290 por mês soma R$ 3.480 no primeiro ano e começa na mesma semana."
      ],
      [
        "Sob medida",
        "Construção de R$ 18.000 mais R$ 300 por mês de servidor chega a R$ 21.600 no primeiro ano."
      ],
      [
        "Critério",
        "Sob medida só se justifica quando o processo central não cabe em nenhum plano pronto."
      ]
    ],
    "lesson": "Liste suas dez tarefas diárias e teste duas ferramentas prontas por 14 dias. Só encomende código próprio para o que realmente gera gargalo."
  },
  "quem-e-dono-do-codigo-do-sistema-que-voce-contrata": {
    "title": "O que acontece se o fornecedor encerrar o contrato?",
    "context": "Duas empresas contratam sistemas parecidos, mas apenas uma negocia a entrega do repositório e das contas em seu nome.",
    "steps": [
      [
        "Sem cláusula",
        "Código, domínio e servidor ficam na conta do fornecedor e a troca trava a operação."
      ],
      [
        "Com cessão",
        "Repositório, banco de dados e hospedagem ficam na conta da contratante desde o início."
      ],
      [
        "Verificação",
        "A entrega só é aprovada depois que outro técnico consegue baixar e rodar o projeto."
      ]
    ],
    "lesson": "Peça por escrito, antes do pagamento, em qual conta ficarão o código, o domínio e o banco de dados ao final de cada etapa."
  },
  "como-contratar-desenvolvimento-de-software-com-seguranca": {
    "title": "Pagamento único ou entregas verificáveis por etapa?",
    "context": "Uma empresa compara dois modelos de contrato para um sistema de pedidos orçado em R$ 15.000.",
    "steps": [
      [
        "Sem marcos",
        "Metade na assinatura e metade no fim, sem critérios objetivos para aprovar o resultado."
      ],
      [
        "Por etapas",
        "Três entregas de R$ 5.000: cadastro, pedidos e relatórios, cada uma testada em ambiente real."
      ],
      [
        "Controle",
        "Se a primeira etapa atrasar ou fugir do escopo, o ajuste ocorre antes de gastar o restante."
      ]
    ],
    "lesson": "Divida o contrato em etapas curtas e escreva o que precisa funcionar em cada entrega para liberar o pagamento."
  },
  "portal-do-cliente-quando-vale-criar-uma-area-logada": {
    "title": "Seus clientes precisam de senha ou de um link direto?",
    "context": "Uma empresa recebe pedidos frequentes de segunda via de boleto e status de entrega pelo WhatsApp.",
    "steps": [
      [
        "Área logada",
        "Exige cadastro, recuperação de senha e manutenção de contas para cada cliente."
      ],
      [
        "Link com código",
        "Um link temporário ou consulta por CPF e pedido entrega o documento sem senha."
      ],
      [
        "Quando logar",
        "O portal com login compensa quando o cliente consulta histórico e envia arquivos toda semana."
      ]
    ],
    "lesson": "Anote por duas semanas os cinco pedidos mais repetidos dos clientes. Se forem consultas simples, teste um link direto antes de criar login."
  },
  "manutencao-de-software-por-que-sistema-parado-sai-caro": {
    "title": "Quanto custa esperar o sistema parar para mexer nele?",
    "context": "Uma distribuidora compara seis meses sem manutenção com um plano mensal de atualizações preventivas.",
    "steps": [
      [
        "Sem manutenção",
        "Uma falha para o faturamento por dois dias (R$ 3.600) e exige correção emergencial de R$ 1.400."
      ],
      [
        "Preventiva",
        "Seis meses de acompanhamento a R$ 350 somam R$ 2.100 com backups e atualizações em dia."
      ],
      [
        "Resultado",
        "A parada inesperada custa R$ 5.000 contra R$ 2.100 do cuidado programado."
      ]
    ],
    "lesson": "Calcule quanto custa um dia de operação parada na sua empresa e compare esse valor com o custo semestral de manutenção preventiva."
  }
}
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')

export function visual(slug) {
  if (!Object.hasOwn(cases, slug)) return ''
  const {title,context,steps,lesson} = cases[slug]
  return `<figure class="cx-estudo" style="--ink:${accent}">
<style>
.cx-estudo{background:#f6f8fc;color:#182339;border-top:4px solid var(--ink);border-radius:12px;margin:2rem 0;padding:clamp(16px,3vw,28px);font:normal 16px/1.55 system-ui,sans-serif;overflow-wrap:anywhere}
.cx-estudo figcaption{color:var(--ink);font:bold 12px/1.5 system-ui;letter-spacing:.09em;text-transform:uppercase}
.cx-estudo strong{display:block;color:#142139;font:bold 1.35rem/1.25 system-ui;margin:.55rem 0}
.cx-estudo .cx-flow{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:12px;margin:1.2rem 0}
.cx-estudo .cx-item{background:white;padding:14px;box-shadow:inset 0 0 0 1px #dce3ee;border-radius:9px;font-size:15px}
.cx-estudo b{display:block;color:var(--ink);margin-bottom:.5rem}
.cx-estudo .cx-check{border-left:3px solid var(--ink);padding-left:14px}
</style>
<figcaption>Estudo de caso · Cenário ilustrativo</figcaption>
<strong>${escape(title)}</strong>${escape(context)}
<div class="cx-flow" role="list">${steps.map(([key,value],i)=>`<div class="cx-item" role="listitem"><b>0${i+1} · ${escape(key)}</b>${escape(value)}</div>`).join('')}</div>
<div class="cx-check"><b>Para testar</b>${escape(lesson)}</div></figure>`
}

