"use client";

import { useState } from "react";
import { Activity, BatteryCharging, Bell, Camera, ChevronRight, CircleHelp, Cloud, FileText, Fingerprint, Flashlight, Home, LockKeyhole, MapPin, Menu, MonitorSmartphone, Plus, Settings, ShieldCheck, Smartphone, Wifi, Image as ImageIcon } from "lucide-react";

const devices = [
  { id: "KYU-7F2A91", name: "My Android", model: "Android device • Belum dipasangkan", status: "Belum terhubung", battery: null, online: false },
  { id: "KYU-91BC20", name: "Second Phone", model: "Menunggu instalasi KYU Agent", status: "Belum terhubung", battery: null, online: false }
];

export default function Dashboard() {
  const [active, setActive] = useState("Overview");
  const [showPair, setShowPair] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [selected, setSelected] = useState("My Android");
  const nav = [
    { label: "Overview", icon: Home }, { label: "My Devices", icon: MonitorSmartphone },
    { label: "Lost Mode", icon: LockKeyhole }, { label: "File Manager", icon: FileText },
    { label: "Activity Logs", icon: Activity }, { label: "Settings", icon: Settings }
  ];
  const actions = [
    { label: "Flashlight", desc: "Kontrol senter perangkat", icon: Flashlight },
    { label: "Wallpaper", desc: "Kelola wallpaper perangkat", icon: ImageIcon },
    { label: "Camera", desc: "Sesi kamera dengan persetujuan", icon: Camera },
    { label: "Location", desc: "Lokasi saat izin aktif", icon: MapPin }
  ];

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brandmark">K</div> KYU CONTROL</div>
      <div><div className="navlabel">WORKSPACE</div><nav className="nav">{nav.map(({label,icon:Icon})=><button key={label} className={active===label?"active":""} onClick={()=>setActive(label)}><Icon size={17}/>{label}</button>)}</nav></div>
      <div className="sidebar-foot"><ShieldCheck size={16}/> <b>Private device space</b><br/>Perangkat hanya dapat ditambahkan melalui proses pairing dan persetujuan pemilik.</div>
    </aside>
    <main className="main">
      <header className="topbar">
        <div><div className="eyebrow">PERSONAL DEVICE MANAGEMENT</div><h1>{active}</h1><div className="sub">Kelola perangkat Android milikmu dari satu tempat.</div></div>
        <div style={{display:"flex",alignItems:"center",gap:12}}><button className="btn mobile-menu" onClick={()=>setActive(active==="Overview"?"My Devices":"Overview")}><Menu size={16}/></button><div className="avatar">K</div></div>
      </header>

      {active==="Overview" && <>
        <div className="grid stats">
          {[["Total Devices","0","Belum ada perangkat terhubung",MonitorSmartphone],["Online","0","Menunggu KYU Agent",Wifi],["Lost Mode","0","Tidak ada perangkat ditandai",LockKeyhole],["Alerts","0","Semua sistem tenang",Bell]].map(([label,value,note,Icon]:any)=><div className="card" key={label}><div className="stat-top"><span>{label}</span><Icon size={17}/></div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>)}
        </div>
        <div className="section-head"><h2>My Devices</h2><button className="btn primary" onClick={()=>setShowPair(true)}><Plus size={14} style={{verticalAlign:"middle",marginRight:6}}/>Add Device</button></div>
        <div className="grid device-grid">{devices.map(d=><div className="card device" key={d.id}><div className="device-head"><div className="phone"><Smartphone size={23}/></div><div style={{flex:1}}><div className="device-name">{d.name}</div><div className="device-meta">{d.model}</div></div><span className="badge off">Offline</span></div><div className="device-bottom"><span>{d.id}</span><span>—</span></div><div className="battery"><span style={{width:"0%"}}/></div><div style={{display:"flex",justifyContent:"flex-end",marginTop:14}}><button className="btn" onClick={()=>{setSelected(d.name);setShowInfo(true)}}>Device details <ChevronRight size={13} style={{verticalAlign:"middle"}}/></button></div></div>)}</div>
        <div className="grid content-grid">
          <section className="card"><div className="section-head" style={{marginTop:0}}><h2>Quick Controls</h2><span className="eyebrow">DEVICE ACTIONS</span></div><div className="grid quick-grid">{actions.map(({label,desc,icon:Icon})=><button className="quick" key={label} onClick={()=>setActive("My Devices")}><Icon size={18}/><span>{label}</span><small>{desc}</small></button>)}</div><div className="notice">Kontrol perangkat akan aktif setelah KYU Agent dipasang, dipasangkan, dan izin terkait diberikan pada perangkat tersebut.</div></section>
          <section className="card"><div className="section-head" style={{marginTop:0}}><h2>Recent Activity</h2><Activity size={16}/></div><div className="activity"><div className="activity-row"><span className="dot"/><div>Dashboard workspace dibuat<small>Baru saja</small></div></div><div className="activity-row"><span className="dot"/><div>Menunggu perangkat pertama dipasangkan<small>Belum ada aktivitas perangkat</small></div></div></div></section>
        </div>
      </>}

      {active==="My Devices" && <section className="card"><div className="section-head" style={{marginTop:0}}><h2>Registered devices</h2><button className="btn primary" onClick={()=>setShowPair(true)}><Plus size={14}/> Add Device</button></div><p className="sub">Kelola beberapa perangkat dalam satu akun. Setiap perangkat mempunyai izin, status, dan pengaturan Lost Mode masing-masing.</p><div className="grid device-grid">{devices.map(d=><div className="card device" key={d.id}><div className="device-head"><div className="phone"><Smartphone/></div><div><div className="device-name">{d.name}</div><div className="device-meta">{d.model}</div></div></div><div className="device-bottom"><span>{d.id}</span><span className="badge off">Not paired</span></div></div>)}</div></section>}

      {active==="Lost Mode" && <section className="card"><div className="eyebrow">ANTI-LOSS</div><h2 style={{fontFamily:"Space Grotesk",marginTop:10}}>Lost Mode Editor</h2><p className="sub">Siapkan halaman informasi untuk perangkat yang hilang. Halaman ini tidak menggantikan atau menonaktifkan kunci layar Android.</p><label className="sub">Pilih perangkat</label><select className="btn" style={{display:"block",margin:"8px 0 18px",width:"100%"}}>{devices.map(d=><option key={d.id}>{d.name}</option>)}</select><label className="sub">Upload halaman HTML (index.html)</label><input type="file" accept=".html,text/html" className="btn" style={{display:"block",marginTop:8,width:"100%"}}/><div className="notice">Pratinjau HTML dan pengiriman konfigurasi akan tersedia setelah backend dan KYU Agent selesai diintegrasikan. Jangan memasukkan PIN asli ke file HTML; kredensial pemulihan harus diverifikasi secara aman oleh sistem.</div><button className="btn" style={{marginTop:16}} onClick={()=>setShowInfo(true)}>Pelajari alur Lost Mode</button></section>}

      {active==="File Manager" && <section className="card"><FileText size={22}/><h2 style={{fontFamily:"Space Grotesk",marginTop:14}}>File Manager</h2><p className="sub">Akses file akan dibatasi pada file atau folder yang dipilih dan dibagikan secara eksplisit dari Android Agent.</p><div className="notice">Belum ada perangkat yang dipasangkan. KYU CONTROL tidak membaca folder pribadi atau aplikasi lain secara diam-diam.</div></section>}

      {active==="Activity Logs" && <section className="card"><h2 style={{fontFamily:"Space Grotesk"}}>Activity Logs</h2><p className="sub">Riwayat pairing, perubahan izin, dan tindakan yang disetujui akan muncul di sini.</p><div className="activity"><div className="activity-row"><span className="dot"/><div>Workspace initialized<small>Today</small></div></div></div></section>}

      {active==="Settings" && <section className="card"><h2 style={{fontFamily:"Space Grotesk"}}>Workspace Settings</h2><p className="sub">Pengaturan akun, keamanan, dan preferensi dashboard.</p><div className="grid quick-grid">{[{t:"Account security",d:"Autentikasi pemilik dan sesi dashboard",i:Fingerprint},{t:"Notifications",d:"Preferensi pemberitahuan perangkat",i:Bell},{t:"Connected services",d:"Konfigurasi backend Firebase",i:Cloud},{t:"Help & safety",d:"Panduan pairing dan izin perangkat",i:CircleHelp}].map(({t,d,i:Icon})=><div className="quick" key={t}><Icon size={18}/><span>{t}</span><small>{d}</small></div>)}</div></section>}
    </main>
    {showPair&&<div onClick={()=>setShowPair(false)} style={{position:"fixed",inset:0,background:"#000a",display:"grid",placeItems:"center",padding:18,zIndex:5}}><div className="card" onClick={e=>e.stopPropagation()} style={{width:"min(440px,100%)"}}><div className="eyebrow">DEVICE PAIRING</div><h2 style={{fontFamily:"Space Grotesk",marginTop:8}}>Add a device</h2><p className="sub">Pairing belum diaktifkan pada prototype ini. Versi berikutnya akan menampilkan QR code dan kode sekali pakai dari KYU Agent.</p><button className="btn primary" onClick={()=>setShowPair(false)}>Got it</button></div></div>}
    {showInfo&&<div onClick={()=>setShowInfo(false)} style={{position:"fixed",inset:0,background:"#000a",display:"grid",placeItems:"center",padding:18,zIndex:6}}><div className="card" onClick={e=>e.stopPropagation()} style={{width:"min(440px,100%)"}}><div className="eyebrow">DEVICE INFORMATION</div><h2 style={{fontFamily:"Space Grotesk",marginTop:8}}>{selected}</h2><p className="sub">Perangkat ini belum terhubung. Instalasi dan pairing KYU Agent diperlukan sebelum kontrol tersedia.</p><button className="btn" onClick={()=>setShowInfo(false)}>Close</button></div></div>}
  </div>;
}
