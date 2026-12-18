import {useRef,useState} from 'react';
import {useLocation} from 'react-router-dom';
import {useFormTurnstile} from '../hooks/useFormTurnstile';
import {submitLead,successMessage} from '../lib/submitLead';
import {trackLead} from '../utils/analytics';
import {problemOptions} from '../lib/siteEnhancements';
import FormSuccessModal from './FormSuccessModal';
const properties=['Independent house','Apartment / flat','Housing society','Commercial building','Other'];
const types=['image/jpeg','image/png','image/webp'];
const initial=()=>({name:'',phone:'',locality:'',issue:'',property:'',problem:''});
export default function InspectionRequestForm({id='inspection-form',compact=false}){
const {search}=useLocation();const params=new URLSearchParams(search);const prefill=problemOptions.find(([v])=>v===params.get('problem'));
const [form,setForm]=useState(()=>({...initial(),problem:prefill?.[0]||'',issue:prefill?[prefill[1],/^\d+(\.\d+)?$/.test(params.get('area')||'')?'Area: '+params.get('area')+' sq ft':'',['minor','moderate','severe'].includes(params.get('condition'))?'Condition: '+params.get('condition'):''].filter(Boolean).join('; '):''}));
const [files,setFiles]=useState([]),[error,setError]=useState(null),[pending,setPending]=useState(false),[successOpen,setSuccessOpen]=useState(false),[successMessageText,setSuccessMessageText]=useState('');
const lock=useRef(false),fileRef=useRef(null);
const {token:turnstileToken,assertReady,reset:resetTurnstile,widget:turnstileWidget}=useFormTurnstile('inspection');
const update=(key,value)=>setForm(prev=>({...prev,[key]:value}));
function chooseFiles(e){const selected=Array.from(e.target.files||[]);if(selected.length>3||selected.some(file=>!types.includes(file.type)||file.size>2*1024*1024)){setError('Choose up to 3 JPEG, PNG or WebP photos, no more than 2 MB each.');e.target.value='';setFiles([]);return;}setError(null);setFiles(selected);}
async function handleSubmit(e){e.preventDefault();if(lock.current)return;setError(null);if(!form.name.trim()||!form.locality.trim()||!form.issue.trim()){setError('Please enter your name, locality and problem description.');return;}if(!/^[+\d\s()-]+$/.test(form.phone)||form.phone.replace(/\D/g,'').length<10||form.phone.replace(/\D/g,'').length>15){setError('Enter a valid phone number.');return;}
lock.current=true;setPending(true);
try{assertReady();const message=[form.property&&'Property: '+form.property,form.problem&&'Problem: '+problemOptions.find(([v])=>v===form.problem)?.[1],form.issue.trim()].filter(Boolean).join('\n');const data=await submitLead({name:form.name.trim(),phone:form.phone.trim(),locality:form.locality.trim(),source:'inspection',metadata:{issue:form.issue.trim(),property:form.property,problem:form.problem,message},files,turnstileToken});setSuccessMessageText(successMessage(data,form.name.trim().split(' ')[0]));setSuccessOpen(true);trackLead('inspection');setForm(initial());setFiles([]);if(fileRef.current)fileRef.current.value='';}catch(err){setError(err.message==='Submission failed'?'Something went wrong — please call us directly':err.message);}finally{resetTurnstile();lock.current=false;setPending(false);}}
const field=(key,label,placeholder,type='text')=><div className="field"><label htmlFor={id+'-'+key}>{label}</label><input id={id+'-'+key} type={type} autoComplete={key==='name'?'name':key==='phone'?'tel':undefined} placeholder={placeholder} value={form[key]} onChange={e=>update(key,e.target.value)} required maxLength={key==='phone'?64:255}/></div>;
return <><form data-clarity-mask="True" id={id} className={'form panel inspection-form '+(compact?'inspection-form--compact':'')} onSubmit={handleSubmit} aria-busy={pending}><fieldset disabled={pending} style={{border:0,padding:0,margin:0,minWidth:0,display:'grid',gap:'1rem'}}>
{field('name','Your name','Full name')}{field('phone','Phone','+91 98…','tel')}{field('locality','Area / locality','Beltola, Chandmari, Six Mile…')}
<div className="field"><label htmlFor={id+'-property'}>Property type (optional)</label><select id={id+'-property'} value={form.property} onChange={e=>update('property',e.target.value)}><option value="">Select property type</option>{properties.map(p=><option key={p}>{p}</option>)}</select></div>
<div className="field"><label htmlFor={id+'-problem'}>Problem type (optional)</label><select id={id+'-problem'} value={form.problem} onChange={e=>update('problem',e.target.value)}><option value="">Select problem</option>{problemOptions.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div>
<div className="field"><label htmlFor={id+'-issue'}>What's the problem?</label><textarea id={id+'-issue'} value={form.issue} onChange={e=>update('issue',e.target.value)} required maxLength={4000} placeholder="Describe the issue briefly"/></div>
<div className="field"><label htmlFor={id+'-photos'}>Attach site photos (optional)</label><input ref={fileRef} id={id+'-photos'} type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={chooseFiles}/><p>Up to 3 photos, 2 MB each. Shared privately with the inspection team. Avoid including people, documents or sensitive details.</p></div>
{turnstileWidget}<button type="submit" className="btn-conversion btn-conversion--inspection" style={{width:'100%'}} disabled={pending}>{pending?'Submitting…':'Book free inspection'}</button></fieldset>{error&&<p className="form-note is-error" role="alert">{error}</p>}</form><FormSuccessModal open={successOpen} message={successMessageText} onClose={()=>setSuccessOpen(false)}/></>;
}
