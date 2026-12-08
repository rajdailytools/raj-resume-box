import { lazy, Suspense } from 'react';
import { useParams } from 'react-router-dom';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { NotFoundPage } from './NotFoundPage';

const UniversalDocumentBuilder = lazy(() =>
  import('../tools/builders/UniversalDocumentBuilder').then((m) => ({
    default: m.UniversalDocumentBuilder,
  }))
);
const CoverLetterTool = lazy(() =>
  import('../tools/CoverLetterTool').then((m) => ({ default: m.CoverLetterTool }))
);
const JobApplicationLetterTool = lazy(() =>
  import('../tools/JobApplicationLetterTool').then((m) => ({
    default: m.JobApplicationLetterTool,
  }))
);
const ThankYouEmailTool = lazy(() =>
  import('../tools/ThankYouEmailTool').then((m) => ({ default: m.ThankYouEmailTool }))
);
const AtsResumeCheckerTool = lazy(() =>
  import('../tools/AtsResumeCheckerTool').then((m) => ({ default: m.AtsResumeCheckerTool }))
);
const ResumeSummaryTool = lazy(() =>
  import('../tools/ResumeSummaryTool').then((m) => ({ default: m.ResumeSummaryTool }))
);
const ResumeObjectiveTool = lazy(() =>
  import('../tools/ResumeObjectiveTool').then((m) => ({ default: m.ResumeObjectiveTool }))
);
const ResumeSkillsTool = lazy(() =>
  import('../tools/ResumeSkillsTool').then((m) => ({ default: m.ResumeSkillsTool }))
);
const ProfessionalBioTool = lazy(() =>
  import('../tools/ProfessionalBioTool').then((m) => ({ default: m.ProfessionalBioTool }))
);
const CareerObjectiveTool = lazy(() =>
  import('../tools/CareerObjectiveTool').then((m) => ({ default: m.CareerObjectiveTool }))
);
const LinkedInHeadlineTool = lazy(() =>
  import('../tools/LinkedInHeadlineTool').then((m) => ({ default: m.LinkedInHeadlineTool }))
);
const InterviewIntroductionTool = lazy(() =>
  import('../tools/InterviewIntroductionTool').then((m) => ({
    default: m.InterviewIntroductionTool,
  }))
);
const ReferenceLetterTool = lazy(() =>
  import('../tools/ReferenceLetterTool').then((m) => ({ default: m.ReferenceLetterTool }))
);

function ToolLoadingSkeleton() {
  return (
    <div className="rounded-xl bg-white dark:bg-[#151F33] border border-slate-200 dark:border-slate-800 p-8 animate-pulse space-y-4">
      <div className="h-5 w-48 bg-slate-200 dark:bg-slate-700 rounded" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 h-72 bg-slate-100 dark:bg-slate-800 rounded-lg" />
        <div className="lg:col-span-7 h-72 bg-slate-100 dark:bg-slate-800 rounded-lg" />
      </div>
    </div>
  );
}

function renderToolWorkspace(slug: string) {
  switch (slug) {
    case 'resume-builder':
      return <UniversalDocumentBuilder key="resume" mode="resume" />;
    case 'fresher-resume-builder':
      return <UniversalDocumentBuilder key="fresher" mode="fresher" />;
    case 'experienced-resume-builder':
      return <UniversalDocumentBuilder key="experienced" mode="experienced" />;
    case 'internship-resume-builder':
      return <UniversalDocumentBuilder key="internship" mode="internship" />;
    case 'cv-maker':
      return <UniversalDocumentBuilder key="cv" mode="cv" />;
    case 'academic-cv-builder':
      return <UniversalDocumentBuilder key="academic" mode="academic" />;
    case 'cover-letter-generator':
      return <CoverLetterTool />;
    case 'job-application-letter-generator':
      return <JobApplicationLetterTool />;
    case 'thank-you-email-generator':
      return <ThankYouEmailTool />;
    case 'ats-resume-checker':
      return <AtsResumeCheckerTool />;
    case 'resume-summary-generator':
      return <ResumeSummaryTool />;
    case 'resume-objective-generator':
      return <ResumeObjectiveTool />;
    case 'resume-skills-generator':
      return <ResumeSkillsTool />;
    case 'professional-bio-generator':
      return <ProfessionalBioTool />;
    case 'career-objective-generator':
      return <CareerObjectiveTool />;
    case 'linkedin-headline-generator':
      return <LinkedInHeadlineTool />;
    case 'interview-introduction-generator':
      return <InterviewIntroductionTool />;
    case 'reference-letter-generator':
      return <ReferenceLetterTool />;
    default:
      return null;
  }
}

export function ToolDetailPage() {
  const { toolSlug } = useParams<{ toolSlug: string }>();
  const tool = toolSlug ? getToolBySlug(toolSlug) : undefined;

  if (!tool) {
    return <NotFoundPage />;
  }

  return (
    <ToolPageShell tool={tool}>
      <Suspense fallback={<ToolLoadingSkeleton />}>{renderToolWorkspace(tool.slug)}</Suspense>
    </ToolPageShell>
  );
}
