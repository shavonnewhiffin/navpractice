import "./App.css";
import React, { useState, useEffect } from "react";
import images from "./assets/images.png";
import { auth } from "./firebase/init";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import Skeleton from "./components/skeleton";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        // Wait 1 second before hiding loading skeleton
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      } else {
        // No user logged in, stop loading immediately
        setLoading(false);
      }
    })
  }, []);

  function register() {
    createUserWithEmailAndPassword(auth, "email@gmail.com", "test123")
      .then((userCredential) => {
        console.log(userCredential.user);
        setUser(userCredential.user);
      })
      .catch((error) => console.log("there was an error registering"));
  }

  function login() {
    signInWithEmailAndPassword(auth, "email@gmail.com", "test123")
      .then((user) => {
        console.log(user);
        setUser(user);
      })
      .catch((error) => {
        alert("Login details are incorrect");
      });
  }

  function logout() {
    signOut(auth);
    setUser(null);
  }

  return (
    <div className="App">
      <nav>
        {loading ? (
        <Skeleton />  
        ) : (
          <>
            <figure className="logo__wrapper">
              <img src={images} className="logo" alt="" />
            </figure>
          </>
        )}
        <div className="nav__buttons">
          {user && (
            <>
              <button className="logout button" onClick={logout}>
                {user.email[0].toUpperCase()}
              </button>
            </>
          )}
          {!user && (
            <>
              <button className="login button" onClick={login}>
                Login
              </button>
              <button className="register button" onClick={register}>
                Register
              </button>
            </>
          )}
        </div>
      </nav>
    </div>
  );
}

export default App;

// loading state grey boxes not appearing, issue with login button 