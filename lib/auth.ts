"use client"

// Mock authentication functions for demo purposes
// In a real application, these would interact with your backend API

// Store user data in localStorage for demo purposes
const USER_KEY = "smartpos_user"
const TOKEN_KEY = "smartpos_token"

// Demo users
const demoUsers = [
  {
    id: "1",
    username: "admin",
    password: "admin",
    email: "admin@smartpos.com",
    role: "admin",
    createdAt: "2023-01-01T00:00:00.000Z",
  },
  {
    id: "2",
    username: "cashier",
    password: "cashier",
    email: "cashier@smartpos.com",
    role: "cashier",
    createdAt: "2023-01-02T00:00:00.000Z",
  },
]

export async function loginUser(username: string, password: string): Promise<boolean> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  // Find user with matching credentials
  const user = demoUsers.find((u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password)

  if (user) {
    // Store user info in localStorage (except password)
    const { password: _, ...userInfo } = user
    localStorage.setItem(USER_KEY, JSON.stringify(userInfo))

    // Generate a mock token
    const token = `mock-jwt-token-${Date.now()}`
    localStorage.setItem(TOKEN_KEY, token)

    return true
  }

  return false
}

export async function logout(): Promise<void> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  // Clear user data from localStorage
  localStorage.removeItem(USER_KEY)
  localStorage.removeItem(TOKEN_KEY)
}

export async function checkAuth(): Promise<boolean> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  // Check if user is logged in
  const token = localStorage.getItem(TOKEN_KEY)
  const user = localStorage.getItem(USER_KEY)

  return !!token && !!user
}

export async function getUserRole(): Promise<string> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 100))

  // Get user role from localStorage
  const userJson = localStorage.getItem(USER_KEY)
  if (!userJson) return ""

  const user = JSON.parse(userJson)
  return user.role || ""
}

export async function getUserInfo(): Promise<any> {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 100))

  // Get user info from localStorage
  const userJson = localStorage.getItem(USER_KEY)
  if (!userJson) return null

  return JSON.parse(userJson)
}
