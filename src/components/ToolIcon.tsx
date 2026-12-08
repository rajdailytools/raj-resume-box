import {
  AlignLeft,
  Award,
  BookMarked,
  BookOpen,
  Briefcase,
  Compass,
  FileSignature,
  FileText,
  GraduationCap,
  Layers,
  Library,
  Mail,
  MessageSquare,
  Mic,
  PenTool,
  ScanSearch,
  Send,
  Sparkles,
  Target,
  UserCheck,
  type LucideProps,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  AlignLeft,
  Award,
  BookMarked,
  BookOpen,
  Briefcase,
  Compass,
  FileSignature,
  FileText,
  GraduationCap,
  Layers,
  Library,
  Mail,
  MessageSquare,
  Mic,
  PenTool,
  ScanSearch,
  Send,
  Sparkles,
  Target,
  UserCheck,
};

interface ToolIconProps extends LucideProps {
  name: string;
}

export function ToolIcon({ name, ...props }: ToolIconProps) {
  const IconComponent = ICON_MAP[name] || FileText;
  return <IconComponent {...props} />;
}
