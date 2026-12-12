 "use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [{href:"/",label:"Home"},{href:"/campus-map",label:"Campus Map"},{href:"/about",label:"About"},{href:"/contact",label:"Contact"}];
export function SiteHeader() {
 const path=usePathname();
 return <header className="header"><Link href="/" className="brand"><span className="brand-mark">✦</span><span>HOLY CROSS OF<br/>DAVAO COLLEGE</span></Link><nav>{links.map(l=><Link key={l.href} className={path===l.href?"active":""} href={l.href}>{l.label}</Link>)}</nav><Link className="admin-link" href="/admin">Admin</Link></header>;
}