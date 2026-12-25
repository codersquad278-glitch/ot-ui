"use client"
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Test from "@/components/Test";
import Login from "@/components/Login";
import { ctx } from "@/context/appContext";
import { useContext } from "react";

export default function Home() {
  const ctxData = useContext(ctx);
  const { state } = ctxData;
  return <div>
    <Header />
    {state.isLoggedIn ? <Test /> : <Login />}
    <Footer />
  </div>
}
