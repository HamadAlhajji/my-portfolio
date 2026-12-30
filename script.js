const fallbackLogs = [{"timestamp": "2026-08-27 10:14:02", "source_ip": "192.168.1.105", "dest_port": 22, "event_type": "SSH Brute Force", "severity": "High", "action": "Blocked", "user": "root", "details": "Multiple failed SSH authentication attempts detected within 10 seconds. Automated IP ban triggered.", "remediation": "Block IP permanently via Firewall rules & enforce SSH Key Authentication."}, {"timestamp": "2026-08-27 10:15:11", "source_ip": "10.0.0.42", "dest_port": 80, "event_type": "SQL Injection Attempt", "severity": "Critical", "action": "Blocked", "user": "guest", "details": "Payload containing 'UNION SELECT' detected in HTTP GET query parameter.", "remediation": "Sanitize user inputs & implement Parameterized Queries (Prepared Statements)."}, {"timestamp": "2026-08-27 10:18:45", "source_ip": "192.168.1.120", "dest_port": 443, "event_type": "Successful Login", "severity": "Low", "action": "Allowed", "user": "h_alhajji", "details": "Authorized user 'h_alhajji' logged in successfully via HTTPS.", "remediation": "No remediation needed. Monitor for anomalous location logins."}, {"timestamp": "2026-08-27 10:22:00", "source_ip": "192.0.2.45", "dest_port": 8080, "event_type": "Directory Traversal", "severity": "Medium", "action": "Blocked", "user": "unknown", "details": "Path traversal pattern ('../../etc/passwd') blocked by Web Application Firewall (WAF).", "remediation": "Disable directory listing & configure proper web server permission access."}, {"timestamp": "2026-08-27 10:25:33", "source_ip": "192.168.1.105", "dest_port": 22, "event_type": "SSH Brute Force", "severity": "High", "action": "Blocked", "user": "admin", "details": "Repeated login failure under account 'admin'.", "remediation": "Disable root/admin remote logins over SSH."}, {"timestamp": "2026-08-27 10:30:12", "source_ip": "198.51.100.5", "dest_port": 443, "event_type": "Port Scan Detected", "severity": "Medium", "action": "Logged", "user": "N/A", "details": "Sequential SYN packet scans targeting multiple open ports.", "remediation": "Configure IDS/IPS rate-limiting rules for port scanning."}, {"timestamp": "2026-08-27 10:31:05", "source_ip": "198.51.100.5", "dest_port": 445, "event_type": "SMB Exploit Attempt", "severity": "Critical", "action": "Blocked", "user": "system", "details": "EternalBlue (MS17-010) exploit signature matched during packet inspection.", "remediation": "Disable SMBv1 network-wide and apply critical Windows patches."}, {"timestamp": "2026-08-27 10:35:40", "source_ip": "10.0.0.15", "dest_port": 443, "event_type": "Successful Login", "severity": "Low", "action": "Allowed", "user": "analyst_1", "details": "Analyst session created successfully.", "remediation": "Regular session timeout enforcement."}, {"timestamp": "2026-08-27 10:40:18", "source_ip": "192.168.1.105", "dest_port": 22, "event_type": "SSH Brute Force", "severity": "High", "action": "Blocked", "user": "root", "details": "Sample event: SSH Brute Force.", "remediation": "Review related events and validate the detection before taking action."}, {"timestamp": "2026-08-27 10:42:55", "source_ip": "10.0.0.42", "dest_port": 80, "event_type": "XSS Payload Attack", "severity": "Medium", "action": "Blocked", "user": "guest", "details": "Sample event: XSS Payload Attack.", "remediation": "Review related events and validate the detection before taking action."}];
// Arabic/English localization. Source strings and data stay canonical in English.
const arabic = {
  "Hamad Al Hajji | Cybersecurity & DFIR": "حمد الحاجي | الأمن السيبراني والتحقيق الجنائي الرقمي",
  "About": "نبذة عني",
  "Certifications": "الشهادات",
  "Skills": "المهارات",
  "Experience": "الخبرات",
  "Projects & Tools": "المشاريع والأدوات",
  "Log Dashboard": "لوحة السجلات",
  "Contact": "التواصل",
  "HMD.SEC / PERSONAL PORTFOLIO": "HMD.SEC / الملف المهني",
  "Hamad Al Hajji": "حمد الحاجي",
  "Cybersecurity & Digital Forensics": "الأمن السيبراني والتحقيق الجنائي الرقمي",
  "IT graduate and Certified Digital Forensics Professional (eCDFP), focused on DFIR, security operations and forensic automation. Building practical tools for digital investigations and threat detection.": "خريج تقنية المعلومات وحاصل على شهادة المحترف المعتمد في التحقيق الجنائي الرقمي (eCDFP)، مهتم بالتحقيق الجنائي الرقمي والاستجابة للحوادث والعمليات الأمنية وأتمتة التحقيقات. أطور أدوات عملية للتحقيقات الرقمية واكتشاف التهديدات.",
  "Explore projects": "استعرض المشاريع",
  "Download CV ↓": "تحميل السيرة الذاتية ↓",
  "Saudi Arabia · Open to SOC, junior DFIR and cybersecurity roles · Ready to relocate": "المملكة العربية السعودية · متاح لفرص العمليات الأمنية والتحقيق الجنائي الرقمي والأمن السيبراني · مستعد للانتقال",
  "About Me": "نبذة عني",
  "I am an Information Technology graduate (Cybersecurity Track) from Arab East Colleges and a Certified Digital Forensics Professional (eCDFP) through INE Security. I completed the Cybercrime & Advanced Digital Forensics Bootcamp at Tuwaiq Academy and the Waed Graduate Development Program at NHC.": "أنا خريج تقنية المعلومات (مسار الأمن السيبراني) من كليات الشرق العربي، وحاصل على شهادة المحترف المعتمد في التحقيق الجنائي الرقمي (eCDFP) من INE Security. أتممت معسكر الجرائم السيبرانية والتحقيق الجنائي الرقمي المتقدم بأكاديمية طويق، وبرنامج واعد لتطوير الخريجين في الشركة الوطنية للإسكان.",
  "My interests include digital evidence analysis, incident response, detection engineering and AI-assisted investigations. I enjoy developing practical tools, from custom Wazuh rules to forensic automation and integrated maritime security platforms.": "تشمل اهتماماتي تحليل الأدلة الرقمية والاستجابة للحوادث وهندسة الكشف والتحقيقات المدعومة بالذكاء الاصطناعي. أستمتع بتطوير الأدوات العملية، بدءًا من قواعد الكشف المخصصة في Wazuh وصولًا إلى أتمتة التحقيقات ومنصات الأمن البحري المتكاملة.",
  "Education": "التعليم",
  "Bachelor of Information Technology (Cybersecurity Track) · Arab East Colleges · 2026": "بكالوريوس تقنية المعلومات (مسار الأمن السيبراني) · كليات الشرق العربي · 2026",
  "Professional Certifications": "الشهادات الاحترافية",
  "Certified Digital Forensics Professional": "المحترف المعتمد في التحقيق الجنائي الرقمي",
  "Date awarded": "تاريخ الحصول عليها",
  "20 December 2026": "20 ديسمبر 2026",
  "Credential ID": "رقم الشهادة",
  "Verify credential": "التحقق من الشهادة",
  "View certificate": "عرض الشهادة",
  "Technical Skills": "المهارات التقنية",
  "Digital Forensics": "التحقيق الجنائي الرقمي",
  "Computer, mobile and network forensics; memory analysis, evidence acquisition and chain of custody.": "التحقيق الجنائي للحاسب والجوالات والشبكات، وتحليل الذاكرة، وجمع الأدلة الرقمية وسلسلة الحيازة.",
  "Security Operations": "العمليات الأمنية",
  "Wazuh SIEM, custom detection rules, log analysis, threat detection and incident response.": "منصة Wazuh لإدارة المعلومات والأحداث الأمنية، وقواعد الكشف المخصصة، وتحليل السجلات واكتشاف التهديدات والاستجابة للحوادث.",
  "Forensic Automation": "أتمتة التحقيقات الرقمية",
  "Python, Bash, SHA-256 evidence hashing and automated artifact collection.": "Python وBash والتحقق من سلامة الأدلة باستخدام SHA-256 والجمع الآلي للآثار الرقمية.",
  "Tools & Platforms": "الأدوات والمنصات",
  "Volatility, FTK Imager, Wireshark, Windows, Linux and ThingsBoard.": "Volatility وFTK Imager وWireshark وWindows وLinux وThingsBoard.",
  "Threat Analysis": "تحليل التهديدات",
  "Cyber threat intelligence, malware analysis and cryptocurrency forensics.": "استخبارات التهديدات السيبرانية وتحليل البرمجيات الخبيثة والتحقيق الجنائي في العملات الرقمية.",
  "AI & Applied Security": "الذكاء الاصطناعي والأمن التطبيقي",
  "Local AI agents for DFIR, maritime security and smart city cybersecurity.": "وكلاء ذكاء اصطناعي محليون للتحقيقات الرقمية والاستجابة للحوادث، والأمن البحري، والأمن السيبراني للمدن الذكية.",
  "Professional experience & training": "الخبرة المهنية والتدريب",
  "20 Sep 2026 – 10 Dec 2026 · Professional training": "20 سبتمبر 2026 – 10 ديسمبر 2026 · تدريب مهني",
  "Cybercrime & Advanced Digital Forensics Trainee": "متدرب في الجرائم السيبرانية والتحقيق الجنائي الرقمي المتقدم",
  "Tuwaiq Academy": "أكاديمية طويق",
  "Applied evidence acquisition, memory and system artifact analysis using Volatility and FTK Imager, with emphasis on evidence integrity and chain of custody.": "طبقت جمع الأدلة وتحليل الذاكرة وآثار الأنظمة باستخدام Volatility وFTK Imager، مع التركيز على سلامة الأدلة وسلسلة الحيازة.",
  "Covered cybercrime law, computer, mobile and network forensics, incident response, CTI, malware analysis, smart city cybersecurity and cryptocurrency forensics.": "درست أنظمة الجرائم السيبرانية، والتحقيق الجنائي للحاسب والجوالات والشبكات، والاستجابة للحوادث، واستخبارات التهديدات، وتحليل البرمجيات الخبيثة، وأمن المدن الذكية والتحقيق في العملات الرقمية.",
  "Developed practical forensic automation and custom Wazuh detection rules.": "طورت أدوات عملية لأتمتة التحقيقات وقواعد كشف مخصصة لمنصة Wazuh.",
  "Recognized as an outstanding trainee at Tuwaiq Academy.": "تم اختياري ضمن المتدربين المتميزين في أكاديمية طويق.",
  "Jul 2025 – Dec 2025 · Graduate development program": "يوليو 2025 – ديسمبر 2025 · برنامج تطوير الخريجين",
  "Graduate Development Program Trainee – Waed": "متدرب في برنامج تطوير الخريجين – واعد",
  "National Housing Company (NHC)": "الشركة الوطنية للإسكان (NHC)",
  "Evaluated four security and data privacy issues in the Ejar platform and delivered technical reports with remediation recommendations.": "قيّمت أربع مشكلات تتعلق بالأمن وخصوصية البيانات في منصة إيجار، وقدمت تقارير تقنية وتوصيات للمعالجة.",
  "Identified an unrestricted file upload vulnerability in the Sallem platform and documented UI/UX issues involving theme switching and pop-ups.": "اكتشفت ثغرة رفع ملفات دون قيود في منصة سلم، ووثقت مشكلات واجهة وتجربة المستخدم المتعلقة بتبديل المظهر والنوافذ المنبثقة.",
  "Selected projects & labs": "المشاريع والمختبرات المختارة",
  "01 / Team project": "01 / مشروع جماعي",
  "MOWJ & ATHAR": "موج وأثر",
  "Maritime cybersecurity & DFIR platform": "منصة الأمن السيبراني البحري والتحقيق الجنائي الرقمي",
  "Co-developed an integrated platform for maritime threat detection and digital forensic investigations, combining AIS and SAR data, anomaly detection, incident investigation workflows, evidence management and chain of custody.": "شاركت في تطوير منصة متكاملة لاكتشاف التهديدات البحرية والتحقيقات الرقمية، تجمع بيانات AIS وSAR واكتشاف الشذوذ ومسارات التحقيق في الحوادث وإدارة الأدلة وسلسلة الحيازة.",
  "Anomaly detection": "اكتشاف الشذوذ",
  "Evidence management": "إدارة الأدلة",
  "02 / Team project": "02 / مشروع جماعي",
  "Local AI agent for DFIR": "وكيل ذكاء اصطناعي محلي للتحقيق الجنائي الرقمي",
  "Co-developed a locally running AI agent that assists SSH investigations and USB data exfiltration cases, with scope for future expansion.": "شاركت في تطوير وكيل ذكاء اصطناعي يعمل محليًا ويساعد في تحقيقات SSH وحالات تسريب البيانات عبر USB، مع قابلية التوسع مستقبلاً.",
  "Local AI": "ذكاء اصطناعي محلي",
  "03 / Personal lab": "03 / مختبر شخصي",
  "Personal security monitoring lab": "مختبر شخصي للمراقبة الأمنية",
  "Built a personal Wazuh environment and authored custom detection rules for security monitoring.": "بنيت بيئة Wazuh شخصية وكتبت قواعد كشف مخصصة للمراقبة الأمنية.",
  "Detection engineering": "هندسة الكشف",
  "04 / Automation tool": "04 / أداة أتمتة",
  "Remote evidence collection automation": "أتمتة جمع الأدلة عن بُعد",
  "Automated volatile RAM collection and remote Windows event log extraction with SHA-256 hashing to support evidence integrity.": "أتمتّ جمع بيانات الذاكرة المتطايرة واستخراج سجلات أحداث Windows عن بُعد، مع استخدام SHA-256 للتحقق من سلامة الأدلة.",
  "View repository ↗": "عرض المستودع ↗",
  "05 / Automation tool": "05 / أداة أتمتة",
  "Linux Incident Response": "الاستجابة لحوادث Linux",
  "Forensic automation framework": "إطار لأتمتة التحقيقات الرقمية",
  "Developed a Bash triage framework collecting five categories of Linux artifacts, detecting history wiping and generating 24-hour activity timelines and reports.": "طورت إطار فرز أولي باستخدام Bash لجمع خمس فئات من آثار Linux، واكتشاف مسح سجل الأوامر، وإنشاء خطوط زمنية للنشاط خلال 24 ساعة وتقارير جنائية.",
  "Incident response": "الاستجابة للحوادث",
  "06 / Applied project": "06 / مشروع تطبيقي",
  "Smart City": "المدينة الذكية",
  "IoT air quality dashboard": "لوحة متابعة جودة الهواء بإنترنت الأشياء",
  "Developed a ThingsBoard dashboard to visualize air quality sensor data and monitor alerts.": "طورت لوحة بيانات باستخدام ThingsBoard لاستعراض بيانات مستشعرات جودة الهواء ومتابعة التنبيهات.",
  "Monitoring": "المراقبة",
  "07 / Virtual lab": "07 / مختبر افتراضي",
  "Malware Analysis": "تحليل البرمجيات الخبيثة",
  "Dedicated virtual lab": "مختبر افتراضي مخصص",
  "Configured a dedicated virtual machine for malware analysis and investigation practice.": "جهزت جهازًا افتراضيًا مخصصًا لتحليل البرمجيات الخبيثة والتدرب على التحقيقات.",
  "Malware analysis": "تحليل البرمجيات الخبيثة",
  "Virtualization": "المحاكاة الافتراضية",
  "08 / Virtual lab": "08 / مختبر افتراضي",
  "Mobile Forensics": "التحقيق الجنائي للجوالات",
  "Configured a dedicated virtual machine for mobile device forensic examination practice.": "جهزت جهازًا افتراضيًا مخصصًا للتدرب على الفحص الجنائي للأجهزة المحمولة.",
  "Mobile forensics": "التحقيق الجنائي للجوالات",
  "Digital evidence": "الأدلة الرقمية",
  "09 / Personal lab": "09 / مختبر شخصي",
  "Detection lab": "مختبر كشف التهديدات",
  "Hands-on SIEM lab on Kali Linux simulating brute-force attacks and using custom SPL queries to isolate source IPs.": "مختبر عملي لأنظمة SIEM على Kali Linux لمحاكاة هجمات التخمين المتكرر واستخدام استعلامات SPL مخصصة لتحديد عناوين IP المصدر.",
  "Security event analysis demo": "عرض تجريبي لتحليل الأحداث الأمنية",
  "Interactive Mini SIEM demonstration using sample security events, not a live security feed. Filter events and inspect example incident details.": "عرض تفاعلي مصغر لنظام SIEM باستخدام أحداث أمنية تجريبية، وليس بثًا أمنيًا مباشرًا. يمكنك تصفية الأحداث وفحص تفاصيل الحوادث النموذجية.",
  "Sample events": "الأحداث التجريبية",
  "Critical / high events": "الأحداث الحرجة والعالية",
  "Events marked blocked": "الأحداث المصنفة كمحظورة",
  "Severity breakdown": "توزيع درجات الخطورة",
  "Sample attack types": "أنواع الهجمات التجريبية",
  "Security event records": "سجلات الأحداث الأمنية",
  "All Severities": "جميع درجات الخطورة",
  "Critical": "حرجة",
  "High": "عالية",
  "Medium": "متوسطة",
  "Low": "منخفضة",
  "Timestamp": "الوقت",
  "Source IP": "عنوان IP المصدر",
  "Target Port": "المنفذ المستهدف",
  "Event Type": "نوع الحدث",
  "Severity": "الخطورة",
  "Action": "الإجراء",
  "Get In Touch": "تواصل معي",
  "Open to entry-level SOC, digital forensics, incident response and cybersecurity opportunities across Saudi Arabia.": "متاح للفرص المهنية في العمليات الأمنية والتحقيق الجنائي الرقمي والاستجابة للحوادث والأمن السيبراني في جميع أنحاء المملكة.",
  "Email": "البريد الإلكتروني",
  "Incident Artifact Details": "تفاصيل آثار الحادث",
  "HMD.Sec · Hamad Al Hajji © 2026": "HMD.Sec · حمد الحاجي © 2026",
  "Search IP, Event, Port, Action...": "ابحث بعنوان IP أو الحدث أو المنفذ أو الإجراء...",
  "Search security events": "البحث في الأحداث الأمنية",
  "Filter severity": "تصفية درجة الخطورة",
  "Sample incident details": "تفاصيل الحادث التجريبي",
  "Close event details": "إغلاق تفاصيل الحدث",
  "View full-size eCDFP certificate": "عرض شهادة eCDFP بالحجم الكامل",
  "INE Security eCDFP certificate awarded to Hamad Alhajji on 20 December 2026": "شهادة eCDFP من INE Security مُنحت لحمد الحاجي في 20 ديسمبر 2026",
  "cybersecurity graduate and eCDFP-certified professional focused on digital forensics, incident response, SOC operations and detection engineering.": "خريج أمن سيبراني ومحترف معتمد بشهادة eCDFP، مهتم بالتحقيق الجنائي الرقمي والاستجابة للحوادث والعمليات الأمنية وهندسة الكشف.",
  "Hamad Al Hajji — cybersecurity graduate and eCDFP-certified professional focused on digital forensics, incident response, SOC operations and detection engineering.": "حمد الحاجي — خريج أمن سيبراني وحاصل على شهادة eCDFP، مهتم بالتحقيق الجنائي الرقمي والاستجابة للحوادث والعمليات الأمنية وهندسة الكشف.",
  "No matching attack events.": "لا توجد هجمات مطابقة.",
  "No matching events.": "لا توجد أحداث مطابقة.",
  "Inspect sample event": "فحص الحدث التجريبي",
  "Event": "الحدث",
  "Source IP / port": "عنوان IP المصدر / المنفذ",
  "Sample SIEM action": "إجراء SIEM التجريبي",
  "Example analysis": "التحليل التجريبي",
  "Suggested response": "الاستجابة المقترحة",
  "Not provided": "غير متوفر",
  "SSH Brute Force": "هجوم تخمين SSH",
  "SQL Injection Attempt": "محاولة حقن SQL",
  "Successful Login": "تسجيل دخول ناجح",
  "Directory Traversal": "تجاوز مسار المجلدات",
  "Port Scan Detected": "اكتشاف مسح المنافذ",
  "SMB Exploit Attempt": "محاولة استغلال SMB",
  "XSS Payload Attack": "هجوم برمجة نصية عبر المواقع (XSS)",
  "Blocked": "محظور",
  "Allowed": "مسموح",
  "Logged": "مسجّل",
  "Multiple failed SSH authentication attempts detected within 10 seconds. Automated IP ban triggered.": "رُصدت محاولات مصادقة SSH فاشلة متعددة خلال 10 ثوانٍ. وتم تفعيل حظر عنوان IP تلقائيًا.",
  "Block IP permanently via Firewall rules & enforce SSH Key Authentication.": "حظر عنوان IP عبر قواعد جدار الحماية بعد التحقق، وفرض المصادقة بمفاتيح SSH.",
  "Payload containing 'UNION SELECT' detected in HTTP GET query parameter.": "رُصدت حمولة تحتوي على UNION SELECT ضمن معلمة طلب HTTP GET.",
  "Sanitize user inputs & implement Parameterized Queries (Prepared Statements).": "تنقية مدخلات المستخدم واستخدام الاستعلامات ذات المعلمات (Prepared Statements).",
  "Authorized user 'h_alhajji' logged in successfully via HTTPS.": "سجّل المستخدم المصرح له h_alhajji الدخول بنجاح عبر HTTPS.",
  "No remediation needed. Monitor for anomalous location logins.": "لا يلزم إجراء معالجة. راقب محاولات تسجيل الدخول من مواقع غير معتادة.",
  "Path traversal pattern ('../../etc/passwd') blocked by Web Application Firewall (WAF).": "حُظر نمط تجاوز المسار بواسطة جدار حماية تطبيقات الويب (WAF).",
  "Disable directory listing & configure proper web server permission access.": "تعطيل سرد المجلدات وضبط أذونات الوصول إلى خادم الويب.",
  "Repeated login failure under account 'admin'.": "فشل تسجيل الدخول بشكل متكرر باستخدام حساب admin.",
  "Disable root/admin remote logins over SSH.": "تعطيل تسجيل الدخول عن بُعد بحسابات root وadmin عبر SSH.",
  "Sequential SYN packet scans targeting multiple open ports.": "رُصد مسح متتابع بحزم SYN يستهدف عدة منافذ مفتوحة.",
  "Configure IDS/IPS rate-limiting rules for port scanning.": "ضبط قواعد الحد من معدل مسح المنافذ في أنظمة IDS/IPS.",
  "EternalBlue (MS17-010) exploit signature matched during packet inspection.": "تطابق توقيع استغلال EternalBlue ‏(MS17-010) أثناء فحص الحزم.",
  "Disable SMBv1 network-wide and apply critical Windows patches.": "تعطيل SMBv1 على مستوى الشبكة وتطبيق تحديثات Windows الأمنية الحرجة.",
  "Analyst session created successfully.": "تم إنشاء جلسة المحلل بنجاح.",
  "Regular session timeout enforcement.": "تطبيق مهلة انتهاء الجلسات بصورة منتظمة.",
  "Sample event: SSH Brute Force.": "حدث تجريبي: هجوم تخمين SSH.",
  "Sample event: XSS Payload Attack.": "حدث تجريبي: هجوم XSS.",
  "Review related events and validate the detection before taking action.": "مراجعة الأحداث ذات الصلة والتحقق من صحة الكشف قبل اتخاذ إجراء."
};
Object.assign(arabic, {"Hi, I'm Hamad Al Hajji": "مرحبًا، أنا حمد الحاجي", "Home": "الرئيسية", "Portfolio": "المشاريع", "Projects": "المشاريع", "About Me": "نبذة عني", "Contact Me": "تواصل معي", "Who am I?": "من أنا؟", "Work Timeline": "المسار المهني", "Get in touch": "تواصل معي", "Follow Me": "تابعني", "View project": "عرض المشروع", "View project details": "عرض تفاصيل المشروع", "Close project details": "إغلاق تفاصيل المشروع", "Mini SIEM": "نظام SIEM مصغر", "← Portfolio": "المشاريع ←", "Name": "الاسم", "Message": "الرسالة", "Send": "إرسال", "Toggle color theme": "تبديل المظهر", "Open navigation": "فتح القائمة", "Template illustration": "رسم القالب", "Social profiles": "الحسابات الاجتماعية", "Opens your email application. No message has been sent automatically.": "سيتم فتح تطبيق البريد الإلكتروني. لم تُرسل الرسالة تلقائيًا.", "Cyber Threat Intelligence": "استخبارات التهديدات", "Incident Response": "الاستجابة للحوادث", "Security Operations": "العمليات الأمنية", "Detection Engineering": "هندسة الكشف", "Forensic Automation": "أتمتة التحقيقات"});
Object.assign(arabic, {"HMD.SEC logo":"شعار HMD.SEC"});
Object.assign(arabic, {"SIEM Lab":"مختبر SIEM"});
Object.assign(arabic, {
 "Sending your message…": "جارٍ إرسال رسالتك…",
 "Thank you! Your message has been submitted successfully.": "شكرًا لك! تم إرسال رسالتك بنجاح.",
 "The message could not be submitted. Please try again or contact me by email.": "تعذّر إرسال الرسالة. حاول مرة أخرى أو تواصل معي عبر البريد الإلكتروني.",
 "Could not confirm submission. Please check your connection before trying again.": "تعذّر تأكيد الإرسال. تحقق من اتصالك قبل إعادة المحاولة.",
 "Too many requests. Please wait and try again later.": "طلبات كثيرة. يرجى الانتظار والمحاولة لاحقًا."
});
let language = 'en';
let contactStatus = '';
const staticText = [];
const staticAttributes = [];
const languageKey = 'hmdsec-language';
const t = value => language === 'ar' ? (arabic[value] ?? value) : value;
function collectTranslations(){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 let n;
 while((n=walker.nextNode())){
  if(n.parentElement.closest('script,style,.language-switch'))continue;
  const original=n.nodeValue, key=original.trim();
  if(Object.hasOwn(arabic,key)) staticText.push({node:n,original,key});
 }
 for(const el of document.querySelectorAll('[aria-label],[placeholder],[alt],meta[name="description"]')){
  for(const name of ['aria-label','placeholder','alt','content']){
   const original=el.getAttribute(name);
   if(original!==null && Object.hasOwn(arabic,original)) staticAttributes.push({el,name,original});
  }
 }
 const title=document.title;
 if(Object.hasOwn(arabic,title)) staticAttributes.push({el:document.querySelector('title'),name:null,original:title});
}
function setLanguage(next,remember=true){
 language=next==='ar'?'ar':'en';
 document.documentElement.lang=language;
 document.documentElement.dir=language==='ar'?'rtl':'ltr';
 for(const {node,original,key} of staticText)node.nodeValue=original.replace(key,t(key));
 for(const {el,name,original} of staticAttributes){
  if(name===null)el.textContent=t(original);else el.setAttribute(name,t(original));
 }
 $('lang-en').setAttribute('aria-pressed',String(language==='en'));
 $('lang-ar').setAttribute('aria-pressed',String(language==='ar'));
 if(remember){try{localStorage.setItem(languageKey,language);}catch(e){/* optional storage */}}
 renderContactStatus();
 refresh();
}
function initLanguage(){
 collectTranslations();
 let saved='en';
 try{saved=localStorage.getItem(languageKey)||'en';}catch(e){}
 $('lang-en').addEventListener('click',()=>setLanguage('en'));
 $('lang-ar').addEventListener('click',()=>setLanguage('ar'));
 setLanguage(saved,false);
}
const $ = id => document.getElementById(id);
let logs = fallbackLogs, lastFocus;
function bars(id, pairs) {
 const el=$(id); el.replaceChildren(); const max=Math.max(1,...pairs.map(p=>p[1]));
 for(const [label,count] of pairs){const row=document.createElement('div');row.className='bar-row';const name=document.createElement('span');name.textContent=t(label);const track=document.createElement('div');track.className='bar-track';const fill=document.createElement('div');fill.className='bar-fill';fill.style.width=(count/max*100)+'%';track.append(fill);const val=document.createElement('span');val.textContent=count;row.append(name,track,val);el.append(row);}
}
function refresh(){
 const q=$('logSearchInput').value.trim().toLowerCase(), sev=$('severityFilter').value;
 const data=logs.filter(x=>(sev==='ALL'||x.severity===sev)&&[...Object.values(x),...Object.values(x).map(v=>typeof v==='string'?t(v):v)].join(' ').toLowerCase().includes(q));
 $('stat-total').textContent=data.length;$('stat-critical').textContent=data.filter(x=>['High','Critical'].includes(x.severity)).length;$('stat-blocked').textContent=data.filter(x=>x.action==='Blocked').length;
 bars('severityChart',['Critical','High','Medium','Low'].map(s=>[s,data.filter(x=>x.severity===s).length]));
 const counts={};for(const x of data)if(x.event_type!=='Successful Login')counts[x.event_type]=(counts[x.event_type]||0)+1;bars('attackTypeChart',Object.entries(counts));if(!Object.keys(counts).length)$('attackTypeChart').textContent=t('No matching attack events.');
 const body=$('logTableBody');body.replaceChildren();if(!data.length){const row=body.insertRow();const cell=row.insertCell();cell.colSpan=6;cell.textContent=t('No matching events.');return;}
 for(const x of data){const row=body.insertRow();row.tabIndex=0;row.style.cursor='pointer';row.title=t('Inspect sample event');for(const key of ['timestamp','source_ip','dest_port','event_type','severity','action']){const td=row.insertCell();td.textContent=t(x[key]);if(['timestamp','source_ip','dest_port'].includes(key))td.dir='ltr';if(key==='severity')td.dataset.severity=x.severity;}row.addEventListener('click',()=>showDetails(x,row));row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showDetails(x,row);}});}
}
function showDetails(x,row){lastFocus=row;const c=$('modalContent');c.replaceChildren();for(const [k,v] of [['Event',x.event_type],['Source IP / port',x.source_ip+' / '+x.dest_port],['Severity',x.severity],['Sample SIEM action',x.action],['Example analysis',x.details],['Suggested response',x.remediation]]){const p=document.createElement('p');const b=document.createElement('strong');b.textContent=t(k)+': ';p.append(b,document.createTextNode(t(v||'Not provided')));c.append(p);}$('logModal').style.display='flex';$('closeModal').focus();}
function closeDetails(){$('logModal').style.display='none';lastFocus?.focus();}
document.addEventListener('DOMContentLoaded',async()=>{initLanguage();initTemplate();$('logSearchInput').addEventListener('input',refresh);$('severityFilter').addEventListener('change',refresh);$('closeModal').addEventListener('click',closeDetails);$('logModal').addEventListener('click',e=>{if(e.target===$('logModal'))closeDetails();});document.addEventListener('keydown',e=>{if($('logModal').style.display==='flex'){if(e.key==='Escape')closeDetails();if(e.key==='Tab'){e.preventDefault();$('closeModal').focus();}}});if(location.protocol!=='file:'){try{const res=await fetch('sample_security_logs.json');if(res.ok){const data=await res.json();if(Array.isArray(data)){logs=data;refresh();}}}catch(e){/* Offline fallback remains available. */}}});

