
import { useRef } from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = nameRef.current?.value || "";
    const email = emailRef.current?.value || "";
    const message = messageRef.current?.value || "";
    const mailto = `mailto:oliulam03@gmail.com?subject=Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')')}`;
    window.location.href = mailto;
  };

  return (
    <motion.section
      className="max-w-4xl mx-auto py-12"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <h2 className="text-2xl font-bold text-purple-700 dark:text-purple-300 mb-4 text-center">{"Contact"}</h2>
      <form className="flex flex-col gap-4 max-w-md mx-auto" onSubmit={handleSubmit}>
        <input ref={nameRef} type="text" placeholder="Your Name" className="border border-purple-300 dark:border-purple-700 rounded px-3 py-2" required />
        <input ref={emailRef} type="email" placeholder="Your Email" className="border border-purple-300 dark:border-purple-700 rounded px-3 py-2" required />
        <textarea ref={messageRef} placeholder="Your Message" className="border border-purple-300 dark:border-purple-700 rounded px-3 py-2" rows={4} required />
        <button type="submit" className="bg-purple-700 text-white rounded px-4 py-2 font-semibold hover:bg-purple-800">{"Send Message"}</button>
      </form>
    </motion.section>
  );
}
