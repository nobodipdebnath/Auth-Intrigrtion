import React, { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import {auth} from '../firebase.init'
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth'

const googleProvider = new GoogleAuthProvider();

export const AuthProvider = ({children}) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);  

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
    
  }

  const signInUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  }

  const googleSignIn = ( ) => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);

  }

  const signOutUser = () => {
    setLoading(true);
    return signOut(auth);
  }

  // onAuthStateChanged(auth, (currentUser) => {
  //   if(currentUser){
  //     console.log('has Current user ', currentUser);
  //   }
  //   else {
  //     console.log('Current user', currentUser)
  //   }
  // })

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, currentUser => {
      // console.log('Current user inside useEffect on auth state change', currentUser);
      setUser(currentUser);
      setLoading(false);
    })
    return () => {
      unSubscribe();
    }
  }, [])

  const userInfo = {
    createUser,
    signInUser,
    user,
    loading,
    signOutUser,
    googleSignIn
  }

  return (
    <AuthContext value={userInfo}>
        {children}
    </AuthContext>
  )
}
