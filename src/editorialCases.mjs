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

