import Hero from "@/components/dashboard/Hero";
import { BudgetCard, CriticalIssues, QuickLinks, RecentUpdates, SiteWiseCard, StatsRow, TimelineCard, UpcomingDeadlines } from "@/components/dashboard/Widgets";
import { AssistantCard, CalendarCard, NotificationsCard, SmartReminders, TasksCard } from "@/components/dashboard/RightRail";
import { dashboardNotifications, dashboardTasks } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="min-w-0 space-y-3">
        <Hero />
        <StatsRow />
        <div className="grid gap-3 lg:grid-cols-[1fr_1.45fr] 2xl:grid-cols-[1fr_1.45fr_1fr]">
          <BudgetCard />
          <TimelineCard />
          <div className="lg:col-span-2 2xl:col-span-1"><SiteWiseCard /></div>
        </div>
        <QuickLinks />
        <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
          <RecentUpdates />
          <CriticalIssues />
          <UpcomingDeadlines />
        </div>
      </div>
      <aside className="min-w-0 space-y-3">
        <CalendarCard />
        <TasksCard initial={dashboardTasks} />
        <NotificationsCard initial={dashboardNotifications} />
        <AssistantCard />
        <SmartReminders />
      </aside>
    </div>
  );
}
