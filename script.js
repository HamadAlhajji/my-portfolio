const fallbackLogs = [
  {
    "timestamp": "2026-08-27 10:14:02",
    "source_ip": "192.168.1.105",
    "dest_port": 22,
    "event_type": "SSH Brute Force",
    "severity": "High",
    "action": "Blocked",
    "user": "root",
    "details": "Multiple failed SSH authentication attempts detected within 10 seconds. Automated IP ban triggered.",
    "remediation": "Block IP permanently via Firewall rules & enforce SSH Key Authentication."
  },
  {
    "timestamp": "2026-08-27 10:15:11",
    "source_ip": "10.0.0.42",
    "dest_port": 80,
    "event_type": "SQL Injection Attempt",
    "severity": "Critical",
    "action": "Blocked",
    "user": "guest",
    "details": "Payload containing 'UNION SELECT' detected in HTTP GET query parameter.",
    "remediation": "Sanitize user inputs & implement Parameterized Queries (Prepared Statements)."
  },
  {
    "timestamp": "2026-08-27 10:18:45",
    "source_ip": "192.168.1.120",
    "dest_port": 443,
    "event_type": "Successful Login",
    "severity": "Low",
    "action": "Allowed",
    "user": "h_alhajji",
    "details": "Authorized user 'h_alhajji' logged in successfully via HTTPS.",
    "remediation": "No remediation needed. Monitor for anomalous location logins."
  },
  {
    "timestamp": "2026-08-27 10:22:00",
    "source_ip": "192.0.2.45",
    "dest_port": 8080,
    "event_type": "Directory Traversal",
    "severity": "Medium",
    "action": "Blocked",
    "user": "unknown",
    "details": "Path traversal pattern ('../../etc/passwd') blocked by Web Application Firewall (WAF).",
    "remediation": "Disable directory listing & configure proper web server permission access."
  },
  {
    "timestamp": "2026-08-27 10:25:33",
    "source_ip": "192.168.1.105",
    "dest_port": 22,
    "event_type": "SSH Brute Force",
    "severity": "High",
    "action": "Blocked",
    "user": "admin",
    "details": "Repeated login failure under account 'admin'.",
    "remediation": "Disable root/admin remote logins over SSH."
  },
  {
    "timestamp": "2026-08-27 10:30:12",
    "source_ip": "198.51.100.5",
    "dest_port": 443,
    "event_type": "Port Scan Detected",
    "severity": "Medium",
    "action": "Logged",
    "user": "N/A",
    "details": "Sequential SYN packet scans targeting multiple open ports.",
    "remediation": "Configure IDS/IPS rate-limiting rules for port scanning."
  },
  {
    "timestamp": "2026-08-27 10:31:05",
    "source_ip": "198.51.100.5",
    "dest_port": 445,
    "event_type": "SMB Exploit Attempt",
    "severity": "Critical",
    "action": "Blocked",
    "user": "system",
    "details": "EternalBlue (MS17-010) exploit signature matched during packet inspection.",
    "remediation": "Disable SMBv1 network-wide and apply critical Windows patches."
  },
  {
    "timestamp": "2026-08-27 10:35:40",
    "source_ip": "10.0.0.15",
    "dest_port": 443,
    "event_type": "Successful Login",
    "severity": "Low",
    "action": "Allowed",
    "user": "analyst_1",
    "details": "Analyst session created successfully.",
    "remediation": "Regular session timeout enforcement."
  },
  {
    "timestamp": "2026-08-27 10:40:18",
    "source_ip": "192.168.1.105",
    "dest_port": 22,
    "event_type": "SSH Brute Force",
    "severity": "High",
    "action": "Blocked",
    "user": "root",
    "details": "Sample event: SSH Brute Force.",
    "remediation": "Review related events and validate the detection before taking action."
  },
  {
    "timestamp": "2026-08-27 10:42:55",
    "source_ip": "10.0.0.42",
    "dest_port": 80,
    "event_type": "XSS Payload Attack",
    "severity": "Medium",
    "action": "Blocked",
    "user": "guest",
    "details": "Sample event: XSS Payload Attack.",
    "remediation": "Review related events and validate the detection before taking action."
  }
];
const $ = id => document.getElementById(id);
let logs = fallbackLogs, lastFocus;
function bars(id, pairs) {
 const el=$(id); el.replaceChildren(); const max=Math.max(1,...pairs.map(p=>p[1]));
 for(const [label,count] of pairs){const row=document.createElement('div');row.className='bar-row';const name=document.createElement('span');name.textContent=label;const track=document.createElement('div');track.className='bar-track';const fill=document.createElement('div');fill.className='bar-fill';fill.style.width=(count/max*100)+'%';track.append(fill);const val=document.createElement('span');val.textContent=count;row.append(name,track,val);el.append(row);}
}
function refresh(){
 const q=$('logSearchInput').value.trim().toLowerCase(), sev=$('severityFilter').value;
 const data=logs.filter(x=>(sev==='ALL'||x.severity===sev)&&Object.values(x).join(' ').toLowerCase().includes(q));
 $('stat-total').textContent=data.length;$('stat-critical').textContent=data.filter(x=>['High','Critical'].includes(x.severity)).length;$('stat-blocked').textContent=data.filter(x=>x.action==='Blocked').length;
 bars('severityChart',['Critical','High','Medium','Low'].map(s=>[s,data.filter(x=>x.severity===s).length]));
 const counts={};for(const x of data)if(x.event_type!=='Successful Login')counts[x.event_type]=(counts[x.event_type]||0)+1;bars('attackTypeChart',Object.entries(counts));if(!Object.keys(counts).length)$('attackTypeChart').textContent='No matching attack events.';
 const body=$('logTableBody');body.replaceChildren();if(!data.length){const row=body.insertRow();const cell=row.insertCell();cell.colSpan=6;cell.textContent='No matching events.';return;}
 for(const x of data){const row=body.insertRow();row.tabIndex=0;row.style.cursor='pointer';row.title='Inspect sample event';for(const key of ['timestamp','source_ip','dest_port','event_type','severity','action']){const td=row.insertCell();td.textContent=x[key];if(key==='severity')td.style.color=({Critical:'#ff8585',High:'#ffc276',Medium:'#e7d287',Low:'#53d5ac'})[x.severity]||'';}row.addEventListener('click',()=>showDetails(x,row));row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showDetails(x,row);}});}
}
function showDetails(x,row){lastFocus=row;const c=$('modalContent');c.replaceChildren();for(const [k,v] of [['Event',x.event_type],['Source IP / port',x.source_ip+' / '+x.dest_port],['Severity',x.severity],['Sample SIEM action',x.action],['Example analysis',x.details],['Suggested response',x.remediation]]){const p=document.createElement('p');const b=document.createElement('strong');b.textContent=k+': ';p.append(b,document.createTextNode(v||'Not provided'));c.append(p);}$('logModal').style.display='flex';$('closeModal').focus();}
function closeDetails(){$('logModal').style.display='none';lastFocus?.focus();}
document.addEventListener('DOMContentLoaded',async()=>{refresh();$('logSearchInput').addEventListener('input',refresh);$('severityFilter').addEventListener('change',refresh);$('closeModal').addEventListener('click',closeDetails);$('logModal').addEventListener('click',e=>{if(e.target===$('logModal'))closeDetails();});document.addEventListener('keydown',e=>{if($('logModal').style.display==='flex'){if(e.key==='Escape')closeDetails();if(e.key==='Tab'){e.preventDefault();$('closeModal').focus();}}});if(location.protocol!=='file:'){try{const res=await fetch('sample_security_logs.json');if(res.ok){const data=await res.json();if(Array.isArray(data)){logs=data;refresh();}}}catch(e){/* Offline fallback remains available. */}}});
