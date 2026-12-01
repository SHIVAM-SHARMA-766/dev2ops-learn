import React from 'react';
import '../../styles/kubernetes-scenes.css';

const stages = [
  { title: 'A workload is requested', detail: 'kubectl sends the manifest to the API server.' },
  { title: 'The API server validates it', detail: 'Authentication, admission and validation happen at the API boundary.' },
  { title: 'The desired state is stored', detail: 'The API server persists cluster objects in etcd.' },
  { title: 'The scheduler selects a node', detail: 'A suitable worker is selected using resources and scheduling rules.' },
  { title: 'The kubelet starts the Pod', detail: 'The node agent asks the container runtime to start the workload.' },
];

export function KubernetesCluster({ activeStep = 0 }) {
  const step = Math.max(0, Math.min(4, activeStep));
  const labels = ['kubectl', 'API server', 'etcd', 'Scheduler', 'Kubelet', 'Pod'];
  const positions = [[8,48],[34,48],[34,15],[59,48],[82,48],[94,77]];
  const edges = [[0,1],[1,2],[1,3],[3,4],[4,5]];
  return <div className="kube-scene">
    <div className="kube-scene__top"><span className="kube-eyebrow">KUBERNETES CONTROL FLOW</span><span className="kube-live"><i/> CLUSTER ONLINE</span></div>
    <svg className="kube-map" viewBox="0 0 1000 520" role="img" aria-label="Kubernetes control plane and worker node architecture">
      <defs><linearGradient id="kubePlane" x1="0" x2="1"><stop stopColor="#7867f5" stopOpacity=".13"/><stop offset="1" stopColor="#4e9cff" stopOpacity=".08"/></linearGradient><filter id="kubeGlow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <rect x="205" y="30" width="500" height="260" rx="24" className="kube-boundary"/><text x="230" y="58" className="kube-boundary-label">CONTROL PLANE</text>
      <rect x="735" y="30" width="245" height="420" rx="24" className="kube-worker"/><text x="760" y="58" className="kube-boundary-label">WORKER NODE</text>
      {edges.map(([a,b],i)=>{const p=positions[a],q=positions[b];return <g key={i}><path d={`M ${p[0]*10} ${p[1]*5.2} L ${q[0]*10} ${q[1]*5.2}`} className={step>=i+1?'kube-edge is-lit':'kube-edge'}/>{step===i+1&&<circle r="6" className="kube-pulse"><animateMotion dur="1.3s" repeatCount="indefinite" path={`M ${p[0]*10} ${p[1]*5.2} L ${q[0]*10} ${q[1]*5.2}`}/></circle>}</g>})}
      {labels.map((label,i)=>{const [x,y]=positions[i];const lit=step>=Math.min(i,4);return <g key={label} transform={`translate(${x*10-65},${y*5.2-30})`} className={`kube-node ${lit?'is-lit':''}`}><rect width="130" height="60" rx="13"/><circle cx="20" cy="20" r="5"/><text x="65" y="27" textAnchor="middle">{label}</text><text x="65" y="44" textAnchor="middle" className="kube-node-sub">{['CLIENT','API / AUTH','CLUSTER STATE','PLACEMENT','NODE AGENT','WORKLOAD'][i]}</text></g>})}
      <text x="240" y="250" className="kube-caption">Makes decisions · stores desired state</text><text x="760" y="420" className="kube-caption">Runs application Pods</text>
    </svg>
    <div className="kube-scene__footer"><div><span className="kube-eyebrow">CURRENT EVENT</span><strong>{stages[step].title}</strong><p>{stages[step].detail}</p></div><span className="kube-step">{String(step+1).padStart(2,'0')} / 05</span></div>
  </div>;
}

export function KubernetesStory({ activeStep = 0 }) {
  const step=Math.max(0,Math.min(4,activeStep));
  const cards=[
    {name:'Application',sub:'1 container',status:'Healthy'},
    {name:'Single server',sub:'One failure domain',status:'At capacity'},
    {name:'Traffic spike',sub:'Requests keep growing',status:'Overloaded'},
    {name:'Server failure',sub:'The machine disappears',status:'Offline'},
    {name:'Kubernetes',sub:'Desired state: 3 replicas',status:'Reconciling'},
  ];
  return <div className="kube-story">
    <div className="kube-story__sky"><span className="kube-eyebrow">FROM ONE SERVER TO ORCHESTRATION</span><span className="kube-story__counter">SCENARIO 0{step+1}</span></div>
    <div className="kube-story__visual">
      <div className={`kube-server ${step===3?'is-down':''}`}><div className="kube-server__lights"><i/><i/><i/></div><div className="kube-server__rack"><b/><b/><b/></div><strong>{step>=4?'CONTROL PLANE':'YOUR SERVER'}</strong><small>{step===3?'UNREACHABLE':'INSTANCE · 01'}</small></div>
      <div className="kube-story__wire"><span/></div>
      <div className="kube-apps">{(step>=4?[0,1,2]:[0]).map((n)=><div key={n} className={`kube-app ${step===3?'is-failed':''}`}><span>◈</span><b>{step>=4?'Pod':'App'}</b><small>{step>=4?`replica-0${n+1}`:'container'}</small></div>)}</div>
      {step===2&&<div className="kube-alert">↗ Traffic spike · +240%</div>}
      {step===3&&<div className="kube-alert is-danger">! Host unreachable</div>}
      {step===4&&<div className="kube-reconcile">↻ Desired state · 3 replicas</div>}
    </div>
    <div className="kube-story__bottom"><div><span className="kube-eyebrow">SYSTEM STATUS</span><strong>{cards[step].status}</strong><p>{cards[step].sub}</p></div><div className="kube-replicas">{[0,1,2].map(n=><i key={n} className={step===4?'is-on':''}/>)}</div></div>
  </div>;
}

export function PodLifecycle({ activeStep = 0 }) {
  const step=Math.max(0,Math.min(4,activeStep));
  const states=['Manifest accepted','Waiting for scheduling','Assigned to worker-02','Container starting','Running · not yet necessarily ready'];
  return <div className="kube-lifecycle"><div className="kube-lifecycle__head"><span className="kube-eyebrow">POD LIFECYCLE</span><span className="kube-live"><i/> SIMULATED</span></div><div className="kube-lifecycle__track">{states.map((s,i)=><div key={s} className={`kube-life-step ${i<step?'is-done':''} ${i===step?'is-current':''}`}><span>{i<step?'✓':String(i+1).padStart(2,'0')}</span><b>{['Created','Pending','Scheduled','Starting','Running'][i]}</b><small>{s}</small></div>)}</div><div className="kube-lifecycle__pod"><div className="kube-pod-icon"><i/><i/><i/></div><div><strong>web-7d9f8c</strong><small>worker-02 · nginx:1.27</small></div><span className="kube-pod-state">{['Created','Pending','Scheduled','ContainerCreating','Running'][step]}</span></div><p className="kube-lifecycle__note">A Running Pod phase does not guarantee readiness. Readiness probes determine when the workload should receive traffic.</p></div>;
}
