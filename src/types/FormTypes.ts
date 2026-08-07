import type { RegisterOptions, Path } from "react-hook-form";

export type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
  password2: string;
};

export type RegisterField = {
  label: string;
  name: Path<RegisterFormValues>;
  type: string;
  placeholder: string;
  requiredMessage: string;
  rules?: RegisterOptions<RegisterFormValues, Path<RegisterFormValues>>;
}[];

export type SignInValues = {
  email: string;
  password: string;
};

export type SignInField = {
  label: string;
  name: Path<SignInValues>;
  type: string;
  placeholder: string;
  requiredMessage: string;
  rules?: RegisterOptions<SignInValues, Path<SignInValues>>;
}[];

export type ApiErrorBody = {
  status: boolean;
  message: string;
};
