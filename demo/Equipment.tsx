import { useEffect, useState } from 'react';
import { Button, LinearProgress, Panel, TreeView } from '../src';
import type { Message } from './localization';

const devices = {
  rack: { name:'Rack 01', address:'R01', protocol:'—' },
  plc: { name:'Controller', address:'PLC–04', protocol:'Modbus TCP' },
  pump: { name:'Pump 04', address:'PUMP–04', protocol:'Modbus TCP' },
  io: { name:'I/O module', address:'IO–01', protocol:'Modbus RTU' },
  sensor: { name:'Pressure sensor', address:'PT–101', protocol:'4–20 mA' }
} as const;
type Device = keyof typeof devices;

export function Equipment({t}: {t:(message:Message)=>string}) {
  const [selected,setSelected] = useState<Device>('sensor');
  const [progress,setProgress] = useState<number | null>(null);
  const calibrating = progress !== null && progress < 100;
  useEffect(()=>{
    if(!calibrating) return;
    const timer = window.setInterval(()=>setProgress(p=>Math.min(100,(p ?? 0)+10)),400);
    return ()=>window.clearInterval(timer);
  },[calibrating]);
  const node = (id:Device) => ({id,label:t(devices[id].name)});
  const device = devices[selected];
  return <Panel title={t('Equipment')}><div className="station-equipment">
    <TreeView label={t('Equipment')} nodes={[{...node('rack'),children:[{...node('plc'),children:[
      node('pump'),{...node('io'),children:[node('sensor')]}]}]}]}
      value={selected} onChange={id=>setSelected(id as Device)} defaultExpanded={['rack','plc','io']}/>
    <div><strong>{t(device.name)}</strong>
      <dl><dt>{t('Address')}</dt><dd>{device.address}</dd><dt>{t('Protocol')}</dt><dd>{device.protocol}</dd></dl>
      {selected==='sensor' && <>
        {progress !== null && <LinearProgress label={t(progress===100?'Calibration complete':'Calibration')+' · '+progress+'%'} value={progress}/>}
        <Button disabled={calibrating} onClick={()=>setProgress(0)}>{t('Start calibration')}</Button>
      </>}
    </div>
  </div></Panel>;
}
