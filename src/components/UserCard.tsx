import { CrudTable } from "@generated/prisma/client";
import { format } from "date-fns";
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

type UserCardProps = {
  ucData: CrudTable;
};

const UserCard = ({ ucData }: UserCardProps) => {
  return (
    <section>
      <Card className="w-sm px-4 py-6">
        <CardHeader>
          <div className="flex items-center justify-start gap-4">
            <Avatar className={"size-15"}>
              <AvatarImage src={ucData.userImage} />
            </Avatar>
            <CardTitle className="text-4xl">{ucData.userName}</CardTitle>
          </div>
        </CardHeader>

        <CardContent className="space-y-2">
          <div className="text-xl font-bold">Contact Information</div>
          <Separator />
          <div className="flex items-center gap-2 text-lg font-light">
            <Mail /> <span>Email: {ucData.userEmail}</span>
          </div>
          <div className="flex items-center gap-2 text-lg font-light">
            <PhoneIcon /> <span>Phone No: {ucData.userPhNo}</span>
          </div>

          <div className="text-xl font-bold">Personal Details</div>
          <Separator />
          <div className="flex items-center gap-2 text-lg font-light">
            <UserCircle2Icon /> <span>Gender: {ucData.userGender}</span>
          </div>
          <div className="flex items-center gap-2 text-lg font-light">
            <Calendar />{" "}
            <span>
              DOB: {ucData.userDob ? format(ucData.userDob, "dd/MM/yyyy") : ""}
            </span>
          </div>
          <div className="flex items-center gap-2 text-lg font-light">
            <MapPin /> <span>State: {ucData.userState}</span>
          </div>
        </CardContent>
        <CardFooter className="grid grid-cols-2 gap-4">
          <DeleteButton userId={ucData.userId} />
          <Link
            href={`/${ucData.userId}`}
            className={buttonVariants({
              variant: "secondary",
              size: "lg",
              className: "rounded-xl",
            })}>
            <PenLineIcon />
            Edit
          </Link>
        </CardFooter>
      </Card>
    </section>
  );
};

export default UserCard;
