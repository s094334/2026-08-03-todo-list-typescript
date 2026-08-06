import { useForm, type SubmitHandler } from "react-hook-form";

type EditTodoFormProps = {
  content: string;
  onSubmit: (newContent: string) => void;
};

type EditTodoFormValue = {
  newContent: string;
};

function EditTodoForm({ content, onSubmit }: EditTodoFormProps) {
  const { register, handleSubmit } = useForm<EditTodoFormValue>();

  const handleEdit: SubmitHandler<EditTodoFormValue> = (data) => {
    onSubmit(data.newContent);
  };

  return (
    <form onSubmit={handleSubmit(handleEdit)}>
      <label htmlFor="newContent"></label>
      <input
        autoFocus
        className="h-[30px] w-full rounded-card border border-line bg-transparent px-2 text-sm outline-none hover:border-ink/30 focus:border-accent-600 focus:ring-2 focus:ring-accent-600/20"
        defaultValue={content}
        {...register("newContent")}
        onBlur={handleSubmit(handleEdit)}
      />
    </form>
  );
}

export default EditTodoForm;
