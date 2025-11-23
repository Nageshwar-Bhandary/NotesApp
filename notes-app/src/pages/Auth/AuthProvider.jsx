import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { Navigate } from 'react-router-dom'

import { auth, db, googleProvider } from '../../firebase'

const AuthContext = createContext({
  user: null,
  loading: true,
  login: async () => {},
  register: async () => {},
  loginWithGoogle: async () => {},
  logout: async () => {},
  deleteAccount: async () => {},
})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })

    return () => unsub()
  }, [])

  const login = useCallback(
    (email, password) => signInWithEmailAndPassword(auth, email, password),
    []
  )

  const register = useCallback(async (email, password, profile = {}) => {
    const credentials = await createUserWithEmailAndPassword(auth, email, password)
    await setDoc(doc(db, 'users', credentials.user.uid), {
      email,
      createdAt: serverTimestamp(),
      ...profile,
    })
    return credentials.user
  }, [])

  const loginWithGoogle = useCallback(() => {
    const provider = googleProvider || new GoogleAuthProvider()
    return signInWithPopup(auth, provider)
  }, [])

  const logout = useCallback(() => signOut(auth), [])

  const deleteAccount = useCallback(async () => {
    if (!auth.currentUser) return
    await deleteUser(auth.currentUser)
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      register,
      loginWithGoogle,
      logout,
      deleteAccount,
    }),
    [deleteAccount, loading, login, loginWithGoogle, logout, register, user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const RequireAuth = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface dark:bg-slate-950">
        <p className="text-sm text-slate-500">Loading...</p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

