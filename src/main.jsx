import React, {useMemo, useRef, useState} from 'react';
import { createRoot } from 'react-dom/client';
import { ChevronLeft, ChevronRight, HelpCircle, X } from 'lucide-react';
import './styles.css';

const A='/assets/';
const partData = [
  {
    id:'standard', name:'Standard Bar (G)', qty:12, img:'standard_bar.png',
    description:'Main structural tube used for the vertical and horizontal frame elements of the System180 structure.',
    details:[['Material','Stainless steel'],['Tube','20 × 1 mm'],['Code','G'],['Assembly note','Embossed nodules face outwards']],
    note:'Use the correct standard bar for each position. Horizontal bars from module width 810 may include a support pin.'
  },
  {
    id:'diagonal', name:'Diagonal Bar (D)', qty:4, img:'diagonal_bar.png',
    description:'Stiffening tube with angled flat-pressed ends. Used where no side panels are included in the module.',
    details:[['Material','Stainless steel'],['Tube','20 × 1 mm'],['Code','D'],['Position','Next to the connecting bar']],
    note:'Not required where side panels are used. Embossed nodules face outwards.'
  },
  {
    id:'connecting', name:'Connecting Bar (M)', qty:8, img:'connecting_bar.png',
    description:'Counterpiece for the system bolts, used to secure each system node from front to back.',
    details:[['Material','Stainless steel'],['Tube','20 × 1 mm'],['Thread','M8 inserts'],['Code','M']],
    note:'Both ends should look like a vertical “+” when viewed end-on. Use the correct connecting bar for the depth.'
  },
  {
    id:'bolt', name:'System Bolt', qty:32, img:'system_bolt.png',
    description:'Button-headed cylindrical bolt used to lock all elements of a system node into the connecting bar.',
    details:[['Type','Button-head bolt'],['Size','M8 × 50 mm'],['Drive','5 mm hex socket'],['Used for','Securing system nodes']],
    note:'During assembly, tighten only enough for the nodules to grip. Final tightening comes later.'
  },
  {
    id:'washer', name:'System Washer', qty:32, img:'system_washer.png',
    description:'Termination and spacing component used in system nodes to keep the bars aligned and evenly spaced.',
    details:[['Material','Steel'],['Size','30 × 30 × 2 mm'],['Center hole','Ø 8.5 mm'],['Features','4 embossed nodules']],
    note:'Place at the outermost position of the node. Nodules face outwards.'
  },
  {
    id:'feet', name:'Foot Bases / Casters', qty:4, img:'foot_bases_casters.png',
    description:'Support components mounted on the outermost node. Adjustable feet help level the structure on uneven floors.',
    details:[['Position','Outermost node'],['Function','Support and leveling'],['Options','Feet or casters'],['Used for','Stability']],
    note:'Before assembly, twist height adjustment devices completely into the foot base.'
  }
];

const tools = {
  id:'tools', name:'Tools Required', img:'tools_required.png',
  description:'To assemble the skeletal structure you need a 5 mm hex key or cordless screwdriver with the appropriate bit, torque approx. 7 Nm, and a spirit level.',
  details:[['Tool','5 mm hex / Allen key'],['Alternative','Cordless screwdriver'],['Torque','Approx. 7 Nm'],['Tool','Spirit level']]
}

const rules = [
  {title:'Embossed nodules', text:'Make sure the embossed nodules for all parts fit into one another smoothly and face outwards.', img:'measurements_diagrams.png'},
  {title:'Assembly method', text:'Diagonals run downwards from the front and upwards from the back.', img:'assembly_method_full.png'},
  {title:'Equal distance', text:'Keep equal distance between front and rear bars: dark blue to dark blue, pale blue to pale blue, dark green to dark green, pale green to pale green.', img:'offset_full.png'},
];

