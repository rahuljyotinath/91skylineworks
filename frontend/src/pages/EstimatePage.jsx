import {useState} from 'react';
import LocalizedLink from '../components/LocalizedLink';
import {estimateTerrace,ESTIMATE,problemOptions} from '../lib/siteEnhancements';
import usePageTitle from '../hooks/usePageTitle';
const money=n=>'₹'+n.toLocaleString('en-IN');
export default function EstimatePage(){
usePageTitle('Building repair cost estimator | Guwahati','');
const [problem,setProblem]=useState('terrace'),[area,setArea]=useState('1000'),[condition,setCondition]=useState('moderate');
const quote=estimateTerrace(area,problem,condition);const q=new URLSearchParams({problem,condition,...(quote?{area:String(Number(area))}:{})});
return <section className="hub-page"><div className="wrap"><h1>Building repair cost estimator</h1><p className="service-intro">Plan your budget before a site visit. Standard RCC terrace waterproofing: indicative ₹{ESTIMATE.min}–{ESTIMATE.max} per sq ft.</p><div className="form panel inspection-form">
<div className="field"><label htmlFor="est-problem">Problem type</label><select id="est-problem" value={problem} onChange={e=>setProblem(e.target.value)}>{problemOptions.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div>
{problem==='terrace'&&<div className="field"><label htmlFor="est-area">Terrace area (sq ft)</label><input id="est-area" type="number" min="1" max={ESTIMATE.maxArea} value={area} onChange={e=>setArea(e.target.value)}/></div>}
<div className="field"><label htmlFor="est-condition">Condition</label><select id="est-condition" value={condition} onChange={e=>setCondition(e.target.value)}><option value="minor">Minor leakage</option><option value="moderate">Recurring problem</option><option value="severe">Severe damage / complex repair</option></select></div>
<div className="service-awareness" aria-live="polite">{quote?<><h2>{money(quote.min)} – {money(quote.max)}</h2><p>Indicative membrane work only, not a quotation. Existing tiles, drainage, slope correction, taxes and other scope items may change the amount.</p></>:<><h2>Site assessment required</h2><p>{problem==='terrace'&&condition!=='severe'?'Enter a valid terrace area.':'This problem requires a diagnosis before pricing.'}</p></>}</div>
<LocalizedLink className="btn-conversion btn-conversion--inspection" to={'/contact?'+q.toString()+'#inspection-form'}>Request an inspection</LocalizedLink></div><p>For suspected structural instability, keep away from unsafe areas and seek urgent qualified assessment.</p><LocalizedLink to="/guwahati/waterproofing">Read our waterproofing guide →</LocalizedLink></div></section>;
}
