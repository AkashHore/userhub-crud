import CreateUserForm from "@/components/Forms/CreateUserForm";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/shadcnui/card";
import { Separator } from "@/components/shadcnui/separator";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create - UserHub",
  description: "Create page of UserHub-CRUD App",
};

const page = () => {
  return (
    <section className="grid min-h-screen place-items-center pt-20 pb-10">
      <Card className="w-full max-w-md p-4">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Create User</CardTitle>
        </CardHeader>

        <Separator />

        <CardContent>
          <CreateUserForm />
        </CardContent>
      </Card>
    </section>
  );
};

export default page;
