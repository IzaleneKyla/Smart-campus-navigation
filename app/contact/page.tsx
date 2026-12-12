"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { supabase } from "@/lib/supabase";

const officeHours = [
  ["Saturday", "Closed"],
  ["Sunday", "Closed"],
  ["Monday", "8 AM–5 PM"],
  ["Tuesday", "8 AM–5 PM"],
  ["Wednesday", "8 AM–5 PM"],
  ["Thursday", "8 AM–5 PM"],
  ["Friday", "8 AM–5 PM"],
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("Sending...");
    if (!supabase) {
      setStatus("Demo mode: connect Supabase to save messages.");
      return;
    }
    const { error } = await supabase.from("messages").insert({ ...form, status: "Pending" });
    setStatus(error ? error.message : "Your message has been submitted.");
    if (!error) setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <main className="page contact-page">
      <div className="page-heading"><div><p className="eyebrow">GET IN TOUCH</p><h1>Contact Us</h1><p className="muted">Lost or need help finding a room? Send us a message.</p></div></div>
      <div className="contact-layout">
        <section className="contact-form-panel">
          <h2>Send us a message</h2>
          <form className="contact-form" onSubmit={submit}>
            <label>Name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name"/></label>
            <label>Email<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="your@email.com"/></label>
            <label>Subject<input required value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} placeholder="How can we help?"/></label>
            <label>Message<textarea required rows={5} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Write your message here..."/></label>
            <button className="primary-button">Send message</button>
            {status && <p className="form-status">{status}</p>}
          </form>
        </section>
        <aside className="contact-details-panel">
          <div className="contact-detail-block"><h3><MapPin size={17}/> ADDRESS</h3><p>14-B Sta. Ana Avenue, Poblacion District,<br/>Davao City, 8000 Davao del Sur,<br/>Philippines</p></div>
          <div className="contact-detail-block"><h3><Phone size={17}/> PHONE</h3><p><a href="tel:+63822219071">+63 82 221 9071</a></p></div>
          <div className="contact-detail-block"><h3><Mail size={17}/> EMAIL</h3><p><a href="mailto:info@hcdc.edu.ph">info@hcdc.edu.ph</a></p></div>
          <div className="contact-detail-block office-hours"><h3><Clock size={17}/> OFFICE HOURS</h3><div className="hours-list">{officeHours.map(([day, hours]) => <div className="hours-row" key={day}><span>{day}</span><strong>{hours}</strong></div>)}</div></div>
        </aside>
      </div>
    </main>
  );
}
