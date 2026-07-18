import {
  FileText, Sparkles, ThumbsUp, ThumbsDown, BarChart3, BookOpen, MessagesSquare,
  Code2, Users, Heart, Map, Library, ClipboardCheck, MessageCircle, Smile, PersonStanding, AlertOctagon,
} from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { SectionCard } from './SectionCard';
import { MarkdownRenderer } from './MarkdownRenderer';
import { QAAccordionList, EmptyState } from './QAAccordionList';
import { StarAnswerList } from './StarAnswerList';
import { RoadmapTimeline } from './RoadmapTimeline';
import { Checklist } from './Checklist';
import { SkillGapChart } from './SkillGapChart';
import { TagList, ResourceList, SelfIntroTabs } from './ReportBits';
import { Badge } from '@/components/ui/badge';
import { ReportSections } from '@/types';

export function ReportRenderer({ sections }: { sections: ReportSections }) {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="mb-6 flex-wrap">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="resume">Resume</TabsTrigger>
        <TabsTrigger value="questions">Questions</TabsTrigger>
        <TabsTrigger value="behavioral">Behavioral</TabsTrigger>
        <TabsTrigger value="roadmap">Roadmap & Resources</TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="space-y-6">
        <SectionCard title="Resume Summary" icon={FileText}>
          {sections.resumeSummary ? <MarkdownRenderer content={sections.resumeSummary} /> : <EmptyState />}
        </SectionCard>
        <div className="grid gap-6 md:grid-cols-2">
          <SectionCard title="Strengths" icon={ThumbsUp}>
            <TagList items={sections.strengths || []} tone="positive" />
          </SectionCard>
          <SectionCard title="Weaknesses" icon={ThumbsDown}>
            <TagList items={sections.weaknesses || []} tone="negative" />
          </SectionCard>
        </div>
        <SectionCard title="Skill Gap Analysis" icon={BarChart3}>
          <SkillGapChart items={sections.skillGapAnalysis || []} />
        </SectionCard>
        <SectionCard title="Self Introduction" icon={Sparkles}>
          <SelfIntroTabs s30={sections.selfIntro30s} s1m={sections.selfIntro1m} s2m={sections.selfIntro2m} />
        </SectionCard>
      </TabsContent>

      <TabsContent value="resume" className="space-y-6">
        <SectionCard title="Resume Review" icon={FileText}>
          {sections.resumeReview ? <MarkdownRenderer content={sections.resumeReview} /> : <EmptyState />}
        </SectionCard>
        <SectionCard title="Resume Improvements" icon={ClipboardCheck}>
          <TagList items={sections.resumeImprovements || []} />
        </SectionCard>
        <SectionCard title="Resume Questions" icon={MessagesSquare}>
          <QAAccordionList items={sections.resumeQuestions || []} />
        </SectionCard>
      </TabsContent>

      <TabsContent value="questions" className="space-y-6">
        <SectionCard title="Technical Concepts" icon={BookOpen}>
          {sections.technicalConcepts?.length ? (
            <div className="space-y-4">
              {sections.technicalConcepts.map((c, i) => (
                <div key={i}>
                  <p className="mb-1 font-medium">{c.topic}</p>
                  <MarkdownRenderer content={c.explanation} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </SectionCard>

        <SectionCard title="Core CS Topics" icon={Library}>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: 'DSA', items: sections.dsaTopics },
              { label: 'OOP', items: sections.oopTopics },
              { label: 'DBMS', items: sections.dbmsTopics },
              { label: 'OS', items: sections.osTopics },
              { label: 'CN', items: sections.cnTopics },
            ].map(
              (group) =>
                group.items?.length ? (
                  <div key={group.label}>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-500">{group.label}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((t) => (
                        <Badge key={t} variant="secondary">{t}</Badge>
                      ))}
                    </div>
                  </div>
                ) : null
            )}
          </div>
        </SectionCard>

        <SectionCard title="Technical Questions" icon={Code2}>
          <QAAccordionList items={sections.technicalQuestions || []} />
        </SectionCard>
        <SectionCard title="Coding Questions" icon={Code2}>
          <QAAccordionList items={sections.codingQuestions || []} />
        </SectionCard>

        <div className="grid gap-6 md:grid-cols-3">
          <SectionCard title="Project Q · Easy">
            <QAAccordionList items={sections.projectQuestionsEasy || []} />
          </SectionCard>
          <SectionCard title="Project Q · Medium">
            <QAAccordionList items={sections.projectQuestionsMedium || []} />
          </SectionCard>
          <SectionCard title="Project Q · Hard">
            <QAAccordionList items={sections.projectQuestionsHard || []} />
          </SectionCard>
        </div>

        <SectionCard title="Company-Specific Questions" icon={Users}>
          <QAAccordionList items={sections.companySpecificQuestions || []} />
        </SectionCard>
      </TabsContent>

      <TabsContent value="behavioral" className="space-y-6">
        <SectionCard title="HR Questions" icon={Heart}>
          <QAAccordionList items={sections.hrQuestions || []} />
        </SectionCard>
        <SectionCard title="Behavioral Questions" icon={MessageCircle}>
          <QAAccordionList items={sections.behavioralQuestions || []} />
        </SectionCard>
        <SectionCard title="STAR Answers" icon={Sparkles}>
          <StarAnswerList items={sections.starAnswers || []} />
        </SectionCard>
        <div className="grid gap-6 md:grid-cols-3">
          <SectionCard title="Communication Tips" icon={MessageCircle}>
            <TagList items={sections.communicationTips || []} />
          </SectionCard>
          <SectionCard title="Confidence Tips" icon={Smile}>
            <TagList items={sections.confidenceTips || []} />
          </SectionCard>
          <SectionCard title="Body Language" icon={PersonStanding}>
            <TagList items={sections.bodyLanguageTips || []} />
          </SectionCard>
        </div>
        <SectionCard title="Common Mistakes to Avoid" icon={AlertOctagon}>
          <TagList items={sections.commonMistakes || []} tone="negative" />
        </SectionCard>
      </TabsContent>

      <TabsContent value="roadmap" className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <SectionCard title="7-Day Plan" icon={Map}>
            <RoadmapTimeline days={sections.roadmap7Day || []} />
          </SectionCard>
          <SectionCard title="14-Day Plan" icon={Map}>
            <RoadmapTimeline days={sections.roadmap14Day || []} />
          </SectionCard>
          <SectionCard title="30-Day Plan" icon={Map}>
            <RoadmapTimeline days={sections.roadmap30Day || []} />
          </SectionCard>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <SectionCard title="Coding Resources" icon={Library}>
            <ResourceList items={sections.codingResources || []} />
          </SectionCard>
          <SectionCard title="Free Mock Interview Platforms" icon={Users}>
            <ResourceList items={sections.mockInterviewPlatforms || []} />
          </SectionCard>
        </div>
        <SectionCard title="Final Checklist" icon={ClipboardCheck}>
          <Checklist groups={sections.finalChecklist || []} />
        </SectionCard>
      </TabsContent>
    </Tabs>
  );
}
