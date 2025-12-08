"use client";

import { motion, AnimatePresence } from "framer-motion";
import { User, Send, Paperclip, Layout, Type, Image as ImageIcon, CheckCircle2, Copy, MousePointer2 } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

/**
 * Phases of the "Clone -> Edit" Story:
 * 1. BROWSE: User is looking at a "Live Website" (Full width).
 * 2. HOVER: Cursor moves to the Chrome Extension.
 * 3. SCAN: Extension clicked, site gets "Scanned".
 * 4. EDITOR: Interface splits, Chat appears, Content gets edited.
 */
type Phase = "browse" | "hover" | "scan" | "editor";

export function EditorMockup() {
   const [phase, setPhase] = useState<Phase>("browse");
   const [editorStep, setEditorStep] = useState(0); // 0: Init, 1: Typing, 2: Thinking, 3: Done

   // Main Sequence Loop
   useEffect(() => {
      let timeout: NodeJS.Timeout;

      const runSequence = async () => {
         // 1. Start at BROWSE (0s) - Duration 4.5s for Scroll Effect
         setPhase("browse");
         setEditorStep(0);

         // 2. Move to HOVER (after 4.5s)
         timeout = setTimeout(() => setPhase("hover"), 4500);

         // 3. Click & SCAN (after 2s hover = 6.5s)
         timeout = setTimeout(() => setPhase("scan"), 6500);

         // 4. Open EDITOR (after 1.5s scan = 8s)
         timeout = setTimeout(() => setPhase("editor"), 8000);

         // 5. Editor Activity: User Types (after 1s in editor = 9s)
         timeout = setTimeout(() => setEditorStep(1), 9000);

         // 6. Editor Activity: AI Thinks (after 1.5s typing = 10.5s)
         timeout = setTimeout(() => setEditorStep(2), 10500);

         // 7. Editor Activity: Update (after 1.5s thinking = 12s)
         timeout = setTimeout(() => setEditorStep(3), 12000);

         // 8. Reset (after 5s holding final state = 17s)
         timeout = setTimeout(runSequence, 17000);
      };

      runSequence();

      return () => clearTimeout(timeout);
   }, []);

   return (
      <div className="relative w-full aspect-[16/10] md:aspect-[2/1.1] bg-white rounded-xl shadow-2xl border border-border/40 overflow-hidden flex flex-col font-sans select-none group">

         {/* 
        BROWSER CHROME
        Consistent top bar across all phases.
      */}
         <div className="h-12 bg-slate-50/80 border-b border-slate-200/60 backdrop-blur-md flex items-center px-4 justify-between shrink-0 relative z-20">
            <div className="flex gap-2">
               <div className="w-3 h-3 rounded-full bg-slate-200 border border-slate-300" />
               <div className="w-3 h-3 rounded-full bg-slate-200 border border-slate-300" />
               <div className="w-3 h-3 rounded-full bg-slate-200 border border-slate-300" />
            </div>

            {/* Address Bar */}
            <div className="flex-1 max-w-xl mx-4 group/address">
               <div className="h-8 bg-white border border-slate-200 rounded-lg flex items-center px-3 gap-2 overflow-hidden shadow-sm transition-all duration-300 group-hover/address:border-blue-200 group-hover/address:shadow-md">
                  <div className="flex items-center justify-center text-slate-400">
                     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                  </div>
                  <span className="text-xs text-slate-500 font-medium truncate flex-1">
                     {phase === "editor" ? (
                        <span className="text-green-600">step1.design<span className="text-slate-400">/project/new</span></span>
                     ) : (
                        <span>awwwards.com<span className="text-slate-400">/sites/minimal-portfolio</span></span>
                     )}
                  </span>
               </div>
            </div>

            {/* Browser Actions */}
            <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
               {/* Extension Icon Target */}
               <div className="relative">
                  <motion.div
                     animate={{
                        backgroundColor: phase === "scan" || phase === "editor" ? "#EBF5FF" : "transparent"
                     }}
                     className="w-8 h-8 rounded-md flex items-center justify-center cursor-pointer hover:bg-slate-200/50 transition-colors"
                  >
                     {/* The "Puzzle Piece" or Step 1 Icon */}
                     <div className={cn(
                        "w-5 h-5 rounded flex items-center justify-center transition-all duration-300",
                        phase === "scan" || phase === "editor" ? "bg-blue-600 text-white shadow-sm" : "bg-slate-100 text-slate-400 border border-slate-200"
                     )}>
                        <span className="font-bold text-[10px]">S1</span>
                     </div>
                  </motion.div>

                  {/* Tooltip during Hover */}
                  <AnimatePresence>
                     {phase === "hover" && (
                        <motion.div
                           initial={{ opacity: 0, y: 10, scale: 0.9 }}
                           animate={{ opacity: 1, y: 0, scale: 1 }}
                           exit={{ opacity: 0, y: 5 }}
                           className="absolute top-full right-0 mt-3 z-50 origin-top-right"
                        >
                           <div className="bg-slate-900 text-white text-xs py-1.5 px-3 rounded-lg shadow-xl flex items-center gap-2 whitespace-nowrap relative">
                              {/* Triangle Pointer */}
                              <div className="absolute -top-1 right-3 w-2 h-2 bg-slate-900 rotate-45" />
                              <span className="font-medium">Clone with Step 1</span>
                              <div className="w-4 h-4 rounded bg-white/20 flex items-center justify-center text-[9px] font-mono">⌘C</div>
                           </div>
                        </motion.div>
                     )}
                  </AnimatePresence>
               </div>

               <div className="w-8 h-8 rounded-full bg-slate-200/50 border border-slate-200 flex items-center justify-center">
                  <User className="w-4 h-4 text-slate-400" />
               </div>
            </div>
         </div>

         <div className="flex-1 flex overflow-hidden relative bg-slate-100">

            {/* 
          LAYOUT LAYERS 
          We define two states: "Full Page" (Browse) and "Split Page" (Editor)
        */}

            {/* LEFT SIDEBAR (CHAT) - Only visible in Editor Phase */}
            <motion.div
               initial={{ width: 0, opacity: 0 }}
               animate={{
                  width: phase === "editor" ? 300 : 0,
                  opacity: phase === "editor" ? 1 : 0
               }}
               transition={{ duration: 0.8, ease: "anticipate" }}
               className="bg-white border-r border-slate-200/60 flex flex-col overflow-hidden shrink-0 z-10"
            >
               {/* Chat UI (Same as before) */}
               <div className="h-12 border-b border-slate-200/60 flex items-center px-4 gap-2 bg-slate-50/50 min-w-[300px]">
                  <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                     <Layout className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">Step 1 Assistant</span>
               </div>

               <div className="flex-1 p-4 space-y-4 overflow-hidden relative min-w-[300px]">
                  {/* System Msg */}
                  <motion.div
                     initial={{ opacity: 0, x: -10 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ delay: 0.8 }}
                     className="flex gap-3"
                  >
                     <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                        <Layout className="w-4 h-4 text-blue-600" />
                     </div>
                     <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none text-xs text-slate-600 shadow-sm max-w-[85%]">
                        Imported "Minimal Portfolio". Usage rights cleared. What's next?
                     </div>
                  </motion.div>

                  {/* User Msg */}
                  <motion.div
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: editorStep >= 1 ? 1 : 0 }}
                     className="flex gap-3 flex-row-reverse"
                  >
                     <div className="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none text-xs shadow-md shadow-blue-500/20 max-w-[85%]">
                        Change name to "Sarah Chen" and swap the photo.
                     </div>
                  </motion.div>

                  {/* AI Processing */}
                  <motion.div
                     initial={{ opacity: 0 }}
                     animate={{ opacity: editorStep >= 2 ? 1 : 0 }}
                     className="flex gap-3"
                  >
                     <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                        <Layout className="w-4 h-4 text-blue-600" />
                     </div>
                     <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none text-xs text-slate-600 shadow-sm flex items-center gap-2">
                        {editorStep === 2 && (
                           <span className="flex gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" />
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-75" />
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce delay-150" />
                           </span>
                        )}
                        {editorStep >= 3 && (
                           <span className="flex items-center gap-2 text-green-600 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Changes applied
                           </span>
                        )}
                     </div>
                  </motion.div>
               </div>
            </motion.div>

            {/* RIGHT CANVAS (THE SITE) */}
            <div className="flex-1 relative flex flex-col bg-slate-200/50 overflow-hidden">
               {/* 
             Scanning Overlay (Visible during SCAN phase)
           */}
               <AnimatePresence>
                  {phase === "scan" && (
                     <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-30 bg-blue-600/10 backdrop-blur-[1px] flex items-center justify-center"
                     >
                        <motion.div
                           initial={{ scaleX: 0 }}
                           animate={{ scaleX: 1 }}
                           transition={{ duration: 0.8 }}
                           className="w-full h-1 bg-blue-600 shadow-[0_0_20px_rgb(37,99,235)]"
                        />
                        <div className="absolute font-mono text-xs text-blue-600 bg-white/90 px-2 py-1 rounded">
                           Capturing DOM Structure...
                        </div>
                     </motion.div>
                  )}
               </AnimatePresence>

               {/* The Website Content - Animates Scroll during BROWSE */}
               <motion.div
                  className={cn(
                     "w-full h-full bg-white relative overflow-hidden transition-all duration-700 ease-in-out flex flex-col origin-top",
                     phase === "editor" ? "scale-[0.95] rounded-xl border border-slate-200 shadow-sm m-4" : ""
                  )}
               >
                  {/* Scrollable Container */}
                  <motion.div
                     className="flex-1 flex flex-col"
                     animate={{
                        y: phase === "browse" ? [0, -120, -120, 0] : 0
                     }}
                     transition={{
                        duration: 4,
                        times: [0, 0.3, 0.7, 1], // Scroll down (30%), hold (40%), scroll up (30%)
                        ease: "easeInOut"
                     }}
                  >
                     {/* Fake Nav */}
                     <div className="h-16 border-b border-slate-100 flex items-center px-8 justify-between shrink-0 bg-white z-10">
                        <div className="font-bold text-xl tracking-tighter">Portfolio.</div>
                        <div className="flex gap-6 text-sm font-medium text-slate-400">
                           <span className="text-slate-900">Work</span>
                           <span>About</span>
                           <span>Contact</span>
                        </div>
                     </div>

                     {/* Fake Hero */}
                     <div className="shrink-0 flex items-center justify-center py-16 bg-white min-h-[400px]">
                        <div className="text-center max-w-2xl space-y-8">
                           {/* Avatar */}
                           <motion.div className="w-32 h-32 rounded-full mx-auto overflow-hidden bg-slate-100 border-4 border-white shadow-xl">
                              <motion.img
                                 key={editorStep >= 3 ? "B" : "A"}
                                 initial={{ opacity: 0 }}
                                 animate={{ opacity: 1 }}
                                 src={editorStep >= 3 ? "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" : "https://api.dicebear.com/7.x/avataaars/svg?seed=Template"}
                                 className="w-full h-full object-cover"
                              />
                           </motion.div>

                           {/* Text */}
                           <div className="space-y-4">
                              <h1 className="text-5xl font-bold text-slate-900 tracking-tight">
                                 <span className="block text-slate-400 text-lg font-medium mb-3 uppercase tracking-wider">Hello, I'm</span>
                                 <motion.span
                                    key={editorStep >= 3 ? "name-B" : "name-A"}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                 >
                                    {editorStep >= 3 ? "Sarah Chen" : "Alex Morgan"}
                                 </motion.span>
                              </h1>
                              <motion.p
                                 key={editorStep >= 3 ? "role-B" : "role-A"}
                                 initial={{ opacity: 0 }}
                                 animate={{ opacity: 1 }}
                                 className="text-xl text-slate-500 font-light"
                              >
                                 {editorStep >= 3 ? "Product Designer based in San Francisco." : "Creative Director based in New York."}
                              </motion.p>
                           </div>

                           <div className="pt-8 flex justify-center gap-4">
                              <div className="h-12 px-8 bg-slate-900 text-white rounded-full flex items-center font-medium shadow-lg shadow-slate-200">View Work</div>
                           </div>
                        </div>
                     </div>

                     {/* Fake Content Below (For Scroll Effect) */}
                     <div className="border-t border-slate-100 bg-slate-50/50 p-8 grid grid-cols-2 gap-4 opacity-50">
                        <div className="aspect-[4/3] bg-white rounded-lg border border-slate-200" />
                        <div className="aspect-[4/3] bg-white rounded-lg border border-slate-200" />
                        <div className="aspect-[4/3] bg-white rounded-lg border border-slate-200" />
                        <div className="aspect-[4/3] bg-white rounded-lg border border-slate-200" />
                     </div>
                  </motion.div>
               </motion.div>
            </div>

            {/* 
          VIRTUAL MOUSE POINTER 
          Simulation of the user action.
        */}
            <motion.div
               className="absolute z-50 pointer-events-none drop-shadow-xl"
               initial={{ x: "50%", y: "120%" }}
               animate={{
                  x: phase === "browse" ? "20%" : phase === "hover" || phase === "scan" ? "calc(100% - 60px)" : "20%",
                  y: phase === "browse" ? "60%" : phase === "hover" || phase === "scan" ? "20px" : "120%",
                  opacity: phase === "editor" ? 0 : 1
               }}
               transition={{ duration: 1.5, ease: "anticipate" }}
            >
               <MousePointer2 className="w-6 h-6 fill-black text-white stroke-[1.5]" />
            </motion.div>
         </div>
      </div>
   );
}
