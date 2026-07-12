"use client";

import { deleteUser } from "@/server/deleteUser";
import { LoaderIcon, TrashIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { Button } from "../shadcnui/button";

type DeleteButtonProps = { userId: string };

const DeleteButton = ({ userId }: DeleteButtonProps) => {
  const { refresh } = useRouter();

  const [loading, setLoading] = useState(false);

  const deleteHandler = async () => {
    setLoading(true);

    await new Promise((r) => setTimeout(r, 1000));

    setLoading(false);

    const { isSuccess, messege } = await deleteUser(userId);

    if (isSuccess) {
      toast.success(messege);

      refresh();
    } else {
      toast.error(messege);
    }
  };

  return (
    <Button
      type="button"
      variant={"destructive"}
      size={"lg"}
      className={"rounded-xl"}
      disabled={loading}
      onClick={deleteHandler}>
      {loading ?
        <>
          <LoaderIcon className="animate-spin" /> Deleting...
        </>
      : <>
          <TrashIcon />
          Delete
        </>
      }
    </Button>
  );
};

export default DeleteButton;
