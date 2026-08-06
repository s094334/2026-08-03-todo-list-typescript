import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { getTodos, postTodo, deleteTodo, toggleStatus, putTodo } from "../apis";
import { todoKeys } from "../constants/queryKeys";
import axios from "axios";
import type { Todo } from "../apis";
import type { UseMutateFunction } from "@tanstack/react-query";

const errorMessage = "發生錯誤，請稍後再試";

type ApiErrorBody = {
  status: boolean;
  message: string;
};

const getErrorMessage = (error: Error) => {
  if (axios.isAxiosError<ApiErrorBody>(error)) {
    return error.response?.data.message || errorMessage;
  } else {
    return errorMessage;
  }
};

export type EditPayload = {
  id: string;
  content: string;
};

type UseTodosResult = {
  todos: Todo[];
  isAdding: boolean;
  errorLog: string[];
  addTodo: UseMutateFunction<Todo, Error, string>;
  removeTodo: UseMutateFunction<void, Error, string>;
  toggleTodo: UseMutateFunction<void, Error, string>;
  editTodo: UseMutateFunction<void, Error, EditPayload>;
  clearCompleted: UseMutateFunction<void[], Error, void>;
};

export function useTodos(): UseTodosResult {
  const queryClient = useQueryClient();
  const invalidateTodos = () =>
    queryClient.invalidateQueries({ queryKey: todoKeys.all });

  const todos = useQuery<Todo[]>({
    queryKey: todoKeys.all,
    queryFn: async ({ signal }) => getTodos({ signal }),
  });

  const addTodoMutation = useMutation<Todo, Error, string>({
    mutationFn: postTodo,
    onSettled: invalidateTodos,
  });

  const removeTodoMutation = useMutation<void, Error, string>({
    mutationFn: deleteTodo,
    onSettled: invalidateTodos,
  });

  const toggleTodoMutation = useMutation<void, Error, string>({
    mutationFn: toggleStatus,
    onSettled: invalidateTodos,
  });

  const editTodoMutation = useMutation<void, Error, EditPayload>({
    mutationFn: ({ id, content }: EditPayload) => putTodo(id, content),
    onSettled: invalidateTodos,
  });

  const clearCompletedMutation = useMutation<void[], Error, void>({
    mutationFn: () =>
      Promise.all(
        (todos.data ?? [])
          .filter((todo) => todo.status)
          .map((todo) => deleteTodo(todo.id)),
      ),
    onSettled: invalidateTodos,
  });

  const errorLog = [
    todos.error,
    addTodoMutation.error,
    removeTodoMutation.error,
    toggleTodoMutation.error,
    editTodoMutation.error,
    clearCompletedMutation.error,
  ]
    .filter((error) => error !== null)
    .map(getErrorMessage);

  return {
    todos: todos.data ?? [],
    isAdding: addTodoMutation.isPending,
    errorLog: errorLog,
    addTodo: addTodoMutation.mutate,
    removeTodo: removeTodoMutation.mutate,
    toggleTodo: toggleTodoMutation.mutate,
    editTodo: editTodoMutation.mutate,
    clearCompleted: clearCompletedMutation.mutate,
  };
}
