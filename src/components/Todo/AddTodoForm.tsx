import { useForm, useWatch, type SubmitHandler } from "react-hook-form";
import PrimaryButton from "../../common/PrimaryButton";
import { PlusIcon } from "../../common/icons";

type AddTodoFormProps = {
  onAdd: (content: string, options?: { onSuccess?: () => void }) => void;
  isAdding: boolean;
};

type AddTodoFormValue = {
  content: string;
};

function AddTodoForm({ onAdd, isAdding }: AddTodoFormProps) {
  const { register, handleSubmit, reset, control } =
    useForm<AddTodoFormValue>();

  const content = useWatch({ control, name: "content" });

  const onSubmit: SubmitHandler<AddTodoFormValue> = (data) => {
    onAdd(data.content, { onSuccess: () => reset() });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
      <input
        type="text"
        placeholder="新增任務，按 Enter 送出"
        className="h-10 flex-1 rounded-card border border-line bg-transparent px-3 text-lg outline-none placeholder:text-ink/40 hover:border-ink/30 focus:border-accent-600 focus:ring-2 focus:ring-accent-600/20"
        {...register("content")}
      />
      <PrimaryButton type="submit" disabled={isAdding || !content?.trim()}>
        <PlusIcon />
        新增
      </PrimaryButton>
    </form>
  );
}

export default AddTodoForm;
