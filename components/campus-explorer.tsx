"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, MapPin, Building2, List, Map as MapIcon, Filter, Navigation2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

type CampusPlace = {
  id: string;
  key: string;
  name: string;
  description: string;
  floor: string;
  category: string;
  building: string;
};

// These locations and descriptions follow the campus map supplied for this project.
const campusPlaces: CampusPlace[] = [
  { id: "gymnasium", key: "gymnasium", name: "Gymnasium", description: "HCDC Gymnasium for sports activities and campus events.", floor: "Campus grounds", category: "Sports & Facilities", building: "Gymnasium" },
  { id: "gym-room", key: "gym-room", name: "Gym Room", description: "Beside the gym area.", floor: "1st–2nd Floor", category: "Sports & Facilities", building: "Gymnasium" },
  { id: "gmeiner-hall", key: "gmeiner-hall", name: "Gmeiner Hall (GH)", description: "Chapel and Main Library area.", floor: "1st–5th Floor", category: "Academic Buildings", building: "Gmeiner Hall" },
  { id: "palma-gil-hall", key: "palma-gil-hall", name: "Palma Gil Hall (PH)", description: "Student Lounge Area.", floor: "1st–4th Floor", category: "Academic Buildings", building: "Palma Gil Hall" },
  { id: "ch", key: "ch", name: "CH", description: "Back view of Palma Gil Hall near the Gym.", floor: "1st–4th Floor", category: "Academic Buildings", building: "CH" },
  { id: "j-building", key: "j-building", name: "J Building", description: "Left wing of the new building.", floor: "1st–6th Floor", category: "Academic Buildings", building: "J Building" },
  { id: "mabutas-hall", key: "mabutas-hall", name: "Mabutas Hall (MH)", description: "Right wing of the new building.", floor: "1st–6th Floor", category: "Academic Buildings", building: "Mabutas Hall" },
  { id: "sta-ana-hall", key: "sta-ana-hall", name: "Sta. Ana Hall (SA)", description: "Located next to Mabutas Hall.", floor: "See campus map", category: "Academic Buildings", building: "Sta. Ana Hall" },
  { id: "th", key: "th", name: "TH", description: "Center of the new building.", floor: "1st–6th Floor", category: "Academic Buildings", building: "TH" },
  { id: "pme-building", key: "pme-building", name: "PME Building", description: "Located on Buyayang Street, outside the HCDC Main Campus. Exit through the Red Gate.", floor: "1st–5th Floor", category: "Nearby Buildings", building: "PME Building" },
  { id: "red-gate", key: "red-gate", name: "Red Gate", description: "Campus exit leading toward the PME Building.", floor: "Campus entrance / exit", category: "Access Points", building: "Red Gate" },
];

// SVG target areas align to the supplied 656 × 795 campus-map image.
const mapTargets: Record<string, { path: string; x: number; y: number }> = {
  "gymnasium": { path: "M190 72 L478 156 L426 374 L190 278 Z", x: 336, y: 224 },
  "gym-room": { path: "M457 203 L496 213 L469 334 L431 325 Z", x: 462, y: 270 },
  "gmeiner-hall": { path: "M57 428 L148 441 L120 559 L58 552 Z", x: 94, y: 496 },
  "palma-gil-hall": { path: "M216 446 L386 497 L367 542 L200 489 Z", x: 300, y: 493 },
  "ch": { path: "M240 350 L432 405 L412 448 L222 393 Z", x: 328, y: 397 },
  "j-building": { path: "M87 585 L233 665 L231 705 L57 624 Z", x: 157, y: 650 },
  "mabutas-hall": { path: "M393 591 L477 562 L504 595 L414 650 Z", x: 448, y: 608 },
  "sta-ana-hall": { path: "M414 651 L532 598 L552 630 L433 690 Z", x: 484, y: 649 },
  "th": { path: "M247 682 L392 682 L392 795 L247 795 Z", x: 320, y: 739 },
  "pme-building": { path: "M0 0 L207 0 L207 103 L0 103 Z", x: 165, y: 42 },
  "red-gate": { path: "M507 165 L585 166 L576 224 L506 216 Z", x: 547, y: 194 },
};

