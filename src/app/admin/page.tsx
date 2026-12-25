import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";
import AdminDashboard from "@/components/AdminDashboard";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    const rows = await sql`SELECT COUNT(*)::int AS count FROM portfolio_admins`;
    redirect(Number(rows[0].count) === 0 ? "/admin/setup" : "/admin/login");
  }
  const projects = await sql`SELECT id,title,slug,category,description,tags,status,url,featured,published FROM portfolio_projects ORDER BY featured DESC, sort_order ASC, created_at DESC`;
  const messages = await sql`SELECT id,name,email,subject,message,read,created_at FROM portfolio_messages ORDER BY created_at DESC LIMIT 100`;
  const counts = await sql`SELECT (SELECT COUNT(*) FROM portfolio_projects)::int AS projects, (SELECT COUNT(*) FROM portfolio_posts)::int AS posts, (SELECT COUNT(*) FROM portfolio_messages WHERE read=false)::int AS unread`;
  return <AdminDashboard email={session.email} initialProjects={JSON.parse(JSON.stringify(projects))} initialMessages={JSON.parse(JSON.stringify(messages))} counts={counts[0] as unknown as {projects:number;posts:number;unread:number}} />;
}
