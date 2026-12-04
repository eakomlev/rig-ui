import { useEffect, useMemo, useReducer, useState } from 'react';
import { Button, DataTable, Dialog, Gauge, Metric, Panel, Segmented, Select, Slider, Status, Toggle, Trend, useRigTheme } from '../src';
import type { Mode, Tone } from '../src';
import { languages, readLanguage, translate, type Language, type Message } from './localization';
import './dashboard.css';
import { InspectionForm, type Inspection } from './InspectionForm';
import { Equipment } from './Equipment';
import { Alert, LinearMeter, Tabs } from '../src';

const pressureLimit = 6.4;

const historySize = 121;
const initialHistory = Array.from({length:historySize}, (_,i) => 5.94 + .49*(1-Math.exp(-i/19)) + .07*Math.sin(i/6) + .023*Math.sin(i*1.7));
const channelNames = ['Discharge pressure','Flow transmitter','Motor speed','Run feedback'] as const;
type Entry = { id: number; time: number; tone: Tone; source: Message; message: Message; detail?: number | Message; inspection?: Inspection };
type Station = { samples: number[]; running: boolean; setpoint: number; tick: number; time: number; entries: Entry[]; control: 'Auto' | 'Manual' };
type Action = { type:'tick'|'run'|'stop' } | { type:'setpoint'; value:number } | {type:'mode'; value:Station['control']} | {type:'inspect'; report:Inspection};
function initialStation(): Station {
  const time = Date.now();
  return { samples:initialHistory, running:true, setpoint:6.4, tick:120, time, control:'Auto', entries:[
    ...(initialHistory.at(-1)! > pressureLimit ? [{id:3,time,tone:'warn' as const,source:'Controller' as const,message:'High discharge pressure' as const,detail:initialHistory.at(-1)}] : []),
    {id:2,time:time-19000,tone:'ok',source:'Drive',message:'Motor reached operating speed'},
    {id:1,time:time-48000,tone:'info',source:'Controller',message:'Automatic pressure control engaged'},
    {id:0,time:time-120000,tone:'info',source:'Station',message:'Simulation started'}
  ] };
}
function advance(state:Station, action:Action):Station {
  const log = (tone:Tone,source:Message,message:Message,detail?:Entry['detail'],inspection?:Inspection): Entry[] => [{id:state.entries[0].id+1,time:Date.now(),tone,source,message,detail,inspection},...state.entries].slice(0,40);
  if(action.type === 'inspect') return {...state,entries:log(action.report.result==='Warning'?'warn':'ok','Operator','Station inspection',action.report.pressure,action.report)};
  if(action.type === 'mode') return {...state, control:action.value, entries:log('info','Controller','Control mode changed to',action.value)};
  if(action.type === 'setpoint') return {...state, setpoint:action.value, entries:log('info','Controller','Setpoint applied',action.value)};
  if(action.type === 'stop' || action.type === 'run') {
    const running = action.type === 'run';
    return {...state,running,entries:log(running?'ok':'warn','Operator',running?'Pump started':'Pump stopped')};
  }
  const i = state.tick+1;
  const previous = state.samples.at(-1)!;
  const target = state.running ? (state.control === 'Auto' ? state.setpoint : 5.9) + .1*Math.sin(i/5)+.07*Math.sin(i*1.2) : 0;
  const value = previous + .35*(target-previous);
  const high = value > pressureLimit;
  const entries = high === (previous > pressureLimit) ? state.entries :
    log(high?'warn':'ok','Controller',high?'High discharge pressure':'Pressure back within limit',value);
  return {...state,entries,tick:i,time:Date.now(),samples:[...state.samples.slice(1),value]};
}
const tones = {ok:'Normal',warn:'Warning',info:'Info',idle:'Idle'} as const;
function Spark({data}:{data:number[]}) {
  const min = Math.min(...data), range = Math.max(.12,Math.max(...data)-min);
  return <svg className="station-spark" viewBox="0 0 84 19" aria-hidden="true"><polyline points={data.map((v,i)=>i*83/(data.length-1)+','+(17-(v-min)*15/range)).join(' ')} fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>;
}
export function Dashboard({setTheme}:{setTheme:(mode:Mode)=>void}) {
  const [language,setLanguage] = useState<Language>(readLanguage);
  const t = (message:Message) => translate(language,message);
  const optionLabel = (key:string) => t(key as Message);
  const { number, formatTime } = useMemo(() => {
    const numbers = [0,1,2].map(digits => new Intl.NumberFormat(language, { minimumFractionDigits:digits, maximumFractionDigits:digits }));
    const clock = new Intl.DateTimeFormat(language, {hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'});
    return { number:(value:number,digits=0) => numbers[digits].format(value), formatTime:clock.format };
  },[language]);
  function changeLanguage(value:string) {
    if(value !== 'en' && value !== 'ru' && value !== 'de') return;
    setLanguage(value);
    try { localStorage.setItem('rig-ui.dashboard.language',value); } catch { /* The in-memory choice still applies. */ }
  }
  const theme = useRigTheme();
  const [state,dispatch] = useReducer(advance,undefined,initialStation);
  const [live,setLive] = useState(true);
  const [confirm,setConfirm] = useState(false);
  const [windowSize,setWindowSize] = useState('2 min');
  const [draft,setDraft] = useState(6.4);
  const [severity,setSeverity] = useState('All levels');
  const [diagnosticTab,setDiagnosticTab] = useState('log');
  useEffect(()=>{
    if(!live) return;
    const timer = window.setInterval(()=>dispatch({type:'tick'}),1000);
    return ()=>window.clearInterval(timer);
  },[live]);
  const p = state.samples.at(-1)!;
  const flow = state.running ? p*2.92 : 0;
  const speed = state.running ? Math.round(1478+4*Math.sin(state.tick/6)) : 0;
  const load = state.running ? Math.round(65+4*Math.sin(state.tick/10)) : 0;
  const metrics = [
    {label:t('Discharge pressure'), value:number(p,2),unit:t('bar'),tag:'PT-101',data:state.samples.slice(-36)},
    {label:t('Volume flow'),value:number(flow,1),unit:t('L/min'),tag:'FT-102',data:state.samples.slice(-36).map(v=>state.running?v*2.92:0)},
    {label:t('Motor speed'),value:number(speed),unit:t('rpm'),tag:'ST-103',data:Array.from({length:36},(_,i)=>state.running?1478+4*Math.sin((state.tick-35+i)/6):0)}
  ];
  const entries = state.entries.filter(e=>severity==='All levels'||tones[e.tone]===severity);
  const alarmActive = p > pressureLimit;
  function openLog() {
    setSeverity('All levels');
    setDiagnosticTab('log');
    document.getElementById('events')?.scrollIntoView({block:'nearest'});
  }
  const logContent = <>
    <div className="station-log-filter"><Select label={t('Severity')} value={severity} optionLabel={optionLabel}
      options={['All levels','Normal','Info','Warning']} onChange={setSeverity}/></div>
    <DataTable label={t('Station events')} columns={['Time','Level','Source','Message'].map(optionLabel)} rows={entries.map(e=>({id:String(e.id),cells:[<code>{formatTime(e.time)}</code>,<Status tone={e.tone}>{t(tones[e.tone])}</Status>,e.inspection?.operator ?? t(e.source),[t(e.message),typeof e.detail === 'number' ? number(e.detail,2)+' '+t('bar') : e.detail && t(e.detail),e.inspection?.followUp && t('Follow-up required'),e.inspection?.note].filter(Boolean).join(' · ')]}))}/>{!entries.length&&<p className="station-empty">{t('No events at this level.')}</p>}
  </>;
  return <div className="station" lang={language}>
    <header className="station-bar"><div className="station-brand"><span className="station-mark" aria-hidden="true">▥</span> RIG <span>/</span> UI</div><span className="station-product">{t('Operator console')}</span><div className="station-bar-end"><Status tone={live?'ok':'idle'}>{t(live?'Live simulator':'Feed paused')}</Status><Select label={t('Language')} options={Object.keys(languages)} value={language} optionLabel={key=>languages[key as Language]} onChange={changeLanguage}/><Button onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?'☼ '+t('Light'):'◐ '+t('Dark')}</Button></div></header>
    <div className="station-shell"><aside className="station-nav"><small>{t('Workspace')}</small><nav aria-label={t('Station sections')}>{[['◫','Overview','overview'],['∿','Telemetry','telemetry'],['☷','Controller','controller'],['≡','Event log','events']].map(([icon,label,id])=><a key={id} href={'#'+id}><i aria-hidden="true">{icon}</i>{optionLabel(label)}</a>)}</nav><div className="station-node"><Status>{t('Connected')}</Status><span>PLC–04 · {t('Local')}</span></div></aside>
    <main id="overview"><div className="station-path">{t('Stations')} <span>/</span> <b>PUMP–04</b></div>
    <div className="station-heading"><div><h1>{t('Pump station 04')}</h1><p>{t('Hydraulic circuit')} <span> / </span> {t('Discharge monitoring')}</p></div><div className="station-actions"><Status tone={state.running?'ok':'idle'}>{t(state.running?'Running':'Stopped')}</Status><Button onClick={()=>state.running?setConfirm(true):dispatch({type:'run'})}>{state.running?'■  '+t('Stop pump'):'▷  '+t('Start pump')}</Button></div></div>
    <section className="station-metrics" aria-label={t('Telemetry readings')}>{metrics.map(m=><Metric key={m.tag} {...m} detail={<code>{m.tag}</code>} graphic={<Spark data={m.data}/>}/>)}</section>
    <div className="station-grid"><div id="telemetry"><Panel title={t('Pressure trend')} action={<Segmented label={t('History window')} optionLabel={optionLabel} options={['30 sec','1 min','2 min']} value={windowSize} onChange={setWindowSize}/>}>
    {alarmActive && <Alert severity="warning" title={t('High discharge pressure')}
      action={<Button onClick={openLog}>{t('Open event log')}</Button>}>
      {t('Pressure limit')} · {number(pressureLimit,2)} {t('bar')}
    </Alert>}
    <div className="station-legend"><span>━ &nbsp;{t('Pressure')}</span><span>┄ &nbsp;{t('Setpoint')} {number(state.setpoint,2)} {t('bar')}</span></div><Trend nowLabel={t('Now')} secondLabel={t('s')} formatTick={v=>number(v,1)} label={t('Pressure trend')+' · '+number(p,2)+' '+t('bar')} samples={state.samples.slice(-(windowSize==='2 min'?121:windowSize==='1 min'?61:31))} min={p<4?0:4} max={8} setpoint={state.setpoint} unit={t('bar')}/>
    <div className="station-strip"><Toggle label={t('Live sampling')} checked={live} onChange={setLive}/><code>1 {t('Hz')} · {formatTime(state.time)}</code></div></Panel></div>
    <div id="controller"><Panel title={t('Controller')} action={<code>PLC–04</code>}><div className="station-controls"><div className="station-row">{t('Mode')} <Segmented label={t('Control mode')} optionLabel={optionLabel} options={['Manual','Auto']} value={state.control} onChange={value=>dispatch({type:'mode',value:value === 'Auto' ? 'Auto' : 'Manual'})}/></div><Slider label={t('Pressure setpoint')} unit={t('bar')} min={4.5} max={7.5} step={.05} value={draft} displayValue={number(draft,2)} onChange={setDraft}/><Button disabled={draft===state.setpoint||state.control!=='Auto'} onClick={()=>dispatch({type:'setpoint',value:draft})}>{t('Apply setpoint')}</Button><div className="station-load"><LinearMeter value={load} unit="%" label={t('Drive load')}/><Gauge value={p} displayValue={number(p,2)} max={8} unit={t('bar')} label={t('Pressure')}/></div></div></Panel></div>
    <section id="events"><Panel title={t('Diagnostics')}><Tabs label={t('Diagnostics')} value={diagnosticTab}
      onChange={setDiagnosticTab} items={[
        {value:'log',label:t('Event log'),content:logContent},
        {value:'alarms',label:t('Alarms'),content:<p className="station-empty">{alarmActive
          ? t('High discharge pressure')+' · '+number(p,2)+' '+t('bar') : t('No active alarms')}</p>}
      ]}/></Panel></section>
    <Panel title={t('I/O channels')} action={<code>{t('04 channels')}</code>}><DataTable label={t('Channel readings')} columns={['ID','Signal','Value'].map(optionLabel)} rows={channelNames.map((name,i)=>({id:name,cells:[<code>{['AI-01','AI-02','AI-03','DI-01'][i]}</code>,t(name),<code>{[number(p,2)+' '+t('bar'),number(flow,1)+' '+t('L/min'),number(speed)+' '+t('rpm'),t(state.running?'ON':'OFF')][i]}</code>]}))}/></Panel></div>
    <Equipment t={t}/>
    <InspectionForm t={t} onSave={report=>{dispatch({type:'inspect',report});setSeverity('All levels');setDiagnosticTab('log')}}/>
    </main></div>
    <Dialog open={confirm} title={t('Stop pump PUMP–04?')} onClose={()=>setConfirm(false)}><p>{t('This will stop the simulated drive and interrupt flow.')}</p><div className="station-actions"><Button onClick={()=>setConfirm(false)}>{t('Keep running')}</Button><Button variant="danger" onClick={()=>{dispatch({type:'stop'});setConfirm(false)}}>{t('Stop pump')}</Button></div></Dialog>
  </div>;
}
