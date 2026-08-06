import axios from "axios";
import type { AxiosRequestConfig } from "axios";
import { SIGNUP_URL, SIGNIN_URL, TODO_URL } from "./constants/apiUrl";

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = token;
  return config;
});

axios.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 403) {
      localStorage.removeItem("token");
      window.location.href = import.meta.env.BASE_URL;
    }
    return Promise.reject(error);
  },
);

type SignUpBody = {
  email: string;
  password: string;
  nickname: string;
};

type SignUpResponse = {
  status: boolean;
  uid: string;
  message: string;
};

export async function signUp(body: SignUpBody): Promise<SignUpResponse> {
  const { data } = await axios.post<SignUpResponse>(SIGNUP_URL, body);
  return data;
}

type SignInBody = {
  email: string;
  password: string;
};

type SignInResponse = {
  status: boolean;
  exp: number;
  token: string;
  nickname: string;
};

export async function signIn(body: SignInBody): Promise<SignInResponse> {
  const { data } = await axios.post<SignInResponse>(SIGNIN_URL, body);
  return data;
}

export type Todo = {
  id: string;
  content: string;
  createTime: number;
  status: boolean;
};

type GetTodoResponse = {
  status: boolean;
  data: Todo[];
};

export async function getTodos(config: AxiosRequestConfig): Promise<Todo[]> {
  const { data } = await axios.get<GetTodoResponse>(TODO_URL, config);
  return data.data;
}

type PostTodoResponse = {
  status: boolean;
  newTodo: Todo;
};

export async function postTodo(content: string): Promise<Todo> {
  const { data } = await axios.post<PostTodoResponse>(TODO_URL, {
    content,
  });
  return data.newTodo;
}

export async function deleteTodo(id: string): Promise<void> {
  await axios.delete(`${TODO_URL}/${id}`);
}

export async function toggleStatus(id: string): Promise<void> {
  await axios.patch(`${TODO_URL}/${id}/toggle`);
}

export async function putTodo(id: string, content: string): Promise<void> {
  await axios.put(`${TODO_URL}/${id}`, { content });
}
