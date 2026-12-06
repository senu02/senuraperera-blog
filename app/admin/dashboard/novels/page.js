import ContentDashboard from "@/components/ContentDashboard";

export default function NovelsDashboardPage() {
  return (
    <ContentDashboard
      table="novels"
      basePath="/admin/dashboard/novels"
      title="Manage novels"
      noun="novel"
      current="/admin/dashboard/novels"
    />
  );
}
