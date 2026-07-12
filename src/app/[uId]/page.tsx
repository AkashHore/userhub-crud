import UpdateUserForm from "@/components/Forms/UpdateUserForm";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/shadcnui/card";
import { Separator } from "@/components/shadcnui/separator";
import prisma from "@/lib/database/dbClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Update - UserHub",
  description: "Update page of UserHub-CRUD App",
};

type UpdatePageProps = { params: Promise<{ uId: string }> };

const page = async ({ params }: UpdatePageProps) => {
  const { uId } = await params;

  const user = await prisma.crudTable.findUniqueOrThrow({
    where: {
      userId: uId,
    },
  });

  return (
    <section className="grid min-h-screen place-items-center pt-20 pb-10">
      <Card className="w-full max-w-md p-4">
        <CardHeader>
          <CardTitle className="text-center text-2xl">
            Update User Details
          </CardTitle>
        </CardHeader>

        <Separator />

        <CardContent>
          <UpdateUserForm editData={user} />
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
