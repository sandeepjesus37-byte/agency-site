"use client";
import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle, sending, sent, error
  const [problem, setProblem] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || message.trim().length < 10) {
      setProblem("Please add your name, a valid email and a message of at least 10 characters.");
      return;
    }
    setProblem("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return <p className="mt-6 text-lg">Thank you. I will reply within one working day.</p>;
  }

  const box = "w-full mt-1 p-3 rounded-lg border";
  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <label className="block">Your name
        <input className={box} value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="block">Your email
        <input className={box} value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="block">What slows your team down?
        <textarea className={box} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      {problem && <p className="text-red-600">{problem}</p>}
      {status === "error" && <p className="text-red-600">Something went wrong. Please try again.</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="px-5 py-3 rounded-lg bg-black text-white font-semibold"
      >
        {status === "sending" ? "Sending..." : "Send enquiry"}
      </button>
    </form>
  );
}