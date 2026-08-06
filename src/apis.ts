import axios from "axios";
import type { AxiosRequestConfig } from "axios";

const baseUrl = "https://todolist-api.hexschool.io";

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

export type SignUpResponse = {
  status: boolean;
  uid: string;
  message: string;
};

export type SignInResponse = {
  status: boolean;
  exp: number;
  token: string;
  nickname: string;
};

export type Todo = {
  id: string;
  content: string;
  createTime: number;
  status: boolean;
};

export type GetTodoResponse = {
  status: boolean;
  data: Todo[];
};

export type PostTodoResponse = {
  status: boolean;
  newTodo: Todo;
};

export async function signUp(
  signUpEmail: string,
  signUpPwd: string,
  nickName: string,
): Promise<SignUpResponse> {
  const { data } = await axios.post<SignUpResponse>(
    `${baseUrl}/users/sign_up`,
    {
      email: signUpEmail,
      password: signUpPwd,
      nickname: nickName,
    },
  );
  return data;
}

export async function signIn(
  signInEmail: string,
  signInPwd: string,
): Promise<SignInResponse> {
  const { data } = await axios.post<SignInResponse>(
    `${baseUrl}/users/sign_in`,
    {
      email: signInEmail,
      password: signInPwd,
    },
  );
  return data;
}

export async function getTodos(config: AxiosRequestConfig) {
  const { data } = await axios.get(`${baseUrl}/todos/`, {
    ...config,
  });

  return data.data;
}

export async function postTodo(content: string): Promise<Todo> {
  const { data } = await axios.post<PostTodoResponse>(`${baseUrl}/todos/`, {
    content,
  });
  return data.newTodo;
}

export async function deleteTodo(id: string) {
  await axios.delete(`${baseUrl}/todos/${id}`);
}

export async function toggleStatus(id: string) {
  await axios.patch(`${baseUrl}/todos/${id}/toggle`);
}

export async function putTodo(id: string, content: string) {
  await axios.put(`${baseUrl}/todos/${id}`, { content });
}
