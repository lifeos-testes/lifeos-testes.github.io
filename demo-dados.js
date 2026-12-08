(function(){var st=document.createElement('style');st.textContent='#gi-fab,.banner.info,.banner.demo{display:none!important}#demo-faixa{position:fixed;left:50%;bottom:10px;transform:translateX(-50%);z-index:9999;background:#1e293b;color:#e2e8f0;border:1px solid #475569;border-radius:20px;padding:6px 14px;font:600 12px system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.4);max-width:92vw;text-align:center}';document.head.appendChild(st);
function f(){if(document.getElementById('demo-faixa')||!document.body)return;var d=document.createElement('div');d.id='demo-faixa';d.textContent='🧪 Demonstração do Life OS · dados fictícios, salvos só neste navegador · sem login';document.body.appendChild(d);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f();})();
/* LIFEOS-TESTES: dados fictícios, carregados uma única vez por visitante (ficam só no navegador dele). */
(function(){
  function go(){
    var L=window.__LOS; if(!L||!L.get){return setTimeout(go,300);}
    try{ if(localStorage.getItem('lifeos-demo-v2')) return; }catch(e){}
    var g=L.get(); if((g.tasks||[]).length||(g.goals||[]).length||(g.courses||[]).length){ try{localStorage.setItem('lifeos-demo-v2','1')}catch(e){} return; }
    var now=L.now(), T=L.today();
    function d(n){var x=new Date(T+'T12:00:00');x.setDate(x.getDate()+n);return x.toISOString().slice(0,10);}
    function wd(s){return new Date(s+'T12:00:00').getDay();}
    function up(k,o,t){o.demo=true;o.createdAt=o.createdAt||now;o.updatedAt=now;L.upsert(k,o,t||o.name||o.title||k);}
    // tarefas
    [['Renovar documento do carro',1,'alta','09:00'],['Marcar dentista',2,'media',''],['Comprar presente de aniversário',3,'alta',''],['Organizar fotos do celular',5,'baixa',''],['Revisar orçamento do mês',7,'media','20:00'],['Planejar viagem de férias',20,'media',''],['Ligar para o contador',0,'alta','14:00'],['Ler 20 páginas do livro',0,'baixa','21:30']].forEach(function(a,i){
      up('tasks',{id:'demo-t'+i,title:a[0],date:d(a[1]),status:'a_fazer',priority:a[2],time:a[3]||undefined},a[0]);});
    up('tasks',{id:'demo-t9',title:'Pagar conta de luz',date:d(0),status:'feita',priority:'media'},'Pagar conta de luz');
    // hábitos
    var hb=[['Beber 2 L de água','💧'],['Ler 10 minutos','📖'],['Caminhar 30 minutos','🚶']];
    hb.forEach(function(a,i){var id='demo-h'+i;up('habits',{id:id,name:a[0],emoji:a[1],kind:'fazer',goalDays:12,cycleDays:14,order:i,active:true},a[0]);
      for(var k=0;k<10;k++){ if((k+i)%4!==3) up('habitChecks',{id:'demo-hc'+i+'-'+k,habitId:id,date:d(-k),done:true},a[0]); }});
    // treino
    var pl=[['Musculação A','musculacao',[1,4],60,'07:00'],['Corrida leve','corrida',[3,6],40,'06:30']];
    pl.forEach(function(a,i){up('trainingPlan',{id:'demo-p'+i,title:a[0],modality:a[1],durationMin:a[3],time:a[4],counts:true,weekdays:a[2],exercises:[]},a[0]);});
    for(var k=1;k<=14;k++){var dt=d(-k),w=wd(dt);pl.forEach(function(a,i){ if(a[2].indexOf(w)>=0 && (k+i)%5!==0){
      up('activities',{id:'demo-a'+i+'-'+k,modality:a[1],date:dt,startTime:a[4],durationMin:a[3],status:'realizado',source:'ficha',planItemId:'demo-p'+i,notes:a[0]},a[0]);
      up('workoutChecks',{id:'demo-w'+i+'-'+k,date:dt,planItemId:'demo-p'+i,status:'feito',activityId:'demo-a'+i+'-'+k},a[0]);}});}
    L.settings(function(z){return Object.assign({},z,{trainCycles:[{id:'demo-c1',name:'Ciclo 1',start:d(-14),end:d(13)}]});});
    // pesos
    [[-28,82.4],[-21,81.9],[-14,81.5],[-7,81.0],[-1,80.6]].forEach(function(a,i){up('weights',{id:'demo-kg'+i,date:d(a[0]),kg:a[1]},'Peso');});
    // objetivos e metas
    var gb={category:'saude',kind:'quantitativa',unit:'x',startValue:0,currentValue:0,targetValue:1,criteria:[],history:[],status:'ativa',priority:'media',year:Number(T.slice(0,4)),linkedCourseIds:[],linkedProjectIds:[]};
    function G(o){up('goals',Object.assign({},gb,o),o.name);}
    G({id:'demo-o1',name:'Ter mais saúde e energia',level:'objetivo',ord:1,priority:'alta'});
    G({id:'demo-g1',name:'Treinar 100 dias no ano',level:'anual',parentId:'demo-o1',ord:1,unit:'dias',targetValue:100,currentValue:24,dueDate:T.slice(0,4)+'-12-31'});
    G({id:'demo-g2',name:'Chegar a 78 kg',level:'trimestral',parentId:'demo-o1',ord:2,unit:'kg',startValue:82.4,currentValue:80.6,targetValue:78,dueDate:d(60)});
    G({id:'demo-g3',name:'Participar de 6 corridas',level:'anual',parentId:'demo-o1',ord:3,unit:'corridas',targetValue:6,currentValue:2,dueDate:T.slice(0,4)+'-12-31',status:'nao_concluida'});
    G({id:'demo-o2',name:'Crescer na carreira',category:'estudos',level:'objetivo',ord:2});
    G({id:'demo-g4',name:'Concluir 3 cursos',category:'estudos',level:'anual',parentId:'demo-o2',ord:1,unit:'cursos',targetValue:3,currentValue:1,dueDate:T.slice(0,4)+'-12-31'});
    G({id:'demo-g5',name:'Estudar 5 h por semana',category:'estudos',level:'semanal',parentId:'demo-o2',ord:2,unit:'h',targetValue:5,currentValue:3,dueDate:d(5)});
    // cursos
    var sch=[{weekday:1,minutes:60},{weekday:3,minutes:60},{weekday:5,minutes:60},{weekday:6,minutes:120}];
    var cb={institution:'Plataforma Demo',area:'ia',schedule:sch,optional:false,source:'manual'};
    function C(o){up('courses',Object.assign({},cb,o),o.name);}
    C({id:'demo-c1',name:'Introdução a Dados',totalHours:20,status:'em_andamento',startDate:d(-10),endDate:d(20),plOrder:1});
    C({id:'demo-c2',name:'Excel Avançado',area:'compras',totalHours:12,status:'planejado',startDate:d(21),endDate:d(40),plOrder:2});
    C({id:'demo-c3',name:'Inglês para Negócios',area:'comunicacao',totalHours:30,status:'a_validar',institution:'Instituto Demo'});
    C({id:'demo-c4',name:'Gestão de Tempo',totalHours:6,status:'concluido',startDate:d(-40),endDate:d(-30),completedAt:d(-30)});
    [[-9,60],[-7,60],[-5,120],[-2,60],[-1,45]].forEach(function(a,i){up('studySessions',{id:'demo-s'+i,courseId:'demo-c1',date:d(a[0]),durationSec:a[1]*60,source:'manual'},'Introdução a Dados');});
    // compromissos
    [['Consulta de rotina',3,'10:00'],['Reunião com a escola',6,'18:30'],['Jantar em família',9,'20:00']].forEach(function(a,i){up('events',{id:'demo-e'+i,title:a[0],category:'consulta',date:d(a[1]),startTime:a[2],recurrence:{freq:'nenhuma'},occurrences:{}},a[0]);});
    // checklist fixo
    [['Revisar agenda do dia','08:00',[1,2,3,4,5]],['Planejar o dia seguinte','21:30',[0,1,2,3,4,5,6]],['Tomar vitaminas','07:30',[0,1,2,3,4,5,6]]].forEach(function(a,i){
      up('taskRoutines',{id:'demo-r'+i,createdAt:d(-20)+'T00:00:00.000Z',title:a[0],time:a[1],days:a[2],active:true},a[0]);});
    // exames
    function mk(id,n,v,u,lo,hi){return {id:id,name:n,rawValue:String(v),value:v,unit:u,refLow:lo,refHigh:hi,refText:lo+' a '+hi};}
    up('exams',{id:'demo-x1',name:'Check-up anual (exemplo)',date:d(-45),lab:'Laboratório Exemplo',category:'glicose',validation:'validado',source:'manual',markers:[mk('demo-m1','Glicose em jejum',92,'mg/dL',70,99),mk('demo-m2','Hemoglobina glicada',5.3,'%',4,5.6)]},'Check-up');
    up('exams',{id:'demo-x2',name:'Perfil lipídico (exemplo)',date:d(-45),lab:'Laboratório Exemplo',category:'lipidios',validation:'validado',source:'manual',markers:[mk('demo-m3','Colesterol total',205,'mg/dL',0,190),mk('demo-m4','Triglicerídeos',110,'mg/dL',0,150)]},'Perfil lipídico');
    // corridas
    [['Corrida da Cidade 5K',-30,'Belo Horizonte',5,60,'pago','concluida',1620],['Meia Maratona Exemplo',35,'São Paulo',21,180,'inscrito','agendada'],['Corrida de Fim de Ano 10K',22,'Curitiba',10,95,'a_inscrever','agendada']].forEach(function(a,i){
      up('races',{id:'demo-rc'+i,name:a[0],date:d(a[1]),city:a[2],distanceKm:a[3],fee:a[4],registration:a[5],result:a[6],timeSec:a[7]},a[0]);});
    // refeições
    [['Café da manhã','07:30','Ovos mexidos + fruta\nPão integral com queijo'],['Almoço','12:30','Arroz, feijão, frango e salada\nPeixe com legumes'],['Lanche','16:00','Iogurte com aveia\nPunhado de castanhas'],['Jantar','20:00','Sopa de legumes\nOmelete com salada']].forEach(function(a,i){
      up('meals',{id:'demo-ml'+i,name:a[0],time:a[1],options:a[2].split('\n'),order:i},a[0]);});
    // livros
    [['Hábitos Atômicos (exemplo)','James Clear','2026','concluido',320],['A Arte da Guerra (exemplo)','Sun Tzu','2026','lendo',160],['Mindset (exemplo)','Carol Dweck','2026','fila',300],['Livro para 2028 (exemplo)','Autor Exemplo','fila','fila',250]].forEach(function(a,i){
      var o={id:'demo-b'+i,title:a[0],author:a[1],plan:a[2],status:a[3],order:i+1,tags:[],pages:a[4],learnings:[]};
      if(a[3]==='lendo'){o.startDate=d(-12);o.currentPage=70;} if(a[3]==='concluido'){o.startDate=d(-60);o.endDate=d(-35);o.currentPage=a[4];}
      up('books',o,a[0]);});
    // projetos
    up('projects',{id:'demo-pj1',name:'Organizar finanças pessoais',objective:'Ter controle total do orçamento',description:'Planilha mensal + metas de economia',category:'pessoal',dueDate:d(45),status:'em_andamento',priority:'alta',links:[],stages:[{id:'demo-st1',name:'Etapa 1',tasks:[]}],source:'manual'},'Projeto');
    up('projects',{id:'demo-pj2',name:'Montar portfólio profissional',objective:'Mostrar meus trabalhos',category:'profissional',dueDate:d(90),status:'planejado',priority:'media',links:[],stages:[{id:'demo-st2',name:'Etapa 1',tasks:[]}],source:'manual'},'Projeto');
    // carro
    up('vehicles',{id:'demo-v1',name:'Carro de Exemplo 1.0',plate:'ABC-1D23',year:2020,currentKm:48200,kmUpdatedAt:d(-3)},'Carro');
    up('carRecords',{id:'demo-cr1',vehicleId:'demo-v1',status:'feito',service:'Troca de óleo e filtros',category:'oleo',date:d(-80),km:43000,cost:380},'Óleo');
    up('carRecords',{id:'demo-cr2',vehicleId:'demo-v1',status:'pendente',service:'Troca de óleo e filtros',category:'oleo',dueDate:d(40),dueKm:53000},'Próxima troca');
    up('carRecords',{id:'demo-cr3',vehicleId:'demo-v1',status:'pendente',service:'IPVA',category:'documentacao',dueDate:d(25)},'IPVA');
    // datas importantes
    [['Aniversário da mãe (exemplo)','aniversario',d(12)],['Aniversário de namoro (exemplo)','namoro',d(50)],['Aniversário do melhor amigo (exemplo)','aniversario',d(5)]].forEach(function(a,i){
      up('importantDates',{id:'demo-dt'+i,title:a[0],type:a[1],date:a[2],remindDays:[0,1,7]},a[0]);});
    // passeios
    [['Café Colonial Exemplo','Café colonial','feito','Cafeteria',9,'Cidade Exemplo'],['Parque da Serra (exemplo)','Passeios ao ar livre','quero_ir','Parque','','Serra Exemplo'],['Hotel Fazenda Boa Vista (exemplo)','Hotel fazenda','quero_ir','Hotel','',''],['Viagem para o litoral (exemplo)','Viagens','quero_ir','Viagem','','Litoral']].forEach(function(a,i){
      var o={id:'demo-o'+i,name:a[0],category:a[1],status:a[2],kind:a[3],location:a[5]}; if(a[4]!==''){o.rating=a[4];o.highlight='Atendimento excelente';o.date=d(-20);} up('outings',o,a[0]);});
    // compras e desejos
    [['Tênis de corrida (exemplo)','Esporte',399.9,'alta',5],['Fone de ouvido (exemplo)','Eletrônicos',250,'media',3],['Livro de culinária (exemplo)','Livros',69.9,'baixa',2],['Cadeira ergonômica (exemplo)','Casa',890,'media',4]].forEach(function(a,i){
      up('wishlist',{id:'demo-w'+i,name:a[0],category:a[1],price:a[2],priority:a[3],importance:a[4],status:'desejo'},a[0]);});
    // vídeos
    [['https://www.youtube.com/watch?v=dQw4w9WgXcQ','Vídeo de exemplo 1','Para ver à noite',12,1],['https://www.youtube.com/watch?v=aqz-KE-bpKQ','Vídeo de exemplo 2','Para ver à noite',10,2],['https://www.youtube.com/watch?v=jNQXAC9IVRw','Vídeo de exemplo 3','Estudos',1,3]].forEach(function(a,i){
      up('videos',{id:'demo-vd'+i,url:a[0],kind:'video',category:a[2],title:a[1],minutes:a[3],lang:'pt',queue:a[4]},a[1]);});
    // futebol
    [['Brasileirão',-14,'Cruzeiro','Time Exemplo A',2,1],['Brasileirão',-7,'Time Exemplo B','Cruzeiro',0,0],['Brasileirão',5,'Cruzeiro','Time Exemplo C'],['Copa do Brasil',12,'Time Exemplo D','Cruzeiro']].forEach(function(a,i){
      var o={id:'demo-mt'+i,date:d(a[1]),time:'16:00',competition:a[0],home:a[2],away:a[3],venue:'Estádio Exemplo'}; if(a[4]!==undefined){o.scoreHome=a[4];o.scoreAway=a[5];} up('matches',o,a[2]+' x '+a[3]);});    try{localStorage.setItem('lifeos-demo-v2','1')}catch(e){}
    setTimeout(function(){location.reload();},300);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){setTimeout(go,800)}); else setTimeout(go,800);
})();
/* Jornadas de exemplo (curso macro com aulas dentro) */
(function(){
  function go(){
    var L=window.__LOS; if(!L||!L.get){return setTimeout(go,400);}
    try{ if(localStorage.getItem('lifeos-demo-j')) return; if(!localStorage.getItem('lifeos-demo-v2')) return setTimeout(go,600); }catch(e){return;}
    if((L.get().courses||[]).some(function(c){return c.id==='demo-j1';})){try{localStorage.setItem('lifeos-demo-j','1')}catch(e){} return;}
    var T=L.today();
    function d(n){var x=new Date(T+'T12:00:00');x.setDate(x.getDate()+n);return x.toISOString().slice(0,10);}
    function mk(id,name,inst,po,pairs,nd){var ls=[],tm=0,g;pairs.forEach(function(p,i){if(typeof p==='string'){g=p;return;}var dn=i<=nd;ls.push({id:id+'-l'+i,title:p[0],min:p[1],done:dn,doneDate:dn?d(-(nd-i)-1):undefined,group:g});tm+=p[1];});
      var done=ls.filter(function(z){return z.done}).length;
      L.upsert('courses',{id:id,name:name,institution:inst,area:'ia',schedule:[],optional:false,source:'manual',status:done?'em_andamento':'planejado',startDate:done?d(-12):undefined,plOrder:po,lessons:ls,totalHours:Math.round(tm/60*100)/100,notes:''},name);}
    mk('demo-j1','Fluência em IA (curso macro com certificado)','Plataforma Demo',3,['Módulo 1 — Fundamentos',['Aula 01 · O que é IA',40],['Aula 02 · Como a IA aprende',45],['Aula 03 · Boas perguntas (prompts)',50],['Aula 04 · Limites e erros da IA',35],['Aula 05 · IA no trabalho',45],'Módulo 2 — Prática',['Aula 06 · Escrever com IA',50],['Aula 07 · Analisar dados',55],['Aula 08 · Planilhas e relatórios',60],['Aula 09 · Pesquisa e resumo',40],['Aula 10 · Automatizar tarefas',55],'Módulo 3 — Responsabilidade',['Aula 11 · Ética e vieses',45],['Aula 12 · Privacidade e segurança',40],['Aula 13 · Decidir com IA',45],['Aula 14 · Projeto final',90],['Aula 15 · Prova e certificado',60]],5);
    mk('demo-j2','Certificação de Líder em Transformação com IA (modelo)','Microsoft Learn',4,['Roteiro 1 — Valor comercial da IA generativa',['Fundamentos da IA generativa para líderes',34],['Soluções eficazes de IA generativa',28],'Roteiro 2 — Aumentar o valor comercial',['Soluções de copiloto',38],['Ferramentas de fundição de IA',30],'Roteiro 3 — Transformar sua empresa com IA',['Ferramentas e recursos de IA',42],['Criar valor de negócios com IA',31],['Princípios de IA responsável',58],['Escalar a IA na organização',23]],1);
    try{localStorage.setItem('lifeos-demo-j','1')}catch(e){}
  }
  go();
})();
