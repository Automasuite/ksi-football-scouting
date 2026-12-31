"use client";
import {useEffect,useMemo,useState} from "react";
import players from "./players.json";
import "./ksi-dossier.css";
type Player=(typeof players)[number];
export default function PlayerCatalogue(){
 const [query,setQuery]=useState(""); const [position,setPosition]=useState("All positions"); const [selected,setSelected]=useState<Player|null>(null);
 useEffect(()=>{if(!selected)return;const closeOnEscape=(event:KeyboardEvent)=>{if(event.key==="Escape")setSelected(null)};window.addEventListener("keydown",closeOnEscape);return()=>window.removeEventListener("keydown",closeOnEscape)},[selected]);
 const positions=useMemo(()=>["All positions",...Array.from(new Set(players.map(p=>p.position)))],[]);
 const visible=players.filter(p=>(p.name.toLowerCase().includes(query.toLowerCase())||p.id.toLowerCase().includes(query.toLowerCase()))&&(position==="All positions"||p.position===position));
 return <section className="ksi-dossier" aria-label="KSI International Talent Dossier">
  <header className="ksi-dossier__header"><img src="/ksi-dossier/branding/ksi-official-crest.png" alt="KSI Football Club crest"/><div><p className="ksi-dossier__eyebrow">KSI Football Club</p><h2>International Talent Dossier</h2><p>Development · Discipline · Opportunity</p></div></header>
  <div className="ksi-dossier__filters"><label>Search by name or player ID<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search players…"/></label><label>Filter by position<select value={position} onChange={e=>setPosition(e.target.value)}>{positions.map(p=><option key={p}>{p}</option>)}</select></label><p>{visible.length} of {players.length} players</p></div>
  <div className="ksi-dossier__grid">{visible.map(p=><button type="button" className="ksi-dossier__card" key={p.id} onClick={()=>setSelected(p)}><span className="ksi-dossier__photo"><img src={`/ksi-dossier/${p.images.webPortrait}`} alt={p.name} loading="lazy" onError={e=>{e.currentTarget.style.display="none"}}/><span>{p.id}</span></span><strong>{p.name}</strong><span>{p.position}</span><small>Preferred foot: {p.foot}</small>{p.status!=="complete"&&<em>{p.status==="provisional"?"Profile under review":"Photograph pending"}</em>}</button>)}</div>
  {selected&&<div className="ksi-dossier__backdrop" role="presentation" onClick={()=>setSelected(null)}><section className="ksi-dossier__profile" role="dialog" aria-modal="true" aria-labelledby="ksi-player-name" onClick={e=>e.stopPropagation()}><button className="ksi-dossier__close" onClick={()=>setSelected(null)} aria-label="Close profile">×</button><img src={`/ksi-dossier/${selected.images.portraitPrimary}`} alt={selected.name} onError={e=>{e.currentTarget.style.display="none"}}/><div><p className="ksi-dossier__eyebrow">{selected.id} · KSI FOOTBALL CLUB</p><h3 id="ksi-player-name">{selected.name}</h3><p>{selected.position}</p><dl><div><dt>Preferred foot</dt><dd>{selected.foot}</dd></div><div><dt>Profile status</dt><dd>{selected.status==="complete"?"Profile complete":selected.status==="provisional"?"Identity pending — profile under review":"Photograph pending"}</dd></div></dl><p className="ksi-dossier__privacy">Only verified public profile details are displayed. Further personal and scouting information requires club approval.</p></div></section></div>}
 </section>
}
