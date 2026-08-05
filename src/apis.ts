import axios from "axios";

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

export async function signUp(signUpEmail, signUpPwd, nickName) {
  const { data } = await axios.post(`${baseUrl}/users/sign_up`, {
    email: signUpEmail,
    password: signUpPwd,
    nickname: nickName,
  });
  return data;
}

export async function signIn(signInEmail, signInPwd) {
  const { data } = await axios.post(`${baseUrl}/users/sign_in`, {
    email: signInEmail,
    password: signInPwd,
  });
  return data;
}

export async function getTodos(config) {
  const { data } = await axios.get(`${baseUrl}/todos/`, {
    ...config,
  });

  return data.data;
}

export async function postTodo(content) {
  const { data } = await axios.post(`${baseUrl}/todos/`, { content });
  return data.newTodo;
}

export async function deleteTodo(id) {
  await axios.delete(`${baseUrl}/todos/${id}`);
}

export async function toggleStatus(id) {
  await axios.patch(`${baseUrl}/todos/${id}/toggle`);
}

export async function putTodo(id, content) {
  await axios.put(`${baseUrl}/todos/${id}`, { content });
}
