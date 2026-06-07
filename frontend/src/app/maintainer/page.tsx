'use client';

import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Archive,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  FilePlus2,
  GitBranch,
  Inbox,
  LayoutDashboard,
  Loader2,
  MessageSquareText,
  ShieldCheck,
  Star,
  UserRound,
  Users,
  Wallet,
} from 'lucide-react';
import AppNavBar from '../../components/AppNavBar';
import Footer from '../../components/Footer';
import { useAuth } from '../../context/AuthContext';

const overviewStats = [
  { label: 'Total Issues Created', value: '18', helper: 'All time', icon: GitBranch },
  { label: 'Active Bounties', value: '7', helper: 'Currently funded', icon: Briefcase },
  { label: 'Completed Bounties', value: '11', helper: 'Closed successfully', icon: CheckCircle2 },
  { label: 'Escrowed Funds', value: '$8,420', helper: 'Mock balance', icon: Wallet },
];

const sections = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'create', label: 'Create Issue', icon: FilePlus2 },
  { id: 'escrow', label: 'Escrow Management', icon: ShieldCheck },
  { id: 'applicants', label: 'Applicants', icon: Users },
  { id: 'reviews', label: 'Reviews', icon: MessageSquareText },
] as const;

const issueRows = [
  { id: 'DV-124', title: 'Add Stellar escrow release review', status: 'Active', applicants: 8, reward: '$450' },
  { id: 'DV-118', title: 'Improve funded issue discovery filters', status: 'Review', applicants: 5, reward: '$300' },
  { id: 'DV-109', title: 'Wallet proof upload empty state', status: 'Completed', applicants: 4, reward: '$180' },
];

const escrowRows = [
  { id: 'ESC-402', issue: 'Stellar escrow release review', amount: '$450', status: 'Locked', signal: 'Ready' },
  { id: 'ESC-388', issue: 'Funded issue discovery filters', amount: '$300', status: 'Pending review', signal: 'Waiting' },
  { id: 'ESC-371', issue: 'Wallet proof upload empty state', amount: '$180', status: 'Released', signal: 'Complete' },
];

const applicantRows = [
  { name: 'Maya Chen', handle: '@maya-builds', issue: 'Escrow release review', score: '96', status: 'Shortlisted' },
  { name: 'Owen Park', handle: '@owen-dev', issue: 'Discovery filters', score: '88', status: 'New' },
  { name: 'Leah Smith', handle: '@leahcodes', issue: 'Wallet proof upload', score: '91', status: 'In review' },
];

const reviewRows = [
  { id: 'PR-82', title: 'Release proof timeline', owner: 'Maya Chen', age: '2h', status: 'Needs review' },
  { id: 'PR-77', title: 'Filter persistence polish', owner: 'Owen Park', age: '1d', status: 'Changes requested' },
];

const mockMaintainer = {
  name: 'DealVault Maintainer',
  email: 'maintainer@dealvault.example',
  role: 'maintainer',
  githubUsername: 'dealvault-maintainer',
  accountStatus: 'Active',
};

type SectionId = (typeof sections)[number]['id'];

