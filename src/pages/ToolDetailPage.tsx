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
const ResumeBuilderEngine = lazy(() =>
  import('../features/resumeBuilder/ResumeBuilderEngine').then((m) => ({
    default: m.ResumeBuilderEngine,
  }))
);
const CoverLetterTool = lazy(() =>
  import('../tools/CoverLetterTool').then((m) => ({ default: m.CoverLetterTool }))
);
const CoverLetterFormatterTool = lazy(() =>
  import('../tools/CoverLetterFormatterTool').then((m) => ({ default: m.CoverLetterFormatterTool }))
);
const JobApplicationLetterTool = lazy(() =>
  import('../tools/JobApplicationLetterTool').then((m) => ({
    default: m.JobApplicationLetterTool,
  }))
);
const JobApplicationEmailTool = lazy(() =>
  import('../tools/JobApplicationEmailTool').then((m) => ({
    default: m.JobApplicationEmailTool,
  }))
);
const ThankYouEmailTool = lazy(() =>
  import('../tools/ThankYouEmailTool').then((m) => ({ default: m.ThankYouEmailTool }))
);
const AtsResumeCheckerTool = lazy(() =>
  import('../tools/AtsResumeCheckerTool').then((m) => ({ default: m.AtsResumeCheckerTool }))
);
const ResumeCheckerTool = lazy(() =>
  import('../tools/ResumeCheckerTool').then((m) => ({ default: m.ResumeCheckerTool }))
);
const ResumeKeywordOptimizerTool = lazy(() =>
  import('../tools/ResumeKeywordOptimizerTool').then((m) => ({
    default: m.ResumeKeywordOptimizerTool,
  }))
);
const ResumeSummaryTool = lazy(() =>
  import('../tools/ResumeSummaryTool').then((m) => ({ default: m.ResumeSummaryTool }))
);
const WorkExperienceGeneratorTool = lazy(() =>
  import('../tools/WorkExperienceGeneratorTool').then((m) => ({
    default: m.WorkExperienceGeneratorTool,
  }))
);
const ResumeObjectiveTool = lazy(() =>
  import('../tools/ResumeObjectiveTool').then((m) => ({ default: m.ResumeObjectiveTool }))
);
const ResumeSkillsTool = lazy(() =>
  import('../tools/ResumeSkillsTool').then((m) => ({ default: m.ResumeSkillsTool }))
);
const ProfessionalSkillsMatcherTool = lazy(() =>
  import('../tools/ProfessionalSkillsMatcherTool').then((m) => ({
    default: m.ProfessionalSkillsMatcherTool,
  }))
);
const ProfessionalBioTool = lazy(() =>
  import('../tools/ProfessionalBioTool').then((m) => ({ default: m.ProfessionalBioTool }))
);
const CareerObjectiveTool = lazy(() =>
  import('../tools/CareerObjectiveTool').then((m) => ({ default: m.CareerObjectiveTool }))
);
const CareerPathPlannerTool = lazy(() =>
  import('../tools/CareerPathPlannerTool').then((m) => ({ default: m.CareerPathPlannerTool }))
);
const LinkedInHeadlineTool = lazy(() =>
  import('../tools/LinkedInHeadlineTool').then((m) => ({ default: m.LinkedInHeadlineTool }))
);
const InterviewIntroductionTool = lazy(() =>
  import('../tools/InterviewIntroductionTool').then((m) => ({
    default: m.InterviewIntroductionTool,
  }))
);
const InterviewQuestionsTool = lazy(() =>
  import('../tools/InterviewQuestionsTool').then((m) => ({ default: m.InterviewQuestionsTool }))
);
const ReferenceLetterTool = lazy(() =>
  import('../tools/ReferenceLetterTool').then((m) => ({ default: m.ReferenceLetterTool }))
);
const ResumeTemplateCustomizerTool = lazy(() =>
  import('../tools/ResumeTemplateCustomizerTool').then((m) => ({
    default: m.ResumeTemplateCustomizerTool,
  }))
);
const ResumeFormatGeneratorTool = lazy(() =>
  import('../tools/ResumeFormatGeneratorTool').then((m) => ({
    default: m.ResumeFormatGeneratorTool,
  }))
);
const ResumePdfExporterTool = lazy(() =>
  import('../tools/ResumePdfExporterTool').then((m) => ({
    default: m.ResumePdfExporterTool,
  }))
);

