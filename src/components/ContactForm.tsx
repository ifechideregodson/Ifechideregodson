"use client";
import { useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
export default function ContactForm() {
 const [form,setForm]=useState({name:"",email:"",subject:"",message:""});
 const [state,setState]=useState("");
 const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setState("");try{const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});const d=await r.json();if(!r.ok)throw new Error(d.error||"Unable to send message.");setState("Thanks — your message has been sent.");setForm({name:"",email:"",subject:"",message:""});}catch(e:any){setState(e.message);}finally{setBusy(false);}}
 return <form className="public-contact-form" onSubmit={submit}><div><label>Your name<input required minLength={2} maxLength={100} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Your email<input type="email" required maxLength={254} value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label></div><label>Subject<input maxLength={160} value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/></label><label>Message<textarea required minLength={10} maxLength={5000} rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/></label><button className="button" disabled={busy}><Mail size={17}/>{busy?"Sending…":"Send a message"}<ArrowUpRight size={17}/></button>{state&&<p className="contact-feedback" role="status">{state}</p>}</form>;
}