function renderContactStatus(){
 const note=$('contact-note');
 note.textContent=t(contactStatus);
 note.hidden=!contactStatus;
}
function initContactForm(){
 const form=$('contact-form'), button=form.querySelector('button[type="submit"]');
 let sending=false;
 const setStatus=message=>{contactStatus=message;renderContactStatus();};
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(sending || !form.reportValidity())return;
  const data=new FormData(form);
  const fields=[...form.querySelectorAll('input, textarea')];
  sending=true;
  button.disabled=true;
  fields.forEach(field=>field.disabled=true);
  form.setAttribute('aria-busy','true');
  setStatus('Sending your message…');
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),20000);
  try{
   const response=await fetch(form.action,{
    method:'POST',
    headers:{Accept:'application/json'},
    body:data,
    signal:controller.signal
   });
   if(response.ok){
    form.reset();
    setStatus('Thank you! Your message has been submitted successfully.');
   }else if(response.status===429){
    setStatus('Too many requests. Please wait and try again later.');
   }else{
    setStatus('The message could not be submitted. Please try again or contact me by email.');
   }
  }catch(error){
   setStatus('Could not confirm submission. Please check your connection before trying again.');
  }finally{
   clearTimeout(timeout);
   sending=false;
   button.disabled=false;
   fields.forEach(field=>field.disabled=false);
   form.removeAttribute('aria-busy');
  }
 });
}
function initTemplate(){
 const menu=$('site-navigation'),toggle=$('menu-toggle'),theme=$('theme-toggle');
 const closeMenu=()=>{menu.classList.remove('menu__opend');menu.inert=true;document.body.classList.remove('ovhidden');toggle.setAttribute('aria-expanded','false');};
 toggle.addEventListener('click',()=>{if(menu.classList.contains('menu__opend')){closeMenu();return;}menu.classList.add('menu__opend');menu.inert=false;toggle.setAttribute('aria-expanded','true');});
 function route(){const valid=['home','portfolio','about','contact','dashboard'];const id=valid.includes(location.hash.slice(1))?location.hash.slice(1):'home';for(const v of document.querySelectorAll('.view')){v.hidden=v.id!==id;if(!v.hidden){v.classList.remove('route-enter');void v.offsetWidth;v.classList.add('route-enter');}}closeMenu();window.scrollTo(0,0);}
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){closeMenu();if(a.getAttribute('href')===location.hash)route();return;}if(menu.classList.contains('menu__opend')&&!menu.contains(e.target)&&!toggle.contains(e.target)&&!e.target.closest('.header-controls'))closeMenu();});
 window.addEventListener('hashchange',route);route();
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('menu__opend')){closeMenu();toggle.focus();}});
 theme.setAttribute('aria-pressed',String(document.documentElement.dataset.theme==='dark'));
 theme.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;theme.setAttribute('aria-pressed',String(next==='dark'));try{localStorage.setItem('hmdsec-theme',next)}catch(e){}});
 for(const card of document.querySelectorAll('.po_item')){const btn=card.querySelector('.project-open');const close=card.querySelector('.project-close');const update=open=>{card.classList.toggle('project-active',open);btn.setAttribute('aria-expanded',String(open));};btn.addEventListener('click',()=>update(!card.classList.contains('project-active')));close.addEventListener('click',()=>{update(false);btn.focus();});}
 initContactForm();
 const words=['Digital Forensics','Incident Response','Detection Engineering','Security Operations'];const tw=$('typewriter');let n=0,i=0,deleting=false,previous=language;if(matchMedia('(prefers-reduced-motion: reduce)').matches){tw.textContent=t(words[0]);for(const id of ['lang-en','lang-ar'])$(id).addEventListener('click',()=>{tw.textContent=t(words[0]);});return;}
 function tick(){if(previous!==language){previous=language;i=0;deleting=false;}const w=t(words[n]);i+=deleting?-1:1;tw.textContent=w.slice(0,Math.max(0,i));let delay=deleting?25:75;if(!deleting&&i>=w.length){deleting=true;delay=1500;}else if(deleting&&i<=0){deleting=false;n=(n+1)%words.length;delay=180;}setTimeout(tick,delay);}tick();
}
