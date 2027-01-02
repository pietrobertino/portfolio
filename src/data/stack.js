import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaNodeJs, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiExpress, SiMysql, SiPostgresql, SiVercel, SiRender, SiSupabase, SiAxios } from 'react-icons/si';

const stack =
{
    frontend: [
        { name: 'HTML', icon: FaHtml5, color: '#E34F26', url: 'https://developer.mozilla.org/docs/Web/HTML' },
        { name: 'CSS', icon: FaCss3Alt, color: '#2965F1', url: 'https://developer.mozilla.org/docs/Web/CSS' },
        { name: 'Bootstrap', icon: FaBootstrap, color: '#7952B3', url: 'https://getbootstrap.com' },
        { name: 'JavaScript', icon: FaJs, color: '#F7DF1E', url: 'https://developer.mozilla.org/docs/Web/JavaScript' },
        { name: 'React', icon: FaReact, color: '#61DAFB', url: 'https://react.dev' }
    ],
    backend: [
        { name: 'Axios', icon: SiAxios, color: '#8B5CF6', url: 'https://axios-http.com' },
        { name: 'Node.js', icon: FaNodeJs, color: '#5FA04E', url: 'https://nodejs.org' },
        { name: 'Express', icon: SiExpress, color: '#E8E6F0', url: 'https://expressjs.com' },
    ],
    database: [
        { name: 'MySQL', icon: SiMysql, color: '#4479A1', url: 'https://www.mysql.com' },
        { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1', url: 'https://www.postgresql.org' },
        { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E', url: 'https://supabase.com' },
    ],
    tools: [
        { name: 'Git', icon: FaGitAlt, color: '#F05032', url: 'https://git-scm.com' },
        { name: 'GitHub', icon: FaGithub, color: '#FFFFFF', url: 'https://github.com' },
        { name: 'Vercel', icon: SiVercel, color: '#FFFFFF', url: 'https://vercel.com' },
        { name: 'Render', icon: SiRender, color: '#46E3B7', url: 'https://render.com' }
    ]
};

export default stack;
