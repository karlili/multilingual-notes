"use client";
import { navigate } from "@/actions/navigation";
import { addNote } from "@/db/queries";
import { Note, NoteSchema } from "@/domain/Note";
import { zodResolver } from "@hookform/resolvers/zod";

import { useForm, SubmitHandler } from "react-hook-form";

type NoteFormProps = {
  currentUser: string;
};

export default function NoteForm({ currentUser }: NoteFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Note>({
    defaultValues: {},
    resolver: zodResolver(NoteSchema),
  });

  const onSubmit: SubmitHandler<Note> = async (data: FormData) => {
    const submitData = {
      ...data,
      userId: currentUser,
    };
    console.log(submitData);
    try {
      const newNote = await addNote(submitData);
      console.log(newNote);
      navigate("/notes");
    } catch (error) {
      console.error(error);
      setError("root", {
        message: "An error occurred while creating the note.",
      });
    }
  };

  return (
    <div className="font-sans items-center justify-items-center max-h-screen p-8 gap-16 sm:p-20">
      <div className=" rounded-md flex flex-col gap-5">
        <h2 className="text-2xl">New Note</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-5 pt-2 pb-2">
            <label htmlFor="title">Title</label>
            <input
              {...register("title")}
              type="text"
              id="title"
              name="title"
              className="border-2 border-gray-300 rounded-md p-2"
            />
            {errors.title && (
              <p className="text-red-500">{errors.title.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-2 pt-2 pb-2">
            <label htmlFor="content">Content</label>
            <input
              {...register("content")}
              id="content"
              name="content"
              type="text"
              className="border-2 border-gray-300 rounded-md p-2"
            />
            {errors.content && (
              <p className="text-red-500">{errors.content.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-2 pt-2 pb-2">
            <label htmlFor="languageCode">Language</label>

            <select
              {...register("languageCode")}
              id="languageCode"
              name="languageCode"
              className="border-2 border-gray-300 rounded-md p-2"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
            {errors.languageCode && (
              <p className="text-red-500">{errors.languageCode.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-2 pt-2 pb-2">
            <button
              disabled={isSubmitting}
              type="submit"
              className="border-2 border-gray-300 bg-gray-800 rounded-md p-2"
            >
              {isSubmitting ? "Saving Note" : "Save"}
            </button>
            {errors.root && (
              <p className="text-red-500">{errors.root.message}</p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
