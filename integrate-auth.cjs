const fs = require('fs');
const file = 'src/App.tsx';
let s = fs.readFileSync(file, 'utf8');

fs.copyFileSync(file, file + '.backup');

function replace(oldText, newText, label) {
  if (!s.includes(oldText)) {
    console.error('STOP: ' + label + ' not found. Original file is safe.');
    process.exit(1);
  }
  s = s.replace(oldText, newText);
}

replace(
  "import VoiceTeacher from './VoiceTeacher';",
  "import VoiceTeacher from './VoiceTeacher';import Auth from './Auth';import {supabase} from './supabase';",
  'imports'
);

replace(
  "export default function App(){const[p,setP]=useState<P>(()=>({...{done:[],saved:[],scores:{},streak:0,last:''},...read()}));const[page,S]=useState('home')",
  "export default function App(){const[user,setUser]=useState<any>(null);const[authLoading,setAuthLoading]=useState(true);const[progressLoaded,setProgressLoaded]=useState(false);const[p,setP]=useState<P>(()=>({...{done:[],saved:[],scores:{},streak:0,last:''},...read()}));const[page,S]=useState('home')",
  'app state'
);

replace(
  "useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(p))},[p]);",
  "useEffect(()=>{let active=true;supabase.auth.getSession().then(({data})=>{if(active){setUser(data.session?.user??null);setAuthLoading(false)}});const{data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>{setUser(session?.user??null);setProgressLoaded(false)});return()=>{active=false;subscription.unsubscribe()}},[]);useEffect(()=>{if(!user){setProgressLoaded(false);return}let active=true;(async()=>{const{data,error}=await supabase.from('student_progress').select('progress').eq('user_id',user.id).maybeSingle();if(!active)return;if(error){console.error('Progress load error:',error.message);setProgressLoaded(true);return}if(data?.progress){setP({...{done:[],saved:[],scores:{},streak:0,last:''},...data.progress})}else{let initial={done:[],saved:[],scores:{},streak:0,last:''};try{initial={...initial,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}setP(initial);const{error:saveError}=await supabase.from('student_progress').upsert({user_id:user.id,progress:initial,updated_at:new Date().toISOString()});if(saveError)console.error('Initial progress save error:',saveError.message)}if(active)setProgressLoaded(true)})();return()=>{active=false}},[user?.id]);useEffect(()=>{if(!user||!progressLoaded)return;supabase.from('student_progress').upsert({user_id:user.id,progress:p,updated_at:new Date().toISOString()}).then(({error})=>{if(error)console.error('Progress sync error:',error.message)})},[p,user?.id,progressLoaded]);",
  'progress sync'
);

replace(
  "useEffect(()=>{let d=new Date().toISOString().slice(0,10);if(p.last!==d)setP(x=>({...x,streak:x.last===new Date(Date.now()-86400000).toISOString().slice(0,10)?x.streak+1:1,last:d}))},[]);",
  "useEffect(()=>{if(!progressLoaded)return;let d=new Date().toISOString().slice(0,10);if(p.last!==d)setP(x=>({...x,streak:x.last===new Date(Date.now()-86400000).toISOString().slice(0,10)?x.streak+1:1,last:d}))},[progressLoaded]);",
  'daily streak'
);

replace(
  "return <div className=\"shell\"><aside",
  "if(authLoading)return <div className=\"panel\">Loading LinguaPath...</div>;if(!user)return <Auth onLogin={()=>{}}/>;return <div className=\"shell\"><aside",
  'login screen'
);

replace(
  "<span className=\"streak\">🔥 {p.streak} day streak</span></header>",
  "<div style={{display:'flex',alignItems:'center',gap:12,flexWrap:'wrap'}}><span className=\"streak\">🔥 {p.streak} day streak</span><small>{user.email}</small><button className=\"secondary\" onClick={()=>supabase.auth.signOut()}>Logout</button></div></header>",
  'logout button'
);

fs.writeFileSync(file, s, 'utf8');
console.log('Login integration completed. Backup: src/App.tsx.backup');
