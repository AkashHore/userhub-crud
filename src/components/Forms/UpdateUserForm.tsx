"use client";

import { formSchema, FormSchemaType } from "@/lib/zodSchema";
import { updateUser } from "@/server/updateUser";
import { CrudTable } from "@generated/prisma/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { LoaderIcon, UserPenIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Button } from "../shadcnui/button";
import { Calendar } from "../shadcnui/calendar";
import { Field, FieldError, FieldLabel } from "../shadcnui/field";
import { Input } from "../shadcnui/input";
import { Popover, PopoverContent, PopoverTrigger } from "../shadcnui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../shadcnui/select";

type UpdateFormProps = {
  editData: CrudTable;
};

const UpdateUserForm = ({ editData }: UpdateFormProps) => {
  const { push } = useRouter();

  const [open, setOpen] = useState(false);

  const {
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userName: editData.userName,
      userEmail: editData.userEmail,
      userPhNo: editData.userPhNo,
      userImage: editData.userImage,
      userGender: editData.userGender,
      userState: editData.userState,
      userDob: editData.userDob,
    },
    mode: "all",
  });

  const updateFormHandler = async (cfData: FormSchemaType) => {
    await new Promise((r) => setTimeout(r, 1000));

    const { isSuccess, messege } = await updateUser(editData.userId, cfData);

    if (isSuccess) {
      reset();

      toast.success(messege);

      push("/");
    } else {
      toast.error(messege);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(updateFormHandler)}
      className="grid place-items-center space-y-2"
      noValidate>
      <Controller
        name="userImage"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Profile Picture</FieldLabel>
            <Input
              {...field}
              id={field.name}
              className="rounded-xl"
              aria-invalid={fieldState.invalid}
              placeholder="Add your image link here..."
              autoComplete="on"
            />

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="userName"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Full Name</FieldLabel>
            <Input
              {...field}
              id={field.name}
              className="rounded-xl"
              aria-invalid={fieldState.invalid}
              placeholder="Name"
              autoComplete="on"
            />

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="userEmail"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Email Address</FieldLabel>

            <Input
              {...field}
              id={field.name}
              type="email"
              className="rounded-xl"
              aria-invalid={fieldState.invalid}
              placeholder="xyz@gamil.com"
              autoComplete="on"
            />

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="userPhNo"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>Phone Number</FieldLabel>
            <Input
              {...field}
              id={field.name}
              type="tel"
              className="rounded-xl"
              aria-invalid={fieldState.invalid}
              placeholder="+91...."
              autoComplete="on"
              onChange={(e) => {
                const rawValue = e.target.value;
                const filteredValue = rawValue.replace(/[^0-9+]/g, "");
                field.onChange(filteredValue);
              }}
            />

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <div className="grid w-full grid-cols-2 gap-2 py-2">
        <Controller
          name="userGender"
          control={control}
          render={({ field, fieldState }) => (
            <Field
              orientation="responsive"
              data-invalid={fieldState.invalid}>
              <FieldLabel>Gender</FieldLabel>
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}>
                <SelectTrigger
                  id="form-rhf-select-language"
                  aria-invalid={fieldState.invalid}
                  className="rounded-xl">
                  <SelectValue placeholder="Select Gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="👨Male">Male</SelectItem>
                  <SelectItem value="👩Female">Female</SelectItem>
                  <SelectItem value="😊Others">Prefer Not To Say</SelectItem>
                </SelectContent>
              </Select>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="userDob"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Date of Birth</FieldLabel>
              <Popover
                open={open}
                onOpenChange={setOpen}>
                <PopoverTrigger
                  render={
                    <Button
                      variant="secondary"
                      id="date"
                      className="justify-start rounded-xl">
                      {field.value ?
                        format(new Date(field.value), "dd/MM/yyyy")
                      : "Select Your Birthdate 📆"}
                    </Button>
                  }
                />
                <PopoverContent
                  className="w-auto overflow-hidden p-0"
                  align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    defaultMonth={field.value}
                    captionLayout="dropdown"
                    onSelect={(selectedDate) => {
                      field.onChange(selectedDate);
                      setOpen(false);
                    }}
                  />
                </PopoverContent>
              </Popover>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>

      <Controller
        name="userState"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel>State</FieldLabel>
            <Input
              {...field}
              id={field.name}
              type="text"
              className="rounded-xl"
              aria-invalid={fieldState.invalid}
              placeholder="Which State are you From?"
              autoComplete="on"
            />

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button
        type="submit"
        className={"mt-4 w-full rounded-xl"}

        disabled={isSubmitting || !isDirty}>
        {isSubmitting ?
          <>
            <LoaderIcon className="animate-spin" /> Updating...
          </>
        : <>
            <UserPenIcon /> Update
          </>
        }
      </Button>
    </form>
  );
};

export default UpdateUserForm;