export default function MaintainerPage() {
  const { user, isLoading } = useAuth();
  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const maintainer = user || mockMaintainer;

  const initials = useMemo(() => {
    if (!maintainer.name) return 'M';
    return maintainer.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }, [maintainer.name]);

  if (isLoading) {
    return (
      <>
        <AppNavBar />
        <div className="min-h-screen bg-gray-50 pt-20">
          <main className="mx-auto flex min-h-[560px] w-full max-w-7xl items-center justify-center px-6">
            <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-5 py-4 text-sm font-semibold text-gray-700 shadow-sm">
              <Loader2 className="h-5 w-5 animate-spin" />
              Loading maintainer workspace
            </div>
          </main>
        </div>
      </>
    );
  }

  const activeConfig = sections.find((section) => section.id === activeSection) || sections[0];

  return (
    <>
      <AppNavBar />
      <div className="min-h-screen bg-gray-50 pt-20">
        <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-8">
          <section className="flex flex-col gap-5 border-b border-gray-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gray-900 text-lg font-bold text-white">
                {initials}
              </div>
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-600">
                  <UserRound className="h-3.5 w-3.5" />
                  Maintainer profile
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
                  {maintainer.name}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-gray-600">
                  <span>@{maintainer.githubUsername || maintainer.email}</span>
                  <span className="h-1 w-1 rounded-full bg-gray-300" />
                  <span className="capitalize">{maintainer.role || 'maintainer'}</span>
                  <span className="h-1 w-1 rounded-full bg-gray-300" />
                  <span>{maintainer.accountStatus || 'Active'}</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <button
                onClick={() => setActiveSection('create')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-800"
              >
                <FilePlus2 className="h-4 w-4" />
                New issue
              </button>
              <button
                onClick={() => setActiveSection('escrow')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-100"
              >
                <ShieldCheck className="h-4 w-4" />
                Escrow
              </button>
            </div>
          </section>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
            <aside className="h-fit border-b border-gray-200 pb-4 lg:sticky lg:top-24 lg:border-b-0 lg:border-r lg:pr-4">
              <nav className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-1">
                {sections.map((section) => {
                  const Icon = section.icon;
                  const active = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-gray-900 text-white'
                          : 'text-gray-600 hover:bg-white hover:text-gray-900'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="leading-tight">{section.label}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            <section className="min-w-0">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-gray-700 shadow-sm ring-1 ring-gray-200">
                  <activeConfig.icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-gray-900">{activeConfig.label}</h2>
                  <p className="text-sm text-gray-500">Mock data only</p>
                </div>
              </div>

              {activeSection === 'overview' && (
                <div className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {overviewStats.map(({ label, value, helper, icon: Icon }) => (
                      <div key={label} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="mb-5 flex items-center justify-between gap-4">
                          <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">{label}</span>
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
                            <Icon className="h-4 w-4" />
                          </div>
                        </div>
                        <div className="text-3xl font-bold tracking-tight text-gray-900">{value}</div>
                        <p className="mt-2 text-sm text-gray-500">{helper}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm xl:col-span-2">
                      <div className="mb-5 flex items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-gray-900">Issue pipeline</h3>
                          <p className="mt-1 text-sm text-gray-500">Recent maintainer issues</p>
                        </div>
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                          {issueRows.length} records
                        </span>
                      </div>
                      <div className="overflow-hidden rounded-lg border border-gray-200">
                        <div className="grid grid-cols-[1fr_92px_92px_88px] gap-3 bg-gray-50 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-gray-500">
                          <span>Issue</span>
                          <span>Status</span>
                          <span>Applicants</span>
                          <span className="text-right">Reward</span>
                        </div>
                        {issueRows.map((issue) => (
                          <div key={issue.id} className="grid grid-cols-[1fr_92px_92px_88px] gap-3 border-t border-gray-200 px-4 py-4 text-sm">
                            <div className="min-w-0">
                              <p className="font-bold text-gray-900">{issue.id}</p>
                              <p className="truncate text-gray-600">{issue.title}</p>
                            </div>
                            <span className="self-center rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">
                              {issue.status}
                            </span>
                            <span className="self-center font-semibold text-gray-900">{issue.applicants}</span>
                            <span className="self-center text-right font-bold text-gray-900">{issue.reward}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                      <div className="mb-5 flex items-start gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-900 text-white">
                          <Clock className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-gray-900">Loading state</h3>
                          <p className="mt-1 text-sm text-gray-500">Escrow sync pending</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        {[0, 1, 2].map((item) => (
                          <div key={item} className="h-12 animate-pulse rounded-lg bg-gray-100" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'create' && (
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                  <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm xl:col-span-2">
                    <div className="mb-6">
                      <h3 className="text-base font-bold text-gray-900">Issue draft</h3>
                      <p className="mt-1 text-sm text-gray-500">No backend integration</p>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      <label className="block">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-gray-500">Title</span>
                        <input
                          value="Build escrow release audit view"
                          readOnly
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-semibold text-gray-900 outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-gray-500">Reward</span>
                        <input
                          value="$450"
                          readOnly
                          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm font-semibold text-gray-900 outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-gray-500">Summary</span>
                        <textarea
                          value="Add a read-only audit view for maintainers before releasing escrowed funds."
                          readOnly
                          rows={5}
                          className="w-full resize-none rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm leading-6 text-gray-900 outline-none"
                        />
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {['frontend', 'stellar', 'escrow', 'review'].map((tag) => (
                          <span key={tag} className="rounded-full border border-gray-200 px-3 py-1 text-xs font-semibold text-gray-600">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-center shadow-sm">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                      <Archive className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-bold text-gray-900">Draft queue empty</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-500">Saved drafts will appear here after backend wiring.</p>
                  </div>
                </div>
              )}

              {activeSection === 'escrow' && (
                <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                  <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="text-base font-bold text-gray-900">Escrow records</h3>
                      <p className="mt-1 text-sm text-gray-500">Mock release states</p>
                    </div>
                    <span className="w-fit rounded-full bg-gray-900 px-3 py-1 text-xs font-semibold text-white">
                      $930 visible
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {escrowRows.map((row) => (
                      <div key={row.id} className="rounded-lg border border-gray-200 p-4">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                          <div className="min-w-0">
                            <div className="mb-2 flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">{row.id}</span>
                              <span className="rounded-full border border-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-600">{row.status}</span>
                            </div>
                            <p className="truncate text-sm font-bold text-gray-900">{row.issue}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">Amount</p>
                              <p className="mt-1 font-bold text-gray-900">{row.amount}</p>
                            </div>
                            <button className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100">
                              <ShieldCheck className="h-4 w-4" />
                              {row.signal}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'applicants' && (
                <div className="grid grid-cols-1 gap-4">
                  {applicantRows.map((applicant) => (
                    <div key={applicant.handle} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-900 font-bold text-white">
                            {applicant.name
                              .split(' ')
                              .map((part) => part[0])
                              .join('')}
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-gray-900">{applicant.name}</p>
                            <p className="text-sm text-gray-500">{applicant.handle}</p>
                            <p className="mt-1 truncate text-sm text-gray-600">{applicant.issue}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-2 text-sm font-bold text-gray-900">
                            <Star className="h-4 w-4" />
                            {applicant.score}
                          </div>
                          <span className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700">
                            {applicant.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeSection === 'reviews' && (
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                  <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm xl:col-span-2">
                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="text-base font-bold text-gray-900">Review queue</h3>
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                        {reviewRows.length} open
                      </span>
                    </div>
                    <div className="space-y-3">
                      {reviewRows.map((review) => (
                        <div key={review.id} className="rounded-lg border border-gray-200 p-4">
                          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                            <div className="min-w-0">
                              <div className="mb-2 flex flex-wrap items-center gap-2">
                                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-700">{review.id}</span>
                                <span className="rounded-full border border-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-600">{review.age}</span>
                              </div>
                              <p className="truncate text-sm font-bold text-gray-900">{review.title}</p>
                              <p className="mt-1 text-sm text-gray-500">{review.owner}</p>
                            </div>
                            <span className="w-fit rounded-lg bg-gray-900 px-3 py-2 text-sm font-semibold text-white">
                              {review.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-dashed border-gray-300 bg-white p-6 text-center shadow-sm">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
                      <Inbox className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-bold text-gray-900">No blocked reviews</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-500">Blocked reviews will appear after a reviewer marks one.</p>
                  </div>
                </div>
              )}
            </section>
          </div>

          <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Backend integration status</h3>
                  <p className="mt-1 text-sm text-gray-500">All values on this page are local mock data.</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700">
                <DollarSign className="h-4 w-4" />
                Mock funds only
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