const microSteps = [
  {key:'foot', title:'Foot Base', instruction:'Start with the foot base at the outermost node.', need:['feet'], asset:'m_foot.png', target:'left'},
  {key:'vertical', title:'Standard vertical bar B', instruction:'Add the standard vertical bar in the position shown by the manual.', need:['standard'], asset:'m_std_vertical.png', target:'left'},
  {key:'washer', title:'System Washer', instruction:'Use washers to fill gaps where parts are not required.', need:['washer'], asset:'m_system_washer.png', target:'left'},
  {key:'horizontal', title:'Standard horizontal bars A/B', instruction:'Add the horizontal standard bars in the correct color sequence.', need:['standard'], asset:'m_horizontal.png', target:'mid'},
  {key:'diagonal', title:'Diagonal Bar', instruction:'Install the diagonal bar in the shown node position.', need:['diagonal'], asset:'m_diagonal.png', target:'right'},
  {key:'connecting', title:'Connecting Bar', instruction:'Insert the connecting bar perpendicular to the front of the module.', need:['connecting'], asset:'m_connecting.png', target:'mid'},
  {key:'bolt', title:'System Bolt', instruction:'Push the bolt through the node and tighten only enough for the nodules to grip.', need:['bolt'], asset:'m_bolt.png', target:'right'}
];

function App(){
  const [screen,setScreen]=useState('welcome');
  const [detail,setDetail]=useState(null);
  const [confirmed,setConfirmed]=useState({});
  const [ruleIndex,setRuleIndex]=useState(0);
  const [stepIndex,setStepIndex]=useState(0);
  const [motion,setMotion]=useState(null);

  const goNext=()=>{
    if(screen==='welcome') setScreen('inventory');
    else if(screen==='inventory') setScreen('rules');
    else if(screen==='rules') ruleIndex < rules.length-1 ? setRuleIndex(ruleIndex+1) : setScreen('assembly');
    else if(screen==='assembly') stepIndex < microSteps.length-1 ? setStepIndex(stepIndex+1) : null;
  }
  const goBack=()=>{
    if(screen==='inventory') setScreen('welcome');
    else if(screen==='rules') ruleIndex>0? setRuleIndex(ruleIndex-1) : setScreen('inventory');
    else if(screen==='assembly') stepIndex>0? setStepIndex(stepIndex-1) : setScreen('rules');
  }
  return <div className="app-shell">
    <div className="phone">
      {screen==='welcome' && <Welcome onStart={goNext}/>} 
      {screen==='inventory' && <Inventory onBack={goBack} onNext={goNext} onDetail={setDetail} confirmed={confirmed} setConfirmed={setConfirmed}/>} 
      {screen==='rules' && <Rules index={ruleIndex} onBack={goBack} onNext={goNext}/>} 
      {screen==='assembly' && <Assembly index={stepIndex} onBack={goBack} onNext={goNext} onDetail={setDetail} motion={motion} setMotion={setMotion}/>} 
      {detail && <Detail item={detail} onClose={()=>setDetail(null)}/>} 
    </div>
  </div>
}

function Header({title, step, onBack}){
  return <header className="topbar">
    <button className="iconbtn" onClick={onBack}><ChevronLeft size={26}/></button>
    <div className="top-title">{title}</div>
    <div className="step-label">{step}</div>
  </header>
}

function Welcome({onStart}){
  return <main className="welcome">
    <div className="brand"><span>Assemble</span><b>IQ</b></div>
    <div className="subtitle">Interactive Assembly Guide</div>
    <section className="hero-card">
      <h1>System180</h1>
      <p>Skeletal structure guide based on the original assembly manual.</p>
      <div className="stats"><div><b>Manual</b><span>source</span></div><div><b>Guided</b><span>steps</span></div></div>
    </section>
    <button className="primary" onClick={onStart}>Start Building</button>
  </main>
}

function useLongPress(onLong, onTap){
  const timer=useRef(null); const long=useRef(false);
  return {
    onPointerDown:(e)=>{ long.current=false; timer.current=setTimeout(()=>{long.current=true; onLong(e)},520);},
    onPointerUp:(e)=>{ clearTimeout(timer.current); if(!long.current) onTap(e);},
    onPointerLeave:()=>clearTimeout(timer.current),
    onContextMenu:(e)=>e.preventDefault()
  }
}

