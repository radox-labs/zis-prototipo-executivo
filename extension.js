/* Camadas adicionais da demonstração executiva. Todos os dados são fictícios. */
(() => {
  const stages = ['Identificada', 'Em conversa', 'Aceita', 'Projeto iniciado'];
  const organizations = [
    {id:'zis',name:'ZIS',type:'Coordenação',territory:'Rede internacional',capability:'Articulação, acompanhamento e inteligência da rede',contact:0,projects:['rio','skills']},
    {id:'riohub',name:'Rio Innovation Hub',type:'Ecossistema',territory:'Rio de Janeiro',capability:'Conectar empresas e instituições com desafios de inovação',contact:1,projects:['rio','glocal']},
    {id:'miami',name:'Miami Business Network',type:'Rede empresarial',territory:'Miami',capability:'Acesso a empresas, parceiros e oportunidades nos EUA',contact:0,projects:['rio','trade']},
    {id:'upshift',name:'Glocal Program Office',type:'Programa',territory:'Rio de Janeiro · Miami',capability:'Diagnóstico e evolução de pequenas empresas',contact:2,projects:['glocal']},
    {id:'bio',name:'Bioceanic Alliance',type:'Rede territorial',territory:'Atlântico · Pacífico',capability:'Mapeamento de cadeias e atores territoriais',contact:3,projects:['bio']},
    {id:'data',name:'Capabilities Lab',type:'Tecnologia',territory:'Rede ZIS',capability:'Taxonomia, dados e busca de competências',contact:4,projects:['skills']},
    {id:'health',name:'Health Innovation Network',type:'Setorial',territory:'Brasil · Estados Unidos',capability:'Definição de desafios e pilotos em saúde',contact:2,projects:['health']},
    {id:'trade',name:'Trade Services Network',type:'Serviços',territory:'Rio de Janeiro · Miami',capability:'Serviços para operações internacionais',contact:5,projects:['trade']}
  ];
  const opportunities = [
    {id:'corridor',name:'Conectar demandas do Rio a parceiros em Miami',category:'Expansão internacional',project:'rio',need:'Empresas e instituições do Rio buscam parceiros capazes de validar oportunidades em Miami.',solution:'Rio Innovation Hub e Miami Business Network aceitaram estruturar um primeiro ciclo conjunto.',from:'riohub',to:'miami',owner:0,stage:3,updated:'08 dez',decision:'Confirmar o recorte das organizações do primeiro ciclo.',evidence:'Mapa de participantes e cartas de interesse',outcome:'Primeiro projeto do corredor registrado e em acompanhamento.'},
    {id:'healthpilot',name:'Detalhar desafios de inovação em saúde',category:'Saúde',project:'health',need:'Duas instituições de saúde apresentaram desafios ainda amplos.',solution:'A rede setorial pode transformar os desafios em casos verificáveis e buscar capacidades na ZIS.',from:'health',to:'data',owner:2,stage:1,updated:'06 dez',decision:'Escolher dois desafios e definir resultado esperado.',evidence:'Desafios recebidos',outcome:'Aguardando definição dos casos.'},
    {id:'skillsmap',name:'Unificar competências das redes',category:'Plataforma',project:'skills',need:'As redes descrevem competências em formatos diferentes, o que dificulta encontrar parceiros.',solution:'Capabilities Lab propôs uma taxonomia comum e protótipo de busca.',from:'zis',to:'data',owner:4,stage:2,updated:'08 dez',decision:'Validar categorias com as redes fundadoras.',evidence:'Taxonomia de competências · versão 0.2',outcome:'Categorias preliminares aceitas para validação.'},
    {id:'glocalgroup',name:'Formar o primeiro grupo de empresas',category:'Empresas',project:'glocal',need:'Pequenas empresas precisam de diagnóstico e acompanhamento antes de avançar.',solution:'Glocal Program Office preparou critérios de seleção e modelo de diagnóstico.',from:'riohub',to:'upshift',owner:2,stage:1,updated:'04 dez',decision:'Aprovar critérios e calendário inicial.',evidence:'Critérios de seleção · versão 1',outcome:'Primeiro grupo ainda não confirmado.'},
    {id:'biocorridor',name:'Mapear redes do corredor bioceânico',category:'Território',project:'bio',need:'Falta um recorte comum para priorizar oportunidades entre territórios.',solution:'Bioceanic Alliance pode consolidar atores e competências para um piloto.',from:'zis',to:'bio',owner:3,stage:0,updated:'01 dez',decision:'Definir o primeiro território e setor.',evidence:'Mapa preliminar de redes',outcome:'Oportunidade em descoberta.'},
    {id:'tradepilot',name:'Selecionar um caso de comércio internacional',category:'Serviços',project:'trade',need:'Prestadores e empresas trouxeram propostas com objetivos distintos.',solution:'Trade Services Network pode conduzir um caso inicial com escopo e responsáveis claros.',from:'miami',to:'trade',owner:5,stage:1,updated:'02 dez',decision:'Escolher o caso inicial com os participantes.',evidence:'Propostas de participantes',outcome:'Piloto aguardando priorização.'}
  ];
  const agenda = [
    {id:'a1',day:'09',month:'DEZ',time:'10:00',name:'Validar categorias de competências',kind:'Reunião de decisão',project:'skills',owner:4,place:'Online',description:'Revisar a taxonomia com representantes das redes fundadoras.'},
    {id:'a2',day:'10',month:'DEZ',time:'15:30',name:'Definir empresas do Glocal UpShift',kind:'Marco do projeto',project:'glocal',owner:2,place:'Online',description:'Aprovar critérios e confirmar disponibilidade das empresas convidadas.'},
    {id:'a3',day:'11',month:'DEZ',time:'11:00',name:'Revisar dois desafios de saúde',kind:'Workshop',project:'health',owner:0,place:'Online',description:'Especificar objetivos, restrições e evidências de cada desafio.'},
    {id:'a4',day:'15',month:'DEZ',time:'09:00',name:'Apresentar primeiro ciclo Rio–Miami',kind:'Apresentação',project:'rio',owner:0,place:'Evento ZIS',description:'Mostrar participantes, conexões aceitas e próximo marco do corredor.'},
    {id:'a5',day:'17',month:'DEZ',time:'14:00',name:'Priorizar caso Trade Services',kind:'Reunião de decisão',project:'trade',owner:5,place:'Online',description:'Selecionar uma demanda para o primeiro piloto de serviços.'}
  ];
  const tasks = [
    {id:'t1',name:'Aprovar critérios de seleção',detail:'Glocal UpShift · proposta pronta para revisão',project:'glocal',type:'Decisão',priority:'Alta',owner:2,due:'Hoje',opportunity:'glocalgroup'},
    {id:'t2',name:'Confirmar organizações do primeiro ciclo',detail:'Rio–Miami Network · escopo da conexão',project:'rio',type:'Conexão',priority:'Alta',owner:0,due:'09 dez',opportunity:'corridor'},
    {id:'t3',name:'Revisar taxonomia de competências',detail:'Skills & Capabilities Map · versão 0.2',project:'skills',type:'Evidência',priority:'Média',owner:4,due:'09 dez',opportunity:'skillsmap'},
    {id:'t4',name:'Responder ao desafio de saúde',detail:'Health Innovation Links · objetivos ainda amplos',project:'health',type:'Comentário',priority:'Média',owner:0,due:'11 dez',opportunity:'healthpilot'},
    {id:'t5',name:'Definir recorte territorial',detail:'Bioceanic Exchange · primeiro piloto',project:'bio',type:'Decisão',priority:'Média',owner:3,due:'12 dez',opportunity:'biocorridor'},
    {id:'t6',name:'Selecionar caso inicial de serviços',detail:'Trade Services Pilot · propostas divergentes',project:'trade',type:'Decisão',priority:'Alta',owner:5,due:'17 dez',opportunity:'tradepilot'}
  ];
  const impact = [
    {project:'rio',label:'Conexão convertida em projeto',value:'1',detail:'Redes do Rio e de Miami aceitaram trabalhar juntas no primeiro ciclo.',type:'Projeto iniciado'},
    {project:'skills',label:'Categorias de competências mapeadas',value:'18',detail:'Base preliminar para localizar capacidades entre redes participantes.',type:'Capacidade'},
    {project:'glocal',label:'Critérios de seleção documentados',value:'1',detail:'Instrumento preparado para formar o primeiro grupo de empresas.',type:'Entrega'},
    {project:'health',label:'Desafios recebidos',value:'2',detail:'Casos em detalhamento antes da busca de parceiros.',type:'Oportunidade'},
    {project:'bio',label:'Mapa preliminar de atores',value:'1',detail:'Primeiro registro territorial para discussão.',type:'Evidência'}
  ];
  const state={menu:false,taskFilter:'Pendentes',done:new Set(),stageFilter:'Todas',networkType:'Organizações',networkQuery:'',impactFilter:'Todos',agendaFilter:'Todos',selectedOpportunity:'corridor',selectedEntity:'riohub',selectedEvent:'a1'};
  const org=id=>organizations.find(o=>o.id===id);
  const opp=id=>opportunities.find(o=>o.id===id);
  const person=i=>people[i]||people[0];
  const personMini=i=>`<span class="mini-person">${photo(i)}<span>${esc(person(i)[0])}</span></span>`;
  const head=(eyebrow,title,sub)=>`<div class="hero"><div><p class="eyebrow">${eyebrow}</p><h1 class="title">${title}</h1><p class="sub">${sub}</p></div><span class="stamp">Cenário ilustrativo</span></div>`;
  const sectionLink=(label,target)=>`<button class="link" data-page="${target}">${label} →</button>`;
  const pill=(label,extra='')=>`<span class="status-pill ${extra}">${esc(label)}</span>`;
  const iconPaths={
    overview:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    inbox:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    portfolio:'<rect x="3" y="6" width="18" height="15" rx="2"/><path d="M8 6V3h8v3M3 12h18m-11 0v3h4v-3"/>',
    opportunities:'<circle cx="6" cy="7" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 7h8a3 3 0 0 1 3 3m-5 7H7a3 3 0 0 1-3-3"/>',
    network:'<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10 8-3 7m7-7 3 7M8 18h8"/>',
    impact:'<path d="M4 20V10m8 10V4m8 16v-7"/>',
    agenda:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18m-14 4h3m4 0h3"/>',
    decisions:'<path d="m12 3 10 9-10 9L2 12Z"/><path d="M12 8v5m0 3h.01"/>',
    reports:'<path d="M14 3H5v18h14V8Zm0 0v5h5M8 12h8m-8 4h6"/>',
    menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'
  };
  const iconSvg=id=>`<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[id]||iconPaths.overview}</svg>`;
  const navItems=[
    ['overview','▦','Visão geral'],
    ['inbox','◉','Minha pauta'],
    ['portfolio','▤','Projetos'],
    ['opportunities','↔','Oportunidades'],
    ['network','◎','Rede'],
    ['impact','◫','Resultados'],
    ['agenda','▣','Agenda'],
    ['decisions','◇','Decisões'],
    ['reports','▥','Relatórios']
  ];
  const baseOverview=overview,baseDetail=detail;
  nav=()=>{
    document.getElementById('sideNav').innerHTML=navItems.map(([id,icon,label],i)=>`${[1,3,7].includes(i)?'<span class="nav-group">'+(i===1?'OPERAÇÃO':i===3?'REDE E IMPACTO':'ANÁLISE')+'</span>':''}<button data-page="${id}" class="${page===id?'active':''}" aria-current="${page===id?'page':'false'}"><b>${iconSvg(id)}</b>${label}</button>`).join('');
    const mobile=[['overview','','Início'],['portfolio','','Projetos'],['network','','Rede'],['inbox','','Pauta']].map(([id,icon,label])=>`<button data-page="${id}" class="${page===id?'active':''}"><b>${iconSvg(id)}</b>${label}</button>`).join('');
    document.getElementById('mobileNav').innerHTML=mobile;
  };
  const taskCard=t=>`<article class="task-card ${state.done.has(t.id)?'done':''}"><div class="task-main"><div class="task-top">${pill(t.type)}${pill(t.priority,t.priority==='Alta'?'hot':'')}${state.done.has(t.id)?pill('Concluída','good'):''}</div><h3>${esc(t.name)}</h3><p>${esc(t.detail)}</p><div class="task-meta">${personMini(t.owner)}<span>Prazo · ${esc(t.due)}</span></div></div><div class="task-actions"><button class="text-button" data-opportunity="${t.opportunity}">Ver contexto</button><button class="primary-button small" data-action="toggle-task" data-id="${t.id}">${state.done.has(t.id)?'Reabrir':'Marcar como resolvida'}</button></div></article>`;
  function inbox(){
    const pending=tasks.filter(t=>!state.done.has(t.id));
    const shown=tasks.filter(t=>state.taskFilter==='Todas'||(state.taskFilter==='Pendentes'?!state.done.has(t.id):state.taskFilter==='Concluídas'?state.done.has(t.id):t.type===state.taskFilter));
    return head('Coordenação · prioridades','Minha pauta','Uma fila única para decisões, comentários, conexões e evidências que precisam da administração.')+
      `<div class="metrics">${metric(pending.length,'itens pendentes','Ação da coordenação')}${metric(pending.filter(t=>t.priority==='Alta').length,'prioridade alta','Tratar primeiro')}${metric(pending.filter(t=>t.type==='Decisão').length,'decisões abertas','Com contexto por projeto')}${metric(state.done.size,'resolvidos nesta demo','Estado local da sessão')}</div>`+
      `<div class="filters">${['Pendentes','Todas','Decisão','Conexão','Evidência','Comentário','Concluídas'].map(x=>`<button data-action="task-filter" data-value="${x}" class="${state.taskFilter===x?'active':''}">${x}</button>`).join('')}</div>`+
      `<div class="grid"><div class="panel"><div class="panelhead"><h2>O que requer ação</h2>${pill(shown.length+' itens')}</div>${shown.length?shown.map(taskCard).join(''):'<p class="copy">Nenhum item neste filtro.</p>'}</div><div><div class="panel"><h2>Como a pauta funciona</h2><p class="copy">Cada pendência aponta para uma oportunidade ou projeto. Abra o contexto para ver a necessidade, quem está envolvido, as evidências e a decisão esperada.</p><div class="callout">Demonstração: marque um item como resolvido para ver a pauta se atualizar. A alteração existe apenas neste navegador.</div></div><div class="panel stacked"><h2>Próximos compromissos</h2>${agenda.slice(0,3).map(a=>`<button class="compact-event" data-event="${a.id}"><strong>${a.day} ${a.month.toLowerCase()}</strong><span>${esc(a.name)}</span></button>`).join('')}${sectionLink('Abrir agenda','agenda')}</div></div></div>`;
  }
  const stageLine=(current)=>`<div class="stage-line">${stages.map((s,i)=>`<div class="stage ${i<=current?'reached':''} ${i===current?'current':''}"><span>${i+1}</span><small>${s}</small></div>`).join('')}</div>`;
  const opportunityCard=o=>`<button class="opportunity-card" data-opportunity="${o.id}"><div class="opportunity-card-top">${pill(o.category)}${pill(stages[o.stage],o.stage===3?'good':o.stage===0?'neutral':'')}</div><h3>${esc(o.name)}</h3><p>${esc(o.need)}</p><div class="org-pair"><span>${esc(org(o.from).name)}</span><b>↔</b><span>${esc(org(o.to).name)}</span></div><div class="opportunity-foot"><span>${esc(project(o.project).name)}</span><span>Atualizado ${esc(o.updated)}</span></div></button>`;
  function opportunitiesPage(){
    const shown=opportunities.filter(o=>state.stageFilter==='Todas'||stages[o.stage]===state.stageFilter);
    return head('Articulação · pipeline','Oportunidades e conexões','Acompanhe como uma necessidade ganha parceiros, aceite e um projeto com responsável.')+
      `<div class="metrics">${metric(opportunities.length,'oportunidades identificadas','Em diferentes setores')}${metric(opportunities.filter(o=>o.stage>=1).length,'em articulação','Conversas iniciadas')}${metric(opportunities.filter(o=>o.stage>=2).length,'conexões aceitas','Com próximo passo definido')}${metric(opportunities.filter(o=>o.stage===3).length,'projeto iniciado','Registrado no portfólio')}</div>`+
      `<div class="filters">${['Todas',...stages].map(s=>`<button data-action="stage-filter" data-value="${s}" class="${state.stageFilter===s?'active':''}">${s}</button>`).join('')}</div><div class="opportunity-grid">${shown.map(opportunityCard).join('')||'<p class="copy">Nenhuma oportunidade neste estágio.</p>'}</div>`;
  }
  function opportunityDetail(){
    const o=opp(state.selectedOpportunity)||opportunities[0],p=project(o.project);
    return `<button class="back" data-page="opportunities">← Voltar às oportunidades</button>`+
      head('Oportunidade · '+esc(o.category),esc(o.name),'Da necessidade à execução: o histórico da conexão em uma única visão.')+
      `<div class="detail-stamp">${pill(stages[o.stage],o.stage===3?'good':'')}${personMini(o.owner)}<span>Atualizado ${esc(o.updated)}</span></div>${stageLine(o.stage)}`+
      `<div class="detailGrid"><div><div class="panel"><h2>O que motivou a conexão</h2><p class="copy">${esc(o.need)}</p><p class="sectionLabel">Capacidade encontrada</p><p class="copy">${esc(o.solution)}</p><p class="sectionLabel">Organizações conectadas</p><div class="org-pair large"><button data-entity="${o.from}">${esc(org(o.from).name)} <small>${esc(org(o.from).territory)}</small></button><b>↔</b><button data-entity="${o.to}">${esc(org(o.to).name)} <small>${esc(org(o.to).territory)}</small></button></div></div><div class="panel stacked"><h2>Registro e resultado</h2><div class="fact"><span>Evidência</span><strong>${esc(o.evidence)}</strong></div><div class="fact"><span>Resultado até agora</span><strong>${esc(o.outcome)}</strong></div><div class="fact"><span>Projeto relacionado</span><strong>${esc(p.name)}</strong></div><button class="primary-button" data-project="${p.id}">Abrir projeto completo →</button></div></div><div><div class="panel"><h2>Próxima decisão</h2><p class="copy">${esc(o.decision)}</p><div class="callout">Responsável: ${esc(person(o.owner)[0])}</div>${o.stage<3?`<button class="primary-button" data-action="advance-opportunity" data-id="${o.id}">Avançar para ${stages[o.stage+1]} →</button>`:'<p class="success-note">Conexão convertida em projeto iniciado.</p>'}<p class="muted-note">A mudança de estágio é apenas demonstrativa e não altera o projeto original.</p></div><div class="panel stacked"><h2>O que acontece depois</h2><p class="copy">Quando a conexão é aceita, a ZIS registra o projeto, acompanha responsáveis e marcos e associa evidências ao resultado.</p>${sectionLink('Ver resultados','impact')}</div></div></div>`;
  }
  const orgCard=o=>`<button class="network-card" data-entity="${o.id}"><span class="org-avatar">${esc(o.name.split(' ').map(x=>x[0]).slice(0,2).join(''))}</span><span><strong>${esc(o.name)}</strong><small>${esc(o.type)} · ${esc(o.territory)}</small><em>${esc(o.capability)}</em></span><b>→</b></button>`;
  const personCard=(p,i)=>`<button class="network-card" data-person="${i}">${photo(i,'lg')}<span><strong>${esc(p[0])}</strong><small>${esc(p[1])}</small><em>${organizations.filter(o=>o.contact===i).length} organizações de referência · ${projects.filter(pr=>directory[pr.id].team.includes(i)).length} projetos</em></span><b>→</b></button>`;
  function networkPage(){
    const q=state.networkQuery.toLocaleLowerCase('pt-BR');
    const items=state.networkType==='Organizações'?organizations.filter(o=>[o.name,o.type,o.territory,o.capability].some(x=>x.toLocaleLowerCase('pt-BR').includes(q))).map(orgCard):people.map((p,i)=>({p,i})).filter(({p})=>p.join(' ').toLocaleLowerCase('pt-BR').includes(q)).map(({p,i})=>personCard(p,i));
    return head('Rede · participantes','Pessoas e organizações','Descubra quem participa da rede, quais capacidades oferece e em quais projetos atua.')+
      `<div class="metrics">${metric(organizations.length,'organizações demonstrativas','Perfis na rede')}${metric(people.length,'pessoas responsáveis','Papéis identificados')}${metric(projects.length,'projetos ligados','Com equipes e parceiros')}${metric(opportunities.length,'conexões mapeadas','Necessidades e capacidades')}</div>`+
      `<div class="network-toolbar"><div class="filters">${['Organizações','Pessoas'].map(x=>`<button data-action="network-type" data-value="${x}" class="${state.networkType===x?'active':''}">${x}</button>`).join('')}</div><label class="search-field">Buscar na rede<input id="networkSearch" type="search" placeholder="Nome, território ou capacidade" value="${esc(state.networkQuery)}"></label></div><div class="network-grid">${items.join('')||'<p class="copy">Nenhum resultado para esta busca.</p>'}</div>`;
  }
  function entityDetail(){
    const personId=page==='person-detail'?Number(state.selectedEntity):null;
    if(personId!==null){
      const p=person(personId),associated=projects.filter(pr=>directory[pr.id].team.includes(personId)),linked=organizations.filter(o=>o.contact===personId);
      return `<button class="back" data-page="network">← Voltar à rede</button>`+head('Rede · pessoa',esc(p[0]),esc(p[1]))+
        `<div class="grid"><div class="panel"><div class="entity-hero">${photo(personId,'xl')}<div><h2>${esc(p[0])}</h2><p class="copy">${esc(p[1])} · perfil demonstrativo</p></div></div><h2>Projetos em que participa</h2>${associated.map(pr=>`<button class="compact-event" data-project="${pr.id}"><strong>${esc(pr.name)}</strong><span>${esc(pr.summary)}</span></button>`).join('')}</div><div class="panel"><h2>Organizações de referência</h2>${linked.map(orgCard).join('')||'<p class="copy">Atuação distribuída entre projetos da ZIS.</p>'}</div></div>`;
    }
    const o=org(state.selectedEntity)||organizations[0],linked=opportunities.filter(x=>x.from===o.id||x.to===o.id);
    return `<button class="back" data-page="network">← Voltar à rede</button>`+head('Rede · organização',esc(o.name),esc(o.type)+' · '+esc(o.territory))+
      `<div class="grid"><div><div class="panel"><div class="entity-hero"><span class="org-avatar large">${esc(o.name.split(' ').map(x=>x[0]).slice(0,2).join(''))}</span><div><h2>Capacidade principal</h2><p class="copy">${esc(o.capability)}</p></div></div><h2>Projetos relacionados</h2>${o.projects.map(id=>`<button class="compact-event" data-project="${id}"><strong>${esc(project(id).name)}</strong><span>${esc(project(id).summary)}</span></button>`).join('')}</div><div class="panel stacked"><h2>Conexões nesta demonstração</h2>${linked.map(opportunityCard).join('')||'<p class="copy">Nenhuma conexão registrada.</p>'}</div></div><div class="panel"><h2>Contato de referência</h2><div class="personCard">${photo(o.contact,'lg')}<div><strong>${esc(person(o.contact)[0])}</strong><small>${esc(person(o.contact)[1])}</small></div></div><p class="sectionLabel">Participação na rede</p><p class="copy">Este perfil conecta capacidades, pessoas e projetos para apoiar a articulação da ZIS.</p></div></div>`;
  }
  function impactPage(){
    const shown=impact.filter(x=>state.impactFilter==='Todos'||x.type===state.impactFilter);
    return head('Resultados · evidências','Resultados e impacto','Uma leitura rastreável do que a articulação já produziu neste cenário demonstrativo.')+
      `<div class="metrics">${metric(1,'projeto originado de conexão','Rio–Miami Network')}${metric(2,'conexões aceitas','Com próximo passo')}${metric(18,'categorias mapeadas','Base preliminar')}${metric(projects.reduce((a,p)=>a+p.evidence.length,0),'evidências registradas','Distribuídas por projeto')}</div>`+
      `<div class="callout">Números, resultados e evidências nesta página são ilustrativos. No produto final, cada indicador teria fonte, período e responsável pela validação.</div><div class="filters">${['Todos',...new Set(impact.map(x=>x.type))].map(x=>`<button data-action="impact-filter" data-value="${x}" class="${state.impactFilter===x?'active':''}">${x}</button>`).join('')}</div>`+
      `<div class="impact-grid">${shown.map(x=>`<article class="impact-card"><div class="impact-number">${esc(x.value)}</div><div>${pill(x.type)}<h3>${esc(x.label)}</h3><p>${esc(x.detail)}</p><button class="text-button" data-project="${x.project}">Ver projeto e evidências →</button></div></article>`).join('')}</div>`+
      `<div class="panel stacked"><div class="panelhead"><h2>Um resultado explicado</h2>${sectionLink('Ver oportunidade','opportunities')}</div><div class="case-grid"><img src="assets/rio.jpg" alt="Imagem ilustrativa do corredor Rio–Miami"><div><p class="eyebrow">Da conexão ao projeto</p><h3>Rio–Miami Network</h3><p class="copy">Uma demanda de articulação encontrou duas redes parceiras. A conexão foi aceita, ganhou responsáveis e foi registrada como projeto. Agora a ZIS acompanha marcos e evidências em um único lugar.</p><button class="primary-button" data-opportunity="corridor">Acompanhar o percurso →</button></div></div></div>`;
  }
  function agendaPage(){
    const shown=agenda.filter(a=>state.agendaFilter==='Todos'||a.kind===state.agendaFilter);
    return head('Coordenação · calendário','Agenda da coordenação','Reuniões, apresentações e entregas conectadas aos projetos e seus responsáveis.')+
      `<div class="metrics">${metric(agenda.length,'compromissos próximos','De 09 a 17 de dezembro')}${metric(agenda.filter(a=>a.kind==='Reunião de decisão').length,'reuniões de decisão','Com pauta definida')}${metric(new Set(agenda.map(a=>a.project)).size,'projetos na agenda','Com próximos passos')}${metric(1,'apresentação da rede','Evento ZIS · 15 dez')}</div>`+
      `<div class="filters">${['Todos',...new Set(agenda.map(a=>a.kind))].map(x=>`<button data-action="agenda-filter" data-value="${x}" class="${state.agendaFilter===x?'active':''}">${x}</button>`).join('')}</div><div class="grid"><div class="panel"><h2>Próximos compromissos</h2>${shown.map(a=>`<button class="agenda-card" data-event="${a.id}"><span class="date-block"><strong>${a.day}</strong><small>${a.month}</small></span><span class="agenda-body">${pill(a.kind)}<strong>${esc(a.name)}</strong><small>${esc(project(a.project).name)} · ${esc(a.time)} · ${esc(a.place)}</small></span><b>→</b></button>`).join('')||'<p class="copy">Nenhum compromisso neste filtro.</p>'}</div><div class="panel"><h2>Por que a agenda importa</h2><p class="copy">Um projeto não termina no aceite da conexão. A coordenação acompanha encontros, entregas e decisões para manter a continuidade.</p><div class="callout">Selecione um compromisso para ver contexto, responsável e projeto relacionado.</div></div></div>`;
  }
  function eventDetail(){
    const a=agenda.find(x=>x.id===state.selectedEvent)||agenda[0],p=project(a.project);
    return `<button class="back" data-page="agenda">← Voltar à agenda</button>`+head('Agenda · '+esc(a.kind),esc(a.name),esc(p.name))+
      `<div class="grid"><div class="panel"><div class="event-date"><span class="date-block"><strong>${a.day}</strong><small>${a.month}</small></span><div><strong>${esc(a.time)} · ${esc(a.place)}</strong><p class="copy">${esc(a.description)}</p></div></div><p class="sectionLabel">Pauta sugerida</p><div class="fact"><span>Próximo marco</span><strong>${esc(p.milestone)}</strong></div><div class="fact"><span>Ponto de atenção</span><strong>${esc(p.risk)}</strong></div><button class="primary-button" data-project="${p.id}">Abrir projeto →</button></div><div class="panel"><h2>Responsável</h2><div class="personCard">${photo(a.owner,'lg')}<div><strong>${esc(person(a.owner)[0])}</strong><small>${esc(person(a.owner)[1])}</small></div></div><p class="sectionLabel">Antes do encontro</p><p class="copy">Revisar comentários, evidências e decisões registradas na ficha do projeto.</p></div></div>`;
  }
  overview=()=>baseOverview()+`<div class="panel stacked"><div class="panelhead"><h2>Como a ZIS transforma uma conexão em projeto</h2>${sectionLink('Explorar oportunidades','opportunities')}</div><p class="copy">Use o caso Rio–Miami para apresentar o percurso completo da necessidade até o acompanhamento do resultado.</p><div class="journey"><div><span>01</span><strong>Necessidade</strong><small>Demanda identificada no Rio</small></div><div><span>02</span><strong>Conexão</strong><small>Rede parceira em Miami</small></div><div><span>03</span><strong>Aceite</strong><small>Responsáveis e objetivo definidos</small></div><div><span>04</span><strong>Projeto</strong><small>Marcos, evidências e resultados</small></div></div><button class="primary-button" data-opportunity="corridor">Ver este percurso →</button></div><div class="quick-grid"><button data-page="inbox"><b>${iconSvg('inbox')}</b><strong>Minha pauta</strong><small>O que precisa de ação</small></button><button data-page="network"><b>${iconSvg('network')}</b><strong>Rede</strong><small>Quem pode ajudar</small></button><button data-page="impact"><b>${iconSvg('impact')}</b><strong>Resultados</strong><small>O que já foi produzido</small></button><button data-page="agenda"><b>${iconSvg('agenda')}</b><strong>Agenda</strong><small>Próximos encontros</small></button></div>`;
  detail=()=>baseDetail()+`<div class="panel stacked"><div class="panelhead"><h2>Contexto na rede</h2>${sectionLink('Explorar conexões','opportunities')}</div><p class="copy">Veja oportunidades, parceiros e próximos compromissos relacionados a este projeto.</p><div class="detail-links">${opportunities.filter(o=>o.project===selected).map(o=>`<button data-opportunity="${o.id}"><span>Conexão</span><strong>${esc(o.name)}</strong><small>${stages[o.stage]} →</small></button>`).join('')}${agenda.filter(a=>a.project===selected).map(a=>`<button data-event="${a.id}"><span>Agenda</span><strong>${esc(a.name)}</strong><small>${a.day} dez →</small></button>`).join('')}</div></div>`;
  const mobileViewport=matchMedia('(max-width:700px)');
  const mobileRow=(icon,label,attrs,meta='')=>`<button class="app-row" ${attrs}>${iconSvg(icon)}<span>${label}</span>${meta?`<small>${meta}</small>`:''}<b aria-hidden="true">›</b></button>`;
  function networkDrawing(compact=false){
    const land='M20 44 43 22 76 16 106 30 111 49 89 62 78 86 59 89 43 67ZM91 96 117 102 137 132 126 162 111 185 102 157 94 135ZM175 34 199 22 219 29 232 46 214 62 189 58ZM184 67 213 67 235 89 228 119 207 147 192 126 183 101ZM224 29 263 16 306 28 337 55 318 78 294 76 276 99 252 76 231 62ZM288 134 316 128 338 148 329 166 301 166Z';
    const nodes=[[80,70,'M'],[210,61,'P'],[185,139,'L'],[132,126,'B'],[251,111,'R'],[167,103,'Z']];
    return `<div class="app-network ${compact?'compact':''}"><svg viewBox="0 0 360 200" role="img" aria-label="Rede ilustrativa de pessoas e organizações conectadas entre territórios"><defs><pattern id="landDots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="currentColor"/></pattern></defs><path d="${land}" fill="url(#landDots)" opacity=".28"/><g fill="none" stroke="currentColor" stroke-width=".7" opacity=".2"><ellipse cx="180" cy="98" rx="155" ry="78"/><ellipse cx="180" cy="98" rx="106" ry="78"/><path d="M25 98h310M44 57h272M44 139h272"/></g><g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M80 70Q150 175 210 61M80 70Q105 118 132 126L167 103 210 61M132 126 185 139 251 111 210 61M167 103 185 139M80 70 251 111"/></g>${[[42,46],[102,32],[126,57],[267,37],[299,60],[319,76],[192,84],[217,96],[294,145],[116,154],[238,63],[59,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="currentColor"/>`).join('')}${nodes.map(([x,y,n])=>`<g><circle cx="${x}" cy="${y}" r="${n==='Z'?15:12}" fill="var(--ink)" stroke="var(--sheet)" stroke-width="2"/><text x="${x}" y="${y+3}" text-anchor="middle" fill="var(--sheet)" font-size="9" font-family="Helvetica,Arial" font-weight="600">${n}</text></g>`).join('')}<g fill="currentColor" font-family="Helvetica,Arial" font-size="9" font-weight="600"><text x="30" y="32">Empresas</text><text x="198" y="17">Universidades</text><text x="267" y="118">Governos</text></g></svg><span class="app-network-caption">Pessoas diferentes. Uma rede em movimento.</span></div>`;
  }
  const appTitle=(title,sub='')=>`<h1 class="app-title">${title}</h1>${sub?`<p class="app-sub">${sub}</p>`:''}`;
  function mobileHome(){
    const pending=tasks.filter(t=>!state.done.has(t.id)).length;
    return `<div class="app-home">${networkDrawing()}<div class="app-question"><h1>O que precisa avançar?</h1><span class="app-initial">Z</span></div><div class="app-actions">${mobileRow('portfolio','Acompanhar projetos','data-page="portfolio"',projects.length)}${mobileRow('opportunities','Articular uma conexão','data-page="opportunities"')}${mobileRow('network','Conhecer a rede','data-page="network"')}${mobileRow('inbox','Resolver pendências','data-page="inbox"',pending)}${mobileRow('impact','Ver os resultados','data-page="impact"')}</div><div class="app-next"><span>Na pauta da coordenação</span><button data-event="a4"><strong>Encontro Rio–Miami</strong><small>15 dez · Apresentação do primeiro ciclo</small><b>›</b></button></div><button class="app-all-options" data-page="explore">Agenda, decisões e relatórios <span>›</span></button></div>`;
  }
  function mobileProjects(){
    const shown=filter==='Todos'?projects:projects.filter(p=>p.status===filter);
    return appTitle('Projetos','Cada conexão ganha um objetivo, pessoas e continuidade.')+`<div class="filters app-filters">${['Todos','Em andamento','Atenção','Planejamento'].map(f=>`<button data-filter="${f}" class="${filter===f?'active':''}">${f}</button>`).join('')}</div><div class="app-feed">${shown.map(p=>{const d=directory[p.id];return `<article class="app-project"><div class="app-byline">${photo(d.face)}<span><strong>${esc(d.name)}</strong><small>${esc(p.territory)}</small></span>${pill(p.status)}</div><button class="app-project-open" data-project="${p.id}"><img src="assets/${p.id}.jpg" alt="Imagem ilustrativa de ${esc(p.name)}"><h2>${esc(p.name)}</h2><p>${esc(p.summary)}</p><span>Ver o projeto <b>›</b></span></button></article>`}).join('')}</div>`;
  }
  function mobileConnections(){
    const shown=opportunities.filter(o=>state.stageFilter==='Todas'||stages[o.stage]===state.stageFilter);
    return appTitle('Conexões','Quem precisa encontra quem pode ajudar.')+`<div class="filters app-filters">${['Todas',...stages].map(s=>`<button data-action="stage-filter" data-value="${s}" class="${state.stageFilter===s?'active':''}">${s}</button>`).join('')}</div><div class="app-stories">${shown.map(o=>`<button class="app-story" data-opportunity="${o.id}"><div class="app-connection"><span class="app-initial">${esc(org(o.from).name[0])}</span><i></i><span class="app-initial">${esc(org(o.to).name[0])}</span>${pill(stages[o.stage])}</div><h2>${esc(o.name)}</h2><p>${esc(o.need)}</p><span class="app-story-link">Conhecer esta conexão <b>›</b></span></button>`).join('')}</div>`;
  }
  function mobilePauta(){
    const pending=tasks.filter(t=>!state.done.has(t.id));
    const shown=tasks.filter(t=>state.taskFilter==='Todas'||(state.taskFilter==='Pendentes'?!state.done.has(t.id):state.taskFilter==='Concluídas'?state.done.has(t.id):t.type===state.taskFilter));
    return appTitle('Sua pauta',`${pending.length} assuntos esperam uma decisão da coordenação.`)+`<div class="filters app-filters">${['Pendentes','Concluídas','Todas'].map(f=>`<button data-action="task-filter" data-value="${f}" class="${state.taskFilter===f?'active':''}">${f}</button>`).join('')}</div><div class="app-task-list">${shown.map(t=>`<article class="app-task"><div class="app-byline">${photo(t.owner)}<span><strong>${esc(person(t.owner)[0])}</strong><small>${esc(t.type)} · ${esc(t.due)}</small></span>${t.priority==='Alta'?'<span class="app-priority">Prioridade</span>':''}</div><h2>${esc(t.name)}</h2><p>${esc(t.detail)}</p><div class="app-task-buttons"><button class="text-button" data-opportunity="${t.opportunity}">Ver contexto ›</button><button class="app-resolve" data-action="toggle-task" data-id="${t.id}">${state.done.has(t.id)?'Reabrir':'Resolver'} <span aria-hidden="true">✓</span></button></div></article>`).join('')||'<p class="app-sub">Nenhum assunto neste filtro.</p>'}</div>`;
  }
  function mobileNetwork(){
    const q=state.networkQuery.toLocaleLowerCase('pt-BR');
    const list=state.networkType==='Organizações'?organizations.filter(o=>[o.name,o.type,o.territory,o.capability].some(x=>x.toLocaleLowerCase('pt-BR').includes(q))).map(orgCard):people.map((p,i)=>({p,i})).filter(({p})=>p.join(' ').toLocaleLowerCase('pt-BR').includes(q)).map(({p,i})=>personCard(p,i));
    return appTitle('A rede')+`<div class="app-sector-grid">${[['portfolio','Empresas','Empresas'],['network','Territórios','territorial'],['opportunities','Tecnologia','Tecnologia'],['impact','Saúde','Saúde']].map(([i,n,v])=>`<button data-action="network-focus" data-value="${v}" class="${state.networkQuery===v?'selected':''}">${iconSvg(i)}<strong>${n}</strong></button>`).join('')}</div><div class="filters app-filters">${['Organizações','Pessoas'].map(f=>`<button data-action="network-type" data-value="${f}" class="${state.networkType===f?'active':''}">${f}</button>`).join('')}<button data-action="network-focus" data-value="">Todas</button></div><label class="search-field app-search"><span>Encontrar na rede</span><input id="networkSearch" type="search" placeholder="Nome, lugar ou capacidade" value="${esc(state.networkQuery)}"></label><div class="app-directory">${list.join('')||'<p class="app-sub">Nenhum participante encontrado.</p>'}</div>`;
  }
  function mobileResults(){
    return appTitle('Resultados')+`<div class="app-balance"><span>Da conexão à ação</span><strong>1 projeto iniciado</strong><p>Duas redes aceitaram construir juntas o primeiro ciclo Rio–Miami.</p></div><div class="app-result-actions">${mobileRow('portfolio','Abrir o projeto','data-project="rio"')}${mobileRow('opportunities','Ver como começou','data-opportunity="corridor"')}</div><h2 class="app-section-heading">O que a rede já produziu</h2>${impact.map(x=>`<button class="app-result-row" data-project="${x.project}"><span>${iconSvg('impact')}</span><div><strong>${esc(x.label)}</strong><small>${esc(project(x.project).name)}</small></div><b>${esc(x.value)}</b></button>`).join('')}<p class="app-footnote">Resultados ilustrativos. Cada registro leva ao projeto e às suas evidências.</p>`;
  }
  function mobileAgenda(){
    return appTitle('Próximos encontros','O que foi combinado tem lugar na agenda.')+`<div class="app-agenda">${agenda.map(a=>`<button data-event="${a.id}"><time><strong>${a.day}</strong><small>DEZ</small></time><span><strong>${esc(a.name)}</strong><small>${esc(a.time)} · ${esc(a.place)}</small><small>${esc(person(a.owner)[0])}</small></span><b>›</b></button>`).join('')}</div>`;
  }
  function mobileExplore(){return appTitle('O que você quer acompanhar?')+`<div class="app-actions">${navItems.filter(([id])=>id!=='overview').map(([id,i,n])=>mobileRow(id,n,`data-page="${id}"`)).join('')}</div>`;}

  render=()=>{
    nav();
    document.body.dataset.view=page;
    const views={overview,inbox,portfolio,opportunities:opportunitiesPage,'opportunity-detail':opportunityDetail,network:networkPage,'entity-detail':entityDetail,'person-detail':entityDetail,impact:impactPage,agenda:agendaPage,'event-detail':eventDetail,decisions:decisionPage,reports,detail};
    const mobileViews={overview:mobileHome,portfolio:mobileProjects,inbox:mobilePauta,opportunities:mobileConnections,network:mobileNetwork,impact:mobileResults,agenda:mobileAgenda,explore:mobileExplore};
    document.getElementById('view').innerHTML=(mobileViewport.matches ? mobileViews[page]||views[page]||mobileHome : views[page]||overview)();
    const top=document.querySelector('.top');
    if(mobileViewport.matches){
      top.innerHTML=`<button class="app-menu" data-page="${page==='overview'?'explore':'overview'}">${page==='overview'?'ZIS':'‹ Menu'}</button><span class="app-demo">Demonstração · rede ilustrativa</span>`;
    }else{
      top.innerHTML='<strong>ZIS / Portfólio de iniciativas</strong><div class="who"><span>Demo · dados simulados</span><button id="themeToggle" class="theme-toggle" type="button">Tema escuro</button><span class="avatar">Z</span></div>';
      applyAppearance();
    }
    let footer=document.querySelector('.app-footer');
    if(!footer){footer=document.createElement('div');footer.className='app-footer';document.querySelector('.main').appendChild(footer)}
    footer.innerHTML='<span>ZIS · Coordenação da rede</span><span>Protótipo ilustrativo</span>';
    window.scrollTo(0,0);
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const d=b.dataset;
    if(d.opportunity){e.stopImmediatePropagation();state.selectedOpportunity=d.opportunity;state.menu=false;page='opportunity-detail';render();return}
    if(d.entity){e.stopImmediatePropagation();state.selectedEntity=d.entity;state.menu=false;page='entity-detail';render();return}
    if(d.person!==undefined){e.stopImmediatePropagation();state.selectedEntity=d.person;state.menu=false;page='person-detail';render();return}
    if(d.event){e.stopImmediatePropagation();state.selectedEvent=d.event;state.menu=false;page='event-detail';render();return}
    if(!d.action)return;
    e.stopImmediatePropagation();
    if(d.action==='menu')state.menu=!state.menu;
    else if(d.action==='toggle-task'){state.done.has(d.id)?state.done.delete(d.id):state.done.add(d.id)}
    else if(d.action==='task-filter')state.taskFilter=d.value;
    else if(d.action==='stage-filter')state.stageFilter=d.value;
    else if(d.action==='network-type'){state.networkType=d.value;state.networkQuery=''}
    else if(d.action==='network-focus'){state.networkType='Organizações';state.networkQuery=d.value===state.networkQuery?'':d.value;page='network'}
    else if(d.action==='impact-filter')state.impactFilter=d.value;
    else if(d.action==='agenda-filter')state.agendaFilter=d.value;
    else if(d.action==='advance-opportunity'){const o=opp(d.id);if(o&&o.stage<3)o.stage++}
    render();
  },true);
  document.addEventListener('click',e=>{if(e.target.closest('[data-page]'))state.menu=false},true);
  document.addEventListener('change',e=>{if(e.target.id==='networkSearch'){state.networkQuery=e.target.value;render()}});
  mobileViewport.addEventListener('change',render);
  render();
})();