const colorFor = (place: CampusPlace) => {
  if (place.category === "Sports & Facilities") return "orange";
  if (place.category === "Nearby Buildings") return "green";
  if (place.category === "Access Points") return "gray";
  if (["mabutas-hall", "sta-ana-hall"].includes(place.key)) return "red";
  return "blue";
};

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function CampusExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [places, setPlaces] = useState<CampusPlace[]>(campusPlaces);
  const [selectedId, setSelectedId] = useState("gymnasium");
  const [mode, setMode] = useState<"map" | "directory">("map");

  useEffect(() => {
    let active = true;
    (async () => {
      if (!supabase) return;
      const { data } = await supabase
        .from("facilities")
        .select("id,name,description,floor,building:buildings(name),category:categories(name)")
        .order("name");
      if (!active || !data || data.length === 0) return;
      const mapped: CampusPlace[] = data.map((row: any) => {
        const normalized = slugify(row.name);
        const local = campusPlaces.find((place) => place.key === normalized || place.name.toLowerCase() === String(row.name).toLowerCase());
        return {
          id: String(row.id),
          key: local?.key || normalized,
          name: String(row.name),
          description: String(row.description || "Campus location."),
          floor: String(row.floor || "See campus map"),
          category: String(row.category?.name || local?.category || "Other"),
          building: String(row.building?.name || local?.building || "HCDC Campus"),
        };
      });
      setPlaces(mapped);
      setSelectedId(mapped[0]?.id || "");
    })();
    return () => { active = false; };
  }, []);

  const categories = useMemo(() => ["All", ...Array.from(new Set(places.map((place) => place.category)))], [places]);
  const filtered = places.filter((place) =>
    `${place.name} ${place.description} ${place.building}`.toLowerCase().includes(query.toLowerCase()) &&
    (category === "All" || place.category === category)
  );
  const selected = places.find((place) => place.id === selectedId) || filtered[0] || null;

  const selectPlace = (place: CampusPlace) => {
    setSelectedId(place.id);
    setMode("map");
  };

  return (
    <main className="page campus-page">
      <div className="page-heading">
        <div><p className="eyebrow">EXPLORE THE CAMPUS</p><h1>Campus Map &amp; Directory</h1><p className="muted">Choose a building from the list or tap its location on the map to highlight it.</p></div>
        <span className="pill">HCDC CAMPUS GUIDE</span>
      </div>
      <div className="explorer-tools">
        <label className="search"><Search size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search buildings or rooms..."/></label>
        <label className="filter"><Filter size={17}/><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        <div className="toggle"><button className={mode === "map" ? "chosen" : ""} onClick={() => setMode("map")}><MapIcon size={16}/> Map</button><button className={mode === "directory" ? "chosen" : ""} onClick={() => setMode("directory")}><List size={16}/> Directory</button></div>
      </div>
      <div className="campus-explorer-grid">
        <section className="results-panel">
          <div className="panel-title"><h2>Campus Locations</h2><span>{filtered.length} locations</span></div>
          <div className="campus-location-list">
            {filtered.map((place) => (
              <button key={place.id} onClick={() => selectPlace(place)} className={`campus-location-row ${selected?.id === place.id ? "selected" : ""}`}>
                <span className={`campus-location-swatch ${colorFor(place)}`}/>
                <span className="location-copy"><strong>{place.name}</strong><small>{place.floor}{place.description ? `, ${place.description}` : ""}</small></span>
                <span className="arrow">›</span>
              </button>
            ))}
            {filtered.length === 0 && <p className="empty">No matching campus locations found.</p>}
          </div>
        </section>
        <section className="map-panel hcdc-map-panel">
          {mode === "map" ? (
            <>
              <div className="map-top"><span className="map-tag">HOLY CROSS OF DAVAO COLLEGE</span><span className="muted tiny">Tap a building or list item to highlight it</span></div>
              <div className="hcdc-map-wrap">
                <img className="hcdc-map-image" src="/hcdc-campus-map.jpg" alt="Holy Cross of Davao College campus map" />
                <svg className="hcdc-map-overlay" viewBox="0 0 656 795" preserveAspectRatio="none" role="group" aria-label="Clickable campus map locations">
                  {places.map((place) => {
                    const target = mapTargets[place.key];
                    if (!target) return null;
                    const isSelected = selected?.id === place.id;
                    return (
                      <path key={`hit-${place.id}`} d={target.path} className={`map-hotspot ${isSelected ? "is-selected" : ""}`} onClick={() => setSelectedId(place.id)} aria-label={`Select ${place.name}`} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setSelectedId(place.id); }}>
                        <title>{place.name}</title>
                      </path>
                    );
                  })}
                  {selected && mapTargets[selected.key] && <g className="selected-map-marker" pointerEvents="none"><circle cx={mapTargets[selected.key].x} cy={mapTargets[selected.key].y} r="27" className="marker-pulse"/><circle cx={mapTargets[selected.key].x} cy={mapTargets[selected.key].y} r="8" className="marker-core"/><path d={`M ${mapTargets[selected.key].x - 5} ${mapTargets[selected.key].y + 30} L ${mapTargets[selected.key].x} ${mapTargets[selected.key].y + 40} L ${mapTargets[selected.key].x + 5} ${mapTargets[selected.key].y + 30}`} className="marker-tail"/></g>}
                </svg>
              </div>
              <p className="map-note"><MapPin size={14}/> Select a location to see its highlighted area on the map.</p>
            </>
          ) : (
            <div className="directory-view"><div className="map-top"><span className="map-tag">CAMPUS DIRECTORY</span><span className="muted tiny">Select a location for map highlight</span></div>
              {filtered.map((place) => <button key={place.id} className={`directory-card ${selected?.id === place.id ? "selected" : ""}`} onClick={() => selectPlace(place)}><span className={`campus-location-swatch ${colorFor(place)}`}/><span><b>{place.name}</b><small>{place.floor}</small><small>{place.description}</small></span></button>)}
            </div>
          )}
          {selected && <div className="detail-card campus-detail-card"><div><p className="eyebrow">SELECTED LOCATION</p><h2>{selected.name}</h2><p className="muted">{selected.description}</p><div className="detail-meta"><span><Building2 size={15}/>{selected.building}</span><span><MapPin size={15}/>{selected.floor}</span></div></div><button className="small-button" onClick={() => setMode("map")}><Navigation2 size={15}/> Highlight on map</button></div>}
        </section>
      </div>
    </main>
  );
}
