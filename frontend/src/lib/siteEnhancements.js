export const ESTIMATE = Object.freeze({min:80,max:150,maxArea:100000});
export function estimateTerrace(area,problem,condition){const n=Number(area);return Number.isFinite(n)&&n>0&&n<=ESTIMATE.maxArea&&problem==='terrace'&&['minor','moderate'].includes(condition)?{min:Math.round(n*ESTIMATE.min),max:Math.round(n*ESTIMATE.max)}:null;}
export const problemOptions=[['terrace','Concrete terrace waterproofing'],['basement','Basement leakage'],['cracks','Wall, beam or column cracks'],['damp','Damp walls'],['other','Other / not sure']];
export const engineeringSections=[
['Start with diagnosis','Inspect the affected area, document crack patterns or moisture paths, and review the building history. Where needed, a qualified structural engineer should determine the testing scope.'],
['Choose appropriate tests','Non-destructive testing may include rebound hammer or ultrasonic pulse velocity where suitable. These measurements have limitations and do not by themselves certify structural safety.'],
['Specify a repair plan','Select a method suited to the diagnosed cause. Structural strengthening requires an engineer-designed scope; waterproofing requires attention to drainage, joints and penetrations.'],
['Document and follow up','Request a written scope, relevant test findings, site photographs, acceptance criteria and warranty terms. No repair method guarantees safety in a future earthquake.']];
const extra=[
{slug:'structural-audit',headline:'Structural audit for existing buildings in Guwahati',intro:'Buying a resale flat, investigating new cracks or planning modifications? An assessment can identify what needs closer investigation before you commit to repair or purchase.',sections:[{title:'For resale buyers',body:'Ask for structural drawings, alteration history and records of repairs. An inspection can identify visible defects and recommend targeted testing; it cannot guarantee against hidden defects.'},{title:'For apartment associations',body:'Review common structural areas, leakage, corrosion and previous modifications. A qualified engineer determines whether testing or detailed analysis is necessary.'}],linkedServices:['ndt','retrofitting'],linkedProblems:['column-cracks','concrete-spalling'],ctaMessage:'Request an inspection before committing to repairs.'},
{slug:'apartment-waterproofing',headline:'Apartment society waterproofing in Guwahati',intro:'Plan common-area waterproofing around resident needs, drainage, access and monsoon conditions. An inspection helps establish whether the terrace, joints or other areas are the source.',sections:[{title:'Plan the scope together',body:'Document affected flats, leak locations and existing waterproofing layers. Compare written scopes and acceptance criteria rather than coating prices alone.'},{title:'Coordinate site work',body:'Discuss access, weather windows, disruption, protection of common spaces and appropriate testing before work begins.'}],linkedServices:['waterproofing','expansion-joints'],linkedProblems:['terrace-roof-leakage','expansion-joint-leakage'],ctaMessage:'Arrange a site visit for your apartment association.'},
{slug:'foundation-settlement',headline:'Foundation settlement investigation in Guwahati',intro:'Uneven floors, newly sticking doors or developing cracks may have several causes. A site-specific investigation is needed to distinguish settlement from other defects.',sections:[{title:'What to document',body:'Record the location and development of cracks, recent excavation or drainage changes, and available building and soil records. Do not assume the cause from a photograph.'},{title:'When to involve specialists',body:'A qualified engineer may recommend a level survey, monitoring or geotechnical investigation. Rapidly developing distortion or instability needs urgent professional assessment; keep people away from unsafe areas.'}],linkedServices:['ndt','retrofitting'],linkedProblems:['foundation-settlement','wall-cracks'],ctaMessage:'Request a preliminary inspection.'}];
export const beltolaHeatproofingProject = {
  "slug": "beltola-rooftop-heatproofing",
  "title": "Rooftop Heatproofing — Beltola",
  "category": "Thermal protection",
  "location": "Beltola, Guwahati",
  "scope": "Rooftop heatproofing treatment on an existing concrete terrace, documented from surface preparation through three coats and the completed finish.",
  "featured": true,
  "caseStudy": true,
  "image": "images/projects/beltola-rooftop-heatproofing/final.webp",
  "services": [
    "heatproofing"
  ],
  "beforeSummary": "Existing terrace surface before the coating sequence, with surface preparation underway.",
  "afterSummary": "Finished rooftop with a continuous light-coloured heatproofing coating.",
  "challenge": "Treat the exposed terrace to help reduce solar heat gain.",
  "solution": "Surface preparation followed by the first, second and third coats, as shown in the project photographs.",
  "body": "This rooftop heatproofing project in Beltola, Guwahati, documents the application sequence from the existing terrace surface to the finished coating. The photographs show the surface preparation, successive coats and the completed rooftop.",
  "gallery": [
    {
      "src": "images/projects/beltola-rooftop-heatproofing/before.webp",
      "caption": "Before — existing terrace and surface preparation",
      "alt": "Existing concrete rooftop during surface preparation in Beltola, Guwahati"
    },
    {
      "src": "images/projects/beltola-rooftop-heatproofing/coat-1.webp",
      "caption": "First coat",
      "alt": "First heatproofing coat on the Beltola concrete rooftop"
    },
    {
      "src": "images/projects/beltola-rooftop-heatproofing/coat-2.webp",
      "caption": "Second coat",
      "alt": "Second heatproofing coat across the terrace surface"
    },
    {
      "src": "images/projects/beltola-rooftop-heatproofing/coat-3.webp",
      "caption": "Third coat",
      "alt": "Third coat and light-coloured terrace finish"
    },
    {
      "src": "images/projects/beltola-rooftop-heatproofing/final.webp",
      "caption": "Completed rooftop",
      "alt": "Completed Beltola rooftop heatproofing with light-coloured coating"
    }
  ]
};
export function enrichSiteContent(source,locale='en'){if(!source||locale!=='en')return source;const add=(items,extras,key)=>[...(items||[]),...extras.filter(e=>!(items||[]).some(i=>i[key]===e[key]))];return {...source,projects:[beltolaHeatproofingProject,...(source.projects||[]).filter(p=>p.slug!==beltolaHeatproofingProject.slug)],localLandings:add(source.localLandings,extra,'slug'),navTools:add(source.navTools,[{label:'Cost estimator',href:'/estimate'}],'href'),navMore:add(source.navMore,[{label:'Engineering & diagnostics',href:'/engineering'}],'href'),homeownerFaq:source.homeownerFaq?{...source.homeownerFaq,items:(source.homeownerFaq.items||[]).map(i=>({...i,a:i.a?.replace('Retrofitting means making the columns and beams you already have stronger so they survive the next tremor.','Retrofitting aims to improve structural capacity and seismic performance based on engineering assessment. It cannot guarantee safety in a future earthquake.')}))}:source.homeownerFaq};}
