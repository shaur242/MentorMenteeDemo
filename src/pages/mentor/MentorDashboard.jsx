import React, { useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Users,
  Calendar,
  Clock,
  Target,
  CheckCircle2,
  AlertCircle,
  FileText,
  TrendingUp,
  MapPin,
  Video,
  ChevronRight,
  UserCheck,
  Star,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

export default function MentorDashboard() {
  const {
    currentUser,
    getMentorAllocatedMentees,
    sessions,
    getMentorGoals,
    getPendingGoalApprovals,
    getMentorReports,
    getMentorReviews,
  } = useApp();
  const navigate = useNavigate();

  // 1. Officially Allocated Mentees
  const allocatedMentees = useMemo(() => {
    if (!currentUser) return [];
    return getMentorAllocatedMentees(currentUser.id);
  }, [currentUser, getMentorAllocatedMentees]);

  // 2. Mentor Sessions
  const mentorSessions = useMemo(() => {
    if (!currentUser) return [];
    return sessions
      .filter((s) => s.mentorId === currentUser.id)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [currentUser, sessions]);

  const upcomingSessions = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return mentorSessions.filter(
      (s) => (s.status === 'confirmed' || s.status === 'pending') && s.date >= today
    );
  }, [mentorSessions]);

  const nextSession = upcomingSessions[0] || null;
  const completedSessions = mentorSessions.filter((s) => s.status === 'completed');

  // 3. Goals & Review Queue
  const mentorGoals = useMemo(() => {
    if (!currentUser) return [];
    return getMentorGoals(currentUser.id);
  }, [currentUser, getMentorGoals]);

  const pendingGoalApprovals = useMemo(() => {
    if (!currentUser) return [];
    return getPendingGoalApprovals(currentUser.id);
  }, [currentUser, getPendingGoalApprovals]);

  const achievedGoalsCount = mentorGoals.filter((g) => g.status === 'achieved').length;
  const activeGoalsCount = mentorGoals.filter((g) => g.status === 'active').length;

  // 4. Reports & Pending Report Queue
  const mentorReports = useMemo(() => {
    if (!currentUser) return [];
    return getMentorReports(currentUser.id);
  }, [currentUser, getMentorReports]);

  // Completed sessions without a filed report
  const pendingReportSessions = useMemo(() => {
    const filedSessionIds = new Set(mentorReports.map((r) => r.sessionId));
    return completedSessions.filter((s) => !filedSessionIds.has(s.id));
  }, [completedSessions, mentorReports]);

  // 5. Mentor Reviews & Rating
  const mentorReviews = useMemo(() => {
    if (!currentUser) return [];
    return getMentorReviews(currentUser.id);
  }, [currentUser, getMentorReviews]);

  return (
    <div className="space-y-6">
      {/* ── Page Header with Academic Signature ──────────────────────────── */}
      <PageHeader
        title="Faculty Mentor Overview"
        subtitle="Academic Advisory · Trimester 1, 2026–2027"
        breadcrumbs={['Mentor', 'Overview']}
      >
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200/80 text-xs text-slate-600 font-mono">
            <span>{currentUser?.department || 'Computer Science & Engineering'}</span>
            <span className="text-slate-300">·</span>
            <span>{allocatedMentees.length} Mentees</span>
          </div>
          <Button
            variant="primary"
            icon={Calendar}
            onClick={() => navigate('/mentor/sessions?action=book')}
          >
            Schedule Advisory
          </Button>
        </div>
      </PageHeader>

      {/* ── Top Metric Cards (Quiet, Tabular, Aligned) ──────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Allocated Mentees */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Assigned Mentees</p>
            <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {allocatedMentees.length}
            </p>
            <div className="flex items-center gap-1.5 mt-1.5 text-xs text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Active student cohort</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
            <Users className="w-4 h-4" />
          </div>
        </div>

        {/* Metric 2: Upcoming Sessions */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Upcoming Sessions</p>
            <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {upcomingSessions.length}
            </p>
            <div className="flex items-center gap-1 mt-1.5 text-xs text-slate-600">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{nextSession ? `Next: ${nextSession.date}` : 'No upcoming meetings'}</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
            <Calendar className="w-4 h-4" />
          </div>
        </div>

        {/* Metric 3: Pending Goal Approvals */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Pending Reviews</p>
            <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {pendingGoalApprovals.length}
            </p>
            <div className="flex items-center gap-1.5 mt-1.5 text-xs text-slate-600">
              <Target className="w-3.5 h-3.5 text-brand-600" />
              <span>Mentee goals to approve</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        {/* Metric 4: Advisory Reports Filed */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Advisory Reports</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold text-slate-900 tabular-nums">
                {mentorReports.length}
              </span>
              <span className="text-xs font-medium text-slate-500 tabular-nums">
                / {completedSessions.length} sessions
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-1.5 text-xs text-slate-600">
              <FileText className="w-3.5 h-3.5 text-emerald-600" />
              <span>{pendingReportSessions.length > 0 ? `${pendingReportSessions.length} awaiting report` : 'All reports submitted'}</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* ── Main Workspace Grid (2/3 Left & 1/3 Right) ──────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 cols): Assigned Mentees Roster & Upcoming Advisory Sessions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Assigned Mentees Roster */}
          <Card
            title="Officially Allocated Mentees"
            subtitle="Undergraduate students assigned to your academic advisory cohort"
            headerAction={
              <Link
                to="/mentor/mentees"
                className="text-xs text-brand-600 hover:text-brand-700 font-medium inline-flex items-center gap-1 transition-colors"
              >
                <span>View all mentees</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            }
          >
            <div className="divide-y divide-slate-100">
              {allocatedMentees.length > 0 ? (
                allocatedMentees.map((alloc) => {
                  const mentee = alloc.mentee;
                  if (!mentee) return null;
                  return (
                    <div
                      key={alloc.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <Avatar user={mentee} size="md" />
                        <div className="min-w-0">
                          <h4 className="text-sm font-semibold text-slate-900 truncate">
                            {mentee.name}
                          </h4>
                          <p className="text-xs text-slate-500 truncate mt-0.5">
                            {mentee.department} · {mentee.year || 'Undergraduate'}
                          </p>
                          <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                            ID: {mentee.id}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button
                          variant="secondary"
                          size="xs"
                          onClick={() => navigate(`/mentor/goals?menteeId=${mentee.id}`)}
                        >
                          Goals
                        </Button>
                        <Button
                          variant="primary"
                          size="xs"
                          onClick={() => navigate(`/mentor/sessions?bookMenteeId=${mentee.id}`)}
                        >
                          Book Session
                        </Button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-8 text-center text-xs text-slate-500">
                  <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p>No mentees currently allocated to your advisory roster.</p>
                </div>
              )}
            </div>
          </Card>

          {/* Upcoming Advisory Sessions */}
          <Card
            title="Upcoming Mentorship Appointments"
            subtitle="Scheduled 1-on-1 sessions with your assigned mentees"
            headerAction={
              <Link
                to="/mentor/sessions"
                className="text-xs text-brand-600 hover:text-brand-700 font-medium inline-flex items-center gap-1 transition-colors"
              >
                <span>Full calendar</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            }
          >
            <div className="space-y-3">
              {upcomingSessions.length > 0 ? (
                upcomingSessions.slice(0, 4).map((sess) => (
                  <div
                    key={sess.id}
                    className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-brand-100 text-brand-800 uppercase tracking-wide">
                          {sess.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                        </span>
                        <h4 className="text-xs font-semibold text-slate-900 truncate">
                          {sess.topic || sess.title || 'Academic Progress Review'}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-500">
                        With <span className="font-medium text-slate-700">{sess.menteeName || 'Mentee'}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-500 flex-shrink-0">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span className="tabular-nums font-medium">{sess.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        {sess.mode === 'in-person' ? (
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        ) : (
                          <Video className="w-3.5 h-3.5 text-slate-400" />
                        )}
                        <span>{sess.time || '10:00 AM'}</span>
                      </div>
                      <Button
                        variant="secondary"
                        size="xs"
                        onClick={() => navigate('/mentor/sessions')}
                      >
                        Details
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-xs text-slate-500">
                  <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p>No upcoming advisory sessions scheduled.</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Right Column (1 col): Action Queues & Milestones */}
        <div className="space-y-6">
          {/* Pending Action Items */}
          <Card
            title="Advisory Action Queue"
            subtitle="Tasks requiring faculty review"
          >
            <div className="space-y-3 text-xs">
              {/* Goal Approvals */}
              <div
                onClick={() => navigate('/mentor/goals')}
                className="p-3.5 rounded-xl border border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/50 transition-colors cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900">Goal Approvals</h5>
                    <p className="text-[11px] text-slate-500">Student submissions</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-brand-100 text-brand-800 tabular-nums">
                  {pendingGoalApprovals.length}
                </span>
              </div>

              {/* Session Reports */}
              <div
                onClick={() => navigate('/mentor/session-reports')}
                className="p-3.5 rounded-xl border border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/50 transition-colors cursor-pointer flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900">Session Reports</h5>
                    <p className="text-[11px] text-slate-500">Pending documentation</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold tabular-nums ${
                  pendingReportSessions.length > 0 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                }`}>
                  {pendingReportSessions.length}
                </span>
              </div>
            </div>
          </Card>

          {/* Trimester Goals Summary */}
          <Card
            title="Trimester Cohort Goals"
            subtitle="Evaluated progress across assigned mentees"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Total Goals Under Advisory</span>
                <span className="font-semibold text-slate-900 tabular-nums">{mentorGoals.length}</span>
              </div>

              <div className="space-y-2 pt-1 border-t border-slate-100 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">Active / In Progress</span>
                  <span className="font-medium text-slate-900 tabular-nums">{activeGoalsCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Evaluated as Achieved</span>
                  <span className="font-medium text-emerald-700 tabular-nums">{achievedGoalsCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Pending Initial Review</span>
                  <span className="font-medium text-amber-700 tabular-nums">{pendingGoalApprovals.length}</span>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  variant="secondary"
                  size="sm"
                  className="w-full justify-center"
                  onClick={() => navigate('/mentor/goals')}
                >
                  Manage Goal Evaluations
                </Button>
              </div>
            </div>
          </Card>

          {/* Quick Academic Guidelines */}
          <Card
            title="Advisory Resources"
            subtitle="Department guidelines & policies"
          >
            <div className="space-y-2 text-xs">
              <Link
                to="/mentor/reviews"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors text-slate-700"
              >
                <div className="flex items-center gap-2.5">
                  <Star className="w-4 h-4 text-slate-400" />
                  <span>Student Feedback & Ratings</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <Link
                to="/mentor/profile"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors text-slate-700"
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-4 h-4 text-slate-400" />
                  <span>Office Hours & Availability</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
