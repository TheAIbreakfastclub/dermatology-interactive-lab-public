const items=[
['QRU','Quelle question correspond le mieux à l’objectif principal ?',
['Quelle dose prévient la survenue de la maladie ?','Quel est l’effet de deux doses d’abrocitinib sur la réponse cutanée sous traitement local ?','Quelle est la précision diagnostique de l’IGA ?','Les traitements systémiques sont-ils équivalents à long terme ?'],'Quel événement cherche-t-on à modifier, chez qui et à quel moment ?'],
['QRM','Quels qualificatifs décrivent le schéma de cette étude ?',
['Essai multicentrique international','Étude de cohorte à exposition choisie','Essai comparatif randomisé','Essai croisé avec permutation des traitements'],'Qui décide du traitement reçu et selon quel mécanisme ?'],
['QRP','Pour quels patients la transposition est-elle particulièrement incertaine ?',
['Enfant de huit ans présentant une forme sévère','Adulte avec forme modérée insuffisamment contrôlée par les topiques','Adulte avec forme légère contrôlée par émollients','Adulte avec forme sévère justifiant un traitement systémique'],'Quels éléments de sélection limitent la population étudiée ?'],
['QRM','Quelles propositions méthodologiques sont défendables ?',
['Le ratio de répartition suffit à prouver la dissimulation de la séquence.','Le double placebo aide à maintenir l’insu malgré deux voies différentes.','La randomisation garantit des groupes identiques sur chaque facteur pronostique.','La dissimulation de l’allocation concerne la connaissance du prochain traitement avant inclusion.'],'À quel moment chaque biais pourrait-il apparaître ?'],
['QRU','Quelle comparaison estime l’apport de 200 mg d’abrocitinib par rapport au traitement local de fond seul ?',
['200 mg contre 100 mg','200 mg contre dupilumab','200 mg contre placebo, à traitement local commun','200 mg contre un groupe sans traitement local'],'Quels soins les bras comparés ont-ils en commun ?'],
['QRM','Quelles évaluations appartiennent aux critères principaux ?',
['Réponse IGA à 16 semaines','Réponse EASI-75 à 12 semaines','Réponse sur le prurit à 2 semaines','Réponse IGA à 12 semaines'],'Comment les auteurs hiérarchisent-ils critères et visites ?'],
['QRU','Exemple fictif à la visite prévue. Quel patient remplit la définition de réponse IGA ?',
['Score de 4 à 2','Score de 3 à 1','Score de 2 à 1','Score de 3 à 2'],'Quels éléments de la définition devez-vous appliquer simultanément ?'],
['QRU','Pour le taux de réponse IGA à 12 semaines du bras 200 mg, quel dénominateur est utilisé dans le tableau 2 ?',
['106','226','219','837'],'Quelles populations le diagramme de flux et la ligne de résultat décrivent-ils ?'],
['QRU','Pour EASI-75 à 12 semaines, calculez le taux affiché du bras 200 mg moins celui du placebo. Quelle est la différence brute en points de pourcentage ?',
['27,1','43,2','61,5','70,3'],'Quelle opération conserve l’unité demandée ?'],
['QRM','Comment interpréter le contraste IGA pondéré à 12 semaines, 200 mg contre placebo, et son IC à 95 % ?',
['La pondération tient compte de la sévérité initiale.','Les bornes rapportées excluent une différence nulle.','Cet intervalle contient 95 % des réponses individuelles.','Les bornes décrivent un rapport de risques.'],'Quelle grandeur l’intervalle encadre-t-il et quelle est sa valeur nulle ?'],
['QRM','Comment les données manquantes ont-elles été traitées pour les critères binaires principaux ?',
['Après retrait définitif, les visites ultérieures sont classées en non-réponse.','La dernière valeur observée est systématiquement reconduite.','Les absences intermittentes restent manquantes sous hypothèse MCAR.','Chaque valeur absente est imputée comme une réponse.'],'La règle dépend-elle de la cause et de la durée de l’absence ?'],
['QRP','Quelles comparaisons sont incluses dans le plan hiérarchique des critères secondaires clés ?',
['Prurit à 2 semaines, 200 mg contre dupilumab','IGA à 16 semaines, 100 mg contre dupilumab','EASI-75 à 16 semaines, 200 mg contre placebo','Prurit à 2 semaines, 200 mg contre 100 mg'],'Reconstituez chaque séquence avec critère, comparateur et visite.'],
['QRU','Que peut-on conclure pour le prurit à 2 semaines par rapport au dupilumab ?',
['Supériorité établie aux deux doses','Équivalence démontrée à 100 mg','Supériorité établie uniquement à 200 mg','Infériorité établie à 100 mg'],'Quelle hypothèse a effectivement franchi le seuil prévu ?'],
['QRM','Quelles interprétations de la tolérance sont justifiées ?',
['La fréquence observée des nausées est plus élevée à 200 mg qu’à 100 mg.','Ces fréquences démontrent à elles seules une causalité individuelle.','Le recul limite l’appréciation de risques tardifs.','La fréquence des nausées suffit à comparer la sécurité globale.'],'Quelles informations manquent pour apprécier les événements rares ou tardifs ?'],
['QRU','Quelle conclusion clinique respecte le mieux le périmètre de cet essai ?',
['Une supériorité globale sur le dupilumab est établie à toutes les visites.','Chez les adultes étudiés sous topiques, le bénéfice cutané observé à 12 semaines face au placebo ne suffit pas à classer durablement les traitements.','Les résultats démontrent une efficacité identique chez les enfants.','Une absence de différence significative démontre l’équivalence.'],'Quelle restriction de population, de durée ou de comparaison ajouteriez-vous ?']
];
const $=id=>document.getElementById(id);
const lex=[
'Skin barrier · the protective outer boundary. Barrière cutanée. Séparez les couches et situez le stratum corneum.',
'Boundary · a limit between regions. Masquez les contours et comparez deux coupes d’un même doigt. Ces images sont indépendantes de l’essai.',
'Cell type · catégorie cellulaire. Cherchez FLG. Quelle différence faites-vous entre association de référence et mesure individuelle ?',
'Signalling pathway · voie de signalisation. Situez membrane et noyau. Quelle limite voyez-vous au passage du modèle à une conclusion clinique ?'
];
function atlas(i){
 $('lex').textContent=lex[i];
 document.querySelector('iframe').src='support.html#'+i;
 if(!$('atlas').open)$('atlas').showModal();
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>atlas(+b.dataset.view));
$('openAtlas').onclick=()=>atlas(0);
$('close').onclick=()=>$('atlas').close();
$('file').onchange=e=>{
 const file=e.target.files[0];
 if(!file||file.type!=='application/pdf')return;
 $('local').href=URL.createObjectURL(file);
 $('local').hidden=false;
};
const key='lca-jade-v11';
let state=null;
try{state=JSON.parse(sessionStorage.getItem(key))}catch{}
function save(){
 try{sessionStorage.setItem(key,JSON.stringify(state));$('status').textContent='Session locale sauvegardée'}
 catch{$('status').textContent='Sauvegarde indisponible. Gardez cet onglet ouvert.'}
}
function start(timed){
 state={timed,end:timed?Date.now()+5400000:null,step:timed?0:-2,at:timed?0:-2,answers:[],notes:{},finished:false};
 $('reading').open=innerWidth>800;
 save();render();
}
$('guided').onclick=()=>start(false);
$('timed').onclick=()=>{if(confirm('Démarrer 90 minutes sans aide ? Le temps continue si vous rechargez la page. Les choix validés sont définitifs.'))start(true)};
$('erase').onclick=()=>{
 if(!confirm('Effacer les réponses et terminer cette session locale ?'))return;
 try{sessionStorage.removeItem(key)}catch{}
 state=null;location.reload();
};
const panel=$('task');
function add(tag,text,parent=panel,cls=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=text;parent.append(e);return e;
}
function action(label,fn,main=false,parent=panel){
 const b=add('button',label,parent,main?'go':'');b.onclick=fn;return b;
}
function field(name,obj,k,locked=false){
 const l=add('label',name);
 const e=add('textarea','',l);
 e.value=obj[k]||'';e.readOnly=locked;
 e.oninput=()=>{obj[k]=e.value;save()};
 return e;
}
function advance(){
 state.at=++state.step;
 if(state.step===15)state.finished=true;
 save();render();
}
function tick(){
 if(!state?.timed||state.finished){$('clock').textContent='';return}
 const left=Math.max(0,Math.ceil((state.end-Date.now())/1000));
 $('clock').textContent=Math.floor(left/60)+' min '+String(left%60).padStart(2,'0')+' s';
 if(!left){state.finished=true;state.expired=true;save();render()}
}
function finish(){
 add('div','Bilan · sans correction automatique',panel,'tag');
 add('h2',state.expired?'Temps écoulé':'Revenir sur son raisonnement');
 add('p',state.step+' / 15 réponses validées. Une sélection ne permet pas de juger la qualité du raisonnement.');
 if(!state.timed){
  add('p','Relisez votre PICO et vos preuves. Une aide utilisée ne vaut pas une réponse autonome.');
  const p=add('details','');add('summary','Mes notes et mon PICO',p);
  for(const [k,v] of Object.entries(state.notes))add('p',k+' · '+v,p);
 }
 items.forEach(([fmt,q,opts,hint],i)=>{
  const a=state.answers[i];
  const box=add('details','');
  add('summary',(i+1)+' · '+(i>=state.step?'Non validée':a.first?'Avec relance':'Sans relance')+' · '+q,box);
  if(!a)return;
  if(a.first)add('p','Premier essai : '+a.first.choices.map(j=>opts[j]).join(' / ')+' · '+a.first.proof,box);
  add('p','Choix : '+a.choices.map(j=>opts[j]).join(' / '),box);
  if(a.proof)add('p','Preuve : '+a.proof,box);
  if(a.revision)add('p','Révision : '+a.revision,box);
  add('p',hint,box);
 });
 field('Quelle preuve ferait évoluer votre conclusion ? Quelle incertitude demeure ?',state,'reflection');
 action('Exporter ma copie',()=>{
  const text=JSON.stringify({...state,questions:items.map(([type,question,options])=>({type,question,options}))},null,2);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download='Ma_LCA.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 },true);
}
function render(){
 if(!state)return;
 $('intro').hidden=true;$('grid').hidden=false;$('helpers').hidden=state.timed;
 panel.replaceChildren();
 if(innerWidth<=800)$('reading').open=false;
 window.scrollTo(0,0);
 if(state.finished){$('clock').textContent='';finish();return}
 if(state.at<0){
  const first=state.at===-2;
  add('div','Préparation · hors épreuve',panel,'tag');
  add('h2',first?'Du mot à l’image':'Votre PICO');
  if(first){
   add('p','Lisez le dossier en anglais. Ouvrez chaque vue, observez puis fermez le panneau pour retrouver votre brouillon.');
   for(const i of [0,1,3]){
    action(lex[i].split(' ·')[0]+' ↗',()=>atlas(i));
    field(['Où situez-vous la barrière cutanée ?','Que montre le tracé ajouté aux coupes ?','','Que peut expliquer le modèle de signalisation ?'][i],state.notes,lex[i].split(' ·')[0]);
   }
   field('Quelle question les auteurs cherchent-ils à résoudre ?',state.notes,'Question');
  }else{
   add('p','Précisez une comparaison par ligne et indiquez le passage justificatif. Vous pourrez consulter ces notes pendant la lecture.');
   for(const [k,l] of Object.entries({P:'Population et sélection',I:'Intervention, dose et soins associés',C:'Comparateur pour chaque hypothèse',O:'Critères, statut et échéances'}))field(k+' · '+l,state.notes,k);
  }
  action(first?'Structurer mon PICO':'Commencer les 15 questions',()=>{
   if([...panel.querySelectorAll('textarea')].some(e=>e.value.trim().length<5))return alert('Complétez chaque champ ou précisez votre difficulté.');
   advance();
  },true);return;
 }
 const i=state.at;
 const [format,q,options,hint]=items[i];
 const a=state.answers[i]??={choices:[],proof:''};
 const locked=i<state.step;
 add('div','Question '+(i+1)+' / 15 · '+format,panel,'tag');
 add('h2',q);
 add('p',locked?'Relecture seule':({QRU:'Une seule réponse.',QRM:'Une ou plusieurs réponses.',QRP:'Deux réponses attendues.'})[format]);
 options.forEach((s,j)=>{
  const label=add('label','',panel,'option');
  const box=add('input','',label);
  box.type=format==='QRU'?'radio':'checkbox';box.name='item';box.disabled=locked;box.checked=a.choices.includes(j);
  add('span',s,label);
  box.onchange=()=>{
   a.choices=[...panel.querySelectorAll('input')].flatMap((b,k)=>b.checked?[k]:[]);save();
  };
 });
 const valid=()=>a.choices.length>0&&(format!=='QRP'||a.choices.length===2);
 if(!state.timed){
  const notes=add('details','');add('summary','Mon PICO',notes);
  for(const k of ['P','I','C','O'])add('p',k+' · '+state.notes[k],notes);
  field('Justifiez votre choix avec un repère précis du dossier ou de l’article.',a,'proof',locked);
  if(!locked&&!a.first)action('Aidez-moi à raisonner',()=>{
   if(!valid()||a.proof.trim().length<12)return alert('Proposez un choix et citez un passage avant de demander une relance.');
   a.first={choices:[...a.choices],proof:a.proof};save();render();
  });
  if(a.first){
   add('p',hint).id='hint';
   field('Que maintenez-vous ou modifiez-vous, et pourquoi ?',a,'revision',locked);
  }
 }
 const row=add('div','',panel,'row');
 if(i>0)action('← Relire',()=>{state.at--;render()},false,row);
 if(locked)action('Reprendre Q'+(state.step+1),()=>{state.at=state.step;render()},true,row);
 else action(i===14?'Clôturer la copie':'Valider définitivement',()=>{
  if(!valid())return alert('Vérifiez le nombre de réponses sélectionnées.');
  if(!state.timed&&(a.proof.trim().length<12||(a.first&&(a.revision||'').trim().length<5)))return alert('Précisez votre preuve ou votre révision.');
  if(!confirm(i===14?'Clôturer définitivement la copie ?':'Confirmer ce choix ? Relecture seule ensuite.'))return;
  tick();if(!state.finished&&state.step===i)advance();
 },true,row);
}
render();tick();setInterval(tick,1000);
