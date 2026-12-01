import { BookOpen, Cable, FlaskConical, GitBranch, Layers3, MessagesSquare, Network, Route, Server, ShieldCheck, Waypoints } from 'lucide-react';

export const kinds = [
  { id: 'lecture', name: 'Лекц', icon: BookOpen },
  { id: 'seminar', name: 'Семинар', icon: MessagesSquare },
  { id: 'practice', name: 'Дадлага', icon: FlaskConical },
] as const;
export type Kind = (typeof kinds)[number]['id'];
export const topics = [
  { title: 'Сүлжээний төхөөрөмжүүд', short: 'Сүлжээний төхөөрөмжүүд', desc: 'Switch, router болон Packet Tracer дээрх энгийн LAN сүлжээ.', search: 'суурь Cisco hardware local area network hub modem', icon: Network, tone: 'blue' },
  { title: 'Сүлжээний протоколууд', short: 'Сүлжээний протоколууд', desc: 'OSI, TCP/IP загвар болон сүлжээ оношлох үндсэн командууд.', search: 'ipconfig ping tracert nslookup протокол техник хангамж', icon: Layers3, tone: 'violet' },
  { title: 'IP хаяглалт ба NAT', short: 'IP хаяглалт ба NAT', desc: 'IP хаяг, дэд сүлжээ, VLSM болон NAT/PAT тохиргоо.', search: 'subnet subnetting дэд сүлжээ RFC 1918', icon: Waypoints, tone: 'teal' },
  { title: 'VLAN ба 802.1Q', short: 'VLAN ба 802.1Q', desc: 'VLAN сегментчилэл, access/trunk порт ба Router-on-a-Stick.', search: 'ROAS inter-VLAN Cisco чиглүүлэлт', icon: Cable, tone: 'orange' },
  { title: 'Spanning Tree Protocol', short: 'STP ба PVST+', desc: 'STP, PVST+ болон сүлжээний гогцооноос хамгаалах зарчим.', search: 'switch root bridge гогцоо loop', icon: GitBranch, tone: 'violet' },
  { title: 'Динамик чиглүүлэлт', short: 'Динамик чиглүүлэлт', desc: 'Cisco router дээр RIP, OSPF, EIGRP протокол тохируулах.', search: 'routing RIPv2 OSPFv2 маршрутчлал', icon: Route, tone: 'blue' },
  { title: 'ACL, Firewall ба Wi-Fi', short: 'ACL, Firewall ба Wi-Fi', desc: 'Хандалтын хяналт, галт ханын дүрэм ба Wi-Fi хамгаалалт.', search: 'аюулгүй байдал wireless security', icon: ShieldCheck, tone: 'teal' },
  { title: 'Сүлжээний серверүүд', short: 'Сүлжээний серверүүд', desc: 'Active Directory, DHCP, DNS, File/Print болон HTTP сервер.', search: 'Windows Server AD DS domain домэйн', icon: Server, tone: 'orange' },
].map((topic, i) => ({ ...topic, id: i + 1, num: String(i + 1).padStart(2, '0') }));

export const lessonPath = (id: number, kind: Kind = 'lecture') => `/lesson/${id}/${kind}`;
export const lessonFile = (id: number, kind: Kind) => `/lessons/${id}/${kind}.html`;
const key = 'network-course:last-lesson';
export function getRecent() {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (typeof saved !== 'object' || saved === null || !('id' in saved) || !('kind' in saved)) return null;
    const topic = topics.find(t => t.id === saved.id);
    const kind = kinds.find(k => k.id === saved.kind);
    return topic && kind ? { topic, kind } : null;
  } catch { return null; }
}
export function saveRecent(id: number, kind: Kind) {
  try { localStorage.setItem(key, JSON.stringify({ id, kind })); } catch { /* storage is optional */ }
}
