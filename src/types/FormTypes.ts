import type { RegisterOptions, Path, FieldValues } from "react-hook-form";

export type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
  password2: string;
};

export type SignInValues = {
  email: string;
  password: string;
};

export type FieldConfig<T extends FieldValues> = {
  label: string;
  name: Path<T>;
  type: string;
  placeholder: string;
  requiredMessage: string;
  rules?: RegisterOptions<T, Path<T>>;
}[];

export type ApiErrorBody = {
  status: boolean;
  message: string;
};
