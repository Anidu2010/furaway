"use client";

import React, { useState, useEffect } from "react";
import { signInWithPopup } from "firebase/auth";
import { useCreateUserWithEmailAndPassword } from "react-firebase-hooks/auth";
import { auth, provider } from "../fireBase/config";
import { useDispatch } from "react-redux";
import { setUser } from "../store/authSlice";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [bubbles, setBubbles] = useState([]);
  const [mounted, setMounted] = useState(false);

  const dispatch = useDispatch();
  const router = useRouter();
  const [createUserWithEmailAndPassword] =
    useCreateUserWithEmailAndPassword(auth);

  useEffect(() => {
    setMounted(true);
    setBubbles(
      [...Array(10)].map(() => ({
        width: `${Math.random() * 200 + 50}px`,
        height: `${Math.random() * 200 + 50}px`,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationDuration: `${Math.random() * 10 + 10}s`,
      }))
    );
  }, []);

  if (!mounted) return null;

  const handleSignUp = async () => {
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      const res = await createUserWithEmailAndPassword(email, password);
      if (res?.user) {
        dispatch(setUser(res.user.email));
        setEmail("");
        setPassword("");
        router.push("/");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to sign up. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    setIsLoading(true);
    setError("");
    try {
      const result = await signInWithPopup(auth, provider);
      dispatch(setUser(result.user.displayName));
      router.push("/");
    } catch (err) {
      console.error(err);
      setError("Google sign-in failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Bubbles */}
      <div className="absolute inset-0 overflow-hidden">
        {bubbles.map((bubble, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-cyan-400 opacity-20 blur-xl"
            style={{
              width: bubble.width,
              height: bubble.height,
              top: bubble.top,
              left: bubble.left,
              animation: `float ${bubble.animationDuration} infinite ease-in-out`,
            }}
          />
        ))}
      </div>

      {/* Illustration */}
      <div className="hidden md:flex w-1/2 items-center justify-center p-12">
        <div className="relative w-full h-full max-w-xl">
          <Image
            src="/signin-image.svg"
            alt="Sign up"
            width={500}
            height={500}
            priority
            className="object-contain animate-float"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-3xl"></div>
        </div>
      </div>

      {/* Sign-Up Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 z-10">
        <div className="bg-gray-800/50 backdrop-blur-lg border border-cyan-400/20 rounded-3xl shadow-2xl shadow-cyan-500/20 p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
            Create Account
          </h1>
          <p className="text-center text-gray-300 mb-8">
            Join us and explore the features!
          </p>

          {error && (
            <div className="mb-4 p-3 bg-red-900/50 text-red-300 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400"
            />

            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400"
            />

            <button
              onClick={handleSignUp}
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-lg font-semibold text-white bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 ${
                isLoading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? "Creating Account..." : "Sign Up"}
            </button>

            <button
              onClick={signInWithGoogle}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-lg font-medium text-white bg-gray-700 hover:bg-gray-600/50 border border-gray-600/50"
            >
              <span>Sign up with Google</span>
            </button>
          </div>

          <div className="mt-6 text-center text-gray-400">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-cyan-400 hover:text-cyan-300">
              Sign in
            </Link>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default SignUp;
