import {
  AlignLeft,
  Award,
  BookMarked,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  FileCheck2,
  FileDown,
  FileSignature,
  FileText,
  Globe,
  GraduationCap,
  Heart,
  Layers,
  LayoutGrid,
  Library,
  Mail,
  MessageSquare,
  Mic,
  PenTool,
  ScanSearch,
  Send,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Wrench,
  type LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  AlignLeft,
  Award,
  BookMarked,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  FileCheck2,
  FileDown,
  FileSignature,
  FileText,
  Globe,
  GraduationCap,
  Heart,
  Layers,
  LayoutGrid,
  Library,
  Mail,
  MessageSquare,
  Mic,
  PenTool,
  ScanSearch,
  Send,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Wrench,
};

interface ToolIconProps extends LucideProps {
  name: string;
}

export function ToolIcon({ name, ...props }: ToolIconProps) {
  const IconComponent = ICON_MAP[name] || FileText;
  return <IconComponent {...props} />;
}
