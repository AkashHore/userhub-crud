import {
  Calendar,
  Mail,
  MapPin,
  PenLineIcon,
  PhoneIcon,
  UserCircle2Icon,
} from "lucide-react";
import Link from "next/link";
import DeleteButton from "./Buttons/DeleteButton";
import { Avatar, AvatarImage } from "./shadcnui/avatar";
import { buttonVariants } from "./shadcnui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./shadcnui/card";
import { Separator } from "./shadcnui/separator";

const UserCard = () => {
  return (
    <section>
      <Card className="w-sm px-4 py-6">
        <CardHeader>
          <div className="flex gap-4">
            <Avatar size="lg">
              <AvatarImage src="https://github.com/shadcn.png" />
            </Avatar>
            <CardTitle className="text-center text-3xl">Akash Hore</CardTitle>
          </div>
        </CardHeader>

        <CardContent className="space-y-2">
          <span className="text-xl font-bold">Contact Information</span>
          <Separator />
          <span className="flex gap-2 text-lg font-light">
            <Mail /> <span>Email: akashhore94@gmail.com</span>
          </span>
          <span className="flex gap-2 text-lg font-light">
            <PhoneIcon /> <span>Phone No: +918337093034</span>
          </span>

          <span className="text-xl font-bold">Personal Details</span>
          <Separator />
          <span className="flex gap-2 text-lg font-light">
            <UserCircle2Icon /> <span>Gender: Male</span>
          </span>
          <span className="flex gap-2 text-lg font-light">
            <Calendar /> <span>DOB: 13/03/2002</span>
          </span>
          <span className="flex gap-2 text-lg font-light">
            <MapPin /> <span>State: West Bengal</span>
          </span>
        </CardContent>
        <CardFooter className="grid grid-cols-2 gap-4">
          <DeleteButton />
          <Link
            href={`/${""}`}
            className={buttonVariants({ variant: "outline", size: "lg" })}>
            <PenLineIcon />
            Edit
          </Link>
        </CardFooter>
      </Card>
    </section>
  );
};

export default UserCard;
