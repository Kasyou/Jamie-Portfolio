import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import DetailHero from '../components/detail/DetailHero';
import OverviewSection from '../components/detail/OverviewSection';
import MindMapArchitecture from '../components/detail/MindMapArchitecture';
import HighlightsSection from '../components/detail/HighlightsSection';
import ProjectNav from '../components/detail/ProjectNav';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="py-40 text-center">
        <p className="text-lg text-text-secondary">项目未找到</p>
        <Link to="/projects" className="mt-4 inline-block text-sm text-frontend">
          返回项目列表
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <DetailHero project={project} />
      <OverviewSection project={project} />
      <MindMapArchitecture project={project} />
      <HighlightsSection project={project} />
      <ProjectNav currentId={project.id} />
    </motion.div>
  );
}
