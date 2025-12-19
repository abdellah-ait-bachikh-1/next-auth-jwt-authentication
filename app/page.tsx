// app/dashboard/page.tsx
import { Button } from "@heroui/button";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await getServerSession();
  if (!session || !session.user) {
    return <div>not authenticated</div>;
  }

  const { user } = session;

  // Server action for logout
  async function handleSignOut() {
    "use server";
  redirect("/api/auth/signout/custom");
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <div>
        welcome {user.name} ({user.email})
      </div>
      <form action={handleSignOut}>
        <Button color="danger" type="submit">
          Sign Out
        </Button>
      </form>
    </div>
  );
}
