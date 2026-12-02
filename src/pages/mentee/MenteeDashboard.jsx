import React, { useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Calendar,
  Clock,
  Target,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ExternalLink,
  BookOpen,
  MapPin,
  Mail,
  Video,
  ChevronRight,
  FileText,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import PageHeader from '../../components/common/PageHeader';
import Card from '../../components/common/Card';
import Avatar from '../../components/common/Avatar';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';

export default function MenteeDashboard() {
  const {
    currentUser,
    getMenteeAllocation,
    getMentorById,
    sessions,
    getMenteeGoals,
    getMenteeGoalSummary,
    getMenteeReports,
  } = useApp();
  const navigate = useNavigate();

  // 1. Mentee's Officially Allocated Mentor
  const allocation = useMemo(
    () => (currentUser ? getMenteeAllocation(currentUser.id) : null),
    [currentUser, getMenteeAllocation]
  );

  const mentor = useMemo(
    () => (allocation?.mentorId ? getMentorById(allocation.mentorId) : null),
    [allocation, getMentorById]
  );

  // 2. Mentee's Sessions
  const menteeSessions = useMemo(() => {
    if (!currentUser) return [];
    return sessions
      .filter((s) => s.menteeId === currentUser.id)
      .sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [currentUser, sessions]);

  const upcomingSessions = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return menteeSessions.filter(
      (s) => (s.status === 'confirmed' || s.status === 'pending') && s.date >= today
    );
  }, [menteeSessions]);

  const nextSession = upcomingSessions[0] || null;
  const completedSessionsCount = menteeSessions.filter((s) => s.status === 'completed').length;

  // 3. Mentee's Goals & Progress
  const menteeGoals = useMemo(
    () => (currentUser ? getMenteeGoals(currentUser.id) : []),
    [currentUser, getMenteeGoals]
  );

  const goalSummary = useMemo(
    () => (currentUser ? getMenteeGoalSummary(currentUser.id) : { total: 0, achieved: 0, active: 0, pending: 0 }),
    [currentUser, getMenteeGoalSummary]
  );

  const activeGoals = useMemo(
    () => menteeGoals.filter((g) => g.status === 'active' || g.status === 'in_progress'),
    [menteeGoals]
  );

  const completionRate = goalSummary.total > 0
    ? Math.round((goalSummary.achieved / goalSummary.total) * 100)
    : 0;

  // 4. Mentee's Reports
  const reports = useMemo(
    () => (currentUser ? getMenteeReports(currentUser.id) : []),
    [currentUser, getMenteeReports]
  );

  // 5. Scoped Mentee Activity Feed
  const menteeActivity = useMemo(() => {
    const items = [];

    // Add session events
    menteeSessions.slice(0, 5).forEach((s) => {
      if (s.status === 'completed') {
        items.push({
          id: `sess-${s.id}`,
          title: `Session completed: ${s.topic || 'Mentorship meeting'}`,
          time: s.date,
          type: 'session',
          note: s.duration ? `${s.duration} min · ${s.mode || 'Online'}` : 'Completed',
        });
      } else if (s.status === 'confirmed') {
        items.push({
          id: `sess-${s.id}`,
          title: `Session scheduled: ${s.topic || 'Mentorship meeting'}`,
          time: s.date,
          type: 'scheduled',
          note: `${s.time || '10:00 AM'} · ${s.mode || 'Online'}`,
        });
      }
    });

    // Add goal events
    menteeGoals.slice(0, 4).forEach((g) => {
      if (g.status === 'achieved') {
        items.push({
          id: `goal-${g.id}`,
          title: `Goal verified as achieved: ${g.title}`,
          time: g.targetDate || 'This trimester',
          type: 'goal_achieved',
          note: 'Faculty evaluated',
        });
      } else if (g.status === 'active') {
        items.push({
          id: `goal-${g.id}`,
          title: `Active goal milestone: ${g.title}`,
          time: g.targetDate || 'In progress',
          type: 'goal_active',
          note: `${g.progress || 0}% progress logged`,
        });
      }
    });

    return items.slice(0, 5);
  }, [menteeSessions, menteeGoals]);

  return (
    <div className="space-y-6">
      {/* ── Page Header with Academic Signature ──────────────────────────── */}
      <PageHeader
        title="Mentee Overview"
        subtitle="Academic Mentorship · Trimester 1, 2026–2027"
        breadcrumbs={['Mentee', 'Overview']}
      >
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200/80 text-xs text-slate-600 font-mono">
            <span>Cohort CS-2026-A</span>
            <span className="text-slate-300">·</span>
            <span>ID: {currentUser?.id?.replace('user-', '').toUpperCase() || 'CS-3490'}</span>
          </div>
          <Button
            variant="primary"
            icon={Calendar}
            onClick={() => navigate('/mentee/sessions?action=book')}
          >
            Book Session
          </Button>
        </div>
      </PageHeader>

      {/* ── Top Metric Cards (Quiet, Tabular, Aligned) ──────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Assigned Faculty Mentor */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Assigned Mentor</p>
            <p className="text-lg font-semibold text-slate-900 mt-1 truncate max-w-[180px]">
              {mentor ? mentor.name : 'Pending Allocation'}
            </p>
            <div className="flex items-center gap-1.5 mt-1.5 text-xs text-slate-600">
              <span className={`w-2 h-2 rounded-full ${mentor ? 'bg-emerald-500' : 'bg-amber-400'}`} />
              <span>{mentor ? '1-on-1 Faculty Advisory' : 'Under department review'}</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
            <UserCheck className="w-4 h-4" />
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
              <span>{nextSession ? `Next: ${nextSession.date}` : 'No sessions scheduled'}</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
            <Calendar className="w-4 h-4" />
          </div>
        </div>

        {/* Metric 3: Completed Sessions */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Completed Sessions</p>
            <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
              {completedSessionsCount}
            </p>
            <div className="flex items-center gap-1 mt-1.5 text-xs text-slate-600">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>{reports.length} session reports filed</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
            <FileText className="w-4 h-4" />
          </div>
        </div>

        {/* Metric 4: Trimester Goals Verified */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Trimester Goals</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold text-slate-900 tabular-nums">
                {goalSummary.achieved}
              </span>
              <span className="text-xs font-medium text-slate-500 tabular-nums">
                / {goalSummary.total} achieved
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-1.5 text-xs text-slate-600">
              <TrendingUp className="w-3.5 h-3.5 text-brand-600" />
              <span className="tabular-nums">{completionRate}% completion rate</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0">
            <Target className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* ── Main Workspace Grid (2/3 Left & 1/3 Right) ──────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Mentorship Milestones & Activity (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Trimester Goals Progress Card */}
          <Card
            title="Trimester Goals & Progress"
            subtitle="Academic and research objectives for Trimester 1"
            headerAction={
              <Link
                to="/mentee/goals"
                className="text-xs text-brand-600 hover:text-brand-700 font-medium inline-flex items-center gap-1 transition-colors"
              >
                <span>View all goals</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            }
          >
            {/* Progress Meter */}
            <div className="space-y-2 mb-6">
              <div className="flex justify-between items-center text-xs">
                <span className="font-medium text-slate-700">Trimester Milestone Completion</span>
                <span className="font-semibold text-slate-900 tabular-nums">{completionRate}% ({goalSummary.achieved} of {goalSummary.total})</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-brand-600 rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(completionRate, 4)}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-500 tabular-nums">
                <span>{goalSummary.active} in progress</span>
                <span>{goalSummary.pending} pending review</span>
                <span>{goalSummary.achieved} verified achieved</span>
              </div>
            </div>

            {/* Active Goals List */}
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Current Active Goals
              </p>
              {activeGoals.length > 0 ? (
                activeGoals.slice(0, 3).map((goal) => (
                  <div
                    key={goal.id}
                    onClick={() => navigate('/mentee/goals')}
                    className="p-4 rounded-xl border border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/50 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2 py-0.5 rounded font-medium bg-slate-100 text-slate-700">
                          {goal.category || 'Academic'}
                        </span>
                        <h4 className="text-sm font-medium text-slate-900 truncate">
                          {goal.title}
                        </h4>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1">
                        {goal.description || 'Continuous progress tracking under faculty advisory.'}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0 text-xs">
                      <div className="text-right">
                        <p className="text-[11px] text-slate-400">Target</p>
                        <p className="font-medium text-slate-700 tabular-nums">{goal.targetDate || 'End of Term'}</p>
                      </div>
                      <div className="w-16">
                        <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                          <span>Progress</span>
                          <span className="tabular-nums font-medium text-slate-700">{goal.progress || 0}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-slate-700 rounded-full"
                            style={{ width: `${goal.progress || 0}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-6 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl">
                  <Target className="w-6 h-6 text-slate-400 mx-auto mb-1.5" />
                  <p>No active goals defined for this trimester.</p>
                  <Link to="/mentee/goals" className="text-brand-600 font-medium hover:underline mt-1 inline-block">
                    Create your first goal →
                  </Link>
                </div>
              )}
            </div>
          </Card>

          {/* Mentee Activity Timeline */}
          <Card
            title="Recent Mentorship Activity"
            subtitle="Verified actions and meeting records in your cohort"
            noPad
          >
            <div className="divide-y divide-slate-100">
              {menteeActivity.length > 0 ? (
                menteeActivity.map((item) => (
                  <div key={item.id} className="flex items-start gap-3.5 px-6 py-3.5 hover:bg-slate-50/50 transition-colors">
                    <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0 mt-0.5">
                      {item.type === 'session' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      ) : item.type === 'scheduled' ? (
                        <Calendar className="w-3.5 h-3.5 text-brand-600" />
                      ) : (
                        <Target className="w-3.5 h-3.5 text-slate-700" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-900 truncate">{item.title}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{item.note}</p>
                    </div>
                    <span className="text-[11px] text-slate-400 flex-shrink-0 tabular-nums">
                      {item.time}
                    </span>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-xs text-slate-400">
                  No recent activity recorded.
                </div>
              )}
            </div>
            <div className="px-6 py-3 border-t border-slate-100 bg-slate-50/30 flex justify-between items-center text-xs">
              <span className="text-slate-500">Updated continuously via academic records</span>
              <Link to="/mentee/progress" className="text-brand-600 font-medium hover:underline">
                View progress reports →
              </Link>
            </div>
          </Card>
        </div>

        {/* Right Column: Faculty Guidance & Next Session (1 col) */}
        <div className="space-y-6">
          {/* Moment 1: Assigned Faculty Mentor Card */}
          <Card
            title="Faculty Mentor"
            subtitle="Official 1-on-1 academic guidance"
          >
            {mentor ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <Avatar user={mentor} size="lg" />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold text-slate-900 truncate">
                      {mentor.name}
                    </h4>
                    <p className="text-xs text-slate-500 leading-tight mt-0.5">
                      {mentor.title || 'Faculty Advisor'}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                      {mentor.department}
                    </p>
                  </div>
                </div>

                {/* Faculty Expertise Pills */}
                {mentor.areasOfExpertise && mentor.areasOfExpertise.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-medium text-slate-500">Specialization</span>
                    <div className="flex flex-wrap gap-1.5">
                      {mentor.areasOfExpertise.slice(0, 3).map((area, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded text-[11px] bg-slate-100 text-slate-700 font-medium"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Contact & Office Details */}
                <div className="border-t border-slate-100 pt-3 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span className="truncate">{mentor.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span>Office: {mentor.officeHours || 'Mon, Wed 2:00 PM – 4:00 PM'}</span>
                  </div>
                </div>

                {/* Direct Actions */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full justify-center"
                    onClick={() => navigate('/mentee/sessions?action=book')}
                  >
                    Schedule
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full justify-center"
                    onClick={() => navigate('/mentee/my-mentor')}
                  >
                    View Details
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-slate-500 space-y-3">
                <UserCheck className="w-8 h-8 text-slate-300 mx-auto" />
                <div>
                  <p className="font-medium text-slate-700">No Mentor Assigned Yet</p>
                  <p className="text-slate-400 mt-0.5">The department coordinator will assign your faculty advisor soon.</p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => navigate('/mentee/requests')}
                >
                  Check Allocation Status
                </Button>
              </div>
            )}
          </Card>

          {/* Moment 2: Next Scheduled Session */}
          <Card
            title="Next Session"
            subtitle="Upcoming 1-on-1 mentorship appointment"
          >
            {nextSession ? (
              <div className="space-y-4">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-brand-100 text-brand-800 uppercase tracking-wide">
                      {nextSession.status === 'confirmed' ? 'Confirmed' : 'Pending Mentor Confirmation'}
                    </span>
                    <span className="text-xs font-semibold text-slate-900 tabular-nums">
                      {nextSession.time || '10:00 AM'}
                    </span>
                  </div>

                  <h4 className="text-xs font-semibold text-slate-900 leading-snug">
                    {nextSession.topic || 'Trimester Progress Review & Academic Planning'}
                  </h4>

                  <div className="flex items-center gap-3 text-xs text-slate-500 pt-1">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span className="tabular-nums font-medium">{nextSession.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {nextSession.mode === 'in-person' ? (
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      ) : (
                        <Video className="w-3.5 h-3.5 text-slate-400" />
                      )}
                      <span>{nextSession.mode === 'in-person' ? 'Department Lab' : 'Google Meet'}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full justify-center"
                    onClick={() => navigate('/mentee/sessions')}
                  >
                    View Session Details
                  </Button>
                </div>
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-slate-500 space-y-3">
                <Calendar className="w-8 h-8 text-slate-300 mx-auto" />
                <div>
                  <p className="font-medium text-slate-700">No Upcoming Session</p>
                  <p className="text-slate-400 mt-0.5">Stay on track with your trimester goals by booking a review.</p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('/mentee/sessions?action=book')}
                >
                  Book Session
                </Button>
              </div>
            )}
          </Card>

          {/* Quick Academic Resource Access */}
          <Card
            title="Academic Resources"
            subtitle="Official mentorship guidelines"
          >
            <div className="space-y-2 text-xs">
              <Link
                to="/mentee/progress"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors text-slate-700"
              >
                <div className="flex items-center gap-2.5">
                  <TrendingUp className="w-4 h-4 text-slate-400" />
                  <span>Session Attendance Reports</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <Link
                to="/mentee/goals"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors text-slate-700"
              >
                <div className="flex items-center gap-2.5">
                  <Target className="w-4 h-4 text-slate-400" />
                  <span>Trimester Goal Reflection</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <Link
                to="/mentee/reviews"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors text-slate-700"
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-4 h-4 text-slate-400" />
                  <span>Faculty Feedback & Reviews</span>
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
