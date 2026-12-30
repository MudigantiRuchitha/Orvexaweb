import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Copy,
  Download,
  Monitor,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SeoHead } from '../components/SeoHead';
import { CLASS_CURRICULA, PROGRAMME_OVERVIEW } from '../data/syllabus';

export default function PartnershipPage() {
  const [schoolName, setSchoolName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [role, setRole] = useState('Principal');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [previewSummary, setPreviewSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleDownloadSyllabusPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('ORVEXA TECHNOLOGIES', 14, 20);
    doc.setFontSize(12);
    doc.text('Future Skills Education Programme – Class-Wise Syllabus', 14, 28);
    doc.setFontSize(10);
    doc.text(`Duration: ${PROGRAMME_OVERVIEW.duration} | ${PROGRAMME_OVERVIEW.trainingHours}`, 14, 36);
    doc.text(`Method: ${PROGRAMME_OVERVIEW.teachingMethod} | Languages: ${PROGRAMME_OVERVIEW.languages}`, 14, 42);

    let y = 52;
    ([7, 8, 9] as const).forEach((grade) => {
      const cur = CLASS_CURRICULA[grade];
      if (y > 240) {
        doc.addPage();
        y = 20;
      }
      doc.setFontSize(12);
      doc.text(cur.title, 14, y);
      y += 6;
      doc.setFontSize(9);
      const objLines = doc.splitTextToSize(`Objective: ${cur.learningObjective}`, 180);
      doc.text(objLines, 14, y);
      y += objLines.length * 4.5 + 3;
      cur.modules.forEach((m) => {
        if (y > 275) {
          doc.addPage();
          y = 20;
        }
        const line = doc.splitTextToSize(`${m.weeks}: ${m.topics}`, 180);
        doc.text(line, 16, y);
        y += line.length * 4.2 + 1.5;
      });
      y += 6;
    });

    doc.save('Orvexa_Technologies_Syllabus_Summary.pdf');
  };

  const handlePrepareEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = [
      'ORVEXA TECHNOLOGIES – SCHOOL PARTNERSHIP ENQUIRY DRAFT',
      `School Name: ${schoolName || '(Not specified)'}`,
      `Contact Person: ${contactPerson || '(Not specified)'} (${role})`,
      `Email / Phone: ${emailOrPhone || '(Not specified)'}`,
      `Preferred Demo Date: ${preferredDate || 'Flexible'}`,
      `Notes: ${notes || 'Requesting programme discussion and live demonstration.'}`,
    ].join('\n');
    setPreviewSummary(summary);
  };

  const handleCopy = async () => {
    if (!previewSummary) return;
    await navigator.clipboard.writeText(previewSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <SeoHead
        title="School Partnership"
        description="Information for school principals and management: lab requirements, mentor responsibilities, assessment, and partnership enquiry."
      />
      <PageHeader
        badge="For Principals & School Management"
        title="School Partnership & Implementation Guide"
        subtitle="Designed for seamless integration into school timetables and computer laboratories for Classes 7, 8, and 9."
        actions={
          <button
            type="button"
            onClick={handleDownloadSyllabusPdf}
            className="inline-flex items-center gap-2 rounded-xl bg-electric-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-electric-500"
          >
            <Download className="h-4 w-4" />
            <span>Download Syllabus (PDF)</span>
          </button>
        }
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        {/* Key Requirements & Structure */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <Monitor className="h-6 w-6 text-electric-600 dark:text-blue-400" />
            <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
              Laboratory Requirements
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>• School computer laboratory with modern web browsers</li>
              <li>• Projector or smart board for mentor demonstrations</li>
              <li>• School-approved Python environment (e.g., Thonny) or browser Pyodide</li>
              <li>• Timetable allocation: 3 hours/week for 24 weeks</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <Users className="h-6 w-6 text-violet-600 dark:text-violet-400" />
            <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
              Mentor Responsibilities
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {PROGRAMME_OVERVIEW.mentorResponsibilities.slice(0, 4).map((m) => (
                <li key={m}>• {m}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <ShieldCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
              Student Safety & Compliance
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {PROGRAMME_OVERVIEW.studentSafetyPolicies.slice(0, 3).map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Partnership Enquiry & Demo Scheduling */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-electric-600 dark:text-blue-400" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Partnership Enquiry & Schedule Demonstration
              </h2>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                <strong>Demo Mode Notice:</strong> No backend email/CRM server is connected in this demonstration build. Submitting this form generates a formatted enquiry draft locally that you can copy and share with Orvexa Technologies.
              </span>
            </div>

            <form onSubmit={handlePrepareEnquiry} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    School Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="e.g., Sunrise High School"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="Full name"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Role
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option>Principal</option>
                    <option>School Correspondent / Director</option>
                    <option>Academic Coordinator</option>
                    <option>Computer Science Teacher</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Email or Phone *
                  </label>
                  <input
                    type="text"
                    required
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value)}
                    placeholder="official@school.edu"
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Preferred Demo Date
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Timetable / Lab Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share preferred classes (7, 8, 9), batch sizes, or questions..."
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-electric-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-electric-500"
              >
                Prepare Enquiry Draft
              </button>
            </form>

            {previewSummary && (
              <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/70 p-4 dark:border-blue-800 dark:bg-blue-950/40">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300">
                    Generated Enquiry Draft (Not Sent — No Backend Configured)
                  </p>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copied ? 'Copied!' : 'Copy Draft'}
                  </button>
                </div>
                <pre className="mt-2 whitespace-pre-wrap font-mono text-xs text-slate-800 dark:text-slate-200">
                  {previewSummary}
                </pre>
              </div>
            )}
          </div>

          {/* Implementation Notes & Quick Links */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Assessment & Outcomes Summary
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {PROGRAMME_OVERVIEW.assessmentFramework.map((a) => (
                  <li key={a.key} className="flex items-center justify-between border-b border-slate-100 pb-1.5 dark:border-slate-800">
                    <span>{a.component}</span>
                    <span className="font-mono font-semibold">{a.maxMarks} marks</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/assessment"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:underline dark:text-blue-400"
              >
                <CheckCircle2 className="h-4 w-4" />
                Open Interactive Assessment Calculator
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-100 p-6 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              <p className="font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Programme Implementation Note
              </p>
              <p className="mt-2">{PROGRAMME_OVERVIEW.implementationNote}</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
