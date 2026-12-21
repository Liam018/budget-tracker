
/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../lib/supabase"

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  async function fetchProfile(userId) {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single()
    if (!error) setProfile(data)
  }

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        const currentUser = session?.user ?? null
        setUser(currentUser)
        if (currentUser) {
          // Mark that this browser has had an active session
          localStorage.setItem("bgt-was-authenticated", "1")
          await fetchProfile(currentUser.id)
        } else {
          setProfile(null)
        }
        setLoading(false)

        // If Supabase redirected to Site URL (e.g. "/") with a recovery token instead of /reset-password,
        // route the user to /reset-password so they can complete their password change.
        if (event === "PASSWORD_RECOVERY" && window.location.pathname !== "/reset-password") {
          navigate("/reset-password", { replace: true })
        }
      }
    )
    return () => subscription.unsubscribe()
  }, [navigate])

  async function signUp(email, password, fullName) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo: window.location.origin + "/login",
      },
    })
    if (error) throw error
    return data
  }

  async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return data
  }

  async function signOut() {
    // Clear the flag so manual sign-out won't show a "session expired" toast
    localStorage.removeItem("bgt-was-authenticated")
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }

  async function resetPassword(email) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + "/reset-password",
    })
    if (error) throw error
  }

  async function updatePassword(newPassword, currentPassword) {
    // If currentPassword is provided, verify it first by signing in
    if (currentPassword && user?.email) {
      const { error: verifyError } = await supabase.auth.signInWithPassword({
        email: user.email,
        password: currentPassword,
      })
      if (verifyError) {
        throw new Error("Current password is incorrect. Please check and try again.")
      }
    }

    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    })
    if (error) throw error
    return data
  }

  async function updateProfile(updates) {
    const { data, error } = await supabase
      .from("profiles")
      .update(updates)
      .eq("id", user.id)
      .select()
      .single()
    if (error) throw error
    setProfile(data)
    return data
  }

  return (
    <AuthContext.Provider value={{ user, profile, loading, signUp, signIn, signOut, resetPassword, updatePassword, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}
