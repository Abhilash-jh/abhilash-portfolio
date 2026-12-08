import { useState, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, GraduationCap, Award, Code2, Download, ExternalLink, Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import CometCursor from "./CometCursor";
import "./App.css";

// Replace these placeholders with your verified profile URLs before publishing.
const profile = {
  name: 'Behara Sai Abhilash',
  email: 'beharasaiabhilash1@gmail.com',
  github: 'https://github.com/Abhilash-jh',
  linkedin: 'https://www.linkedin.com/in/behara-sai-abhilash-1457982a2',
}

const skills = {
  'Programming Languages': ['Python','Java','JavaScript'],
  'Frontend Development': ['React.js','HTML5','CSS3','Bootstrap','Tailwind CSS'],
  'Backend Development': ['Node.js','Express.js','Django','Flask','REST APIs','JDBC','Servlets','JSP'],
  'Databases': ['MySQL','MongoDB','DynamoDB','SQLite'],
  'Cloud & DevOps': ['AWS Lambda','Amazon API Gateway','Amazon S3','Amazon Cognito','AWS Amplify','Amazon EC2','AWS IAM','Git','GitHub'],
  'AI, ML & Data': ['Pandas','NumPy','Scikit-learn','TensorFlow','OpenCV','Matplotlib','MediaPipe'],
  'Development Tools': ['VS Code','Cursor','Postman','ChatGPT','Claude'],
}

const projects = [
 {number:'01',name:'ApplyTrack',type:'Cloud • Full Stack',description:'Cloud-based job application tracker with secure authentication, application pipeline management, and a Chrome extension that analyzes job descriptions to identify matching and missing skills.',stack:['React','Python','AWS Lambda','API Gateway','DynamoDB','Cognito','Amplify'],github:'https://github.com/Abhilash-jh/ApplyTrack',demo:'https://main.d3uomahh7oyjyy.amplifyapp.com/',image:'/projects/applytrack-dashboard.webp',gallery:['/projects/applytrack-dashboard.webp','/projects/applytrack-extension.webp']},
 {number:'02',name:'Student Result Management System',type:'MERN • Web Application',description:'Full-stack student results platform with administrator authentication, student record management, CRUD operations, search, and result viewing.',stack:['React','Node.js','Express.js','MongoDB Atlas','Mongoose'],github:'https://github.com/Abhilash-jh/student-result-management-system',demo:'https://student-result-management-systems.netlify.app/',image:'/projects/srms.webp',gallery:['/projects/srms.webp']},
 {number:'03',name:'SignBridge — Sign Language Translator',type:'Computer Vision • Accessibility',description:'Multi-mode sign language application supporting speech-to-sign, interactive learning, emergency communication, and camera-based sign recognition with text and speech output.',stack:['Python','OpenCV','MediaPipe','Speech Processing'],github:'https://github.com/Abhilash-jh/SignBridge',demo:'https://signbridge-byh9.onrender.com/',image:'/projects/signbridge.webp',gallery:['/projects/signbridge.webp']},
 {number:'04',name:'DDoS Attack Detection',type:'Machine Learning • Security',description:'Machine-learning-based system for classifying network traffic and DDoS attack categories, comparing multiple classifiers, and presenting predictions through a Flask interface.',stack:['Python','Scikit-learn','Pandas','NumPy','Flask','Matplotlib'],github:'https://github.com/Abhilash-jh/DDOS-attacks-using-ML',demo:'https://ddos-attacks-using-ml.onrender.com/',image:'/projects/ddos.webp',gallery:['/projects/ddos.webp']},
 {number:'05',name:'To-Do List',type:'Frontend • Productivity',description:'Responsive task management application with task creation, deletion, completion tracking, and local storage to keep tasks between sessions.',stack:['HTML','CSS','JavaScript','Local Storage'],github:'https://github.com/Abhilash-jh/To-Do-List',demo:'https://abhilash-jh.github.io/To-Do-List/',image:'/projects/todo.webp',gallery:['/projects/todo.webp']},
]
const internships = [
 {role:'Python Full Stack Developer Intern',company:'VAWE Global',date:'Jan 2026 – Jun 2026',description:'Integrated Python computer vision and speech-processing modules, implemented gesture recognition using OpenCV and MediaPipe, and performed functional testing.'},
 {role:'MERN Stack Developer Intern',company:'VXL IT Solutions',date:'Sep 2025 – Dec 2025',description:'Developed React components, integrated REST APIs, and implemented MongoDB operations, authentication, and CRUD functionality.'},
 {role:'Java Full Stack Developer Intern',company:'VXL IT Solutions',date:'Jan 2024 – May 2024',description:'Developed CryptCloud using Java Servlets, JSP, and JDBC, including server-side functionality and database connectivity.'},
 {role:'Software Development Intern',company:'VXL IT Solutions',date:'Jul 2023 – Aug 2023',description:'Developed and tested a To-Do List application, implementing task management features and debugging functionality.'},
]
const certifications = ['NPTEL — Programming in Python (90%, Elite)','Google AI Professional Certificate','IBM SkillsBuild — AI Fundamentals','TestGorilla — English Proficiency (99th percentile, 2026)','TCS iON — Career Edge: Young Professional']

// Technology logo URLs use Devicon assets; unknown technologies show a consistent code icon.
const skillLogos = {
  'Python':'python/python-original.svg','Java':'java/java-original.svg','JavaScript':'javascript/javascript-original.svg',
  'React.js':'react/react-original.svg','HTML5':'html5/html5-original.svg','CSS3':'css3/css3-original.svg',
  'Bootstrap':'bootstrap/bootstrap-original.svg','Tailwind CSS':'tailwindcss/tailwindcss-original.svg',
  'Node.js':'nodejs/nodejs-original.svg','Express.js':'express/express-original.svg',
  'Django':'django/django-plain.svg','Flask':'flask/flask-original.svg',
  'MySQL':'mysql/mysql-original.svg','MongoDB':'mongodb/mongodb-original.svg',
  'DynamoDB':'dynamodb/dynamodb-original.svg','SQLite':'sqlite/sqlite-original.svg',
  'AWS Lambda':'amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'Amazon API Gateway':'amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'Amazon S3':'amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'Amazon Cognito':'amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'AWS Amplify':'amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'Amazon EC2':'amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'AWS IAM':'amazonwebservices/amazonwebservices-plain-wordmark.svg',
  'Git':'git/git-original.svg','GitHub':'github/github-original.svg',
  'Pandas':'pandas/pandas-original.svg','NumPy':'numpy/numpy-original.svg',
  'Scikit-learn':'scikitlearn/scikitlearn-original.svg','TensorFlow':'tensorflow/tensorflow-original.svg',
  'OpenCV':'opencv/opencv-original.svg','Matplotlib':'matplotlib/matplotlib-original.svg',
  'VS Code':'vscode/vscode-original.svg','Postman':'postman/postman-original.svg',
};

function SkillIcon({ name }) {
  const [failed, setFailed] = useState(false);
  const logo = skillLogos[name];

  return (
    <div className="tool-icon-wrapper">
      {logo && !failed ? (
        <img
          src={
            "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/" +
            logo
          }
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="tool-icon-img"
        />
      ) : (
        <Code2
          size={29}
          aria-hidden="true"
          className="text-violet-300"
        />
      )}
    </div>
  );
}

const certificateProviders = [
  {provider:'NPTEL',logo:'/certifications/nptel.png'},
  {provider:'Google',logo:'/certifications/google.png'},
  {provider:'IBM SkillsBuild',logo:'/certifications/ibm.png'},
  {provider:'TestGorilla',logo:'/certifications/testgorilla.png'},
  {provider:'TCS iON',logo:'/certifications/tcs-ion.png'},
];

const nav = ['About','Skills','Projects','Experience','Education','Certifications','Contact']
function Reveal({children,className=''}){return <motion.div initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55}} className={className}>{children}</motion.div>}
function Section({id,kicker,title,children}){return <section id={id} className="scroll-mt-24 py-18 sm:py-24"><Reveal><p className="text-sm uppercase tracking-[.25em] text-violet-400 mb-3">{kicker}</p><h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10">{title}</h2></Reveal>{children}</section>}
// Decorative snowfall stays behind the content and never intercepts clicks.
const snowflakes = Array.from({ length: 38 }, (_, i) => ({
  left: `${(i * 47.13) % 100}%`,
  size: `${2 + (i % 4)}px`,
  duration: `${13 + (i % 9) * 2}s`,
  delay: `${-((i * 3.7) % 27)}s`,
  drift: `${(i % 2 ? 1 : -1) * (15 + (i % 5) * 12)}px`,
  opacity: 0.22 + (i % 5) * 0.09,
}));
function Snowfall() {
  return <div className="snowfall" aria-hidden="true">
    {snowflakes.map((flake, i) => <span key={i} className="snowflake" style={{
      left: flake.left, width: flake.size, height: flake.size,
      animationDuration: flake.duration, animationDelay: flake.delay,
      '--snow-drift': flake.drift, opacity: flake.opacity,
    }} />)}
  </div>;
}


// Tiny pixel cat reacts to scrolling. SVG is crisp at every screen size.
function PixelCat() {
  const [mood, setMood] = useState('idle')
  const lastY = useRef(0)
  const resetTimer = useRef(null)

  useEffect(() => {
    lastY.current = window.scrollY
    const onScroll = () => {
      const current = window.scrollY
      const difference = current - lastY.current
      if (Math.abs(difference) < 3) return
      setMood(difference > 0 ? 'down' : 'up')
      lastY.current = current
      window.clearTimeout(resetTimer.current)
      resetTimer.current = window.setTimeout(() => setMood('idle'), 900)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(resetTimer.current)
    }
  }, [])

  const down = mood === 'down'
  const up = mood === 'up'
  return (
    <span className={`pixel-cat pixel-cat--${mood}`} aria-hidden="true">
      <svg viewBox="0 0 48 48" width="44" height="44" shapeRendering="crispEdges" focusable="false">
        {/* ears and head silhouette */}
        <path fill="#111326" d="M6 7h7v4h4v-2h14v2h4V7h7v15h2v15h-4v4H8v-4H4V22h2z" />
        <path fill="#a78bfa" d="M9 11h4v7H9zM35 11h4v7h-4z" />
        <path fill="#343052" d="M8 21h32v15h-4v3H12v-3H8z" />
        <path fill="#6d5d96" d="M10 24h4v2h-4zM34 24h4v2h-4z" />
        {/* pupils track the scrolling direction */}
        <g className="cat-eyes">
          <rect x="13" y={up ? 23 : down ? 28 : 25} width="8" height={down ? 8 : 7} rx="1" fill="#d7c7ff" />
          <rect x="27" y={up ? 23 : down ? 28 : 25} width="8" height={down ? 8 : 7} rx="1" fill="#d7c7ff" />
          <rect x="16" y={up ? 23 : down ? 32 : 27} width="3" height="3" fill="#211437" />
          <rect x="30" y={up ? 23 : down ? 32 : 27} width="3" height="3" fill="#211437" />
          <rect x="16" y={up ? 23 : down ? 32 : 27} width="1" height="1" fill="#ffffff" />
          <rect x="30" y={up ? 23 : down ? 32 : 27} width="1" height="1" fill="#ffffff" />
        </g>
        {/* mouth: surprised when scrolling down */}
        {down ? <rect x="22" y="37" width="4" height="4" rx="1" fill="#f9a8d4" /> : <path d="M21 36h2v2h2v-2h2" stroke="#f9a8d4" strokeWidth="1.5" fill="none" />}
        <path d="M7 32H2m5 4H3m38-4h5m-5 4h4" stroke="#b8a6db" strokeWidth="1" />
      </svg>
      {down && <span className="cat-wow">wow!</span>}
    </span>
  )
}

function App(){const [menuOpen,setMenuOpen]=useState(false);const [activeSkill,setActiveSkill]=useState(Object.keys(skills)[0]);return <div className="min-h-screen bg-[#080b15] text-slate-100"><div className="pointer-events-none fixed inset-0 bg-grid opacity-40"/><Snowfall/><CometCursor/><div className="relative"><header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080b15]/85 backdrop-blur-xl"><div className="mx-auto max-w-6xl px-5 sm:px-8 h-18 flex items-center justify-between"><a href="#home" className="inline-flex items-center gap-2 font-bold text-xl tracking-tight" aria-label="Jh home"><PixelCat/><span className="inline-flex items-center">Jh<span className="text-violet-400 text-[10px] ml-[2px]">♥</span></span></a><nav className="hidden lg:flex items-center gap-6">{nav.map(item=><a key={item} href={'#'+item.toLowerCase()} className="text-sm text-slate-300 hover:text-white transition">{item}</a>)}</nav><button className="lg:hidden p-2" aria-label={menuOpen?'Close menu':'Open menu'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button></div>{menuOpen&&<nav className="lg:hidden px-5 pb-5 grid gap-3">{nav.map(item=><a key={item} href={'#'+item.toLowerCase()} onClick={()=>setMenuOpen(false)} className="py-2 text-slate-300">{item}</a>)}</nav>}</header>
<main className="mx-auto max-w-6xl px-5 sm:px-8 pt-[72px]"><section id="home" className="min-h-[80vh] flex items-center pt-10 pb-16 lg:pt-8 lg:pb-12"><div className="grid lg:grid-cols-[1.4fr_.8fr] gap-5 lg:gap-12 items-center w-full"><Reveal className="max-w-4xl"><div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-emerald-300 text-xs sm:text-sm mb-8"><span className="h-2 w-2 rounded-full bg-emerald-400"/>Open to Work — Immediate Joiner</div><p className="text-lg sm:text-xl text-slate-400 mb-3">Hi, I'm {profile.name} <span aria-hidden="true">👋</span></p><h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.08]">Building ideas<br/>into <span className="gradient-text">real software.</span></h1><p className="text-slate-400 text-lg sm:text-xl mt-8 max-w-2xl leading-relaxed">Software Engineer | Full-Stack Developer. MCA 2026 graduate building practical applications with Python, JavaScript, React, Node.js, and AWS.</p><div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-3"><a href="#projects" className="inline-flex items-center gap-2 bg-violet-500 hover:bg-violet-400 text-white rounded-xl px-6 py-3 font-semibold transition">Explore projects <ArrowRight size={18}/></a><a
  href="/Behara_Sai_Abhilash_Resume.pdf"
  download="Behara_Sai_Abhilash_Resume.pdf"
  type="application/pdf"
  className="inline-flex items-center gap-2 rounded-xl border border-violet-400/40 px-5 py-3 font-semibold text-violet-200 transition hover:bg-violet-500/10"
>
  Download Resume
  <Download size={18} />
</a></div><div className="flex justify-center lg:justify-start gap-5 mt-8 lg:mt-10 text-slate-400">{profile.github&&<a aria-label="GitHub" href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-white"><Github/></a>}{profile.linkedin&&<a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white"><Linkedin/></a>}{profile.email&&<a aria-label="Email" href={'mailto:'+profile.email} className="hover:text-white"><Mail/></a>}</div></Reveal><Reveal className="relative mx-auto w-full max-w-sm lg:max-w-none flex justify-center lg:block mt-2 lg:mt-0"><div className="absolute -inset-4 rounded-[2.5rem] bg-violet-500/20 blur-3xl"/><img src="/portrait.webp" alt="Professional portrait of Behara Sai Abhilash" className="relative w-full max-w-[180px] sm:max-w-[260px] lg:max-w-[340px] aspect-[4/5] object-cover object-top rounded-[2rem] border border-violet-400/30 shadow-2xl shadow-violet-950/40"/></Reveal></div></section>
<Section id="about" kicker="01 / About" title="A little about me"><Reveal className="grid md:grid-cols-[1.5fr_1fr] gap-10 items-center"><div className="space-y-5"><p className="text-slate-300 text-base sm:text-lg leading-8">I'm an MCA 2026 graduate focused on building practical and reliable software. I develop full-stack applications using React, Python, Java, JavaScript, Node.js, and AWS cloud services.</p><p className="text-slate-400 text-base leading-8">Through internships and real-world projects, I've gained hands-on experience in REST API development, database integration, authentication, and cloud deployment. I enjoy solving problems and continuously improving my technical skills.</p><div className="flex flex-wrap gap-3 pt-2">{["Full-Stack Development","Backend Development","AWS Cloud"].map(skill=><span key={skill} className="text-xs sm:text-sm text-violet-200 bg-violet-400/10 border border-violet-400/20 px-4 py-2 rounded-full">{skill}</span>)}</div></div><div className="glass rounded-2xl p-7 border border-white/10"><p className="text-xs uppercase tracking-widest text-violet-400 mb-5">Education Overview</p><h3 className="text-lg font-semibold text-slate-100">Master of Computer Applications</h3><p className="text-sm text-slate-400 mt-2">Andhra Loyola College, Vijayawada</p><div className="border-t border-white/10 mt-6 pt-5 space-y-4"><div className="flex justify-between items-center"><span className="text-sm text-slate-400">Graduated</span><span className="text-sm font-medium text-slate-100">2026</span></div><div className="flex justify-between items-center"><span className="text-sm text-slate-400">CGPA</span><span className="text-sm font-semibold text-violet-300">9.03 / 10</span></div><div className="flex justify-between items-center gap-3"><span className="text-sm text-slate-400">Focus</span><span className="text-sm text-slate-200 text-right">Full Stack · Backend · Cloud</span></div></div></div></Reveal></Section>
<Section id="skills" kicker="02 / Toolbox" title="Technologies I work with"><Reveal><div className="toolbox-shell"><div className="toolbox-tabs" role="group" aria-label="Technology categories">{Object.keys(skills).map(category=><button type="button" key={category} onClick={()=>setActiveSkill(category)} aria-pressed={activeSkill===category} className={'toolbox-tab '+(activeSkill===category?'is-active':'')}>{category}</button>)}</div><div className="toolbox-topline"><span>{activeSkill}</span><span>{skills[activeSkill].length} technologies</span></div><div className="toolbox-grid" key={activeSkill}>{skills[activeSkill].map(item=><div className="toolbox-item" key={item}><div className="toolbox-icon"><SkillIcon name={item}/></div><span>{item}</span></div>)}</div></div></Reveal></Section>

<Section id="projects" kicker="03 / Selected work" title="Projects I've built">
  <div className="project-list">
    {projects.map((project) => (
      <Reveal key={project.number}>
        <article className="project-row">
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-preview" aria-label={`Open live demo for ${project.name}`}>
            <img src={project.image} alt={`${project.name} application screenshot`} loading="lazy" />
          </a>
          <div className="project-details">
            <span className="project-eyebrow">{project.number} / {project.type}</span>
            <h3 className="project-heading">{project.name}</h3>
            <p className="project-summary">{project.description}</p>
            <p className="project-technologies">{project.stack.join('  ·  ')}</p>
            <div className="project-actions">
              <a href={project.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> Source Code</a>
              <a href={project.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> Live Demo</a>
              {project.gallery?.length > 1 && <a href={project.gallery[1]} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> Extension</a>}
            </div>
          </div>
        </article>
      </Reveal>
    ))}
  </div>
</Section>
<Section id="experience" kicker="04 / Experience" title="Learning by building"><div className="experience-timeline">{internships.map((item,i)=><Reveal key={item.role} className="experience-entry"><span className="experience-dot" aria-hidden="true"/><article className="experience-panel"><div className="experience-head"><span className="experience-date">{item.date}</span><span className="experience-index">0{i+1}</span></div><div className="experience-heading"><BriefcaseBusiness size={20} className="text-violet-400 shrink-0" aria-hidden="true"/><h3>{item.role}</h3></div><p className="experience-company">{item.company}</p><p className="experience-description">{item.description}</p></article></Reveal>)}</div></Section>
<Section id="education" kicker="05 / Education" title="Academic background"><div className="grid md:grid-cols-2 gap-5"><Reveal className="glass rounded-2xl p-6 sm:p-7 flex flex-col"><div className="flex items-center justify-between mb-5"><div className="w-11 h-11 rounded-xl border border-violet-400/25 bg-violet-400/10 flex items-center justify-center text-violet-300"><GraduationCap size={23}/></div><span className="text-xs sm:text-sm text-violet-300">Aug 2024 – Jul 2026</span></div><h3 className="text-lg sm:text-xl font-bold text-slate-100 leading-snug">Master of Computer Applications (MCA)</h3><p className="text-sm sm:text-base text-slate-400 mt-3">Andhra Loyola College (Autonomous), Vijayawada</p><div className="mt-auto pt-6"><div className="border-t border-white/10 pt-4 flex items-center justify-between"><span className="text-sm text-slate-400">CGPA</span><span className="font-semibold text-violet-300">9.03 / 10</span></div></div></Reveal><Reveal className="glass rounded-2xl p-6 sm:p-7 flex flex-col"><div className="flex items-center justify-between mb-5"><div className="w-11 h-11 rounded-xl border border-violet-400/25 bg-violet-400/10 flex items-center justify-center text-violet-300"><GraduationCap size={23}/></div><span className="text-xs sm:text-sm text-violet-300">Nov 2021 – May 2024</span></div><h3 className="text-lg sm:text-xl font-bold text-slate-100 leading-snug">B.Sc. — Computer Science, Mathematics &amp; Physics</h3><p className="text-sm sm:text-base text-slate-400 mt-3">K.B.N. College, Vijayawada</p><div className="mt-auto pt-6"><div className="border-t border-white/10 pt-4 flex items-center justify-between"><span className="text-sm text-slate-400">CGPA</span><span className="font-semibold text-violet-300">8.3 / 10</span></div></div></Reveal></div></Section>
<Section id="certifications" kicker="06 / Learning" title="Certifications"><div className="cert-list">{certifications.map((name,i)=><Reveal key={name} className="cert-row"><div className="cert-provider"><img src={certificateProviders[i].logo} alt="" className="cert-logo" loading="lazy" /></div><div className="cert-details"><span className="cert-issuer">{certificateProviders[i].provider}</span><h3>{name}</h3></div><Award size={19} className="cert-award" aria-hidden="true"/></Reveal>)}</div></Section>
<Section id="contact" kicker="07 / Get in touch" title="Let's build something great"><Reveal className="glass rounded-3xl p-8 sm:p-12 text-center"><h3 className="text-2xl sm:text-3xl font-bold">Have an opportunity in mind?</h3><p className="text-slate-400 max-w-xl mx-auto mt-4 mb-7">I'm interested in entry-level software engineering and full-stack development roles. I'd love to connect.</p>{profile.email?<a href={'mailto:'+profile.email} className="inline-flex gap-2 items-center rounded-xl bg-violet-500 px-6 py-3 font-semibold hover:bg-violet-400"><Mail size={18}/> Say hello</a>:<p className="text-sm text-slate-500">Contact email will appear here once added.</p>}</Reveal></Section></main><footer className="border-t border-white/10 py-8 text-center text-slate-500 text-sm">© {new Date().getFullYear()} {profile.name}. Built with React & curiosity. <a href="#home" className="ml-2 text-violet-300 inline-flex items-center gap-1">Back to top <ArrowDown size={13} className="rotate-180"/></a></footer></div></div>}
export default App
