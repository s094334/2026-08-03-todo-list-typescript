import type { RegisterOptions, Path } from "react-hook-form";

export type FormValues = {
  name: string;
  email: string;
  password: string;
  password2: string;
};

export type Field = {
  label: string;
  name: Path<FormValues>;
  type: string;
  placeholder: string;
  requiredMessage: string;
  rules?: RegisterOptions<FormValues, Path<FormValues>>;
}[];
