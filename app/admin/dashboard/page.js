import ContentDashboard from "@/components/ContentDashboard";

export default function DashboardPage() {
  return (
    <ContentDashboard
      table="posts"
      basePath="/admin/dashboard"
      title="Manage stories"
      noun="story"
      current="/admin/dashboard"
    />
  );
}
