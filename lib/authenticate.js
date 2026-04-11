import { jwtDecode } from "jwt-decode"; 

export function setToken(token) {
  localStorage.setItem('access_token', token);
}

export function getToken() {
  return localStorage.getItem('access_token');
}

export function removeToken() {
  localStorage.removeItem('access_token');
}

export function readToken() {
  const token = getToken();
  return token ? jwtDecode(token) : null;
}

export function isAuthenticated() {
  const token = readToken();
  return (token) ? true : false;
}

export async function authenticateUser(userName, password) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
    method: 'POST',
    body: JSON.stringify({ userName, password }),
    headers: { 'content-type': 'application/json' },
  });

  const data = await res.json();
  if (res.status === 200) {
    setToken(data?.message?.token);
    return true;
  } else {
    throw new Error(data.message);
  }
}

export async function registerUser(userName, password, password2) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
    method: 'POST',
    body: JSON.stringify({ userName, password, password2 }),
    headers: { 'content-type': 'application/json' },
  });

  const data = await res.json();
  if (res.status === 200) {
    return true; 
  } else {
    throw new Error(data.message);
  }
}