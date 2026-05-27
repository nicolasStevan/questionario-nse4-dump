import { useState } from "react";

const allQuestions = [
  {
    id: 1,
    exhibit: `SD-WAN Zones GUI — Painel lateral mostra três zonas:
• virtual-wan-link (ícone [+] de expansão visível)
• Underlay (sem ícone [+], ícone de status vermelho)
• overlay (ícone [+] de expansão visível)
Gráfico de Bandwidth mostra 4 SD-WAN Members: port4, port6, port2, port3.`,
    question: "Refer to the exhibit. An SD-WAN zone configuration on the FortiGate GUI is shown. Based on the exhibit, which statement is true?",
    options: [
      { id: "A", text: "The Underlay zone contains no member." },
      { id: "B", text: "The virtual-wan-link and overlay zones can be deleted." },
      { id: "C", text: "The Underlay zone is the zone by default." },
      { id: "D", text: "port2 and port3 are not assigned to a zone." },
    ],
    correct: ["A"],
    multiSelect: false,
  },
  {
    id: 2,
    exhibit: null,
    question:
      "An administrator wants to configure dead peer detection (DPD) on IPsec VPN for detecting dead tunnels. The requirement is that FortiGate sends DPD probes only when there is no inbound traffic. Which DPD mode on FortiGate meets this requirement?",
    options: [
      { id: "A", text: "On Demand" },
      { id: "B", text: "Enabled" },
      { id: "C", text: "On Idle" },
      { id: "D", text: "Disabled" },
    ],
    correct: ["A"],
    multiSelect: false,
  },
  {
    id: 3,
    exhibit: `Saída do comando "diagnose debug rating":
Locale   : english
Service  : Web-filter
Status   : Enable
License  : Contract
Protocol : https
Port     : 8888
Anycast  : Disable
Default servers: Not included

Server List (Wed Sep 20 09:22:42 2023):
IP            Weight  RTT  Flags  TZ  FortiGuard-requests  Curr Lost  Total Lost  Updated Time
10.0.1.241     -244    2    I      0         122             0           0          Wed Sep 20 09:21:55 2023`,
    question:
      "Refer to the exhibit. Which two statements about the FortiGuard connection are true? (Choose two.)",
    options: [
      { id: "A", text: "The weight increases as the number of failed packets rises." },
      { id: "B", text: "You can configure unreliable protocols to communicate with FortiGuard Server." },
      { id: "C", text: "FortiGate identified the FortiGuard Server using DNS lookup." },
      { id: "D", text: "FortiGate is using the default port for FortiGuard communication." },
    ],
    correct: ["A", "D"],
    multiSelect: true,
  },
  {
    id: 4,
    exhibit: null,
    question:
      "What are two features of FortiGate FSSO agentless polling mode? (Choose two.)",
    options: [
      { id: "A", text: "FortiGate uses the AD server as the collector agent." },
      { id: "B", text: "FortiGate uses the SMB protocol to read the event viewer logs from the DCs." },
      { id: "C", text: "FortiGate does not support workstation check." },
      { id: "D", text: "FortiGate directs the collector agent to use a remote LDAP server." },
    ],
    correct: ["B", "C"],
    multiSelect: true,
  },
  {
    id: 5,
    exhibit: null,
    question:
      "An administrator wants to form an HA cluster using the FGCP protocol. Which two requirements must the administrator ensure both members fulfill? (Choose two.)",
    options: [
      { id: "A", text: "They must have the same hard drive configuration." },
      { id: "B", text: "They must have the same number of configured VDOMs." },
      { id: "C", text: "They must have the heartbeat interfaces in the same subnet." },
      { id: "D", text: "They must have the same HA group ID." },
    ],
    correct: ["B", "D"],
    multiSelect: true,
  },
  {
    id: 6,
    exhibit: `Phase 2 Selectors — IPsec Tunnel Configuration:

HQ-NGFW:
  Local Address : 10.0.11.0/255.255.255.0
  Remote Address: 172.20.1.0/255.255.255.0
  Encryption    : AES128 / SHA1
  DH Group      : 5 (selecionado)
  Key Lifetime  : 43200 s

BR1-FGT:
  Local Address : 172.20.1.0/255.255.255.0
  Remote Address: 10.11.0.0/255.255.0.0  ← (diverge do local do HQ!)
  Encryption    : AES256 / SHA1
  DH Group      : 14 (selecionado)
  Key Lifetime  : 14400 s`,
    question:
      "Refer to the exhibit. A network administrator is troubleshooting an IPsec tunnel between two FortiGate devices. The administrator has determined that phase 1 status is up, but phase 2 fails to come up. Based on the phase 2 configuration shown in the exhibit, which two configuration changes will bring phase 2 up? (Choose two.)",
    options: [
      { id: "A", text: "On BR1-FGT, set Remote Address to 10.0.11.0/255.255.255.0." },
      { id: "B", text: "On HQ-NGFW, enable Diffie-Hellman Group 2." },
      { id: "C", text: "On BR1-FGT, set Seconds to 43200." },
      { id: "D", text: "On HQ-NGFW, set Encryption to AES256." },
    ],
    correct: ["A", "D"],
    multiSelect: true,
  },
  {
    id: 7,
    exhibit: `Edit SSL/SSH Inspection Profile:
  Inspection method    : [Full SSL Inspection] ← selecionado
  CA certificate       : Fortinet_CA_SSL
  Blocked certificates : Block
  Untrusted SSL certs  : Block
  Server certificate SNI check: [Enable] [Strict ✓] [Disable]`,
    question:
      "Refer to the exhibit. What would be the impact of these settings on the Server certificate SNI check configuration on FortiGate?",
    options: [
      { id: "A", text: "FortiGate will accept and use the CN in the server certificate for URL filtering if the SNI does not match the CN or SAN fields." },
      { id: "B", text: "FortiGate will accept the connection with a warning if the SNI does not match the CN or SAN fields." },
      { id: "C", text: "FortiGate will close the connection if the SNI does not match the CN or SAN fields." },
      { id: "D", text: "FortiGate will close the connection if the SNI does not match the CN and SAN fields." },
    ],
    correct: ["C"],
    multiSelect: false,
  },
  {
    id: 8,
    exhibit: `Application Sensor (Categories):
  Game: Block | P2P: Block | Proxy: Block
  Social Media: Block | Video/Audio: Block
  Unknown Applications: Block

Application and Filter Overrides:
  Priority 1 — [BHVR] Excessive-Bandwidth — Filter — Block

Firewall Policy:
  Inspection mode   : Proxy-based
  Application control: enabled (default profile)
  SSL inspection    : certificate-inspection`,
    question:
      "Refer to the exhibits. You have implemented the application sensor and the corresponding firewall policy as shown. You cannot access any of the Google applications, but you are able to access www.fortinet.com. Which two actions would you take to resolve the issue? (Choose two.)",
    options: [
      { id: "A", text: "Set SSL inspection to deep-content inspection." },
      { id: "B", text: "Move up Google in the Application and Filter Overrides section to set its priority higher." },
      { id: "C", text: 'Add "Google.com" to the URL category in the security profile.' },
      { id: "D", text: "Change the Inspection mode to Flow-based." },
      { id: "E", text: "Set the action for Google in the Application and Filter Overrides section to Allow." },
    ],
    correct: ["B", "E"],
    multiSelect: true,
  },
  {
    id: 9,
    exhibit: `config system global
    set av-failopen one-shot
end

config ips global
    set fail-open enable
end`,
    question:
      "Refer to the exhibit. Based on this partial configuration, what are the two possible outcomes when FortiGate enters conserve mode? (Choose two.)",
    options: [
      { id: "A", text: "FortiGate drops new sessions requiring inspection." },
      { id: "B", text: "Administrators must restart FortiGate to allow new sessions." },
      { id: "C", text: "Administrators cannot change the configuration." },
      { id: "D", text: "FortiGate skips quarantine actions." },
    ],
    correct: ["C", "D"],
    multiSelect: true,
  },
  {
    id: 10,
    exhibit: null,
    question:
      "An administrator has configured a dialup IPsec VPN on FortiGate with add-route enabled. However, the static route is not showing in the routing table. Which two statements about this scenario are correct? (Choose two.)",
    options: [
      { id: "A", text: "The administrator must use a policy route instead of a static route for add-route to work properly." },
      { id: "B", text: "The administrator must ensure phase 2 is successfully established." },
      { id: "C", text: "The administrator must define the remote network correctly in the phase 2 selectors." },
      { id: "D", text: "The administrator must enable a dynamic routing protocol on the dialup interface." },
    ],
    correct: ["B", "C"],
    multiSelect: true,
  },
  {
    id: 11,
    exhibit: `New RADIUS Server:
  Name                    : FortiAuthenticator-RADIUS
  Authentication method   : Default
  NAS IP                  : (vazio)
  Include in every user group: ● ON
  Primary Server IP/Name  : 10.0.13.130`,
    question:
      "Refer to the exhibit. An administrator added a configuration for a new RADIUS server. While configuring, the administrator enabled 'Include in every user group'. What is the impact of enabling this option in a RADIUS configuration?",
    options: [
      { id: "A", text: "This option places the RADIUS server, and all users who can authenticate against that server, into every FortiGate user group." },
      { id: "B", text: "This option places all FortiGate users and groups required to authenticate into the RADIUS server, which, in this case, is FortiAuthenticator." },
      { id: "C", text: "This option places the RADIUS server, and all users who can authenticate against that server, into every RADIUS group." },
      { id: "D", text: "This option places all users into every RADIUS user group, including groups that are used for the LDAP server on FortiGate." },
    ],
    correct: ["A"],
    multiSelect: false,
  },
  {
    id: 12,
    exhibit: null,
    question:
      "You have created a web filter profile named restrict_media-profile with a daily category usage quota. When you are adding the profile to the firewall policy, the restrict_media-profile is not listed in the available web profile drop-down. What could be the reason?",
    options: [
      { id: "A", text: "The web filter profile is already referenced in another firewall policy." },
      { id: "B", text: "The firewall policy is in no-inspection mode instead of deep-inspection." },
      { id: "C", text: "The naming convention used in the web filter profile is restricting it in the firewall policy." },
      { id: "D", text: "The inspection mode in the firewall policy is not matching with web filter profile feature set." },
    ],
    correct: ["D"],
    multiSelect: false,
  },
  {
    id: 13,
    exhibit: `Diagrama de rede:
  PC1 (10.0.11.1), PC2 (10.0.11.2), PC3 (10.0.11.3)
  → FortiGate port4 (10.0.11.254) → port2 (100.65.0.101) → Internet

Dynamic IP Pool "Internet-pool":
  Type            : One-to-One
  External IP Range: 100.65.0.110 – 100.65.0.111
  ARP Reply       : Enabled

Firewall Policy:
  NAT             : Enabled
  IP pool config  : Use Dynamic IP Pool → Internet-pool`,
    question:
      "Refer to the exhibits. Two PCs, PC1 and PC2, are connected behind FortiGate and can access the internet successfully. However, when the administrator adds a third PC to the network (PC3), the PC cannot connect to the internet. Based on the information shown in the exhibit, which two configuration options can the administrator use to fix the connectivity issue for PC3? (Choose two.)",
    options: [
      { id: "A", text: "In the system settings, set Multiple Interface Policies to enable." },
      { id: "B", text: "In the IP pool configuration, set end IP to 100.65.0.112." },
      { id: "C", text: "In the firewall policy, set match-vip to enable using CLI." },
      { id: "D", text: "In the IP pool configuration, set type to overload." },
    ],
    correct: ["B", "D"],
    multiSelect: true,
  },
  {
    id: 14,
    exhibit: null,
    question:
      "Which two statements are correct when the FortiGate device enters conserve mode? (Choose two.)",
    options: [
      { id: "A", text: "FortiGate refuses to accept configuration changes." },
      { id: "B", text: "FortiGate halts complete system operation and requires a reboot to regain available resources." },
      { id: "C", text: "FortiGate continues to transmit packets without IPS inspection when the fail-open global setting in IPS is enabled." },
      { id: "D", text: "FortiGate continues to run critical security actions, such as quarantine." },
    ],
    correct: ["A", "C"],
    multiSelect: true,
  },
  {
    id: 15,
    exhibit: `Topologia HA: HQ-NGFW-1 (topo) e HQ-NGFW-2 (base) conectados via port7/port8 (heartbeat).
HA Status atual:
  HQ-NGFW-1 (FGVM02TM24013423) — HA cluster index = 1
  HQ-NGFW-2 (FGVM02TM24013501) — HA cluster index = 0
  Primary  : FGVM02TM24013423 (HQ-NGFW-1)
  Secondary: FGVM02TM24013501 (HQ-NGFW-2)

Nova configuração aplicada:
  HQ-NGFW-1: set override disable | set priority 90
  HQ-NGFW-2: set override enable  | set priority 110`,
    question:
      "Refer to the exhibits. Based on the current HA status, an administrator updates the override and priority parameters on HQ-NGFW-1 and HQ-NGFW-2 as shown in the exhibits. What would be the expected outcome in the HA cluster?",
    options: [
      { id: "A", text: "HQ-NGFW-2 will take over as the primary because it has the override enable setting and higher priority than HQ-NGFW-1." },
      { id: "B", text: "HQ-NGFW-1 will remain the primary because HQ-NGFW-2 has lower priority." },
      { id: "C", text: "The HA cluster will become out of sync because the override setting must match on all HA members." },
      { id: "D", text: "HQ-NGFW-1 will synchronize the override disable setting with HQ-NGFW-2." },
    ],
    correct: ["A"],
    multiSelect: false,
  },
  {
    id: 16,
    exhibit: `Firewall Policy "Internet (1)" — port4 → port2:
  Source     : HQ_SUBNET + Remote-users (grupo de usuários)
  Destination: all
  Service    : ALL_ICMP + HTTPS + HTTP
  Action     : ACCEPT | NAT: ON
  Security   : Web filter (Category_Monitor) + SSL (certificate-inspection)`,
    question:
      "Refer to the exhibit. A firewall policy to enable active authentication is shown. When attempting to access an external website using an active authentication method, the user is not presented with a login prompt. What is the most likely reason for this situation?",
    options: [
      { id: "A", text: "No matching user account exists for this user." },
      { id: "B", text: "The Remote-users group must be set up correctly in the FSSO configuration." },
      { id: "C", text: "The Remote-users group is not added to the Destination." },
      { id: "D", text: "The Service DNS is required in the firewall policy." },
    ],
    correct: ["D"],
    multiSelect: false,
  },
  {
    id: 17,
    exhibit: null,
    question:
      "When configuring firewall policies, which of the following is true regarding the policy ID? (Choose two.)",
    options: [
      { id: "A", text: "A firewall policy ID identifies the order of policy execution in firewall policies." },
      { id: "B", text: "A policy ID cannot be modified once a policy is created." },
      { id: "C", text: "You can create a policy in CLI with policy ID 0." },
      { id: "D", text: "It is mandatory to provide a policy ID while creating a firewall policy regardless of GUI or CLI." },
    ],
    correct: ["B", "C"],
    multiSelect: true,
  },
  {
    id: 18,
    exhibit: `Diagrama: HQ-NGFW WAN(port2)=100.65.0.101/24, LAN(port4)=10.0.11.254/24
HQ-PC-1 = 10.0.11.50. BR1-FGT WAN = 100.65.1.111.

NAT IP Pools (LAN→WAN):
  SNAT-Pool    : 100.65.0.49–100.65.0.49   (Overload)
  SNAT-Remote  : 100.65.0.149–100.65.0.149 (Overload)
  SNAT-Remote1 : 100.65.0.99–100.65.0.99   (Overload)

Firewall Policies (LAN→WAN):
  TCP traffic (2) : Service ALL_TCP | Dest BR1-FGT | Pool SNAT-Pool
  PING traffic (3): Service PING    | Dest all     | Pool SNAT-Remote1
  IGMP traffic (4): Service IGMP    | Dest all     | Pool SNAT-Remote`,
    question:
      "Refer to the exhibits. The WAN (port2) interface has the IP address 100.65.0.101. The LAN (port4) interface has the IP address 10.0.11.254. Which IP address will be used to source NAT (SNAT) the traffic, if the user on HQ-PC-1 (10.0.11.50) pings the IP address of BR-FGT (100.65.1.111)?",
    options: [
      { id: "A", text: "100.65.0.101" },
      { id: "B", text: "100.65.0.49" },
      { id: "C", text: "100.65.0.149" },
      { id: "D", text: "100.65.0.99" },
    ],
    correct: ["D"],
    multiSelect: false,
  },
  {
    id: 19,
    exhibit: null,
    question:
      "An administrator manages a FortiGate model that supports NTurbo. How does NTurbo acceleration enhance antivirus performance?",
    options: [
      { id: "A", text: "For flow-based inspection, NTurbo establishes a dedicated data path to redirect traffic between the IPS engine and FortiGate ingress and egress interfaces." },
      { id: "B", text: "For flow-based inspection, NTurbo creates two inspection sessions on the FortiGate device." },
      { id: "C", text: "For proxy-based inspection, NTurbo offloads traffic to the content processor." },
      { id: "D", text: "For proxy-based inspection, NTurbo buffers the whole file and then sends it to the antivirus engine." },
    ],
    correct: ["A"],
    multiSelect: false,
  },
  {
    id: 20,
    exhibit: `HQ-NGFW-1 # diagnose test application ipsmonitor 1
pid = 2044, engine count = 0 (+1)
0 - pid:2074:2074 cfg:1 master:0 run:1`,
    question:
      "Refer to the exhibit. As an administrator you have created an IPS profile, but it is not performing as expected. While testing you got the output as shown in the exhibit. What could be the possible reason of the diagnose output shown in the exhibit?",
    options: [
      { id: "A", text: "There is no firewall policy configured with an IPS security profile." },
      { id: "B", text: "Administrator entered the command diagnose test application ipsmonitor 5." },
      { id: "C", text: "FortiGate entered into IPS fail open state." },
      { id: "D", text: "Administrator entered the command diagnose test application ipsmonitor 99." },
    ],
    correct: ["A"],
    multiSelect: false,
  },
  {
    id: 21,
    exhibit: `Log entry (UTM Application Control):
  type="utm"  subtype="app-ctrl"  action="block"
  policyid=1  appid=30220  appcat="Video/Audio"
  service="HTTP"  apprisk="elevated"
  app="ABC.Com"  hostname="abc.go.com"
  poluuid="b11ac58c-791b-51e7-4600-12f829a689d9"
  srcip=10.0.11.50  dstip=54.146.230.62`,
    question:
      "Refer to the exhibit. Which two ways can you view the log messages shown in the exhibit? (Choose two.)",
    options: [
      { id: "A", text: "By right clicking the implicit deny policy." },
      { id: "B", text: "Using the FortiGate CLI command diagnose log test." },
      { id: "C", text: "By filtering by policy universally unique identifier (UUID) and application name in the log entry." },
      { id: "D", text: "In the Forward Traffic section." },
    ],
    correct: ["C", "D"],
    multiSelect: true,
  },
  {
    id: 22,
    exhibit: `SD-WAN Traffic Log — colunas habilitadas: Application Name | Result | Policy ID | Destination Interface | SD-WAN Quality | SD-WAN Rule Name

Entradas mostradas:
  YouTube  — Accept (8.08 kB) — 1 (DIA) — port2 — [vazio] — [vazio]
  YouTube  — Accept (UTM)     — 1 (DIA) — port2 — [vazio] — [vazio]
  Facebook — Accept (UTM)     — 1 (DIA) — port1 — [vazio] — [vazio]
  Facebook — Accept (3.33 kB) — 1 (DIA) — port1 — [vazio] — [vazio]
  CNN      — Accept (UTM)     — 1 (DIA) — port2 — [vazio] — [vazio]

Coluna "SD-WAN Rule Name" está vazia em todas as entradas.`,
    question:
      "Refer to the exhibit. The administrator configured SD-WAN rules and set the FortiGate traffic log page to display SD-WAN-specific columns: SD-WAN Quality and SD-WAN Rule Name. FortiGate allows the traffic according to policy ID 1. Despite these settings, the traffic logs do not show the name of the SD-WAN rule used to steer those traffic flows. What could be the reason?",
    options: [
      { id: "A", text: "SD-WAN rule names do not appear immediately. The administrator must refresh the page." },
      { id: "B", text: "There is no application control profile applied to the firewall policy." },
      { id: "C", text: "Destinations in the SD-WAN rules are configured for each application, but feature visibility is not enabled." },
      { id: "D", text: "FortiGate load balanced the traffic according to the implicit SD-WAN rule." },
    ],
    correct: ["D"],
    multiSelect: false,
  },
  {
    id: 23,
    exhibit: `Diagrama: WAN(port2)=100.65.0.101/24, LAN(port4)=10.0.11.254/24
Host remoto: 100.65.1.111. Servidor interno: 10.0.11.50.

VIP "VIP-WEB-SERVER":
  Interface        : WAN (port2)
  Type             : Static NAT
  External IP      : 100.65.0.200
  Map to IPv4      : 10.0.11.50
  Port Forwarding  : TCP, One-to-one
  External port    : 443  →  Map to port: 4443

Firewall Policies:
  Internet (1)        : LAN→WAN | all→all | ACCEPT | NAT ON
  Web_Server_Access (2): WAN→LAN | all→VIP-WEB-SERVER | HTTPS | ACCEPT | NAT Disabled`,
    question:
      "Refer to the exhibits. If the host 100.65.1.111 sends a TCP SYN packet on port 443 to 100.65.0.200, what will the source address, destination address, and destination port of the packet be at the time FortiGate forwards the packet to the destination?",
    options: [
      { id: "A", text: "10.0.11.254, 100.65.0.200, and 443, respectively." },
      { id: "B", text: "10.0.11.254, 10.0.11.50, and 4443, respectively." },
      { id: "C", text: "100.65.1.111, 10.0.11.50, and 4443, respectively." },
      { id: "D", text: "100.65.1.111, 10.0.11.50, and 443, respectively." },
    ],
    correct: ["C"],
    multiSelect: false,
  },
  {
    id: 24,
    exhibit: null,
    question:
      "A network administrator is reviewing firewall policies in both Interface Pair View and By Sequence View. The policies appear in a different order in each view. Why is the policy order different in these two views?",
    options: [
      { id: "A", text: "By Sequence View groups policies based on rule priority, while Interface Pair View always follows the order of traffic logs." },
      { id: "B", text: "The firewall dynamically reorders policies in Interface Pair View based on recent traffic patterns, but By Sequence View remains static." },
      { id: "C", text: "Interface Pair View sorts policies based on matching interfaces, while By Sequence View shows the actual processing order of rules." },
      { id: "D", text: "Policies in Interface Pair View are prioritized by security levels, while By Sequence View strictly follows the administrator's manual ordering." },
    ],
    correct: ["C"],
    multiSelect: false,
  },
  {
    id: 25,
    exhibit: null,
    question:
      "A new administrator is configuring FSSO authentication on FortiGate using DC Agent Mode. Which step is NOT part of the expected process?",
    options: [
      { id: "A", text: "The DC agent sends login event data directly to FortiGate." },
      { id: "B", text: "FortiGate determines user identity based on the IP address in the FSSO list." },
      { id: "C", text: "The collector agent forwards login event data to FortiGate." },
      { id: "D", text: "The user logs into the Windows domain." },
    ],
    correct: ["A"],
    multiSelect: false,
  },
  {
    id: 26,
    exhibit: null,
    question:
      "Which statement correctly describes NetAPI polling mode for the FSSO collector agent?",
    options: [
      { id: "A", text: "The collector agent uses a Windows API to query DCs for user logins." },
      { id: "B", text: "The NetSessionEnum function is used to track user logouts." },
      { id: "C", text: "NetAPI polling can increase bandwidth usage in large networks." },
      { id: "D", text: "The collector agent must search Windows application event logs." },
    ],
    correct: ["B"],
    multiSelect: false,
  },
  {
    id: 27,
    exhibit: `HA Configuration — HQ-NGFW-1:
  group-id 5 | group-name "Training" | mode a-p
  hbdev "port7" 0 | session-pickup enable
  override disable | priority 200 | monitor "port1"
  memory-based-failover enable
  memory-failover-threshold       70
  memory-failover-monitor-period  50
  memory-failover-sample-rate     10
  memory-failover-flip-timeout    60

Performance — HQ-NGFW-1:
  Memory: 2042076k total, 1837868k used (90%), 104146k free (5.1%)
  Uptime: 10 days, 22 hours, 50 minutes

Performance — HQ-NGFW-2:
  Memory: 2042076k total, 993836k used (48.7%), 690352k free (33.8%)
  Uptime: 10 days, 10 hours, 50 minutes`,
    question:
      "Refer to the exhibits. An administrator has observed the performance status outputs on an HA cluster for 55 seconds. Which FortiGate is the primary?",
    options: [
      { id: "A", text: "HQ-NGFW-1 with the parameter memory-failover-flip-timeout setting." },
      { id: "B", text: "HQ-NGFW-2 with the parameter priority setting." },
      { id: "C", text: "HQ-NGFW-1 with the parameter override setting." },
      { id: "D", text: "HQ-NGFW-2 with the parameter memory-failover-threshold setting." },
    ],
    correct: ["D"],
    multiSelect: false,
  },
  {
    id: 28,
    exhibit: `Topologia AWS:
┌─────────────────────────┐  ┌──────────────────────────────────┐
│  FortiGate CNF VPC      │  │  Customer VPC                    │
│  [FortiGate CNF]  [GWLB]│  │  [GWLBe]  [EC2]  [Internet GW]  │
└─────────────────────────┘  └──────────────────────────────────┘`,
    question:
      "Refer to the exhibit. A partial cloud topology is shown. You deployed a FortiGate Cloud-Native Firewall (CNF) in AWS. During the deployment, which components must the FortiGate CNF create to handle traffic from the EC2 instance?",
    options: [
      { id: "A", text: "The customer VPC and GWLBe." },
      { id: "B", text: "The gateway load balancer endpoint (GWLBe) in the customer virtual private cloud (VPC)." },
      { id: "C", text: "The CNF VPC, customer VPC, and GWLB." },
      { id: "D", text: "The GWLB, GWLBe, and the internet gateway (IGW) in the customer VPC." },
    ],
    correct: ["B"],
    multiSelect: false,
  },
  {
    id: 29,
    exhibit: `Application and Filter Overrides:
  Priority 1 — ABC.Com   — Type: Application — Action: Allow
  Priority 2 — [BHVR] Excessive-Bandwidth — Type: Filter — Action: Block`,
    question:
      "Refer to the exhibit. An administrator has configured an Application Override for the ABC.Com application signature and set the Action to Allow. This profile is applied to a firewall policy scanning all outbound traffic. Logging is enabled. The administrator accessed the ABC.Com website several times. Why are there no logs generated under security logs for ABC.Com?",
    options: [
      { id: "A", text: "The ABC.Com is hitting the category Excessive-Bandwidth." },
      { id: "B", text: "The ABC.Com Type is set as Application instead of Filter." },
      { id: "C", text: "The ABC.Com is configured under application profile, which must be configured as a web filter profile." },
      { id: "D", text: "The ABC.Com Action is set to Allow." },
    ],
    correct: ["D"],
    multiSelect: false,
  },
  {
    id: 30,
    exhibit: `get system performance status:
  Memory: 2042076k total, 1837868k used (90%), 104146k free (5.1%)

config system global:
  set memory-use-threshold-extreme  89
  set memory-use-threshold-green    82
  set memory-use-threshold-red      88`,
    question:
      "Refer to the exhibits. The system performance output and default configuration of high memory usage thresholds on a FortiGate device are shown. Based on the system performance output, what are the two possible outcomes? (Choose two.)",
    options: [
      { id: "A", text: "Administrators can access FortiGate only through the console port." },
      { id: "B", text: "FortiGate has entered conserve mode." },
      { id: "C", text: "FortiGate drops new sessions." },
      { id: "D", text: "Administrators can change the configuration." },
    ],
    correct: ["B", "D"],
    multiSelect: true,
  },
  {
    id: 31,
    exhibit: null,
    question:
      "An administrator wanted to configure an IPS sensor to block traffic that triggers the signature set number of times during a specific time period. How can the administrator achieve the objective?",
    options: [
      { id: "A", text: "Use IPS group signatures, set rate-mode 60." },
      { id: "B", text: "Use IPS packet logging option with periodical filter option." },
      { id: "C", text: "Use IPS signatures, rate-mode periodical option." },
      { id: "D", text: "Use IPS filter, rate-mode periodical option." },
    ],
    correct: ["D"],
    multiSelect: false,
  },
  {
    id: 32,
    exhibit: null,
    question:
      "Which two components are part of the secure internet access (SIA) agent-based mode on FortiSASE? (Choose two.)",
    options: [
      { id: "A", text: "FortiSASE Firewall-as-a-Service (FWaaS)." },
      { id: "B", text: "The proxy auto-configuration (PAC) file." },
      { id: "C", text: "VPN policies." },
      { id: "D", text: "FortiExtender." },
    ],
    correct: ["A", "C"],
    multiSelect: true,
  },
  {
    id: 33,
    exhibit: `Application Sensor — Categories:
  Game: Block | P2P: Block | Proxy: Block | Social Media: Block | Video/Audio: Block

Application and Filter Overrides:
  Priority 1 — [BHVR] Excessive-Bandwidth — Filter — Block
  Priority 2 — [VEND] Apple              — Filter — Monitor

Firewall Policy:
  Inspection mode: Flow-based
  Application control: enabled (default)
  SSL inspection: deep-inspection
  Log: All sessions`,
    question:
      "Refer to the exhibits. You have implemented the application sensor and the corresponding firewall policy as shown in the exhibits. Which two factors can you observe from these configurations? (Choose two.)",
    options: [
      { id: "A", text: "YouTube access is blocked based on Excessive-Bandwidth Application and Filter override settings." },
      { id: "B", text: "Facebook access is blocked based on the category filter settings." },
      { id: "C", text: "Facebook access is allowed but you cannot play Facebook videos based on Video/Audio category filter settings." },
      { id: "D", text: "YouTube search is allowed based on the Google Application and Filter override settings." },
    ],
    correct: ["A", "B"],
    multiSelect: true,
  },
  {
    id: 34,
    exhibit: null,
    question:
      "Which three statements about SD-WAN performance SLAs are true? (Choose three.)",
    options: [
      { id: "A", text: "They rely on session loss and jitter." },
      { id: "B", text: "They monitor the state of the FortiGate device." },
      { id: "C", text: "All the SLA targets can be configured." },
      { id: "D", text: "They are applied in an SD-WAN rule lowest cost strategy." },
      { id: "E", text: "They can be measured actively or passively." },
    ],
    correct: ["C", "D", "E"],
    multiSelect: true,
  },
  {
    id: 35,
    exhibit: `Lista de Admin Profiles:
  Monitoring_Access
  NOC_Access
  prof_admin
  super_admin`,
    question:
      "Refer to the exhibit. The NOC team connects to the FortiGate GUI with the NOC_Access admin profile. They request that their GUI sessions do not disconnect too early during inactivity. What must the administrator configure to answer this specific request from the NOC team?",
    options: [
      { id: "A", text: "Increase the admintimeout value under config system accprofile noc_Access." },
      { id: "B", text: "Increase the value of the Override Idle Timeout parameter in the NOC_Access admin profile." },
      { id: "C", text: "Move NOC_Access to the top of the list to ensure all profile settings take effect." },
      { id: "D", text: "Ensure that all NOC_Access users are assigned the super_admin role to guarantee access." },
    ],
    correct: ["B"],
    multiSelect: false,
  },
  {
    id: 36,
    exhibit: `Quatro opções de exhibit:

[A] FortiAnalyzer GUI — HQ-NGFW-1 (10.0.13.254) listado com Logging Mode: Real Time

[B] CLI — config log fortianalyzer setting:
      set status enable
      set server "10.0.13.125"
      set serial "FAZ-VMTM24012176"
      set enc-algorithm high-medium
      set upload-option realtime

[C] FortiAnalyzer GUI — mesma tela de [A], visão alternativa

[D] Packet Sniffer — diagnose sniffer packet any "host 10.0.13.125" 4:
      10.0.13.254:14974 → 10.0.13.125:514 udp 347
      10.0.13.254:23054 → 10.0.13.125:514 psh (TCP)
      10.0.13.125:514   → 10.0.13.254:23054 ack (TCP)`,
    question:
      "Refer to the exhibit. The FortiGate device HQ-NGFW-1 (10.0.13.254) sends logs to the FortiAnalyzer device (10.0.13.125). The administrator wants to verify that reliable logging is enabled on HQ-NGFW-1. Which exhibit helps with the verification?",
    options: [
      { id: "A", text: "Option A — FortiAnalyzer GUI showing HQ-NGFW-1 with Logging Mode: Real Time." },
      { id: "B", text: "Option B — CLI output showing config log fortianalyzer with upload-option realtime." },
      { id: "C", text: "Option C — FortiAnalyzer GUI device listing." },
      { id: "D", text: "Option D — Packet sniffer output showing traffic to FortiAnalyzer." },
    ],
    correct: ["B"],
    multiSelect: false,
  },
  {
    id: 37,
    exhibit: `SSL/SSH Inspection Profile — "Exempt from SSL Inspection":
  Reputable websites: ● ON
  Web categories: Finance and Banking | Health and Wellness
  Addresses: adobe | Adobe Login | android | apple | appstore | ...`,
    question:
      "Refer to the exhibit. The predefined deep-inspection and custom-deep-inspection profiles exclude some web categories from SSL inspection, as shown in the exhibit. For which two reasons are these web categories exempted? (Choose two.)",
    options: [
      { id: "A", text: "The resources utilization is optimized because these websites are in the trusted domain list on FortiGate." },
      { id: "B", text: "The legal regulation aims to prioritize user privacy and protect sensitive information for these websites." },
      { id: "C", text: "These websites are in an allowlist of reputable domain names maintained by FortiGuard." },
      { id: "D", text: "The FortiGate temporary certificate denies the browser's access to websites that use HTTP Strict Transport Security." },
    ],
    correct: ["B", "C"],
    multiSelect: true,
  },
  {
    id: 38,
    exhibit: `New AntiVirus Profile:
  Name          : FTP_AV_Profile
  AntiVirus scan: [toggle CINZA — indisponível]
  Feature set   : [Flow-based ✓] [Proxy-based]

Inspected Protocols: HTTP ○ | SMTP ○ | POP3 ○ | IMAP ○ | FTP ○ | CIFS ○
(todos DESLIGADOS)`,
    question:
      "Refer to the exhibit. Why is the Antivirus scan switch grayed out when you are creating a new antivirus profile for FTP?",
    options: [
      { id: "A", text: "Antivirus scan is disabled under System → Feature Visibility." },
      { id: "B", text: "None of the inspected protocols are active in this profile." },
      { id: "C", text: "The Feature Set for the profile is Flow-based but it must be Proxy-based." },
      { id: "D", text: "FortiGate, with less than 2 GB RAM, does not support the Antivirus scan feature." },
    ],
    correct: ["B"],
    multiSelect: false,
  },
  {
    id: 39,
    exhibit: null,
    question:
      "FortiGate is integrated with FortiAnalyzer and FortiManager. When creating a firewall policy, which attribute must an administrator include to enhance functionality and enable log recording on FortiAnalyzer and FortiManager?",
    options: [
      { id: "A", text: "Universally Unique Identifier (UUID)." },
      { id: "B", text: "Policy ID." },
      { id: "C", text: "Sequence ID." },
      { id: "D", text: "Log ID." },
    ],
    correct: ["A"],
    multiSelect: false,
  },
  {
    id: 40,
    exhibit: null,
    question:
      "How does FortiExtender connect to FortiSASE in a site-based, remote internet access method?",
    options: [
      { id: "A", text: "FortiExtender uses a Virtual Extensible LAN (VXLAN)-over-IPsec connection." },
      { id: "B", text: "FortiExtender establishes a secure SSL connection using FortiClient." },
      { id: "C", text: "FortiExtender first connects to a FortiGate LAN extension through a secure web gateway (SWG)." },
      { id: "D", text: "FortiExtender uses the proxy auto-configuration (PAC) file and an explicit web proxy to connect." },
    ],
    correct: ["A"],
    multiSelect: false,
  },
  {
    id: 41,
    exhibit: null,
    question:
      "What are two features of collector agent advanced mode? (Choose two.)",
    options: [
      { id: "A", text: "In advanced mode, security profiles can be applied only to user groups, not individual users." },
      { id: "B", text: "In advanced mode, FortiGate can be configured as an LDAP client and group filters can be configured on FortiGate." },
      { id: "C", text: "Advanced mode uses the Windows convention — NetBios: Domain\\Username." },
      { id: "D", text: "Advanced mode supports nested or inherited groups." },
    ],
    correct: ["B", "D"],
    multiSelect: true,
  },
  {
    id: 42,
    exhibit: `config system settings
    set strict-src-check enable
end

config system interface
    edit port1
        set src-check disable
    next
end`,
    question:
      "Refer to the exhibit. What would be the impact of this configuration on FortiGate?",
    options: [
      { id: "A", text: "FortiGate will enable strict RPF on all its interfaces and port1 will be exempted from RPF checks." },
      { id: "B", text: "FortiGate will enable strict RPF on all its interfaces and port1 will be enabled for asymmetric routing." },
      { id: "C", text: "The global configuration will take precedence and FortiGate will enable strict RPF on all interfaces." },
      { id: "D", text: "Port1 will be enabled with flexible RPF, and all other interfaces will be enabled for strict RPF." },
    ],
    correct: ["A"],
    multiSelect: false,
  },
  {
    id: 43,
    exhibit: `Routing Table:
  Network          Gateway IP    Interface  Distance  Metric  Priority  Type
  10.0.11.0/24     0.0.0.0       port4        0         0        0      Connected
  10.0.12.0/24     0.0.0.0       port5        0         0        0      Connected
  10.0.13.0/24     0.0.0.0       port6        0         0        0      Connected
  100.65.0.0/24    0.0.0.0       port2        0         0        0      Connected
  100.66.0.0/24    0.0.0.0       port3        0         0        0      Connected
  172.20.1.0/24    100.66.0.254  port3        9         0        2      Static
  192.168.0.0/16   0.0.0.0       port1        0         0        0      Connected`,
    question:
      "Refer to the exhibit. A routing table is shown. An administrator wants to create a new static route so the traffic to the subnet 172.20.1.0 is routed through port2 only. What are the two criteria that the administrator can use to achieve this objective? (Choose two.)",
    options: [
      { id: "A", text: "The new static route must have the priority set to 3." },
      { id: "B", text: "The new static route must have the metric set to 1." },
      { id: "C", text: "The existing static route through port3 must have the distance set to 11." },
      { id: "D", text: "The new static route must have the distance set to 9." },
    ],
    correct: ["C", "D"],
    multiSelect: true,
  },
  {
    id: 44,
    exhibit: null,
    question:
      "There are multiple dialup IPsec VPNs configured in aggressive mode on the HQ FortiGate. The requirement is to connect dial-up users to their respective department VPN tunnels. Which phase 1 setting can you configure to match the user to the tunnel?",
    options: [
      { id: "A", text: "Local Gateway." },
      { id: "B", text: "Dead Peer Detection." },
      { id: "C", text: "Peer ID." },
      { id: "D", text: "IKE Mode Config." },
    ],
    correct: ["C"],
    multiSelect: false,
  },
  {
    id: 45,
    exhibit: null,
    question:
      "A network administrator has enabled full SSL inspection and web filtering on FortiGate. When visiting any HTTPS websites, the browser reports certificate warning errors. When visiting HTTP websites, the browser does not report errors. What is the reason for the certificate warning errors?",
    options: [
      { id: "A", text: 'The option "invalid SSL certificates" is set to allow on the SSL/SSH inspection profile.' },
      { id: "B", text: "The matching firewall policy is set to proxy inspection mode." },
      { id: "C", text: "The browser does not trust the certificate used by FortiGate for SSL inspection." },
      { id: "D", text: "The certificate used by FortiGate for SSL inspection does not contain the required certificate extensions." },
    ],
    correct: ["C"],
    multiSelect: false,
  },
  {
    id: 46,
    exhibit: null,
    question:
      "You have configured an application control profile, set peer-to-peer traffic to Block under the Categories tab, and applied it to the firewall policy. However, your peer-to-peer traffic on known ports is passing through the FortiGate without being blocked. What FortiGate settings should you check to resolve this issue?",
    options: [
      { id: "A", text: "FortiGuard category ratings." },
      { id: "B", text: "Network Protocol Enforcement." },
      { id: "C", text: "Replacement Messages for UDP-based Applications." },
      { id: "D", text: "Application and Filter Overrides." },
    ],
    correct: ["B"],
    multiSelect: false,
  },
  {
    id: 47,
    exhibit: null,
    question:
      "What are two characteristics of HA cluster heartbeat IP addresses in a FortiGate device? (Choose two.)",
    options: [
      { id: "A", text: "Heartbeat IP addresses are used to distinguish between cluster members." },
      { id: "B", text: "The heartbeat interface of the primary device in the cluster is always assigned IP address 169.254.0.1." },
      { id: "C", text: "A change in the heartbeat IP address happens when a FortiGate device joins or leaves the cluster." },
      { id: "D", text: "Heartbeat interfaces have virtual IP addresses that are manually assigned." },
    ],
    correct: ["A", "C"],
    multiSelect: true,
  },
  {
    id: 48,
    exhibit: `Routing Table:
  Destination      Gateway IP     Interface  Status
  0.0.0.0/0        100.65.0.254   port2      Enabled
  10.10.10.0/24    100.66.0.254   port3      Enabled
  10.0.13.0/24     10.0.13.125    port6      Enabled`,
    question:
      "Refer to the exhibit. Based on the routing table shown in the exhibit, which two statements are true? (Choose two.)",
    options: [
      { id: "A", text: "A packet with the source IP address 10.0.13.10 arriving on port2 is allowed if strict RPF is disabled." },
      { id: "B", text: "A packet with the source IP address 10.100.110.10 arriving on port2 is allowed if strict RPF is enabled." },
      { id: "C", text: "A packet with the source IP address 10.100.110.10 arriving on port3 is allowed if strict RPF is disabled." },
      { id: "D", text: "A packet with the source IP address 10.10.10.10 arriving on port2 is allowed if strict RPF is enabled." },
    ],
    correct: ["A", "C"],
    multiSelect: true,
  },
  {
    id: 49,
    exhibit: null,
    question:
      "FortiGate is operating in NAT mode and has two physical interfaces connected to the LAN and DMZ networks respectively. Which two statements about the requirements of connected physical interfaces on FortiGate are true? (Choose two.)",
    options: [
      { id: "A", text: "Both interfaces must have DHCP enabled and interfaces set to LAN and DMZ roles assigned." },
      { id: "B", text: "Both interfaces must have the interface role assigned." },
      { id: "C", text: "Both interfaces must have directly connected routes on the routing table." },
      { id: "D", text: "Both interfaces must have IP addresses assigned." },
    ],
    correct: ["C", "D"],
    multiSelect: true,
  },
  {
    id: 50,
    exhibit: `Web Filter Profile:
  Feature set: Flow-based
  Categories: Job Search (Allow) | Medicine (Allow) | News and Media (Allow)
              Social Networking (Allow) | Political Organizations (Allow) | ...

Firewall Policy:
  Inspection mode: Proxy-based
  Web filter: default profile (enabled)
  SSL inspection: certificate-inspection

FortiGuard Block Page exibida:
  "FortiGuard Intrusion Prevention — Access Blocked"
  Category: Malicious Websites
  URL: https://www.facebook.com/`,
    question:
      "Refer to the exhibits. A web filter profile configuration and firewall policy configuration are shown. You are trying to access www.facebook.com, but you are redirected to a FortiGuard web filtering block page. Based on the exhibits, what is the possible cause of the issue?",
    options: [
      { id: "A", text: "The web rating override configuration is incorrect." },
      { id: "B", text: "The web filter profile feature set is configured incorrectly." },
      { id: "C", text: "The firewall policy inspection mode is incorrect." },
      { id: "D", text: "For www.facebook.com, the URL filter action is incorrect." },
    ],
    correct: ["C"],
    multiSelect: false,
  },
  {
    id: 51,
    exhibit: null,
    question:
      "Which two statements are correct when FortiGate enters conserve mode? (Choose two.)",
    options: [
      { id: "A", text: "FortiGate continues to run critical security actions, such as quarantine." },
      { id: "B", text: "FortiGate refuses to accept configuration changes." },
      { id: "C", text: "FortiGate halts complete system operation and requires a reboot to regain available resources." },
      { id: "D", text: "FortiGate continues to transmit packets without IPS inspection when the fail-open global setting in IPS is enabled." },
    ],
    correct: ["B", "D"],
    multiSelect: true,
  },
  {
    id: 52,
    exhibit: `Lista de Admin Profiles:
  Monitoring_Access
  NOC_Access
  prof_admin
  super_admin`,
    question:
      "Refer to the exhibit. The NOC team connects to the FortiGate GUI with the NOC_Access admin profile. They request that their GUI sessions do not disconnect too early during inactivity. What must the administrator configure to answer this specific request from the NOC team?",
    options: [
      { id: "A", text: "Move NOC_Access to the top of the list to ensure all profile settings take effect." },
      { id: "B", text: "Increase the offline value of the Override Idle Timeout parameter in the NOC_Access admin profile." },
      { id: "C", text: "Ensure that all NOC_Access users are assigned the super_admin role to guarantee access." },
      { id: "D", text: "Increase the admintimeout value under config system accprofile NOC_Access." },
    ],
    correct: ["D"],
    multiSelect: false,
  },
  {
    id: 53,
    exhibit: `Application Sensor — Application and Filter Overrides:
  Priority 1 — [BHVR] Excessive-Bandwidth — Filter — Block
  Priority 2 — [VEND] Apple              — Filter — Monitor

Override Detail — Excessive-Bandwidth filter inclui:
  FaceTime (categoria VoIP, Client-Server) ← listado como parte do filtro`,
    question:
      "Refer to the exhibits. The exhibits show the application sensor configuration and the Excessive-Bandwidth and Apple filter details. Based on the configuration, what will happen to Apple FaceTime if there are only a few calls originating or incoming?",
    options: [
      { id: "A", text: "Apple FaceTime will be allowed, based on the Video/Audio category configuration." },
      { id: "B", text: "Apple FaceTime will be blocked, based on the Excessive-Bandwidth filter configuration." },
      { id: "C", text: "Apple FaceTime will be allowed, based on the Apple filter configuration." },
      { id: "D", text: "Apple FaceTime will be allowed only if the Apple filter in Application and Filter Overrides is set to Allow." },
    ],
    correct: ["B"],
    multiSelect: false,
  },
  {
    id: 54,
    exhibit: null,
    question:
      "Which two statements are true about an HA cluster? (Choose two.)",
    options: [
      { id: "A", text: "An HA cluster cannot have both in-band and out-of-band management interfaces at the same time." },
      { id: "B", text: "Link failover triggers a failover if the administrator sets the interface down on the primary device." },
      { id: "C", text: "When sniffing the heartbeat interface, the administrator must see the IP address 169.254.0.2." },
      { id: "D", text: "HA incremental synchronization includes FIB entries and IPsec SAs." },
    ],
    correct: ["B", "D"],
    multiSelect: true,
  },
  {
    id: 55,
    exhibit: null,
    question:
      "Which two statements describe characteristics of automation stitches? (Choose two.)",
    options: [
      { id: "A", text: "Actions involve only devices included in the Security Fabric." },
      { id: "B", text: "An automation stitch can have multiple triggers." },
      { id: "C", text: "Multiple actions can run in parallel." },
      { id: "D", text: "Triggers can involve external connectors." },
    ],
    correct: ["C", "D"],
    multiSelect: true,
  },
  {
    id: 56,
    exhibit: null,
    question:
      "Which three strategies are valid SD-WAN rule strategies for member selection? (Choose three.)",
    options: [
      { id: "A", text: "Lowest Cost (SLA) without load balancing." },
      { id: "B", text: "Manual with load balancing." },
      { id: "C", text: "Lowest Quality (SLA) with load balancing." },
      { id: "D", text: "Lowest Cost (SLA) with load balancing." },
      { id: "E", text: "Best Quality with load balancing." },
    ],
    correct: ["A", "B", "D"],
    multiSelect: true,
  },
  {
    id: 57,
    exhibit: `Debug Flow output:
  vd-root:0 received a packet(proto=1, 10.0.11.50:3->100.65.0.254:2048)
  from port4. type=8, code=0, id=3, seq=5.
  allocate a new session-00000721
  in-[port4], out-[]
  result: skb_flags-02000000, vid-0, ret-no-match, act-accept
  find a route: flag=00000000 gw-0.0.0.0 via port2
  in-[port4], out-[port2]
  checked gnum-100004 policy-2, ret-matched, act-accept
  ret-matched
  policy-2 is matched, act-drop
  after iprope_captive_check(): is_captive-0, ret-matched, act-drop, idx-2
  Denied by forward policy check (policy 2)`,
    question:
      "Refer to the exhibit. Which two conclusions can you make from the debug flow output? (Choose two.)",
    options: [
      { id: "A", text: "The default gateway is configured on port2." },
      { id: "B", text: "The RPF check fails." },
      { id: "C", text: "The debug flow is for UDP traffic." },
      { id: "D", text: "The matching firewall policy denies the traffic." },
    ],
    correct: ["A", "D"],
    multiSelect: true,
  },
  {
    id: 58,
    exhibit: null,
    question:
      "Which three statements explain a flow-based antivirus profile? (Choose three.)",
    options: [
      { id: "A", text: "FortiGate buffers the whole file but transmits to the client at the same time." },
      { id: "B", text: "Flow-based inspection uses a hybrid of the scanning modes available in proxy-based inspection." },
      { id: "C", text: "If a virus is detected, the last packet is delivered to the client." },
      { id: "D", text: "Flow-based inspection optimizes performance compared to proxy-based inspection." },
      { id: "E", text: "The IPS engine handles the process as a standalone." },
    ],
    correct: ["A", "B", "D"],
    multiSelect: true,
  },
  {
    id: 59,
    exhibit: `Security Fabric Topology: HQ-NGFW-1 (Fabric Root) — port4 (10.0.11.254/24) conecta à rede interna dos ISFWs.

Security Fabric Settings em HQ-ISFW-2:
  Security Fabric role        : Join Existing Fabric
  Upstream FortiGate IP/FQDN  : 10.0.13.254  ← (incorreto! deveria ser 10.0.11.254)
  Management IP               : 10.0.11.250
  SAML Single Sign-On         : Auto
  Mode                        : ▲ Pending`,
    question:
      "Refer to the exhibits. An administrator wants to add HQ-ISFW-2 in the Security Fabric. HQ-ISFW-2 is in the same subnet as HQ-ISFW. After configuring the Security Fabric settings on HQ-ISFW-2, the status stays Pending. What can be the two possible reasons? (Choose two.)",
    options: [
      { id: "A", text: "Upstream FortiGate IP must be set to 10.0.11.254." },
      { id: "B", text: "SAML Single Sign-On must be set to Manual." },
      { id: "C", text: "HQ-ISFW-2 must be authorized on HQ-ISFW." },
      { id: "D", text: "Management IP must be set to 10.0.13.254." },
    ],
    correct: ["A", "C"],
    multiSelect: true,
  },
  {
    id: 60,
    exhibit: null,
    question:
      "What is the primary FortiGate election process when the HA override setting is enabled?",
    options: [
      { id: "A", text: "Connected monitored ports > Priority > HA uptime > FortiGate serial number." },
      { id: "B", text: "Connected monitored ports > Priority > System uptime > FortiGate serial number." },
      { id: "C", text: "Connected monitored ports > HA uptime > Priority > FortiGate serial number." },
      { id: "D", text: "Connected monitored ports > System uptime > Priority > FortiGate serial number." },
    ],
    correct: ["A"],
    multiSelect: false,
  },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const COLORS = {
  bg: "#0f1117",
  card: "#1a1d27",
  cardBorder: "#2a2d3a",
  accent: "#4f8ef7",
  accentDark: "#3a6fd4",
  success: "#22c55e",
  successBg: "#0f2d1a",
  error: "#ef4444",
  errorBg: "#2d0f0f",
  warning: "#f59e0b",
  text: "#e8eaf0",
  textMuted: "#8892a4",
  optionHover: "#22253a",
  optionSelected: "#1a2a4a",
  optionSelectedBorder: "#4f8ef7",
  exhibitBg: "#12151f",
  exhibitBorder: "#2a3050",
};

export default function NSE4Quiz() {
  const [questions] = useState(() => shuffle(allQuestions));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState([]);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [wrongOnes, setWrongOnes] = useState([]);

  const q = questions[current];
  const progress = ((current + (answered ? 1 : 0)) / questions.length) * 100;
  const totalAnswered = current + (answered ? 1 : 0);

  const isCorrectAnswer = () => {
    const s = [...selected].sort().join(",");
    const c = [...q.correct].sort().join(",");
    return s === c;
  };

  const handleSelect = (optId) => {
    if (answered) return;
    if (q.multiSelect) {
      setSelected((prev) =>
        prev.includes(optId)
          ? prev.filter((x) => x !== optId)
          : [...prev, optId]
      );
    } else {
      setSelected([optId]);
    }
  };

  const handleSubmit = () => {
    if (selected.length === 0) return;
    const correct = isCorrectAnswer();
    if (correct) {
      setScore((s) => s + 1);
    } else {
      setWrongOnes((prev) => [...prev, q.id]);
    }
    setAnswered(true);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected([]);
      setAnswered(false);
    }
  };

  const getOptionStyle = (optId) => {
    const base = {
      width: "100%",
      textAlign: "left",
      padding: "14px 18px",
      borderRadius: "10px",
      border: "1.5px solid",
      cursor: answered ? "default" : "pointer",
      transition: "all 0.15s ease",
      display: "flex",
      alignItems: "flex-start",
      gap: "12px",
      marginBottom: "8px",
    };
    if (!answered) {
      if (selected.includes(optId)) {
        return {
          ...base,
          backgroundColor: COLORS.optionSelected,
          borderColor: COLORS.optionSelectedBorder,
        };
      }
      return {
        ...base,
        backgroundColor: COLORS.card,
        borderColor: COLORS.cardBorder,
      };
    }
    if (q.correct.includes(optId)) {
      return {
        ...base,
        backgroundColor: COLORS.successBg,
        borderColor: COLORS.success,
      };
    }
    if (selected.includes(optId) && !q.correct.includes(optId)) {
      return {
        ...base,
        backgroundColor: COLORS.errorBg,
        borderColor: COLORS.error,
      };
    }
    return {
      ...base,
      backgroundColor: COLORS.card,
      borderColor: COLORS.cardBorder,
      opacity: 0.6,
    };
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const passed = pct >= 70;
    return (
      <div
        style={{
          minHeight: "100vh",
          background: COLORS.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          fontFamily: "'Segoe UI', system-ui, sans-serif",
        }}
      >
        <div
          style={{
            background: COLORS.card,
            border: `1px solid ${COLORS.cardBorder}`,
            borderRadius: "20px",
            padding: "48px 40px",
            maxWidth: "480px",
            width: "100%",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "64px", marginBottom: "16px" }}>
            {pct >= 90 ? "🏆" : pct >= 70 ? "🎉" : pct >= 50 ? "📚" : "💪"}
          </div>
          <h2
            style={{
              color: COLORS.text,
              fontSize: "24px",
              fontWeight: "700",
              marginBottom: "6px",
            }}
          >
            Quiz Concluído!
          </h2>
          <p
            style={{
              color: COLORS.textMuted,
              fontSize: "14px",
              marginBottom: "28px",
            }}
          >
            NSE4 — FortiOS 7.6
          </p>

          <div
            style={{
              fontSize: "56px",
              fontWeight: "800",
              color: passed ? COLORS.success : COLORS.error,
              marginBottom: "8px",
              lineHeight: 1,
            }}
          >
            {pct}%
          </div>
          <p
            style={{
              color: COLORS.textMuted,
              fontSize: "15px",
              marginBottom: "24px",
            }}
          >
            {score} de {questions.length} questões corretas
          </p>

          <div
            style={{
              background: COLORS.exhibitBg,
              borderRadius: "999px",
              height: "10px",
              marginBottom: "24px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${pct}%`,
                background: passed
                  ? `linear-gradient(90deg, ${COLORS.success}, #16a34a)`
                  : `linear-gradient(90deg, ${COLORS.error}, #dc2626)`,
                borderRadius: "999px",
                transition: "width 1s ease",
              }}
            />
          </div>

          <div
            style={{
              padding: "16px",
              borderRadius: "12px",
              background: passed ? COLORS.successBg : COLORS.errorBg,
              border: `1px solid ${passed ? COLORS.success : COLORS.error}`,
              marginBottom: "28px",
            }}
          >
            <p
              style={{
                color: passed ? COLORS.success : COLORS.error,
                fontWeight: "600",
                fontSize: "15px",
                margin: 0,
              }}
            >
              {pct >= 90
                ? "Excelente! Você está pronto para o exame! 🚀"
                : pct >= 70
                ? "Aprovado! Continue revisando os pontos fracos."
                : "Continue estudando para melhorar sua pontuação."}
            </p>
          </div>

          <button
            onClick={() => window.location.reload()}
            style={{
              background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentDark})`,
              color: "#fff",
              border: "none",
              borderRadius: "12px",
              padding: "14px 32px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              width: "100%",
            }}
          >
            🔄 Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  const correctCount = q.correct.length;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: COLORS.bg,
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        padding: "20px 16px 40px",
      }}
    >
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "20px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "10px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentDark})`,
                  color: "#fff",
                  fontSize: "11px",
                  fontWeight: "700",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  letterSpacing: "0.5px",
                }}
              >
                NSE4
              </div>
              <span style={{ color: COLORS.textMuted, fontSize: "13px" }}>
                FortiOS 7.6
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span
                style={{
                  color: COLORS.success,
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                ✓ {score}
              </span>
              <span style={{ color: COLORS.textMuted, fontSize: "13px" }}>
                {current + 1} / {questions.length}
              </span>
            </div>
          </div>
          {/* Progress bar */}
          <div
            style={{
              background: COLORS.exhibitBg,
              borderRadius: "999px",
              height: "6px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.accentDark})`,
                borderRadius: "999px",
                transition: "width 0.4s ease",
              }}
            />
          </div>
        </div>

        {/* Question card */}
        <div
          style={{
            background: COLORS.card,
            border: `1px solid ${COLORS.cardBorder}`,
            borderRadius: "16px",
            padding: "28px",
            marginBottom: "14px",
          }}
        >
          {/* Badge multi-select */}
          {q.multiSelect && (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "rgba(79,142,247,0.15)",
                border: `1px solid rgba(79,142,247,0.4)`,
                color: COLORS.accent,
                fontSize: "12px",
                fontWeight: "600",
                padding: "4px 12px",
                borderRadius: "6px",
                marginBottom: "16px",
              }}
            >
              ☑ Selecione {correctCount} opções
            </div>
          )}

          {/* Exhibit */}
          {q.exhibit && (
            <div
              style={{
                background: COLORS.exhibitBg,
                border: `1px solid ${COLORS.exhibitBorder}`,
                borderRadius: "10px",
                padding: "16px",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  color: COLORS.accent,
                  fontSize: "11px",
                  fontWeight: "700",
                  letterSpacing: "1px",
                  marginBottom: "10px",
                  textTransform: "uppercase",
                }}
              >
                📋 Exhibit
              </div>
              <pre
                style={{
                  color: "#a8c8f8",
                  fontSize: "12px",
                  lineHeight: "1.6",
                  margin: 0,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  fontFamily: "'Consolas', 'Courier New', monospace",
                }}
              >
                {q.exhibit}
              </pre>
            </div>
          )}

          {/* Question text */}
          <p
            style={{
              color: COLORS.text,
              fontSize: "16px",
              lineHeight: "1.65",
              marginBottom: "22px",
              fontWeight: "500",
            }}
          >
            {q.question}
          </p>

          {/* Options */}
          <div>
            {q.options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                style={getOptionStyle(opt.id)}
              >
                {/* Letter badge */}
                <span
                  style={{
                    minWidth: "26px",
                    height: "26px",
                    borderRadius: "6px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: "700",
                    background: answered
                      ? q.correct.includes(opt.id)
                        ? COLORS.success
                        : selected.includes(opt.id)
                        ? COLORS.error
                        : COLORS.cardBorder
                      : selected.includes(opt.id)
                      ? COLORS.accent
                      : COLORS.cardBorder,
                    color:
                      answered
                        ? q.correct.includes(opt.id) || selected.includes(opt.id)
                          ? "#fff"
                          : COLORS.textMuted
                        : selected.includes(opt.id)
                        ? "#fff"
                        : COLORS.textMuted,
                    flexShrink: 0,
                  }}
                >
                  {opt.id}
                </span>
                <span
                  style={{
                    color:
                      answered && q.correct.includes(opt.id)
                        ? COLORS.success
                        : answered && selected.includes(opt.id)
                        ? COLORS.error
                        : COLORS.text,
                    fontSize: "14px",
                    lineHeight: "1.5",
                    flex: 1,
                    textAlign: "left",
                  }}
                >
                  {opt.text}
                </span>
                {answered && q.correct.includes(opt.id) && (
                  <span style={{ color: COLORS.success, fontSize: "16px", flexShrink: 0 }}>✓</span>
                )}
                {answered && selected.includes(opt.id) && !q.correct.includes(opt.id) && (
                  <span style={{ color: COLORS.error, fontSize: "16px", flexShrink: 0 }}>✗</span>
                )}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {answered && (
            <div
              style={{
                marginTop: "16px",
                padding: "14px 18px",
                borderRadius: "10px",
                background: isCorrectAnswer() ? COLORS.successBg : COLORS.errorBg,
                border: `1px solid ${isCorrectAnswer() ? COLORS.success : COLORS.error}`,
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontWeight: "600",
                  fontSize: "14px",
                  color: isCorrectAnswer() ? COLORS.success : COLORS.error,
                }}
              >
                {isCorrectAnswer()
                  ? "✓ Resposta correta!"
                  : `✗ Incorreto. Resposta(s) correta(s): ${q.correct.join(", ")}`}
              </p>
            </div>
          )}
        </div>

        {/* Action button */}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          {!answered ? (
            <button
              onClick={handleSubmit}
              disabled={selected.length === 0}
              style={{
                background:
                  selected.length === 0
                    ? COLORS.cardBorder
                    : `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentDark})`,
                color: selected.length === 0 ? COLORS.textMuted : "#fff",
                border: "none",
                borderRadius: "12px",
                padding: "13px 28px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: selected.length === 0 ? "not-allowed" : "pointer",
                transition: "all 0.15s ease",
              }}
            >
              Confirmar Resposta
            </button>
          ) : (
            <button
              onClick={handleNext}
              style={{
                background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentDark})`,
                color: "#fff",
                border: "none",
                borderRadius: "12px",
                padding: "13px 28px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              {current + 1 >= questions.length ? "Ver Resultado 🏁" : "Próxima →"}
            </button>
          )}
        </div>

        {/* Footer score */}
        <p
          style={{
            textAlign: "center",
            color: COLORS.textMuted,
            fontSize: "13px",
            marginTop: "18px",
          }}
        >
          Acertos: {score} | Erros: {totalAnswered - score} | Restantes: {questions.length - totalAnswered}
        </p>
      </div>
    </div>
  );
}
