import { Card, CardContent } from "@/components/shadcnui/card";
import UserCard from "@/components/UserCard";
import prisma from "@/lib/database/dbClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "UserHub",
  description: "Home page of UserHub-Crud App",
};

const page = async () => {
  const allusers = await prisma.crudTable.findMany();

  if (allusers.length === 0) {
    return (
      <section className="grid h-dvh place-items-center">
        <Card>
          <CardContent className="text-2xl">NO User Found 😶‍🌫️</CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 place-items-center gap-8 pt-22 pb-8 md:grid-cols-2 lg:grid-cols-3">
      {allusers.map((item) => (
        <UserCard
          key={item.userId}
          ucData={item}
        />
      ))}
    </section>
  );
};

export default page;
