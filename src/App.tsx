import { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechnologyCard from "./components/TechnologyCard";
import StackPanel from "./components/StackPanel";
import Footer from "./components/Footer";
import type { Technology } from "./types";

export default function App() {
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [stack, setStack] = useState<Technology[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: Technology[]) => setTechnologies(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const addToStack = (tech: Technology) => {
    if (stack.some((item) => item.id === tech.id)) {
      toast.warning(`${tech.name} is already in your stack`);
      return;
    }
    setStack([...stack, tech]);
    toast.success(`${tech.name} added to your stack`);
  };

  const removeFromStack = (tech: Technology) => {
    setStack(stack.filter((item) => item.id !== tech.id));
    toast.info(`${tech.name} removed from your stack`);
  };

  const removeAll = () => {
    setStack([]);
    toast.info("All technologies removed");
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar />
      <Hero />
      <section id="technologies" className="mx-auto max-w-7xl px-4 pb-20">
        <h2 className="text-3xl font-extrabold">Explore Technologies</h2>
        <p className="mt-2 text-slate-600">Pick the tools you want to build with.</p>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_18rem]">
          {loading ? (
            <div role="status" className="flex flex-col items-center gap-3 py-16">
              <span className="size-10 animate-spin rounded-full border-4 border-pink-200 border-t-pink-600" />
              Loading technologies…
            </div>
          ) : error ? (
            <p role="alert" className="py-16 text-center">Could not load technologies. Please refresh the page.</p>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {technologies.map((tech) => (
                <TechnologyCard key={tech.id} tech={tech} added={stack.some((s) => s.id === tech.id)} onAdd={addToStack} />
              ))}
            </div>
          )}
          <StackPanel items={stack} onRemove={removeFromStack} onRemoveAll={removeAll} />
        </div>
      </section>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={2000} />
    </div>
  );
}