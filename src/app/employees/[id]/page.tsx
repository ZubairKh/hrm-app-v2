import { prisma } from "@/src/lib/db";
import { getSessionUser } from "@/src/lib/auth";
import { canSeeAll, canEditAll, canLeaveFeedback, canRequestAbsence } from "@/src/lib/rbac";
import FeedbackList from "@/src/components/FeedbackList";
import FeedbackForm from "@/src/components/FeedbackForm";
import ProfileEditor from "@/src/components/ProfileEditor";
import AbsenceForm from "@/src/components/AbsenceForm";

export default async function EmployeeDetail({ params }: { params: { id: string } }) {
  const viewer = await getSessionUser();
  const id = Number(params.id);
  if (!viewer) return <div>Please <a className="underline" href="/login">login</a>.</div>;
  const user = await prisma.user.findUnique({ where: { id }, include: { profile: true } });
  if (!user) return <div>Not found.</div>;

  const seeAll = canSeeAll(viewer, user.id);
  const editable = canEditAll(viewer, user.id);
  const canFeedback = canLeaveFeedback(viewer, user.id);
  const canAbsence = canRequestAbsence(viewer, user.id);
  const p = user.profile;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{user.name}</h1>
          <div className="text-sm text-gray-600">{p?.title} · {p?.department}</div>
        </div>
        <a href="/employees" className="text-sm underline">Back</a>
      </div>

      <section className="grid md:grid-cols-2 gap-4">
        <div className="border rounded-lg p-4 bg-white">
          <h2 className="font-medium mb-3">Profile</h2>
          <dl className="space-y-2 text-sm">
            <div><dt className="text-gray-500">Skills</dt><dd>{p?.skills}</dd></div>
            <div><dt className="text-gray-500">Bio</dt><dd>{p?.bio}</dd></div>
            {seeAll && (
              <>
                <div><dt className="text-gray-500">Phone</dt><dd>{p?.phone ?? "—"}</dd></div>
                <div><dt className="text-gray-500">Address</dt><dd>{p?.address ?? "—"}</dd></div>
                <div><dt className="text-gray-500">Salary</dt><dd>{p?.salary ? `€${p?.salary}` : "—"}</dd></div>
                <div><dt className="text-gray-500">DOB</dt><dd>{p?.dob ? new Date(p.dob).toLocaleDateString() : "—"}</dd></div>
              </>
            )}
          </dl>
        </div>

        {editable && <ProfileEditor employeeId={user.id} profile={p} />}
      </section>

      <section className="grid md:grid-cols-2 gap-4 items-start">
        <FeedbackList employeeId={user.id} />
        {canFeedback && (
          <div className="border rounded-lg p-4 bg-white">
            <h2 className="font-medium mb-2">Leave feedback</h2>
            <FeedbackForm employeeId={user.id} />
          </div>
        )}
      </section>

      {canAbsence && (
        <section>
          <AbsenceForm employeeId={user.id} />
        </section>
      )}
    </div>
  );
}