function ToolLoadingSkeleton() {
  return (
    <div className="rounded-2xl bg-white dark:bg-[#191638] border border-violet-100 dark:border-violet-800/60 p-8 animate-pulse space-y-4">
      <div className="h-5 w-48 bg-violet-100 dark:bg-violet-900/50 rounded-full" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 h-72 bg-violet-50 dark:bg-[#0F0D24] rounded-xl" />
        <div className="lg:col-span-7 h-72 bg-violet-50 dark:bg-[#0F0D24] rounded-xl" />
      </div>
    </div>
  );
}

function renderToolWorkspace(slug: string) {
  switch (slug) {
    case 'resume-builder':
      return <ResumeBuilderEngine key="international" initialPreset="international" />;
    case 'professional-resume-builder':
      return <ResumeBuilderEngine key="professional" initialPreset="professional" />;
    case 'fresher-resume-builder':
      return <ResumeBuilderEngine key="fresher" initialPreset="fresher" />;
    case 'experienced-resume-builder':
      return <ResumeBuilderEngine key="experienced" initialPreset="experienced" />;
    case 'student-resume-builder':
      return <ResumeBuilderEngine key="student" initialPreset="student" />;
    case 'executive-resume-builder':
      return <ResumeBuilderEngine key="executive" initialPreset="executive" />;
    case 'academic-resume-builder':
      return <ResumeBuilderEngine key="academic" initialPreset="academic" />;
    case 'internship-resume-builder':
      return <ResumeBuilderEngine key="internship" initialPreset="internship" />;
    case 'career-change-resume-builder':
      return <ResumeBuilderEngine key="career-change" initialPreset="career-change" />;
    case 'entry-level-resume-builder':
      return <ResumeBuilderEngine key="entry-level" initialPreset="entry-level" />;
    case 'cv-maker':
      return <UniversalDocumentBuilder key="cv" mode="cv" />;
    case 'academic-cv-builder':
      return <UniversalDocumentBuilder key="academic" mode="academic" />;
    case 'resume-template-customizer':
      return <ResumeTemplateCustomizerTool />;
    case 'resume-format-generator':
      return <ResumeFormatGeneratorTool />;
    case 'cover-letter-generator':
      return <CoverLetterTool />;
    case 'cover-letter-formatter':
      return <CoverLetterFormatterTool />;
    case 'job-application-letter-generator':
      return <JobApplicationLetterTool />;
    case 'job-application-email-generator':
      return <JobApplicationEmailTool />;
    case 'thank-you-email-generator':
      return <ThankYouEmailTool />;
    case 'ats-resume-checker':
      return <AtsResumeCheckerTool />;
    case 'resume-checker':
      return <ResumeCheckerTool />;
    case 'resume-keyword-optimizer':
      return <ResumeKeywordOptimizerTool />;
    case 'resume-summary-generator':
      return <ResumeSummaryTool />;
    case 'work-experience-generator':
      return <WorkExperienceGeneratorTool />;
    case 'resume-objective-generator':
      return <ResumeObjectiveTool />;
    case 'resume-skills-generator':
      return <ResumeSkillsTool />;
    case 'professional-skills-matcher':
      return <ProfessionalSkillsMatcherTool />;
    case 'professional-bio-generator':
      return <ProfessionalBioTool />;
    case 'career-objective-generator':
      return <CareerObjectiveTool />;
    case 'career-path-planner':
      return <CareerPathPlannerTool />;
    case 'linkedin-headline-generator':
      return <LinkedInHeadlineTool />;
    case 'interview-introduction-generator':
      return <InterviewIntroductionTool />;
    case 'interview-question-generator':
      return <InterviewQuestionsTool />;
    case 'reference-letter-generator':
      return <ReferenceLetterTool />;
    case 'resume-pdf-exporter':
      return <ResumePdfExporterTool />;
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
