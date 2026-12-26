import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import {
  getContactMessages,
  getEducationCertifications,
  getExperiences,
  getProjects,
  getSiteProfile,
  getSkills,
} from "@/lib/data";
import { isDatabaseConfigured } from "@/db";
import { isVercelBlobConfigured } from "@/lib/storage";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [profile, projects, skills, experiences, education, messages] =
    await Promise.all([
      getSiteProfile(),
      getProjects({ onlyPublished: false }),
      getSkills(),
      getExperiences(),
      getEducationCertifications(),
      getContactMessages(),
    ]);

  return (
    <AdminDashboard
      adminEmail={session.email}
      initialProfile={profile}
      initialProjects={projects}
      initialSkills={skills}
      initialExperiences={experiences}
      initialEducation={education}
      initialMessages={messages}
      systemStatus={{
        neonConfigured: isDatabaseConfigured(),
        blobConfigured: isVercelBlobConfigured(),
        resendConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
      }}
    />
  );
}
