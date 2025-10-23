import React, { createContext, useEffect, useState } from 'react';
import app from './firebase.config';
import { createUserWithEmailAndPassword, FacebookAuthProvider, getAuth, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';

export const AuthContext = createContext();
const auth = getAuth(app);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    //make new user
    const createUser = (email, password, username) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password, username)
            .catch((error) => {
                setLoading(false); // FIX: Reset loading state on error
                throw error; // Re-throw the error so it can be caught in the component
            });
    };

    //sign in user
    const signInUser = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password)
            .catch((error) => {
                setLoading(false); // FIX: Reset loading state on error
                throw error; // Re-throw the error so it can be caught in the component
            });
    };

    //signin user with google 
    const googleSignIn = () => {
        setLoading(true);
        const provider = new GoogleAuthProvider();
        return signInWithPopup(auth, provider);
    }

    const FacebookSignIn = () => {
        setLoading(true);
        const provider = new FacebookAuthProvider();
        return signInWithPopup(auth, provider);
    }

    //update profile - FIXED: Now accepts object parameter
    const updateUserProfile = (updatedData) => {
        return updateProfile(auth.currentUser, updatedData);
    }

    //reset passowrd
    const resetPassword = (email) => {
        setLoading(true);
        return sendPasswordResetEmail(auth, email)
            .then(() => {
                setLoading(false); // Set loading to false on success
            })
            .catch((error) => {
                setLoading(false); // Set loading to false on error
                throw error;
            });
    }

    //sign out user
    const signOutUser = () => {
        setLoading(true);
        return signOut(auth);
    }

    const authInfo = {
        user,
        setUser,
        createUser,
        signInUser,
        signOutUser,
        googleSignIn,
        FacebookSignIn,
        loading,
        updateUserProfile,
        setLoading,
        resetPassword
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setLoading(false);
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
    );
};

export default AuthProvider;