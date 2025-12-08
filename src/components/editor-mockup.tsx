"use client";

import { motion, AnimatePresence } from "framer-motion";
import { User, Layout, CheckCircle2, MousePointer2, Heart, Sparkles, Globe, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

/**
 * Enhanced EditorMockup - 5-Phase Storytelling
 *
 * Phase 1: DISCOVER (3s) - Browsing, find a design you love
 * Phase 2: TRIGGER (2s) - Hover on extension, see tooltip
 * Phase 3: SCAN (2s) - Click to clone, elements get highlighted
 * Phase 4: EDIT (8s) - Split screen, AI chat, make changes
 * Phase 5: DONE (2s) - Ready to publish
 */
type Phase = "discover" | "trigger" | "scan" | "edit" | "done";

export function EditorMockup() {
   const [phase, setPhase] = useState<Phase>("discover");
   const [editStep, setEditStep] = useState(0);
   // editStep: 0=init, 1=ai-welcome, 2=user-msg, 3=ai-thinking, 4=ai-done, 5=publish-ready

   // Main Sequence Loop
   useEffect(() => {
      const timeouts: NodeJS.Timeout[] = [];

      const runSequence = () => {
         // Reset
         setPhase("discover");
         setEditStep(0);

         // Phase 1: DISCOVER (0s - 3s)
         // Already set above

         // Phase 2: TRIGGER (3s - 5s)
         timeouts.push(setTimeout(() => setPhase("trigger"), 3000));

         // Phase 3: SCAN (5s - 7s)
         timeouts.push(setTimeout(() => setPhase("scan"), 5000));

         // Phase 4: EDIT (7s - 15s)
         timeouts.push(setTimeout(() => {
            setPhase("edit");
            setEditStep(1); // AI welcome
         }, 7000));

         // Edit sequence
         timeouts.push(setTimeout(() => setEditStep(2), 8500));  // User message
         timeouts.push(setTimeout(() => setEditStep(3), 10000)); // AI thinking
         timeouts.push(setTimeout(() => setEditStep(4), 11500)); // AI done

         // Phase 5: DONE (15s - 17s)
         timeouts.push(setTimeout(() => {
            setPhase("done");
            setEditStep(5);
         }, 14000));

         // Loop (17s)
         timeouts.push(setTimeout(runSequence, 17000));
      };

      runSequence();

      return () => timeouts.forEach(t => clearTimeout(t));
   }, []);

   const isEditorVisible = phase === "edit" || phase === "done";

   return (
      <div className="relative w-full aspect-[16/10] md:aspect-[2/1.1] bg-white rounded-xl shadow-2xl border border-border/40 overflow-hidden flex flex-col font-sans select-none">

         {/* ========== BROWSER CHROME ========== */}
         <div className="h-12 bg-slate-50/80 border-b border-slate-200/60 backdrop-blur-md flex items-center px-4 justify-between shrink-0 relative z-20">
            {/* Window Controls */}
            <div className="flex gap-2">
               <div className="w-3 h-3 rounded-full bg-rose-400/80" />
               <div className="w-3 h-3 rounded-full bg-amber-400/80" />
               <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
            </div>

            {/* Address Bar */}
            <div className="flex-1 max-w-xl mx-4">
               <motion.div
                  className="h-8 bg-white border border-slate-200 rounded-lg flex items-center px-3 gap-2 overflow-hidden shadow-sm"
                  animate={{
                     borderColor: isEditorVisible ? "#22c55e" : "#e2e8f0"
                  }}
               >
                  <div className="flex items-center justify-center text-slate-400">
                     {isEditorVisible ? (
                        <div className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
                     ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                           <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                           <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                     )}
                  </div>
                  <span className="text-xs text-slate-500 font-medium truncate flex-1">
                     <AnimatePresence mode="wait">
                        {isEditorVisible ? (
                           <motion.span
                              key="editor-url"
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              className="text-emerald-600"
                           >
                              step1.app<span className="text-slate-400">/edit/my-portfolio</span>
                           </motion.span>
                        ) : (
                           <motion.span
                              key="browse-url"
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                           >
                              awwwards.com<span className="text-slate-400">/sites/minimal-portfolio</span>
                           </motion.span>
                        )}
                     </AnimatePresence>
                  </span>
               </motion.div>
            </div>

            {/* Browser Actions + Extension */}
            <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
               {/* Step1 Extension Icon */}
               <div className="relative">
                  <motion.div
                     animate={{
                        backgroundColor: phase === "scan" || isEditorVisible ? "#EFF6FF" : "transparent",
                        scale: phase === "trigger" ? [1, 1.1, 1] : 1
                     }}
                     transition={{
                        scale: { duration: 0.8, repeat: phase === "trigger" ? Infinity : 0 }
                     }}
                     className="w-8 h-8 rounded-md flex items-center justify-center cursor-pointer transition-colors"
                  >
                     <motion.div
                        className={cn(
                           "w-5 h-5 rounded flex items-center justify-center transition-all duration-300 p-0.5",
                           phase === "scan" || isEditorVisible
                              ? "bg-white shadow-md shadow-blue-500/30 ring-2 ring-blue-600"
                              : "bg-white border border-slate-200"
                        )}
                        animate={{
                           boxShadow: phase === "trigger"
                              ? ["0 0 0 0 rgba(59,130,246,0)", "0 0 0 8px rgba(59,130,246,0.3)", "0 0 0 0 rgba(59,130,246,0)"]
                              : "none"
                        }}
                        transition={{ duration: 1.5, repeat: phase === "trigger" ? Infinity : 0 }}
                     >
                        <img
                           src="/step1-logo.png"
                           alt="Step1"
                           className="w-full h-full object-contain"
                        />
                     </motion.div>
                  </motion.div>

                  {/* Enhanced Tooltip */}
                  <AnimatePresence>
                     {phase === "trigger" && (
                        <motion.div
                           initial={{ opacity: 0, y: 10, scale: 0.9 }}
                           animate={{ opacity: 1, y: 0, scale: 1 }}
                           exit={{ opacity: 0, y: 5, scale: 0.95 }}
                           className="absolute top-full right-0 mt-3 z-50 origin-top-right"
                        >
                           <div className="bg-slate-900 text-white py-4 px-5 rounded-2xl shadow-2xl relative min-w-[220px]">
                              <div className="absolute -top-1.5 right-5 w-3 h-3 bg-slate-900 rotate-45" />
                              <div className="flex items-center gap-4">
                                 <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
                                    <Zap className="w-5 h-5" />
                                 </div>
                                 <div className="space-y-0.5">
                                    <div className="font-semibold text-base whitespace-nowrap">Clone this page</div>
                                    <div className="text-sm text-slate-400 whitespace-nowrap">Make it yours in seconds</div>
                                 </div>
                              </div>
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

         {/* ========== MAIN CONTENT AREA ========== */}
         <div className="flex-1 flex overflow-hidden relative bg-slate-100">

            {/* ========== LEFT SIDEBAR (CHAT) ========== */}
            <motion.div
               initial={{ width: 0, opacity: 0 }}
               animate={{
                  width: isEditorVisible ? 320 : 0,
                  opacity: isEditorVisible ? 1 : 0
               }}
               transition={{ duration: 0.6, ease: "easeOut" }}
               className="bg-white border-r border-slate-200/60 flex flex-col overflow-hidden shrink-0 z-10"
            >
               {/* Chat Header */}
               <div className="h-12 border-b border-slate-200/60 flex items-center px-4 gap-2 bg-slate-50/50 min-w-[320px]">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
                     <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">Step1 AI</span>
                  <div className="ml-auto flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                     <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                     Online
                  </div>
               </div>

               {/* Chat Messages */}
               <div className="flex-1 p-4 space-y-4 overflow-hidden min-w-[320px]">
                  {/* AI Welcome */}
                  <AnimatePresence>
                     {editStep >= 1 && (
                        <motion.div
                           initial={{ opacity: 0, y: 10 }}
                           animate={{ opacity: 1, y: 0 }}
                           className="flex gap-3"
                        >
                           <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center shrink-0">
                              <Sparkles className="w-4 h-4 text-blue-600" />
                           </div>
                           <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl rounded-tl-none text-xs text-slate-600 shadow-sm max-w-[85%]">
                              <div className="font-medium text-slate-800 mb-1">Page imported!</div>
                              <div className="text-slate-500">Found <span className="text-blue-600 font-medium">12 elements</span> you can edit. What would you like to change?</div>
                           </div>
                        </motion.div>
                     )}
                  </AnimatePresence>

                  {/* User Message */}
                  <AnimatePresence>
                     {editStep >= 2 && (
                        <motion.div
                           initial={{ opacity: 0, y: 10 }}
                           animate={{ opacity: 1, y: 0 }}
                           className="flex gap-3 flex-row-reverse"
                        >
                           <div className="bg-blue-600 text-white p-3 rounded-2xl rounded-tr-none text-xs shadow-lg shadow-blue-500/20 max-w-[85%]">
                              Change name to "Sarah Chen" and swap the photo
                           </div>
                        </motion.div>
                     )}
                  </AnimatePresence>

                  {/* AI Processing/Response */}
                  <AnimatePresence>
                     {editStep >= 3 && (
                        <motion.div
                           initial={{ opacity: 0, y: 10 }}
                           animate={{ opacity: 1, y: 0 }}
                           className="flex gap-3"
                        >
                           <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center shrink-0">
                              <Sparkles className="w-4 h-4 text-blue-600" />
                           </div>
                           <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl rounded-tl-none text-xs shadow-sm max-w-[85%]">
                              {editStep === 3 && (
                                 <span className="flex gap-1 items-center text-slate-400">
                                    <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.6, repeat: Infinity }}>Updating</motion.span>
                                    <span className="flex gap-0.5">
                                       <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 0.4, repeat: Infinity, delay: 0 }} className="w-1 h-1 rounded-full bg-slate-400" />
                                       <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 0.4, repeat: Infinity, delay: 0.1 }} className="w-1 h-1 rounded-full bg-slate-400" />
                                       <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 0.4, repeat: Infinity, delay: 0.2 }} className="w-1 h-1 rounded-full bg-slate-400" />
                                    </span>
                                 </span>
                              )}
                              {editStep >= 4 && (
                                 <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-emerald-600">
                                       <CheckCircle2 className="w-3.5 h-3.5" />
                                       <span className="font-medium">2 changes applied</span>
                                    </div>
                                    <div className="text-slate-500 space-y-1">
                                       <div>• Name updated to "Sarah Chen"</div>
                                       <div>• Photo replaced</div>
                                    </div>
                                 </div>
                              )}
                           </div>
                        </motion.div>
                     )}
                  </AnimatePresence>

                  {/* Ready to Publish */}
                  <AnimatePresence>
                     {editStep >= 5 && (
                        <motion.div
                           initial={{ opacity: 0, y: 10, scale: 0.95 }}
                           animate={{ opacity: 1, y: 0, scale: 1 }}
                           className="mt-4 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-3"
                        >
                           <div className="flex items-center gap-2 text-emerald-700 text-xs font-medium mb-2">
                              <Globe className="w-4 h-4" />
                              Ready to publish!
                           </div>
                           <div className="bg-white rounded-lg px-3 py-2 flex items-center gap-2 border border-emerald-200/50">
                              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                              <code className="text-[11px] text-slate-700 font-mono flex-1">sarah-chen.step1.app</code>
                           </div>
                        </motion.div>
                     )}
                  </AnimatePresence>
               </div>

               {/* Chat Input */}
               <div className="p-3 border-t border-slate-200/60 min-w-[320px]">
                  <div className="h-10 bg-slate-100 rounded-full flex items-center px-4 text-xs text-slate-400">
                     Type a message...
                  </div>
               </div>
            </motion.div>

            {/* ========== RIGHT CANVAS (WEBSITE) ========== */}
            <div className="flex-1 relative flex flex-col bg-slate-200/50 overflow-hidden">

               {/* Scanning Overlay */}
               <AnimatePresence>
                  {phase === "scan" && (
                     <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-30 bg-blue-600/5 backdrop-blur-[2px] flex flex-col items-center justify-center"
                     >
                        {/* Scanning Line */}
                        <motion.div
                           initial={{ top: "0%" }}
                           animate={{ top: "100%" }}
                           transition={{ duration: 1.5, ease: "easeInOut" }}
                           className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_30px_rgba(59,130,246,0.8)]"
                        />

                        {/* Status Badge */}
                        <motion.div
                           initial={{ opacity: 0, scale: 0.8 }}
                           animate={{ opacity: 1, scale: 1 }}
                           transition={{ delay: 0.3 }}
                           className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-xl border border-blue-100 flex items-center gap-2"
                        >
                           <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-4 h-4 border-2 border-blue-200 border-t-blue-600 rounded-full"
                           />
                           <span className="text-sm font-medium text-slate-700">Cloning design...</span>
                        </motion.div>

                        {/* Element Highlights */}
                        <motion.div
                           initial={{ opacity: 0 }}
                           animate={{ opacity: 1 }}
                           transition={{ delay: 0.5 }}
                           className="absolute top-[35%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                        >
                           {["Avatar", "Title", "Description", "Button"].map((el, i) => (
                              <motion.div
                                 key={el}
                                 initial={{ opacity: 0, x: -10 }}
                                 animate={{ opacity: 1, x: 0 }}
                                 transition={{ delay: 0.6 + i * 0.15 }}
                                 className="bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full shadow-lg"
                              >
                                 {el} ✓
                              </motion.div>
                           ))}
                        </motion.div>
                     </motion.div>
                  )}
               </AnimatePresence>

               {/* The Website Content */}
               <motion.div
                  className={cn(
                     "w-full h-full bg-white relative overflow-hidden transition-all duration-700 ease-in-out flex flex-col",
                     isEditorVisible ? "scale-[0.92] rounded-xl border border-slate-200 shadow-lg m-3" : ""
                  )}
               >
                  {/* Scrollable Container */}
                  <motion.div
                     className="flex-1 flex flex-col"
                     animate={{
                        y: phase === "discover" ? [0, -80, -80, 0] : 0
                     }}
                     transition={{
                        duration: 2.5,
                        times: [0, 0.35, 0.65, 1],
                        ease: "easeInOut"
                     }}
                  >
                     {/* Fake Nav */}
                     <div className="h-14 border-b border-slate-100 flex items-center px-6 justify-between shrink-0 bg-white z-10">
                        <div className="font-bold text-lg tracking-tight">Portfolio.</div>
                        <div className="flex gap-5 text-sm font-medium text-slate-400">
                           <span className="text-slate-900">Work</span>
                           <span>About</span>
                           <span>Contact</span>
                        </div>
                     </div>

                     {/* Fake Hero */}
                     <div className="shrink-0 flex items-center justify-center py-12 bg-white min-h-[350px] relative">
                        <div className="text-center max-w-xl space-y-6">
                           {/* Avatar with highlight effect during edit */}
                           <motion.div
                              className="relative w-28 h-28 mx-auto"
                              animate={{
                                 boxShadow: editStep >= 2 && editStep < 4
                                    ? ["0 0 0 0 rgba(59,130,246,0)", "0 0 0 12px rgba(59,130,246,0.2)", "0 0 0 0 rgba(59,130,246,0)"]
                                    : "none"
                              }}
                              transition={{ duration: 1, repeat: editStep >= 2 && editStep < 4 ? Infinity : 0 }}
                              style={{ borderRadius: "50%" }}
                           >
                              <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 border-4 border-white shadow-xl">
                                 <motion.img
                                    key={editStep >= 4 ? "sarah" : "alex"}
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    src={editStep >= 4
                                       ? "https://api.dicebear.com/7.x/avataaars/svg?seed=SarahChen"
                                       : "https://api.dicebear.com/7.x/avataaars/svg?seed=AlexMorgan"
                                    }
                                    className="w-full h-full object-cover"
                                 />
                              </div>
                           </motion.div>

                           {/* Text with highlight effect */}
                           <div className="space-y-3">
                              <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">Hello, I'm</div>
                              <motion.h1
                                 className="text-4xl font-bold text-slate-900 tracking-tight"
                                 animate={{
                                    color: editStep >= 2 && editStep < 4 ? ["#0f172a", "#2563eb", "#0f172a"] : "#0f172a"
                                 }}
                                 transition={{ duration: 1, repeat: editStep >= 2 && editStep < 4 ? Infinity : 0 }}
                              >
                                 <AnimatePresence mode="wait">
                                    <motion.span
                                       key={editStep >= 4 ? "sarah" : "alex"}
                                       initial={{ opacity: 0, y: 10 }}
                                       animate={{ opacity: 1, y: 0 }}
                                       exit={{ opacity: 0, y: -10 }}
                                    >
                                       {editStep >= 4 ? "Sarah Chen" : "Alex Morgan"}
                                    </motion.span>
                                 </AnimatePresence>
                              </motion.h1>
                              <p className="text-lg text-slate-500 font-light">
                                 {editStep >= 4 ? "Product Designer based in San Francisco" : "Creative Director based in New York"}
                              </p>
                           </div>

                           <div className="pt-4">
                              <div className="inline-flex h-11 px-7 bg-slate-900 text-white rounded-full items-center font-medium shadow-lg text-sm">
                                 View Work
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Fake Content Below */}
                     <div className="border-t border-slate-100 bg-slate-50/50 p-6 grid grid-cols-2 gap-3 opacity-40">
                        <div className="aspect-[4/3] bg-white rounded-lg border border-slate-200" />
                        <div className="aspect-[4/3] bg-white rounded-lg border border-slate-200" />
                     </div>
                  </motion.div>
               </motion.div>
            </div>

            {/* ========== FLOATING ELEMENTS ========== */}

            {/* "Love this design" indicator during DISCOVER */}
            <AnimatePresence>
               {phase === "discover" && (
                  <motion.div
                     initial={{ opacity: 0, scale: 0.8, y: 20 }}
                     animate={{ opacity: 1, scale: 1, y: 0 }}
                     exit={{ opacity: 0, scale: 0.8 }}
                     transition={{ delay: 1.2 }}
                     className="absolute bottom-[30%] left-[25%] z-40 pointer-events-none"
                  >
                     <div className="bg-white/95 backdrop-blur-sm px-3 py-2 rounded-full shadow-xl border border-pink-100 flex items-center gap-2">
                        <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                        <span className="text-sm font-medium text-slate-700">Love this design!</span>
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>

            {/* Virtual Mouse Pointer */}
            <motion.div
               className="absolute z-50 pointer-events-none"
               animate={{
                  x: phase === "discover" ? "25%" : phase === "trigger" || phase === "scan" ? "calc(100% - 70px)" : "-100%",
                  y: phase === "discover" ? "55%" : phase === "trigger" || phase === "scan" ? "8px" : "50%",
                  opacity: isEditorVisible ? 0 : 1
               }}
               transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
            >
               <MousePointer2 className="w-6 h-6 fill-black text-white drop-shadow-xl" style={{ strokeWidth: 1.5 }} />
            </motion.div>
         </div>
      </div>
   );
}