function Inventory({onBack,onNext,onDetail,confirmed,setConfirmed}){
  return <main className="screen inventory">
    <Header title="Inventory" onBack={onBack}/>
    <section className="intro"><h1>Inventory</h1><p>Check parts before assembly.</p></section>
    <div className="parts-list">
      {partData.map(p=><PartRow key={p.id} item={p} checked={confirmed[p.id]} onTap={()=>setConfirmed({...confirmed,[p.id]:!confirmed[p.id]})} onLong={()=>onDetail(p)}/>) }
      <button className="tool-row" onClick={()=>onDetail(tools)}>
        <img src={A+tools.img} /><span>{tools.name}</span><ChevronRight size={24}/>
      </button>
    </div>
    <Footer onBack={onBack} onNext={onNext} next="Continue"/>
  </main>
}
function PartRow({item,checked,onTap,onLong}){
  const handlers=useLongPress(onLong,onTap);
  return <button className={`part-row ${checked?'checked':''}`} {...handlers}>
    <img src={A+item.img}/><span className="part-name">{item.name}</span><span className="qty">×{item.qty}</span>{checked && <span className="corner-check">✓</span>}
  </button>
}

function Detail({item,onClose}){
  return <div className="overlay" onClick={onClose}>
    <section className="detail" onClick={e=>e.stopPropagation()}>
      <button className="close" onClick={onClose}><X size={22}/></button>
      <img className="detail-img" src={A+item.img}/>
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <div className="detail-table">{item.details?.map(([a,b])=><div key={a+b}><span>{a}</span><b>{b}</b></div>)}</div>
      {item.note && <div className="note"><b>Assembly note</b><p>{item.note}</p></div>}
      <small>Tap outside to close</small>
    </section>
  </div>
}

function Rules({index,onBack,onNext}){
  const r=rules[index];
  return <main className="screen rules">
    <Header title="Assembly Rules" step={`${index+1}/${rules.length}`} onBack={onBack}/>
    <section className="intro"><h1>{r.title}</h1><p>{r.text}</p></section>
    <section className="manual-card"><img src={A+r.img}/></section>
    <div className="dots">{rules.map((_,i)=><span key={i} className={i===index?'on':''}/>)}</div>
    <Footer onBack={onBack} onNext={onNext} next={index===rules.length-1?'Start assembly':'Next'}/>
  </main>
}

function Assembly({index,onBack,onNext,onDetail,motion,setMotion}){
  const st=microSteps[index];
  const need = useMemo(()=> st.need.map(id=>partData.find(p=>p.id===id)).filter(Boolean),[index]);
  const trigger=(p)=>{ setMotion(null); setTimeout(()=>setMotion({asset:st.asset,key:Date.now(),target:st.target}),30); };
  return <main className="screen assembly">
    <Header title="Bottom Corner Node" step={`${index+1}/${microSteps.length}`} onBack={onBack}/>
    <section className="intro"><h1>{st.title}</h1><p>{st.instruction}</p></section>
    <section className="diagram-stage">
      <img className="base-diagram" src={A+'bottom_corner_diagram.png'}/>
      {motion && <img key={motion.key} className={`moving-piece target-${motion.target}`} src={A+motion.asset}/>}      
    </section>
    <section className="need-panel">
      <h3>What you need</h3>
      {need.map(p=><NeedRow key={p.id} item={p} onTap={()=>trigger(p)} onLong={()=>onDetail(p)}/>) }
    </section>
    <Footer onBack={onBack} onNext={onNext} next={index===microSteps.length-1?'Step complete':'Next'}/>
  </main>
}
function NeedRow({item,onTap,onLong}){
  const handlers=useLongPress(onLong,onTap);
  return <button className="need-row" {...handlers}><img src={A+item.img}/><span>{item.name}</span><b>×1</b></button>
}

function Footer({onBack,onNext,next}){
  return <footer className="footer"><button className="secondary" onClick={onBack}>Back</button><button className="primary" onClick={onNext}>{next}</button></footer>
}

createRoot(document.getElementById('root')).render(<App/>);
