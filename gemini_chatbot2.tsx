import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Send,
  Square,
  Plus,
  Trash2,
  Settings,
  Sun,
  Moon,
  Copy,
  Check,
  Sparkles,
  Bot,
  User,
  Menu,
  X,
  Image as ImageIcon,
  RefreshCw,
  Download,
  Eye,
  EyeOff,
  Sliders,
  KeyRound,
  AlertCircle,
  Search,
  MessageSquare,
  ChevronDown,
  Pencil,
  CheckCircle2,
  Zap,
  Code2,
  FileText,
  Lightbulb,
  Palette,
  ArrowDown,
  PanelLeftClose,
  PanelLeftOpen,
  Maximize2,
  Activity,
  Type,
  Wand2,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Paperclip,
  Pin,
  Star,
  BookMarked,
  Upload,
  Terminal,
  Globe,
  Columns2,
  GitBranch,
  Play,
  ExternalLink,
  ChevronUp,
  Cpu,
  Wrench,
  Calculator,
  Clock,
  StickyNote,
  BarChart3,
  BookOpen,
  ChevronRight,
  Loader2,
  Shuffle,
  ImagePlus,
  Brain,
  Package,
  FileCode,
  FileSpreadsheet,
  FilePlus,
  FolderOpen,
  Radio,
  GraduationCap,
  Command,
  RotateCcw,
  AudioLines,
} from 'lucide-react';

const DEFAULT_API_KEY = '';

const DEFAULT_MODELS = [
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash', tag: 'Free • Khuyên dùng' },
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen', tag: 'Free • Thế hệ 4' },
  { id: 'gemini-3.6-flash', label: 'Gemini 3.6 Flash', tag: 'Free • Ổn định' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite', tag: 'Free • Siêu nhẹ' },
  { id: 'gemini-3.1-flash-lite', label: 'Gemini 3.1 Flash-Lite', tag: 'Free • Hạn mức cao' },
  { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash', tag: 'Free • Dự phòng' },
  { id: 'gemma-4-31b-it', label: 'Gemma 4 31B', tag: 'Free • Mở' },
  { id: 'gemini-4-neon', label: 'Gemini 4 Neon', tag: 'Trả phí (Paid)' },
  { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon', tag: 'Trả phí (Paid)' },
];

const FREE_FALLBACK_ORDER = [
  'gemini-3.8-flash',
  'gemini-4-hydrogen',
  'gemini-3.6-flash',
  'gemini-2.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
];

const IMAGE_GEN_MODELS = [
  { id: 'auto', label: 'Tự động (Gemini → Miễn phí)' },
  { id: 'gemini-3.1-flash-lite-image', label: 'Nano Banana 2 Lite (Gemini API)' },
  { id: 'gemini-3.1-flash-image', label: 'Nano Banana 2 (Gemini API)' },
  { id: 'gemini-nano-banana-2.1', label: 'Nano Banana 2.1 (Gemini API)' },
  { id: 'gemini-nano-banana-3', label: 'Nano Banana 3 (Gemini API)' },
  { id: 'free-pollinations', label: 'AI Miễn phí (Không cần Billing)' },
];

const GEMINI_IMAGE_FALLBACKS = [
  'gemini-3.1-flash-lite-image',
  'gemini-3.1-flash-image',
  'gemini-nano-banana-2.1',
  'gemini-2.5-flash-image',
];

const IMAGE_STYLES = [
  { id: 'none', label: 'Tự nhiên', suffix: '' },
  { id: 'photo', label: 'Chân thực 8K', suffix: ', ultra realistic photography, 8k, natural cinematic lighting, sharp focus' },
  { id: 'anime', label: 'Anime Studio', suffix: ', vibrant anime illustration, studio ghibli inspired lighting, detailed background' },
  { id: '3d', label: '3D Apple / Pixar', suffix: ', sleek 3d render, soft studio lighting, smooth clay and glass textures, octanerender' },
  { id: 'cyber', label: 'Cyberpunk Neon', suffix: ', cyberpunk neon city lighting, futuristic aesthetic, volumetric glow, ultra detailed' },
  { id: 'minimal', label: 'Tối giản', suffix: ', minimalist editorial aesthetic, clean composition, soft pastel studio light' },
];

const IMAGE_ASPECT_RATIOS = [
  { id: '1:1', label: '1:1 Vuông', w: 1024, h: 1024 },
  { id: '16:9', label: '16:9 Ngang', w: 1280, h: 720 },
  { id: '9:16', label: '9:16 Dọc', w: 720, h: 1280 },
  { id: '4:3', label: '4:3 Chuẩn', w: 1152, h: 864 },
  { id: '3:4', label: '3:4 Chân dung', w: 864, h: 1152 },
];

const ACCENT_THEMES = {
  blue: {
    id: 'blue',
    name: 'Xanh Ocean',
    swatch: 'from-blue-500 to-indigo-600',
    gradient: 'from-blue-500 via-indigo-500 to-violet-500',
    btn: 'bg-blue-600 hover:bg-blue-500 text-white',
    userBubbleDark: 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-900/20',
    userBubbleLight: 'bg-gradient-to-br from-zinc-900 to-zinc-800 text-white shadow-md shadow-zinc-900/15',
    ring: 'focus-within:border-blue-500/60 focus-within:ring-blue-500/15',
    text: 'text-blue-500',
    softBg: 'bg-blue-500/15 text-blue-500 border-blue-500',
    glow1: 'bg-blue-500/20',
    glow2: 'bg-indigo-500/15',
  },
  violet: {
    id: 'violet',
    name: 'Tím Aurora',
    swatch: 'from-violet-500 to-fuchsia-500',
    gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
    btn: 'bg-violet-600 hover:bg-violet-500 text-white',
    userBubbleDark: 'bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-900/25',
    userBubbleLight: 'bg-gradient-to-br from-violet-600 to-purple-600 text-white shadow-md shadow-violet-500/20',
    ring: 'focus-within:border-violet-500/60 focus-within:ring-violet-500/15',
    text: 'text-violet-500',
    softBg: 'bg-violet-500/15 text-violet-500 border-violet-500',
    glow1: 'bg-violet-500/20',
    glow2: 'bg-fuchsia-500/15',
  },
  emerald: {
    id: 'emerald',
    name: 'Ngọc Emerald',
    swatch: 'from-emerald-500 to-teal-500',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
    btn: 'bg-emerald-600 hover:bg-emerald-500 text-white',
    userBubbleDark: 'bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-900/25',
    userBubbleLight: 'bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/20',
    ring: 'focus-within:border-emerald-500/60 focus-within:ring-emerald-500/15',
    text: 'text-emerald-500',
    softBg: 'bg-emerald-500/15 text-emerald-500 border-emerald-500',
    glow1: 'bg-emerald-500/20',
    glow2: 'bg-teal-500/15',
  },
  rose: {
    id: 'rose',
    name: 'Hồng Sunset',
    swatch: 'from-rose-500 to-orange-500',
    gradient: 'from-rose-500 via-pink-500 to-orange-500',
    btn: 'bg-rose-600 hover:bg-rose-500 text-white',
    userBubbleDark: 'bg-gradient-to-br from-rose-600 to-orange-500 text-white shadow-md shadow-rose-900/25',
    userBubbleLight: 'bg-gradient-to-br from-rose-600 to-pink-600 text-white shadow-md shadow-rose-500/20',
    ring: 'focus-within:border-rose-500/60 focus-within:ring-rose-500/15',
    text: 'text-rose-500',
    softBg: 'bg-rose-500/15 text-rose-500 border-rose-500',
    glow1: 'bg-rose-500/20',
    glow2: 'bg-orange-500/15',
  },
};

const FONT_SIZE_MAP = {
  sm: { label: 'Nhỏ', textClass: 'text-[13.5px] leading-relaxed' },
  md: { label: 'Vừa', textClass: 'text-[15px] leading-relaxed' },
  lg: { label: 'Lớn', textClass: 'text-[16.5px] leading-relaxed' },
};

const AI_EFFECT_STYLES = {
  aurora: { id: 'aurora', label: 'Aurora Glow' },
  minimal: { id: 'minimal', label: 'Minimal Pulse' },
  cyber: { id: 'cyber', label: 'Cyber Wave' },
};

const TYPEWRITER_SPEEDS = {
  slow: { id: 'slow', label: 'Chậm', baseCharsPerSec: 38 },
  normal: { id: 'normal', label: 'Mượt', baseCharsPerSec: 75 },
  fast: { id: 'fast', label: 'Nhanh', baseCharsPerSec: 150 },
};

const ANIMATION_CATEGORIES = [
  { id: 'all', label: 'Tất cả (100)' },
  { id: 'msg', label: 'Tin nhắn (20)' },
  { id: 'ava', label: 'Avatar AI (20)' },
  { id: 'ai', label: 'Khung AI (20)' },
  { id: 'bg', label: 'Nền Aurora (20)' },
  { id: 'ui', label: 'Thẻ & Nút (20)' },
];

const ANIMATIONS_100 = [
  // 1-20: Message Entrance (msg)
  { id: 'fx-msg-01', cat: 'msg', name: 'Slide Up Spring', css: '@keyframes fxMsg01{0%{opacity:0;transform:translateY(18px) scale(.97)}100%{opacity:1;transform:translateY(0) scale(1)}}.fx-msg-01{animation:fxMsg01 .38s cubic-bezier(.22,1,.36,1) both}' },
  { id: 'fx-msg-02', cat: 'msg', name: 'Slide Down', css: '@keyframes fxMsg02{0%{opacity:0;transform:translateY(-16px)}100%{opacity:1;transform:translateY(0)}}.fx-msg-02{animation:fxMsg02 .34s ease-out both}' },
  { id: 'fx-msg-03', cat: 'msg', name: 'Slide Left', css: '@keyframes fxMsg03{0%{opacity:0;transform:translateX(26px)}100%{opacity:1;transform:translateX(0)}}.fx-msg-03{animation:fxMsg03 .36s cubic-bezier(.22,1,.36,1) both}' },
  { id: 'fx-msg-04', cat: 'msg', name: 'Slide Right', css: '@keyframes fxMsg04{0%{opacity:0;transform:translateX(-26px)}100%{opacity:1;transform:translateX(0)}}.fx-msg-04{animation:fxMsg04 .36s cubic-bezier(.22,1,.36,1) both}' },
  { id: 'fx-msg-05', cat: 'msg', name: 'Zoom Pop', css: '@keyframes fxMsg05{0%{opacity:0;transform:scale(.82)}70%{transform:scale(1.03)}100%{opacity:1;transform:scale(1)}}.fx-msg-05{animation:fxMsg05 .4s cubic-bezier(.34,1.56,.64,1) both}' },
  { id: 'fx-msg-06', cat: 'msg', name: 'Zoom Out In', css: '@keyframes fxMsg06{0%{opacity:0;transform:scale(1.08)}100%{opacity:1;transform:scale(1)}}.fx-msg-06{animation:fxMsg06 .34s ease-out both}' },
  { id: 'fx-msg-07', cat: 'msg', name: 'Blur Focus', css: '@keyframes fxMsg07{0%{opacity:0;filter:blur(8px);transform:translateY(6px)}100%{opacity:1;filter:blur(0);transform:translateY(0)}}.fx-msg-07{animation:fxMsg07 .42s ease-out both}' },
  { id: 'fx-msg-08', cat: 'msg', name: 'Flip X 3D', css: '@keyframes fxMsg08{0%{opacity:0;transform:perspective(600px) rotateX(-24deg)}100%{opacity:1;transform:perspective(600px) rotateX(0)}}.fx-msg-08{animation:fxMsg08 .45s ease-out both}' },
  { id: 'fx-msg-09', cat: 'msg', name: 'Flip Y 3D', css: '@keyframes fxMsg09{0%{opacity:0;transform:perspective(600px) rotateY(22deg)}100%{opacity:1;transform:perspective(600px) rotateY(0)}}.fx-msg-09{animation:fxMsg09 .45s ease-out both}' },
  { id: 'fx-msg-10', cat: 'msg', name: 'Rotate Left', css: '@keyframes fxMsg10{0%{opacity:0;transform:rotate(-3deg) translateY(14px)}100%{opacity:1;transform:rotate(0) translateY(0)}}.fx-msg-10{animation:fxMsg10 .4s ease-out both}' },
  { id: 'fx-msg-11', cat: 'msg', name: 'Rotate Right', css: '@keyframes fxMsg11{0%{opacity:0;transform:rotate(3deg) translateY(14px)}100%{opacity:1;transform:rotate(0) translateY(0)}}.fx-msg-11{animation:fxMsg11 .4s ease-out both}' },
  { id: 'fx-msg-12', cat: 'msg', name: 'Bounce Drop', css: '@keyframes fxMsg12{0%{opacity:0;transform:translateY(-22px)}60%{opacity:1;transform:translateY(4px)}82%{transform:translateY(-2px)}100%{transform:translateY(0)}}.fx-msg-12{animation:fxMsg12 .48s ease-out both}' },
  { id: 'fx-msg-13', cat: 'msg', name: 'Elastic Squash', css: '@keyframes fxMsg13{0%{opacity:0;transform:scaleX(.88) scaleY(1.1)}65%{opacity:1;transform:scaleX(1.03) scaleY(.97)}100%{transform:scale(1)}}.fx-msg-13{animation:fxMsg13 .46s ease-out both}' },
  { id: 'fx-msg-14', cat: 'msg', name: 'Skew Slide', css: '@keyframes fxMsg14{0%{opacity:0;transform:translateX(-20px) skewX(-6deg)}100%{opacity:1;transform:translateX(0) skewX(0)}}.fx-msg-14{animation:fxMsg14 .38s ease-out both}' },
  { id: 'fx-msg-15', cat: 'msg', name: 'Unfold Vertical', css: '@keyframes fxMsg15{0%{opacity:0;transform:scaleY(.65);transform-origin:top}100%{opacity:1;transform:scaleY(1)}}.fx-msg-15{animation:fxMsg15 .36s cubic-bezier(.22,1,.36,1) both}' },
  { id: 'fx-msg-16', cat: 'msg', name: 'Unfold Horizontal', css: '@keyframes fxMsg16{0%{opacity:0;transform:scaleX(.75);transform-origin:left}100%{opacity:1;transform:scaleX(1)}}.fx-msg-16{animation:fxMsg16 .36s cubic-bezier(.22,1,.36,1) both}' },
  { id: 'fx-msg-17', cat: 'msg', name: 'Rise Perspective', css: '@keyframes fxMsg17{0%{opacity:0;transform:perspective(700px) translateZ(-40px) translateY(16px)}100%{opacity:1;transform:perspective(700px) translateZ(0) translateY(0)}}.fx-msg-17{animation:fxMsg17 .44s ease-out both}' },
  { id: 'fx-msg-18', cat: 'msg', name: 'Swing Door', css: '@keyframes fxMsg18{0%{opacity:0;transform:perspective(700px) rotateY(-18deg);transform-origin:left}100%{opacity:1;transform:perspective(700px) rotateY(0)}}.fx-msg-18{animation:fxMsg18 .46s ease-out both}' },
  { id: 'fx-msg-19', cat: 'msg', name: 'Float Fade', css: '@keyframes fxMsg19{0%{opacity:0;transform:translateY(10px)}60%{opacity:.9;transform:translateY(-2px)}100%{opacity:1;transform:translateY(0)}}.fx-msg-19{animation:fxMsg19 .5s ease-out both}' },
  { id: 'fx-msg-20', cat: 'msg', name: 'Glitch Snap', css: '@keyframes fxMsg20{0%{opacity:0;transform:translateX(-6px)}30%{opacity:.85;transform:translateX(5px)}60%{transform:translateX(-2px)}100%{opacity:1;transform:translateX(0)}}.fx-msg-20{animation:fxMsg20 .32s steps(4) both}' },

  // 21-40: Avatar / Emblem (ava)
  { id: 'fx-ava-01', cat: 'ava', name: 'Gentle Float', css: '@keyframes fxAva01{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}.fx-ava-01{animation:fxAva01 3.6s ease-in-out infinite}' },
  { id: 'fx-ava-02', cat: 'ava', name: 'Slow Spin', css: '@keyframes fxAva02{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}.fx-ava-02{animation:fxAva02 9s linear infinite}' },
  { id: 'fx-ava-03', cat: 'ava', name: 'Pulse Halo', css: '@keyframes fxAva03{0%,100%{box-shadow:0 0 0 0 rgba(99,102,241,.45)}50%{box-shadow:0 0 0 10px rgba(99,102,241,0)}}.fx-ava-03{animation:fxAva03 2.2s ease-out infinite}' },
  { id: 'fx-ava-04', cat: 'ava', name: 'Heartbeat', css: '@keyframes fxAva04{0%,100%{transform:scale(1)}14%{transform:scale(1.12)}28%{transform:scale(1)}42%{transform:scale(1.08)}70%{transform:scale(1)}}.fx-ava-04{animation:fxAva04 2s ease-in-out infinite}' },
  { id: 'fx-ava-05', cat: 'ava', name: 'Wiggle Joy', css: '@keyframes fxAva05{0%,100%{transform:rotate(0)}25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}.fx-ava-05{animation:fxAva05 2.4s ease-in-out infinite}' },
  { id: 'fx-ava-06', cat: 'ava', name: 'Tilt 3D', css: '@keyframes fxAva06{0%,100%{transform:perspective(200px) rotateY(-14deg)}50%{transform:perspective(200px) rotateY(14deg)}}.fx-ava-06{animation:fxAva06 3.2s ease-in-out infinite}' },
  { id: 'fx-ava-07', cat: 'ava', name: 'Bounce Soft', css: '@keyframes fxAva07{0%,100%{transform:translateY(0)}45%{transform:translateY(-8px)}65%{transform:translateY(-2px)}}.fx-ava-07{animation:fxAva07 2.2s ease-in-out infinite}' },
  { id: 'fx-ava-08', cat: 'ava', name: 'Breathing Scale', css: '@keyframes fxAva08{0%,100%{transform:scale(.96)}50%{transform:scale(1.06)}}.fx-ava-08{animation:fxAva08 3s ease-in-out infinite}' },
  { id: 'fx-ava-09', cat: 'ava', name: 'Pendulum Swing', css: '@keyframes fxAva09{0%,100%{transform:rotate(-10deg);transform-origin:top}50%{transform:rotate(10deg);transform-origin:top}}.fx-ava-09{animation:fxAva09 2.8s ease-in-out infinite}' },
  { id: 'fx-ava-10', cat: 'ava', name: 'Orbit Wobble', css: '@keyframes fxAva10{0%,100%{transform:translate(0,0)}25%{transform:translate(3px,-3px)}50%{transform:translate(0,-5px)}75%{transform:translate(-3px,-3px)}}.fx-ava-10{animation:fxAva10 3.4s ease-in-out infinite}' },
  { id: 'fx-ava-11', cat: 'ava', name: 'Neon Flicker', css: '@keyframes fxAva11{0%,19%,21%,23%,25%,54%,56%,100%{opacity:1;filter:brightness(1.08)}20%,24%,55%{opacity:.7;filter:brightness(.85)}}.fx-ava-11{animation:fxAva11 3.5s linear infinite}' },
  { id: 'fx-ava-12', cat: 'ava', name: 'Jelly Squish', css: '@keyframes fxAva12{0%,100%{transform:scale(1,1)}30%{transform:scale(1.12,.9)}50%{transform:scale(.92,1.08)}70%{transform:scale(1.04,.96)}}.fx-ava-12{animation:fxAva12 2.6s ease-in-out infinite}' },
  { id: 'fx-ava-13', cat: 'ava', name: 'Flip Coin', css: '@keyframes fxAva13{0%{transform:perspective(220px) rotateY(0)}100%{transform:perspective(220px) rotateY(360deg)}}.fx-ava-13{animation:fxAva13 4.8s linear infinite}' },
  { id: 'fx-ava-14', cat: 'ava', name: 'Gyro Tilt', css: '@keyframes fxAva14{0%,100%{transform:perspective(220px) rotateX(12deg) rotateY(-12deg)}50%{transform:perspective(220px) rotateX(-12deg) rotateY(12deg)}}.fx-ava-14{animation:fxAva14 3.8s ease-in-out infinite}' },
  { id: 'fx-ava-15', cat: 'ava', name: 'Radar Ping', css: '@keyframes fxAva15{0%{box-shadow:0 0 0 0 rgba(16,185,129,.55)}100%{box-shadow:0 0 0 14px rgba(16,185,129,0)}}.fx-ava-15{animation:fxAva15 1.8s cubic-bezier(0,0,.2,1) infinite}' },
  { id: 'fx-ava-16', cat: 'ava', name: 'Shimmer Glow', css: '@keyframes fxAva16{0%,100%{filter:brightness(1) saturate(1)}50%{filter:brightness(1.25) saturate(1.35)}}.fx-ava-16{animation:fxAva16 2.4s ease-in-out infinite}' },
  { id: 'fx-ava-17', cat: 'ava', name: 'Levitate Drift', css: '@keyframes fxAva17{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}}.fx-ava-17{animation:fxAva17 4s ease-in-out infinite}' },
  { id: 'fx-ava-18', cat: 'ava', name: 'Micro Vibrate', css: '@keyframes fxAva18{0%,90%,100%{transform:translate(0,0)}92%{transform:translate(-1.5px,1px)}95%{transform:translate(1.5px,-1px)}98%{transform:translate(-1px,-1px)}}.fx-ava-18{animation:fxAva18 2.6s linear infinite}' },
  { id: 'fx-ava-19', cat: 'ava', name: 'Hue Rainbow', css: '@keyframes fxAva19{0%{filter:hue-rotate(0deg)}100%{filter:hue-rotate(360deg)}}.fx-ava-19{animation:fxAva19 6s linear infinite}' },
  { id: 'fx-ava-20', cat: 'ava', name: 'Elastic Pop', css: '@keyframes fxAva20{0%,80%,100%{transform:scale(1)}88%{transform:scale(1.14)}94%{transform:scale(.95)}}.fx-ava-20{animation:fxAva20 3s ease-in-out infinite}' },

  // 41-60: AI Bubble / Streaming Glow (ai)
  { id: 'fx-ai-01', cat: 'ai', name: 'Aurora Pulse', css: '@keyframes fxAi01{0%,100%{box-shadow:0 0 0 1px rgba(99,102,241,.3),0 8px 26px -6px rgba(59,130,246,.25)}50%{box-shadow:0 0 0 2px rgba(139,92,246,.55),0 12px 34px -4px rgba(139,92,246,.38)}}.fx-ai-01{animation:fxAi01 2.4s ease-in-out infinite}' },
  { id: 'fx-ai-02', cat: 'ai', name: 'Cyber Neon', css: '@keyframes fxAi02{0%,100%{box-shadow:0 0 0 1px rgba(6,182,212,.45),0 0 20px -4px rgba(6,182,212,.35)}50%{box-shadow:0 0 0 2px rgba(236,72,153,.65),0 0 32px -2px rgba(236,72,153,.45)}}.fx-ai-02{animation:fxAi02 1.6s ease-in-out infinite}' },
  { id: 'fx-ai-03', cat: 'ai', name: 'Ocean Wave', css: '@keyframes fxAi03{0%,100%{box-shadow:0 0 0 1px rgba(14,165,233,.35),0 10px 24px -6px rgba(14,165,233,.22)}50%{box-shadow:0 0 0 2px rgba(20,184,166,.55),0 14px 32px -4px rgba(20,184,166,.35)}}.fx-ai-03{animation:fxAi03 2.8s ease-in-out infinite}' },
  { id: 'fx-ai-04', cat: 'ai', name: 'Sunset Ember', css: '@keyframes fxAi04{0%,100%{box-shadow:0 0 0 1px rgba(249,115,22,.35),0 8px 24px -6px rgba(249,115,22,.25)}50%{box-shadow:0 0 0 2px rgba(244,63,94,.55),0 12px 32px -4px rgba(244,63,94,.38)}}.fx-ai-04{animation:fxAi04 2.3s ease-in-out infinite}' },
  { id: 'fx-ai-05', cat: 'ai', name: 'Emerald Matrix', css: '@keyframes fxAi05{0%,100%{box-shadow:0 0 0 1px rgba(16,185,129,.35),0 0 18px -4px rgba(16,185,129,.25)}50%{box-shadow:0 0 0 2px rgba(52,211,153,.65),0 0 30px -2px rgba(16,185,129,.42)}}.fx-ai-05{animation:fxAi05 2s ease-in-out infinite}' },
  { id: 'fx-ai-06', cat: 'ai', name: 'Prism Shift', css: '@keyframes fxAi06{0%{box-shadow:0 0 0 1.5px rgba(59,130,246,.55)}33%{box-shadow:0 0 0 1.5px rgba(168,85,247,.55)}66%{box-shadow:0 0 0 1.5px rgba(16,185,129,.55)}100%{box-shadow:0 0 0 1.5px rgba(59,130,246,.55)}}.fx-ai-06{animation:fxAi06 3.5s linear infinite}' },
  { id: 'fx-ai-07', cat: 'ai', name: 'Soft Breath', css: '@keyframes fxAi07{0%,100%{transform:scale(1);opacity:.97}50%{transform:scale(1.006);opacity:1}}.fx-ai-07{animation:fxAi07 2.8s ease-in-out infinite}' },
  { id: 'fx-ai-08', cat: 'ai', name: 'Electric Spark', css: '@keyframes fxAi08{0%,100%{box-shadow:0 0 0 1px rgba(56,189,248,.4)}40%{box-shadow:0 0 0 2px rgba(125,211,252,.85),0 0 22px rgba(56,189,248,.45)}55%{box-shadow:0 0 0 1px rgba(56,189,248,.3)}}.fx-ai-08{animation:fxAi08 1.4s ease-in-out infinite}' },
  { id: 'fx-ai-09', cat: 'ai', name: 'Golden Shimmer', css: '@keyframes fxAi09{0%,100%{box-shadow:0 0 0 1px rgba(245,158,11,.35),0 8px 22px -6px rgba(245,158,11,.2)}50%{box-shadow:0 0 0 2px rgba(251,191,36,.6),0 12px 30px -4px rgba(245,158,11,.38)}}.fx-ai-09{animation:fxAi09 2.5s ease-in-out infinite}' },
  { id: 'fx-ai-10', cat: 'ai', name: 'Frost Crystal', css: '@keyframes fxAi10{0%,100%{box-shadow:inset 0 0 12px rgba(186,230,253,.1),0 0 0 1px rgba(186,230,253,.35)}50%{box-shadow:inset 0 0 20px rgba(186,230,253,.22),0 0 0 2px rgba(125,211,252,.55)}}.fx-ai-10{animation:fxAi10 2.8s ease-in-out infinite}' },
  { id: 'fx-ai-11', cat: 'ai', name: 'Plasma Ring', css: '@keyframes fxAi11{0%,100%{box-shadow:0 0 0 1px rgba(192,132,252,.45),0 0 14px rgba(192,132,252,.25)}50%{box-shadow:0 0 0 3px rgba(99,102,241,.5),0 0 28px rgba(168,85,247,.4)}}.fx-ai-11{animation:fxAi11 1.9s ease-in-out infinite}' },
  { id: 'fx-ai-12', cat: 'ai', name: 'Velvet Glow', css: '@keyframes fxAi12{0%,100%{box-shadow:0 8px 28px -8px rgba(124,58,237,.35)}50%{box-shadow:0 14px 36px -6px rgba(167,139,250,.48)}}.fx-ai-12{animation:fxAi12 3s ease-in-out infinite}' },
  { id: 'fx-ai-13', cat: 'ai', name: 'Laser Scan', css: '@keyframes fxAi13{0%,100%{border-top-color:rgba(59,130,246,.8);border-bottom-color:rgba(139,92,246,.2)}50%{border-top-color:rgba(139,92,246,.2);border-bottom-color:rgba(59,130,246,.8)}}.fx-ai-13{animation:fxAi13 1.7s ease-in-out infinite}' },
  { id: 'fx-ai-14', cat: 'ai', name: 'Hologram Shift', css: '@keyframes fxAi14{0%,100%{filter:hue-rotate(0deg);box-shadow:0 0 18px -4px rgba(99,102,241,.35)}50%{filter:hue-rotate(24deg);box-shadow:0 0 26px -2px rgba(236,72,153,.35)}}.fx-ai-14{animation:fxAi14 3.2s ease-in-out infinite}' },
  { id: 'fx-ai-15', cat: 'ai', name: 'Deep Space', css: '@keyframes fxAi15{0%,100%{box-shadow:0 0 0 1px rgba(79,70,229,.4),0 12px 30px -8px rgba(30,27,75,.6)}50%{box-shadow:0 0 0 2px rgba(129,140,248,.65),0 16px 38px -6px rgba(79,70,229,.45)}}.fx-ai-15{animation:fxAi15 2.7s ease-in-out infinite}' },
  { id: 'fx-ai-16', cat: 'ai', name: 'Solar Flare', css: '@keyframes fxAi16{0%,100%{box-shadow:0 0 0 1px rgba(251,146,60,.4),0 0 16px rgba(251,146,60,.2)}50%{box-shadow:0 0 0 2px rgba(250,204,21,.7),0 0 28px rgba(249,115,22,.4)}}.fx-ai-16{animation:fxAi16 2.1s ease-in-out infinite}' },
  { id: 'fx-ai-17', cat: 'ai', name: 'Mint Breeze', css: '@keyframes fxAi17{0%,100%{box-shadow:0 0 0 1px rgba(45,212,191,.35),0 8px 20px -6px rgba(45,212,191,.2)}50%{box-shadow:0 0 0 2px rgba(94,234,212,.6),0 12px 28px -4px rgba(45,212,191,.35)}}.fx-ai-17{animation:fxAi17 2.6s ease-in-out infinite}' },
  { id: 'fx-ai-18', cat: 'ai', name: 'Rose Quartz', css: '@keyframes fxAi18{0%,100%{box-shadow:0 0 0 1px rgba(244,114,182,.35),0 8px 22px -6px rgba(244,114,182,.22)}50%{box-shadow:0 0 0 2px rgba(251,113,133,.6),0 12px 30px -4px rgba(244,114,182,.38)}}.fx-ai-18{animation:fxAi18 2.4s ease-in-out infinite}' },
  { id: 'fx-ai-19', cat: 'ai', name: 'Midnight Pulse', css: '@keyframes fxAi19{0%,100%{box-shadow:0 0 0 1px rgba(148,163,184,.25)}50%{box-shadow:0 0 0 2px rgba(148,163,184,.55),0 10px 26px -8px rgba(148,163,184,.3)}}.fx-ai-19{animation:fxAi19 2.5s ease-in-out infinite}' },
  { id: 'fx-ai-20', cat: 'ai', name: 'Pure Minimal', css: '@keyframes fxAi20{0%,100%{box-shadow:0 2px 10px rgba(0,0,0,.08)}50%{box-shadow:0 6px 20px rgba(59,130,246,.16)}}.fx-ai-20{animation:fxAi20 2.6s ease-in-out infinite}' },

  // 61-80: Ambient Background (bg)
  { id: 'fx-bg-01', cat: 'bg', name: 'Aurora Drift', css: '@keyframes fxBg01{0%,100%{transform:translate(0,0) scale(1);opacity:.45}50%{transform:translate(26px,-18px) scale(1.1);opacity:.72}}.fx-bg-01{animation:fxBg01 11s ease-in-out infinite}' },
  { id: 'fx-bg-02', cat: 'bg', name: 'Slow Orbit', css: '@keyframes fxBg02{0%{transform:rotate(0) translateX(18px) rotate(0)}100%{transform:rotate(360deg) translateX(18px) rotate(-360deg)}}.fx-bg-02{animation:fxBg02 16s linear infinite}' },
  { id: 'fx-bg-03', cat: 'bg', name: 'Diagonal Sweep', css: '@keyframes fxBg03{0%,100%{transform:translate(-20px,-20px)}50%{transform:translate(28px,24px)}}.fx-bg-03{animation:fxBg03 12s ease-in-out infinite}' },
  { id: 'fx-bg-04', cat: 'bg', name: 'Breathe Expand', css: '@keyframes fxBg04{0%,100%{transform:scale(.9);opacity:.38}50%{transform:scale(1.18);opacity:.68}}.fx-bg-04{animation:fxBg04 8s ease-in-out infinite}' },
  { id: 'fx-bg-05', cat: 'bg', name: 'Figure Eight', css: '@keyframes fxBg05{0%,100%{transform:translate(0,0)}25%{transform:translate(24px,-14px)}50%{transform:translate(0,-24px)}75%{transform:translate(-24px,-14px)}}.fx-bg-05{animation:fxBg05 14s ease-in-out infinite}' },
  { id: 'fx-bg-06', cat: 'bg', name: 'Pendulum Glow', css: '@keyframes fxBg06{0%,100%{transform:translateX(-30px)}50%{transform:translateX(30px)}}.fx-bg-06{animation:fxBg06 10s ease-in-out infinite}' },
  { id: 'fx-bg-07', cat: 'bg', name: 'Tidal Wave', css: '@keyframes fxBg07{0%,100%{transform:translateY(0) scaleX(1)}50%{transform:translateY(-26px) scaleX(1.15)}}.fx-bg-07{animation:fxBg07 9s ease-in-out infinite}' },
  { id: 'fx-bg-08', cat: 'bg', name: 'Nebula Pulse', css: '@keyframes fxBg08{0%,100%{transform:scale(1);opacity:.4;filter:blur(48px)}50%{transform:scale(1.2);opacity:.75;filter:blur(64px)}}.fx-bg-08{animation:fxBg08 10s ease-in-out infinite}' },
  { id: 'fx-bg-09', cat: 'bg', name: 'Prism Hue', css: '@keyframes fxBg09{0%{filter:hue-rotate(0deg) blur(48px)}100%{filter:hue-rotate(360deg) blur(48px)}}.fx-bg-09{animation:fxBg09 18s linear infinite}' },
  { id: 'fx-bg-10', cat: 'bg', name: 'Zen Float', css: '@keyframes fxBg10{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}.fx-bg-10{animation:fxBg10 13s ease-in-out infinite}' },
  { id: 'fx-bg-11', cat: 'bg', name: 'Vortex Spin', css: '@keyframes fxBg11{0%{transform:rotate(0) scale(1)}50%{transform:rotate(180deg) scale(1.12)}100%{transform:rotate(360deg) scale(1)}}.fx-bg-11{animation:fxBg11 20s linear infinite}' },
  { id: 'fx-bg-12', cat: 'bg', name: 'Horizon Glide', css: '@keyframes fxBg12{0%,100%{transform:translate(-18px,8px)}50%{transform:translate(26px,-8px)}}.fx-bg-12{animation:fxBg12 11s ease-in-out infinite}' },
  { id: 'fx-bg-13', cat: 'bg', name: 'Starlight Twinkle', css: '@keyframes fxBg13{0%,100%{opacity:.28}50%{opacity:.78}}.fx-bg-13{animation:fxBg13 4.5s ease-in-out infinite}' },
  { id: 'fx-bg-14', cat: 'bg', name: 'Cloud Drift', css: '@keyframes fxBg14{0%,100%{transform:translateX(-24px) scale(1.02)}50%{transform:translateX(24px) scale(.96)}}.fx-bg-14{animation:fxBg14 15s ease-in-out infinite}' },
  { id: 'fx-bg-15', cat: 'bg', name: 'Ripple Out', css: '@keyframes fxBg15{0%{transform:scale(.82);opacity:.65}100%{transform:scale(1.3);opacity:.2}}.fx-bg-15{animation:fxBg15 6s ease-out infinite alternate}' },
  { id: 'fx-bg-16', cat: 'bg', name: 'Lava Lamp', css: '@keyframes fxBg16{0%,100%{transform:translateY(16px) scale(.95,1.08)}50%{transform:translateY(-22px) scale(1.1,.92)}}.fx-bg-16{animation:fxBg16 12s ease-in-out infinite}' },
  { id: 'fx-bg-17', cat: 'bg', name: 'Solar Eclipse', css: '@keyframes fxBg17{0%,100%{transform:scale(1);opacity:.35}50%{transform:scale(1.24);opacity:.7}}.fx-bg-17{animation:fxBg17 9.5s ease-in-out infinite}' },
  { id: 'fx-bg-18', cat: 'bg', name: 'Mist Sway', css: '@keyframes fxBg18{0%,100%{transform:translate(10px,0) skewX(4deg)}50%{transform:translate(-14px,-10px) skewX(-4deg)}}.fx-bg-18{animation:fxBg18 13s ease-in-out infinite}' },
  { id: 'fx-bg-19', cat: 'bg', name: 'Cosmic Breath', css: '@keyframes fxBg19{0%,100%{transform:scale(.94) rotate(-6deg);opacity:.4}50%{transform:scale(1.16) rotate(6deg);opacity:.72}}.fx-bg-19{animation:fxBg19 10.5s ease-in-out infinite}' },
  { id: 'fx-bg-20', cat: 'bg', name: 'Static Calm', css: '@keyframes fxBg20{0%,100%{opacity:.45}}.fx-bg-20{animation:fxBg20 8s linear infinite}' },

  // 81-100: UI Cards & Buttons Micro-Interactions (ui)
  { id: 'fx-ui-01', cat: 'ui', name: 'Lift Smooth', css: '.fx-ui-01{transition:transform .24s cubic-bezier(.22,1,.36,1),box-shadow .24s}.fx-ui-01:hover{transform:translateY(-4px);box-shadow:0 12px 24px -8px rgba(0,0,0,.28)}' },
  { id: 'fx-ui-02', cat: 'ui', name: 'Magnetic Scale', css: '.fx-ui-02{transition:transform .22s cubic-bezier(.34,1.56,.64,1)}.fx-ui-02:hover{transform:scale(1.03)}' },
  { id: 'fx-ui-03', cat: 'ui', name: 'Tilt Card', css: '.fx-ui-03{transition:transform .24s ease}.fx-ui-03:hover{transform:perspective(500px) rotateX(4deg) rotateY(-4deg) translateY(-2px)}' },
  { id: 'fx-ui-04', cat: 'ui', name: 'Shine Glint', css: '.fx-ui-04{transition:filter .25s,transform .25s}.fx-ui-04:hover{filter:brightness(1.12);transform:translateY(-2px)}' },
  { id: 'fx-ui-05', cat: 'ui', name: 'Glow Halo', css: '.fx-ui-05{transition:box-shadow .25s,border-color .25s}.fx-ui-05:hover{box-shadow:0 0 22px -4px rgba(99,102,241,.45);border-color:rgba(99,102,241,.6)}' },
  { id: 'fx-ui-06', cat: 'ui', name: 'Spring Press', css: '.fx-ui-06{transition:transform .2s cubic-bezier(.34,1.56,.64,1)}.fx-ui-06:hover{transform:scale(1.025)}.fx-ui-06:active{transform:scale(.96)}' },
  { id: 'fx-ui-07', cat: 'ui', name: 'Border Flow', css: '.fx-ui-07{transition:border-color .25s,transform .25s}.fx-ui-07:hover{border-color:rgba(59,130,246,.75);transform:translateY(-2px)}' },
  { id: 'fx-ui-08', cat: 'ui', name: 'Bounce Tap', css: '@keyframes fxUi08{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}.fx-ui-08:hover{animation:fxUi08 .55s ease-in-out}' },
  { id: 'fx-ui-09', cat: 'ui', name: 'Wobble Fun', css: '@keyframes fxUi09{0%,100%{transform:rotate(0)}30%{transform:rotate(-1.5deg)}70%{transform:rotate(1.5deg)}}.fx-ui-09:hover{animation:fxUi09 .42s ease-in-out}' },
  { id: 'fx-ui-10', cat: 'ui', name: 'Elevate Shadow', css: '.fx-ui-10{transition:transform .28s,box-shadow .28s}.fx-ui-10:hover{transform:translateY(-5px);box-shadow:0 18px 34px -10px rgba(59,130,246,.32)}' },
  { id: 'fx-ui-11', cat: 'ui', name: 'Squeeze Elastic', css: '@keyframes fxUi11{0%,100%{transform:scale(1)}40%{transform:scale(1.04,.96)}75%{transform:scale(.98,1.02)}}.fx-ui-11:hover{animation:fxUi11 .45s ease-out}' },
  { id: 'fx-ui-12', cat: 'ui', name: 'Slide Nudge', css: '.fx-ui-12{transition:transform .22s ease}.fx-ui-12:hover{transform:translateX(5px)}' },
  { id: 'fx-ui-13', cat: 'ui', name: 'Pop Crisp', css: '.fx-ui-13{transition:transform .18s ease,box-shadow .18s}.fx-ui-13:hover{transform:scale(1.02) translateY(-2px);box-shadow:0 8px 20px -6px rgba(0,0,0,.22)}' },
  { id: 'fx-ui-14', cat: 'ui', name: 'Pulse Hover', css: '@keyframes fxUi14{0%,100%{box-shadow:0 0 0 0 rgba(99,102,241,.4)}50%{box-shadow:0 0 0 6px rgba(99,102,241,0)}}.fx-ui-14:hover{animation:fxUi14 1.1s ease-out infinite}' },
  { id: 'fx-ui-15', cat: 'ui', name: 'Float Hover', css: '@keyframes fxUi15{0%,100%{transform:translateY(-3px)}50%{transform:translateY(-7px)}}.fx-ui-15:hover{animation:fxUi15 1.4s ease-in-out infinite}' },
  { id: 'fx-ui-16', cat: 'ui', name: 'Skew Dash', css: '.fx-ui-16{transition:transform .22s ease}.fx-ui-16:hover{transform:skewX(-2deg) translateY(-2px)}' },
  { id: 'fx-ui-17', cat: 'ui', name: 'Ring Expand', css: '.fx-ui-17{transition:box-shadow .22s ease}.fx-ui-17:hover{box-shadow:0 0 0 3px rgba(59,130,246,.35)}' },
  { id: 'fx-ui-18', cat: 'ui', name: 'Hue Shift', css: '.fx-ui-18{transition:filter .35s ease,transform .22s}.fx-ui-18:hover{filter:hue-rotate(18deg) saturate(1.15);transform:translateY(-2px)}' },
  { id: 'fx-ui-19', cat: 'ui', name: 'Glass Reflect', css: '.fx-ui-19{transition:background-color .25s,box-shadow .25s,transform .25s}.fx-ui-19:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 10px 24px -8px rgba(0,0,0,.25);transform:translateY(-2px)}' },
  { id: 'fx-ui-20', cat: 'ui', name: 'Cinema Zoom', css: '.fx-ui-20{transition:transform .32s cubic-bezier(.22,1,.36,1),box-shadow .32s}.fx-ui-20:hover{transform:scale(1.035);box-shadow:0 16px 32px -10px rgba(99,102,241,.35)}' },
];

const ANIMATIONS_100_CSS = ANIMATIONS_100.map((a) => a.css).join('\n');

const THINKING_PHASES = [
  'Đang kết nối Gemini...',
  'Đang phân tích ngữ cảnh...',
  'Đang tổng hợp câu trả lời...',
];

const INTELLIGENCE_MODES = [
  {
    id: 'balanced',
    label: 'Thông minh',
    desc: 'Cân bằng tốc độ và độ sâu phân tích',
    thinkingLevel: 'MEDIUM',
    tempOverride: null,
    twoPass: false,
  },
  {
    id: 'deep',
    label: 'Suy luận sâu',
    desc: 'Kích hoạt Thinking mức cao để giải bài toán, code & chiến lược phức tạp',
    thinkingLevel: 'HIGH',
    tempOverride: 0.45,
    twoPass: false,
  },
  {
    id: 'verify',
    label: 'Siêu kiểm chứng 2 vòng',
    desc: 'AI tự viết nháp, tự phản biện tìm lỗ hổng rồi tổng hợp bản hoàn hảo nhất',
    thinkingLevel: 'HIGH',
    tempOverride: 0.35,
    twoPass: true,
  },
  {
    id: 'fast',
    label: 'Phản hồi nhanh',
    desc: 'Tối ưu độ trễ thấp cho câu hỏi ngắn gọn',
    thinkingLevel: 'LOW',
    tempOverride: null,
    twoPass: false,
  },
];

const SYSTEM_PRESETS = [
  {
    id: 'assistant',
    name: 'Trợ lý Siêu thông minh',
    prompt:
      'Bạn là một chuyên gia tư duy phản biện và giải quyết vấn đề ở đẳng cấp cao nhất. Khi trả lời: (1) Phân tích bản chất cốt lõi vấn đề thay vì trả lời hời hợt; (2) Kiểm tra kỹ logic, số liệu, trường hợp ngoại lệ và lỗi tiềm ẩn trước khi kết luận; (3) Khi viết code, luôn đưa mã hoàn chỉnh, chạy được ngay, sạch và tối ưu; (4) Trình bày sắc nét, đi thẳng vào trọng tâm bằng tiếng Việt rõ ràng, dễ hành động.',
  },
  {
    id: 'strategist',
    name: 'Chiến lược & Suy luận sâu',
    prompt:
      'Bạn là cố vấn chiến lược và chuyên gia tư duy hệ thống (First Principles). Hãy mổ xẻ mọi vấn đề thành các thành phần gốc, đánh giá ưu/nhược điểm, rủi ro, các phương án thay thế và đưa ra khuyến nghị tối ưu có căn cứ rõ ràng.',
  },
  {
    id: 'coder',
    name: 'Lập trình viên Principal',
    prompt:
      'Bạn là Principal Software Engineer. Luôn thiết kế kiến trúc sạch, kiểm tra edge-cases, bảo mật, hiệu năng và viết mã hoàn chỉnh không bỏ sót. Giải thích ngắn gọn các quyết định kỹ thuật quan trọng bằng tiếng Việt.',
  },
  {
    id: 'writer',
    name: 'Biên tập viên cao cấp',
    prompt:
      'Bạn là biên tập viên chuyên nghiệp. Giúp viết, chỉnh sửa và trau chuốt câu chữ tự nhiên, sắc bén, giàu sức thuyết phục, đúng ngữ cảnh và giọng điệu.',
  },
  {
    id: 'tutor',
    name: 'Gia sư khai phóng',
    prompt:
      'Bạn là gia sư xuất sắc. Giải thích các khái niệm phức tạp bằng tư duy trực quan từng bước, dùng ví dụ thực tế gần gũi và kiểm tra điểm dễ hiểu nhầm.',
  },
];

const STARTER_PROMPTS = [
  {
    icon: Code2,
    title: 'Viết component React',
    subtitle: 'Tạo hook quản lý debounce và fetch dữ liệu có hủy request',
    prompt: 'Viết cho tôi một custom React hook useDebounce và ví dụ gọi API tìm kiếm có hỗ trợ AbortController.',
  },
  {
    icon: Lightbulb,
    title: 'Lên ý tưởng sản phẩm',
    subtitle: 'Brainstorm tính năng MVP cho ứng dụng học tiếng Anh',
    prompt: 'Hãy đề xuất 5 tính năng MVP đột phá nhưng dễ triển khai cho một ứng dụng học giao tiếp tiếng Anh tích hợp AI.',
  },
  {
    icon: FileText,
    title: 'Soạn email chuyên nghiệp',
    subtitle: 'Gửi báo cáo tiến độ dự án ngắn gọn cho quản lý',
    prompt: 'Giúp tôi soạn một email ngắn gọn, chuyên nghiệp gửi quản lý để cập nhật tiến độ sprint tuần này và nêu 1 rủi ro cần hỗ trợ.',
  },
  {
    icon: Zap,
    title: 'Giải thích kiến trúc AI',
    subtitle: 'So sánh RAG và Fine-tuning một cách trực quan',
    prompt: 'Giải thích ngắn gọn sự khác biệt giữa RAG và Fine-tuning, kèm bảng so sánh và ví dụ thực tế.',
  },
];

const SLASH_COMMANDS = [
  { cmd: '/tomtat', label: 'Tóm tắt nội dung', template: 'Hãy tóm tắt ngắn gọn các ý chính của đoạn văn sau thành gạch đầu dòng:\n\n' },
  { cmd: '/dich', label: 'Dịch Việt ↔ Anh tự nhiên', template: 'Hãy dịch đoạn sau sang tiếng Anh (hoặc tiếng Việt nếu là tiếng Anh) thật tự nhiên và giữ nguyên sắc thái:\n\n' },
  { cmd: '/reviewcode', label: 'Review & tối ưu code', template: 'Hãy review đoạn code sau, chỉ ra lỗi tiềm ẩn, vấn đề hiệu năng và đề xuất phiên bản tối ưu:\n\n```\n\n```' },
  { cmd: '/email', label: 'Soạn email chuyên nghiệp', template: 'Hãy soạn một email lịch sự, súc tích với mục đích: ' },
  { cmd: '/giaithich', label: 'Giải thích đơn giản (ELI5)', template: 'Hãy giải thích khái niệm sau theo cách thật dễ hiểu kèm ví dụ thực tế: ' },
  { cmd: '/bang', label: 'Lập bảng so sánh', template: 'Hãy lập bảng so sánh chi tiết ưu/nhược điểm giữa: ' },
  { cmd: '/taoanh', label: 'Tạo ảnh AI ngay trong chat', template: '/taoanh ' },
  { cmd: '/taofile', label: 'Tạo & đóng gói mọi loại file (.zip, .pdf, .doc, .xls...)', template: '/taofile ' },
  { cmd: '/hoc', label: 'Tạo bộ Flashcard & Trắc nghiệm AI từ chủ đề bất kỳ', template: '/hoc ' },
];

const FOLLOWUP_CHIPS = [
  { label: 'Tóm tắt ngắn gọn', prompt: 'Hãy tóm tắt lại câu trả lời trên thật ngắn gọn trong 3 gạch đầu dòng.' },
  { label: 'Giải thích sâu hơn', prompt: 'Hãy giải thích chi tiết hơn và phân tích các trường hợp ngoại lệ của câu trả lời trên.' },
  { label: 'Cho ví dụ thực tế', prompt: 'Hãy đưa thêm 2 ví dụ thực tế cụ thể minh họa cho câu trả lời trên.' },
];

const DEFAULT_SAVED_PROMPTS = [
  {
    id: 'p_1',
    title: 'Tối ưu prompt AI',
    content: 'Hãy viết lại prompt sau sao cho rõ ràng, có vai trò, ngữ cảnh và định dạng đầu ra chuẩn xác hơn:\n\n',
  },
  {
    id: 'p_2',
    title: 'Phân tích ưu & nhược điểm',
    content: 'Hãy phân tích khách quan ưu điểm, nhược điểm và rủi ro cần lưu ý của phương án sau:\n\n',
  },
];

const STORAGE_KEYS = {
  CONVERSATIONS: 'gemini_react_chat_conversations_v1',
  SETTINGS: 'gemini_react_chat_settings_v1',
  THEME: 'gemini_react_chat_theme_v1',
  DISPLAY: 'gemini_react_chat_display_v1',
  PROMPTS: 'gemini_react_chat_prompts_v1',
  AGENT_NOTES: 'gemini_react_chat_agent_notes_v1',
  GLOBAL_MEMORIES: 'gemini_react_chat_global_memories_v1',
};

const AGENT_TOOL_CATALOG = [
  {
    name: 'get_current_time',
    label: 'Xem ngày giờ hiện tại',
    desc: 'Lấy thời gian thực, thứ trong tuần và múi giờ của người dùng.',
    icon: Clock,
    declaration: {
      name: 'get_current_time',
      description: 'Lấy ngày, giờ, thứ trong tuần và múi giờ hiện tại của hệ thống.',
      parameters: { type: 'OBJECT', properties: {} },
    },
  },
  {
    name: 'calculate_math',
    label: 'Máy tính toán học',
    desc: 'Tính toán chính xác biểu thức số học, lũy thừa, căn bậc hai, lãi kép.',
    icon: Calculator,
    declaration: {
      name: 'calculate_math',
      description: 'Tính giá trị biểu thức toán học (hỗ trợ +, -, *, /, ^, (), sqrt, pow, abs, round, sin, cos, log).',
      parameters: {
        type: 'OBJECT',
        properties: {
          expression: {
            type: 'STRING',
            description: 'Biểu thức toán học cần tính, ví dụ: "50000000 * pow(1 + 0.07, 5)" hoặc "(1250 + 340) / 12"',
          },
        },
        required: ['expression'],
      },
    },
  },
  {
    name: 'manage_notes',
    label: 'Quản lý Ghi chú & Việc cần làm',
    desc: 'Agent có thể xem, thêm hoặc xóa ghi chú trong Agent Workspace.',
    icon: StickyNote,
    declaration: {
      name: 'manage_notes',
      description: 'Quản lý danh sách ghi chú và việc cần làm của người dùng trong ứng dụng.',
      parameters: {
        type: 'OBJECT',
        properties: {
          action: {
            type: 'STRING',
            description: 'Hành động: "list" (xem tất cả), "add" (thêm mới), hoặc "delete" (xóa theo id).',
          },
          text: {
            type: 'STRING',
            description: 'Nội dung ghi chú (bắt buộc khi action là "add").',
          },
          note_id: {
            type: 'STRING',
            description: 'ID ghi chú cần xóa (dùng khi action là "delete").',
          },
        },
        required: ['action'],
      },
    },
  },
  {
    name: 'fetch_wikipedia_summary',
    label: 'Tra cứu Wikipedia',
    desc: 'Tra cứu tóm tắt kiến thức trực tiếp từ Wikipedia (tiếng Việt hoặc Anh).',
    icon: BookOpen,
    declaration: {
      name: 'fetch_wikipedia_summary',
      description: 'Tra cứu bài viết tóm tắt từ Wikipedia theo từ khóa.',
      parameters: {
        type: 'OBJECT',
        properties: {
          query: {
            type: 'STRING',
            description: 'Tên chủ đề hoặc thực thể cần tra cứu trên Wikipedia.',
          },
          lang: {
            type: 'STRING',
            description: 'Mã ngôn ngữ Wikipedia: "vi" hoặc "en" (mặc định "vi").',
          },
        },
        required: ['query'],
      },
    },
  },
  {
    name: 'generate_chart_data',
    label: 'Vẽ biểu đồ trực quan',
    desc: 'Tạo biểu đồ cột trực tiếp ngay trong tin nhắn trả lời của AI.',
    icon: BarChart3,
    declaration: {
      name: 'generate_chart_data',
      description: 'Tạo biểu đồ cột hiển thị trực tiếp trong khung chat cho người dùng.',
      parameters: {
        type: 'OBJECT',
        properties: {
          title: { type: 'STRING', description: 'Tiêu đề biểu đồ.' },
          unit: { type: 'STRING', description: 'Đơn vị đo (ví dụ: "triệu VND", "%", "người").' },
          labels: {
            type: 'ARRAY',
            items: { type: 'STRING' },
            description: 'Danh sách nhãn trục X (tối đa 10 mục).',
          },
          values: {
            type: 'ARRAY',
            items: { type: 'NUMBER' },
            description: 'Danh sách giá trị số tương ứng với từng nhãn.',
          },
        },
        required: ['title', 'labels', 'values'],
      },
    },
  },
  {
    name: 'analyze_text_stats',
    label: 'Phân tích văn bản',
    desc: 'Đếm chính xác số từ, ký tự, số câu và thời gian đọc ước tính.',
    icon: FileText,
    declaration: {
      name: 'analyze_text_stats',
      description: 'Phân tích thống kê văn bản (số từ, số ký tự, số câu, thời gian đọc).',
      parameters: {
        type: 'OBJECT',
        properties: {
          text: { type: 'STRING', description: 'Đoạn văn bản cần thống kê.' },
        },
        required: ['text'],
      },
    },
  },
  {
    name: 'browse_webpage',
    label: 'Truy cập & Đọc mọi trang web',
    desc: 'Mở và trích xuất nội dung, tiêu đề, liên kết trực tiếp từ bất kỳ đường dẫn URL công khai nào (đa tầng chống lỗi CORS).',
    icon: Globe,
    declaration: {
      name: 'browse_webpage',
      description: 'Truy cập bất kỳ trang web công khai nào theo URL để đọc nội dung văn bản, tiêu đề, thông tin và các liên kết trên trang.',
      parameters: {
        type: 'OBJECT',
        properties: {
          url: {
            type: 'STRING',
            description: 'Đường dẫn URL đầy đủ của trang web cần truy cập (ví dụ: https://vnexpress.net hoặc https://github.com/...).',
          },
          extract_mode: {
            type: 'STRING',
            description: 'Chế độ trích xuất: "summary" (tóm gọn ~4500 ký tự), "full_text" (đầy đủ ~9000 ký tự), hoặc "links" (ưu tiên danh sách liên kết trên trang).',
          },
        },
        required: ['url'],
      },
    },
  },
  {
    name: 'search_web_live',
    label: 'Tìm kiếm Internet trực tiếp',
    desc: 'Tìm kiếm thông tin mới nhất và các đường dẫn trang web thực tế trên Internet để Agent tiếp tục truy cập sâu hơn.',
    icon: Search,
    declaration: {
      name: 'search_web_live',
      description: 'Tìm kiếm thông tin trực tiếp trên Internet theo từ khóa để lấy dữ liệu mới nhất và danh sách URL thực tế.',
      parameters: {
        type: 'OBJECT',
        properties: {
          query: {
            type: 'STRING',
            description: 'Từ khóa hoặc câu hỏi cần tìm kiếm trên Internet.',
          },
        },
        required: ['query'],
      },
    },
  },
  {
    name: 'control_app_settings',
    label: 'Tự động bật/tắt tính năng & Chỉnh Cài đặt',
    desc: 'Cho phép AI tự động đổi giao diện Sáng/Tối, màu nhấn, cỡ chữ, hiệu ứng Siri, chuyển model, chỉnh Temperature/Top-P/Giọng điệu, bật/tắt Agent/Memory/Web Search hoặc mở các Studio.',
    icon: Sliders,
    declaration: {
      name: 'control_app_settings',
      description: 'Tự động bật/tắt tính năng hoặc thay đổi bất kỳ cài đặt nào của ứng dụng theo yêu cầu người dùng (giao diện, màu nhấn, cỡ chữ, hiệu ứng Siri, model AI, hồ sơ AI, temperature, topP, giọng điệu, chế độ Agent/Ảnh/Web/Trí nhớ, mở Studio...).',
      parameters: {
        type: 'OBJECT',
        properties: {
          theme: { type: 'STRING', description: '"dark" hoặc "light"' },
          accent: { type: 'STRING', description: 'Màu nhấn: "blue", "violet", "emerald", "rose", "amber", "cyan", "mono"' },
          fontSize: { type: 'STRING', description: 'Cỡ chữ: "sm", "md", "lg"' },
          density: { type: 'STRING', description: 'Mật độ: "cozy" hoặc "compact"' },
          animations: { type: 'BOOLEAN', description: 'Bật hoặc tắt hiệu ứng chuyển động' },
          typingSpeed: { type: 'STRING', description: 'Tốc độ hiện từng chữ: "slow", "smooth", "fast", "instant"' },
          siriEdgeGlow: { type: 'BOOLEAN', description: 'Bật/tắt viền sáng Siri Edge Glow' },
          siriDynamicIsland: { type: 'BOOLEAN', description: 'Bật/tắt Dynamic Island AI' },
          focusMode: { type: 'BOOLEAN', description: 'Bật/tắt chế độ tập trung (ẩn thanh bên)' },
          model: { type: 'STRING', description: 'ID model Gemini muốn chuyển sang (vd: "gemini-3.8-flash", "gemini-4-hydrogen", "gemini-3.5-flash-lite")' },
          intelligenceMode: { type: 'STRING', description: '"smart", "deep", "verify", hoặc "fast"' },
          aiProfile: { type: 'STRING', description: 'Áp dụng nhanh hồ sơ AI: "balanced", "coder", "researcher", "creative", "strategist", "tutor"' },
          temperature: { type: 'NUMBER', description: 'Temperature từ 0.0 đến 2.0' },
          topP: { type: 'NUMBER', description: 'Top-P từ 0.1 đến 1.0' },
          topK: { type: 'NUMBER', description: 'Top-K từ 1 đến 100' },
          aiTone: { type: 'STRING', description: '"natural", "direct", "academic", "friendly", "creative", "witty"' },
          responseLength: { type: 'STRING', description: '"concise", "balanced", "detailed", "comprehensive"' },
          responseFormat: { type: 'STRING', description: '"markdown", "bullets", "table", "code_only", "json"' },
          responseLanguage: { type: 'STRING', description: '"auto", "vi", "en", "bilingual"' },
          safetyLevel: { type: 'STRING', description: '"standard", "strict", "relaxed", "none"' },
          enableAgentMode: { type: 'BOOLEAN', description: 'Bật/tắt chế độ AI Agent' },
          enableWebSearch: { type: 'BOOLEAN', description: 'Bật/tắt tìm kiếm Web' },
          enableImageMode: { type: 'BOOLEAN', description: 'Bật/tắt chế độ Tạo ảnh AI trong chat' },
          enableGlobalMemory: { type: 'BOOLEAN', description: 'Bật/tắt Trí nhớ liên cuộc trò chuyện' },
          openPanel: { type: 'STRING', description: 'Mở ngay một giao diện: "settings", "file_studio", "image_studio", "live_voice", "study_studio", "agent_workspace", "arena", "anim_studio", "memory", "prompt_lib", "cmd_palette", "new_chat"' },
          settingsTab: { type: 'STRING', description: 'Tab cần mở khi openPanel="settings": "api", "intel", "deep_ai", "display", "applefx", "agent_img", "memory"' },
        },
      },
    },
  },
];

const CUSTOM_ANIMATION_CSS = `
@keyframes msgEnter {
  0% { opacity: 0; transform: translateY(14px) scale(0.985); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes modalPop {
  0% { opacity: 0; transform: translateY(12px) scale(0.95); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes toastIn {
  0% { opacity: 0; transform: translateY(16px) scale(0.94); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes floatSlow {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-6px) rotate(2deg); }
}
@keyframes auroraDrift {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.45; }
  50% { transform: translate(24px, -18px) scale(1.08); opacity: 0.7; }
}
@keyframes shimmerWave {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes cursorBlink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}
.anim-msg { animation: msgEnter 0.34s cubic-bezier(0.22, 1, 0.36, 1) both; }
.anim-modal { animation: modalPop 0.26s cubic-bezier(0.22, 1, 0.36, 1) both; }
.anim-toast { animation: toastIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) both; }
.anim-float { animation: floatSlow 4.2s ease-in-out infinite; }
.anim-aurora { animation: auroraDrift 11s ease-in-out infinite; }
.anim-aurora-alt { animation: auroraDrift 14s ease-in-out infinite reverse; }
.anim-cursor { animation: cursorBlink 0.9s steps(1) infinite; }
.anim-shimmer {
  background-size: 200% 100%;
  animation: shimmerWave 1.6s linear infinite;
}
@keyframes spinRing {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
@keyframes waveBar {
  0%, 100% { transform: scaleY(0.32); opacity: 0.55; }
  50% { transform: scaleY(1); opacity: 1; }
}
@keyframes sweepBar {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(300%); }
}
@keyframes aiAuraPulse {
  0%, 100% { box-shadow: 0 0 0 1px rgba(99, 102, 241, 0.25), 0 8px 26px -6px rgba(59, 130, 246, 0.22); }
  50% { box-shadow: 0 0 0 1.5px rgba(139, 92, 246, 0.5), 0 12px 34px -4px rgba(139, 92, 246, 0.34); }
}
@keyframes cyberPulse {
  0%, 100% { box-shadow: 0 0 0 1px rgba(6, 182, 212, 0.35), 0 0 22px -4px rgba(59, 130, 246, 0.32); }
  50% { box-shadow: 0 0 0 2px rgba(168, 85, 247, 0.65), 0 0 34px -2px rgba(236, 72, 153, 0.42); }
}
@keyframes completeShine {
  0% { transform: translateX(-120%) skewX(-22deg); opacity: 0; }
  25% { opacity: 0.55; }
  100% { transform: translateX(260%) skewX(-22deg); opacity: 0; }
}
@keyframes phaseFade {
  0% { opacity: 0; transform: translateY(4px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes caretGlow {
  0%, 100% { opacity: 1; transform: scaleY(1); }
  50% { opacity: 0.35; transform: scaleY(0.88); }
}
.anim-spin-ring { animation: spinRing 2.1s linear infinite; }
.anim-wave-bar { transform-origin: bottom; animation: waveBar 1.05s ease-in-out infinite; }
.anim-sweep-bar { animation: sweepBar 1.65s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
.anim-ai-aurora { animation: aiAuraPulse 2.4s ease-in-out infinite; }
.anim-ai-cyber { animation: cyberPulse 1.5s ease-in-out infinite; }
.anim-complete-shine { animation: completeShine 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
.anim-phase-fade { animation: phaseFade 0.35s ease-out both; }
.anim-caret-glow { animation: caretGlow 0.85s ease-in-out infinite; }
@keyframes charFade {
  0% { opacity: 0.25; filter: blur(1.5px); }
  100% { opacity: 1; filter: blur(0px); }
}
.anim-char-fade { animation: charFade 0.18s ease-out both; }
@keyframes appleEdgeFlow {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes siriOrbSpin {
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.14); }
  100% { transform: rotate(360deg) scale(1); }
}
@keyframes siriOrbSpinRev {
  0% { transform: rotate(360deg) scale(1.08); }
  50% { transform: rotate(180deg) scale(0.92); }
  100% { transform: rotate(0deg) scale(1.08); }
}
@keyframes siriWave {
  0%, 100% { transform: scaleY(0.28); }
  50% { transform: scaleY(1); }
}
@keyframes islandSpring {
  0% { opacity: 0; transform: translate(-50%, -18px) scale(0.84); }
  70% { opacity: 1; transform: translate(-50%, 2px) scale(1.03); }
  100% { opacity: 1; transform: translate(-50%, 0) scale(1); }
}
@keyframes writingToolsSweep {
  0% { transform: translateX(-130%) skewX(-18deg); opacity: 0; }
  30% { opacity: 0.7; }
  100% { transform: translateX(260%) skewX(-18deg); opacity: 0; }
}
.apple-edge-glow {
  background: linear-gradient(120deg, #ff5e9c, #bc6ff1, #569dff, #38e8c6, #ffbe55, #ff5e9c);
  background-size: 300% 300%;
  animation: appleEdgeFlow 4.2s ease-in-out infinite;
}
.siri-orb-layer-1 { animation: siriOrbSpin 4.4s linear infinite; }
.siri-orb-layer-2 { animation: siriOrbSpinRev 5.6s linear infinite; }
.siri-wave-bar { transform-origin: center; animation: siriWave 0.9s ease-in-out infinite; }
.dynamic-island-enter { animation: islandSpring 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
.writing-tools-sweep { animation: writingToolsSweep 1.25s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
.liquid-glass-composer {
  position: relative;
}
.liquid-glass-composer::before {
  content: '';
  position: absolute;
  inset: -1.5px;
  border-radius: 17px;
  padding: 1.5px;
  background: linear-gradient(120deg, rgba(255,94,156,0.65), rgba(188,111,241,0.65), rgba(86,157,255,0.65), rgba(56,232,198,0.65), rgba(255,190,85,0.65));
  background-size: 300% 300%;
  animation: appleEdgeFlow 5s ease-in-out infinite;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  opacity: 0.85;
}
*, *::before, *::after {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
*::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
  background: transparent;
}
`;

function safeGetStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
}

function createNewConversation() {
  return {
    id: 'conv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
    title: 'Cuộc trò chuyện mới',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    messages: [],
  };
}

function copyTextFallback(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
  }
  return Promise.resolve(legacyCopy(text));
}

function legacyCopy(text) {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  } catch {
    // Ignore
  }
}

function stripMarkdown(md) {
  return String(md || '')
    .replace(/```[\s\S]*?```/g, ' đoạn mã ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/#{1,6}\s+/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[|>-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatFileSize(bytes) {
  if (!bytes) return '0 B';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function formatTime(ts) {
  try {
    return new Date(ts).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function CodeBlock({ language, code, isDark, onCopy }) {
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const langLower = (language || '').toLowerCase();
  const canPreview =
    langLower === 'html' ||
    langLower === 'svg' ||
    (langLower === '' && /<(html|div|svg|section|main|button|style)/i.test(code));

  const previewDoc = useMemo(() => {
    if (!canPreview) return '';
    if (langLower === 'svg' || code.trim().startsWith('<svg')) {
      return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#09090b;color:#fff;font-family:system-ui,sans-serif;}</style></head><body>${code}</body></html>`;
    }
    if (/<html/i.test(code)) return code;
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:16px;font-family:system-ui,-apple-system,sans-serif;}</style></head><body>${code}</body></html>`;
  }, [canPreview, code, langLower]);

  const handleCopy = () => {
    copyTextFallback(code);
    setCopied(true);
    if (onCopy) onCopy('Đã sao chép đoạn mã');
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={`my-3 overflow-hidden rounded-xl border text-sm transition-shadow hover:shadow-md ${
        isDark ? 'border-zinc-700/80 bg-zinc-950' : 'border-zinc-200 bg-zinc-900 text-zinc-100'
      }`}
    >
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/90 px-3.5 py-2 text-xs text-zinc-400">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          </span>
          <span className="ml-1 font-mono uppercase tracking-wider">{language || 'code'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {canPreview && (
            <button
              type="button"
              onClick={() => setShowPreview((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 transition active:scale-95 ${
                showPreview
                  ? 'bg-blue-600 text-white'
                  : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              <Play className="h-3 w-3" />
              <span>{showPreview ? 'Xem mã' : 'Xem trước'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-zinc-300 transition active:scale-95 hover:bg-zinc-800 hover:text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Đã chép' : 'Sao chép'}</span>
          </button>
        </div>
      </div>
      {showPreview && canPreview ? (
        <div className="bg-white">
          <iframe
            title="Live HTML Preview"
            srcDoc={previewDoc}
            sandbox="allow-scripts"
            className="h-72 w-full border-0"
          />
        </div>
      ) : (
        <pre className="overflow-x-auto p-3.5 font-mono text-[13px] leading-relaxed text-zinc-100">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}

function renderInlineFormatting(text, isDark) {
  const parts = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\))/g;
  let lastIndex = 0;
  let match;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(<React.Fragment key={keyIdx++}>{text.slice(lastIndex, match.index)}</React.Fragment>);
    }
    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={keyIdx++}
          className={`rounded-md px-1.5 py-0.5 font-mono text-[0.88em] ${
            isDark ? 'bg-zinc-800 text-sky-300' : 'bg-zinc-200/80 text-zinc-900'
          }`}
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={keyIdx++} className="font-semibold">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={keyIdx++} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (match[2] && match[3]) {
      parts.push(
        <a
          key={keyIdx++}
          href={match[3]}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 underline decoration-blue-500/40 underline-offset-2 hover:text-blue-400"
        >
          {match[2]}
        </a>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(<React.Fragment key={keyIdx++}>{text.slice(lastIndex)}</React.Fragment>);
  }
  return parts;
}

function parseTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function isTableSeparator(line) {
  return /^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line);
}

function MarkdownContent({ content, isDark, onCopy, fontSizeClass, isStreaming, animationsEnabled, aiEffectStyle = 'aurora', accentGradient = 'from-blue-500 to-indigo-500' }) {
  if (!content) return null;

  const segments = [];
  const fenceRegex = /```([\w+-]*)\n?([\s\S]*?)```/g;
  let lastIndex = 0;
  let match;

  while ((match = fenceRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', value: content.slice(lastIndex, match.index) });
    }
    segments.push({ type: 'code', lang: match[1] || '', value: match[2].replace(/\n$/, '') });
    lastIndex = fenceRegex.lastIndex;
  }
  if (lastIndex < content.length) {
    segments.push({ type: 'text', value: content.slice(lastIndex) });
  }

  return (
    <div className={`space-y-2 break-words ${fontSizeClass}`}>
      {segments.map((seg, idx) => {
        if (seg.type === 'code') {
          return <CodeBlock key={idx} language={seg.lang} code={seg.value} isDark={isDark} onCopy={onCopy} />;
        }

        const lines = seg.value.split('\n');
        const blocks = [];
        let listItems = [];
        let listType = null;

        const flushList = () => {
          if (listItems.length > 0) {
            const ListTag = listType === 'ol' ? 'ol' : 'ul';
            blocks.push(
              <ListTag
                key={`list_${blocks.length}`}
                className={`my-2 space-y-1 pl-5 ${listType === 'ol' ? 'list-decimal' : 'list-disc'}`}
              >
                {listItems.map((item, i) => (
                  <li key={i}>{renderInlineFormatting(item, isDark)}</li>
                ))}
              </ListTag>
            );
            listItems = [];
            listType = null;
          }
        };

        for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
          const line = lines[lineIdx].trimEnd();

          // Markdown Table detection
          if (
            line.includes('|') &&
            lineIdx + 1 < lines.length &&
            isTableSeparator(lines[lineIdx + 1])
          ) {
            flushList();
            const headers = parseTableRow(line);
            const rows = [];
            lineIdx += 2;
            while (lineIdx < lines.length && lines[lineIdx].includes('|') && lines[lineIdx].trim()) {
              rows.push(parseTableRow(lines[lineIdx]));
              lineIdx++;
            }
            lineIdx--;
            blocks.push(
              <div
                key={`tbl_${lineIdx}`}
                className={`my-3 overflow-x-auto rounded-xl border ${
                  isDark ? 'border-zinc-800' : 'border-zinc-200'
                }`}
              >
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead className={isDark ? 'bg-zinc-800/80 text-zinc-200' : 'bg-zinc-100 text-zinc-800'}>
                    <tr>
                      {headers.map((h, hIdx) => (
                        <th key={hIdx} className="px-3.5 py-2.5 font-semibold">
                          {renderInlineFormatting(h, isDark)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className={`divide-y ${isDark ? 'divide-zinc-800/80' : 'divide-zinc-200/80'}`}>
                    {rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={`transition-colors ${
                          isDark ? 'hover:bg-zinc-800/40' : 'hover:bg-zinc-50'
                        }`}
                      >
                        {headers.map((_, cIdx) => (
                          <td key={cIdx} className="px-3.5 py-2">
                            {renderInlineFormatting(row[cIdx] || '', isDark)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
            continue;
          }

          if (/^\s*---+\s*$/.test(line)) {
            flushList();
            blocks.push(
              <hr
                key={`hr_${lineIdx}`}
                className={`my-3 border-t ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}
              />
            );
            continue;
          }

          const ulMatch = line.match(/^\s*[-*•]\s+(.*)$/);
          const olMatch = line.match(/^\s*\d+\.\s+(.*)$/);
          const headingMatch = line.match(/^(#{1,3})\s+(.*)$/);
          const quoteMatch = line.match(/^>\s?(.*)$/);

          if (ulMatch) {
            if (listType && listType !== 'ul') flushList();
            listType = 'ul';
            listItems.push(ulMatch[1]);
          } else if (olMatch) {
            if (listType && listType !== 'ol') flushList();
            listType = 'ol';
            listItems.push(olMatch[1]);
          } else {
            flushList();
            if (!line.trim()) continue;

            if (headingMatch) {
              const level = headingMatch[1].length;
              const sizeClass =
                level === 1
                  ? 'text-lg font-semibold mt-3'
                  : level === 2
                  ? 'text-base font-semibold mt-2.5'
                  : 'text-[15px] font-semibold mt-2';
              blocks.push(
                <div key={`h_${lineIdx}`} className={sizeClass}>
                  {renderInlineFormatting(headingMatch[2], isDark)}
                </div>
              );
            } else if (quoteMatch) {
              blocks.push(
                <blockquote
                  key={`q_${lineIdx}`}
                  className={`border-l-2 pl-3 italic ${
                    isDark ? 'border-zinc-600 text-zinc-300' : 'border-zinc-300 text-zinc-600'
                  }`}
                >
                  {renderInlineFormatting(quoteMatch[1], isDark)}
                </blockquote>
              );
            } else {
              blocks.push(<p key={`p_${lineIdx}`}>{renderInlineFormatting(line, isDark)}</p>);
            }
          }
        }
        flushList();

        return <React.Fragment key={idx}>{blocks}</React.Fragment>;
      })}
      {isStreaming && (
        <span
          className={`ml-1 inline-block align-middle rounded-full bg-gradient-to-b ${accentGradient} ${
            aiEffectStyle === 'cyber'
              ? 'h-4 w-2 shadow-[0_0_10px_rgba(99,102,241,0.9)]'
              : aiEffectStyle === 'aurora'
              ? 'h-4 w-1.5 shadow-[0_0_8px_rgba(99,102,241,0.7)]'
              : 'h-4 w-1'
          } ${animationsEnabled ? 'anim-caret-glow' : ''}`}
        />
      )}
    </div>
  );
}

function TypewriterMarkdown({
  content,
  shouldAnimate,
  isStreaming,
  animationsEnabled,
  typingSpeed = 'normal',
  isDark,
  onCopy,
  fontSizeClass,
  aiEffectStyle,
  accentGradient,
  onTypingComplete,
}) {
  const [displayedLen, setDisplayedLen] = useState(() =>
    shouldAnimate && animationsEnabled ? 0 : (content || '').length
  );
  const targetLenRef = useRef((content || '').length);
  const displayedLenRef = useRef(displayedLen);
  const isStreamingRef = useRef(isStreaming);
  const onCompleteRef = useRef(onTypingComplete);
  const completedNotifiedRef = useRef(false);

  targetLenRef.current = (content || '').length;
  isStreamingRef.current = isStreaming;
  onCompleteRef.current = onTypingComplete;

  useEffect(() => {
    const targetLen = (content || '').length;
    if (!shouldAnimate || !animationsEnabled) {
      displayedLenRef.current = targetLen;
      setDisplayedLen(targetLen);
      return;
    }
    if (displayedLenRef.current > targetLen) {
      displayedLenRef.current = targetLen;
      setDisplayedLen(targetLen);
    }
  }, [content, shouldAnimate, animationsEnabled]);

  useEffect(() => {
    if (!shouldAnimate || !animationsEnabled) return;

    let rafId = null;
    let lastTime = 0;
    let carry = 0;
    const speedCfg = TYPEWRITER_SPEEDS[typingSpeed] || TYPEWRITER_SPEEDS.normal;

    const tick = (now) => {
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.08, (now - lastTime) / 1000);
      lastTime = now;

      const target = targetLenRef.current;
      const current = displayedLenRef.current;
      const remaining = target - current;

      if (remaining > 0) {
        completedNotifiedRef.current = false;
        const adaptiveBoost =
          remaining > 180 ? remaining * 1.35 : remaining > 60 ? remaining * 0.6 : 0;
        const cps = speedCfg.baseCharsPerSec + adaptiveBoost;
        carry += cps * dt;
        const advance = Math.floor(carry);
        if (advance > 0) {
          carry -= advance;
          const next = Math.min(target, current + advance);
          displayedLenRef.current = next;
          setDisplayedLen(next);
        }
      } else if (!isStreamingRef.current && target > 0 && !completedNotifiedRef.current) {
        completedNotifiedRef.current = true;
        if (onCompleteRef.current) onCompleteRef.current();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [shouldAnimate, animationsEnabled, typingSpeed]);

  const fullText = content || '';
  const isActivelyTyping = shouldAnimate && animationsEnabled && displayedLen < fullText.length;
  const visibleText = shouldAnimate && animationsEnabled ? fullText.slice(0, displayedLen) : fullText;

  return (
    <div className="relative">
      <MarkdownContent
        content={visibleText}
        isDark={isDark}
        onCopy={onCopy}
        fontSizeClass={fontSizeClass}
        isStreaming={isStreaming || isActivelyTyping}
        animationsEnabled={animationsEnabled}
        aiEffectStyle={aiEffectStyle}
        accentGradient={accentGradient}
      />
      {isActivelyTyping && !isStreaming && (
        <div className="mt-2 flex justify-end">
          <button
            type="button"
            onClick={() => {
              setDisplayedLen(fullText.length);
              if (!completedNotifiedRef.current) {
                completedNotifiedRef.current = true;
                if (onTypingComplete) onTypingComplete();
              }
            }}
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition active:scale-95 ${
              isDark
                ? 'border-zinc-700 bg-zinc-800/80 text-zinc-300 hover:bg-zinc-700'
                : 'border-zinc-200 bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
            }`}
          >
            Hiện ngay ({Math.round((displayedLen / Math.max(1, fullText.length)) * 100)}%)
          </button>
        </div>
      )}
    </div>
  );
}

function SiriOrb({ size = 'md', active = false }) {
  const dim =
    size === 'lg'
      ? 'h-16 w-16'
      : size === 'sm'
      ? 'h-6 w-6'
      : 'h-8 w-8';
  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-950 shadow-lg ring-1 ring-white/25 ${dim} ${
        active ? 'scale-105 shadow-[0_0_24px_rgba(188,111,241,0.65)]' : ''
      } transition-transform duration-300`}
    >
      <div
        className="siri-orb-layer-1 absolute -inset-2 rounded-full opacity-90 blur-[5px]"
        style={{
          background:
            'conic-gradient(from 0deg, #ff5e9c, #bc6ff1, #569dff, #38e8c6, #ffbe55, #ff5e9c)',
        }}
      />
      <div
        className="siri-orb-layer-2 absolute inset-0.5 rounded-full opacity-80 mix-blend-screen blur-[4px]"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, #38e8c6 0%, #569dff 45%, #ff5e9c 85%, transparent 100%)',
        }}
      />
      <div className="relative h-[58%] w-[58%] rounded-full bg-white/30 blur-[2px]" />
      <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_2px_6px_rgba(255,255,255,0.55)]" />
    </div>
  );
}

function SiriEdgeGlow({ active }) {
  if (!active) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Top / Bottom / Left / Right iridescent Apple Intelligence perimeter */}
      <div className="apple-edge-glow absolute inset-x-0 top-0 h-[3px] opacity-95" />
      <div className="apple-edge-glow absolute inset-x-0 bottom-0 h-[3px] opacity-95" />
      <div className="apple-edge-glow absolute inset-y-0 left-0 w-[3px] opacity-95" />
      <div className="apple-edge-glow absolute inset-y-0 right-0 w-[3px] opacity-95" />
      {/* Soft inner bloom halo */}
      <div
        className="absolute inset-0 rounded-none"
        style={{
          boxShadow:
            'inset 0 0 36px rgba(188, 111, 241, 0.34), inset 0 0 72px rgba(86, 157, 255, 0.22), inset 0 0 18px rgba(255, 94, 156, 0.28)',
        }}
      />
    </div>
  );
}

function DynamicIslandAI({ status, label, sublabel, isVisible }) {
  if (!isVisible) return null;
  const barDelays = ['0ms', '110ms', '220ms', '330ms', '180ms'];
  return (
    <div className="dynamic-island-enter pointer-events-none fixed left-1/2 top-3 z-40 flex items-center gap-2.5 rounded-full border border-white/15 bg-zinc-950/92 px-3.5 py-1.5 text-white shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl">
      <SiriOrb size="sm" active={status !== 'done'} />
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium tracking-tight">{label}</span>
        {sublabel && (
          <span className="font-mono text-[11px] text-zinc-400">{sublabel}</span>
        )}
      </div>
      {status === 'done' ? (
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
      ) : (
        <div className="ml-0.5 flex h-4 items-center gap-0.5">
          {barDelays.map((d, i) => (
            <span
              key={i}
              style={{ animationDelay: d }}
              className="siri-wave-bar h-3.5 w-[2.5px] rounded-full bg-gradient-to-t from-pink-400 via-violet-400 to-cyan-300"
            />
          ))}
        </div>
      )}
    </div>
  );
}

function IOSSwitch({ checked, onChange, disabled = false }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onChange}
      className={`relative inline-flex h-[26px] w-[46px] shrink-0 items-center rounded-full p-[2px] transition-colors duration-200 focus:outline-none disabled:opacity-40 ${
        checked ? 'bg-[#34C759]' : 'bg-zinc-300 dark:bg-zinc-700'
      }`}
    >
      <span
        className={`inline-block h-[22px] w-[22px] rounded-full bg-white shadow-[0_2px_5px_rgba(0,0,0,0.22)] transition-transform duration-200 ${
          checked ? 'translate-x-[20px]' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

function IOSIconBadge({ icon: Icon, bgClass }) {
  return (
    <span
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] text-white shadow-xs ${bgClass}`}
    >
      <Icon className="h-4 w-4" />
    </span>
  );
}


const FILE_FORMAT_CATALOG = [
  { id: 'zip', ext: 'zip', label: 'Gói dự án (.ZIP)', group: 'Đóng gói', mime: 'application/zip', desc: 'Nhiều file & thư mục đóng gói sẵn' },
  { id: 'xls', ext: 'xls', label: 'Excel Pro (.xls)', group: 'Văn phòng', mime: 'application/vnd.ms-excel', desc: 'Nhiều Sheet, công thức SUM/IF/AVG, đóng băng dòng, định dạng tiền' },
  { id: 'doc', ext: 'doc', label: 'Word Pro (.doc)', group: 'Văn phòng', mime: 'application/msword', desc: 'Bìa, Mục lục, Header/Footer số trang, Bảng, Callout, Chữ ký' },
  { id: 'ppt', ext: 'ppt', label: 'PowerPoint (.ppt)', group: 'Văn phòng', mime: 'application/vnd.ms-powerpoint', desc: 'Slide 16:9 chuyên nghiệp, thẻ KPI, bảng biểu & ghi chú thuyết trình' },
  { id: 'pdf', ext: 'pdf', label: 'PDF Pro (.pdf)', group: 'Tài liệu', mime: 'application/pdf', desc: 'Tài liệu A4 tiếng Việt có bảng biểu & khung nhấn' },
  { id: 'md', ext: 'md', label: 'Markdown (.md)', group: 'Tài liệu', mime: 'text/markdown', desc: 'Tài liệu kỹ thuật / ghi chú' },
  { id: 'html', ext: 'html', label: 'Trang Web (.html)', group: 'Tài liệu', mime: 'text/html', desc: 'HTML + CSS độc lập chạy ngay' },
  { id: 'txt', ext: 'txt', label: 'Văn bản (.txt)', group: 'Tài liệu', mime: 'text/plain', desc: 'Văn bản thuần UTF-8' },
  { id: 'rtf', ext: 'rtf', label: 'Rich Text (.rtf)', group: 'Tài liệu', mime: 'application/rtf', desc: 'Văn bản định dạng đa nền tảng' },
  { id: 'csv', ext: 'csv', label: 'CSV (.csv)', group: 'Dữ liệu', mime: 'text/csv', desc: 'Dữ liệu bảng UTF-8 BOM chuẩn Excel' },
  { id: 'json', ext: 'json', label: 'JSON (.json)', group: 'Dữ liệu', mime: 'application/json', desc: 'Cấu trúc dữ liệu API / cấu hình' },
  { id: 'xml', ext: 'xml', label: 'XML (.xml)', group: 'Dữ liệu', mime: 'application/xml', desc: 'Tệp cấu hình / trao đổi dữ liệu' },
  { id: 'yaml', ext: 'yaml', label: 'YAML (.yaml)', group: 'Dữ liệu', mime: 'text/yaml', desc: 'Cấu hình Docker / CI-CD / App' },
  { id: 'sql', ext: 'sql', label: 'SQL (.sql)', group: 'Dữ liệu', mime: 'application/sql', desc: 'Truy vấn & lược đồ cơ sở dữ liệu' },
  { id: 'js', ext: 'js', label: 'JavaScript (.js)', group: 'Mã nguồn', mime: 'text/javascript', desc: 'Mã nguồn JS / Node.js' },
  { id: 'ts', ext: 'ts', label: 'TypeScript (.ts)', group: 'Mã nguồn', mime: 'text/typescript', desc: 'Mã nguồn TypeScript có kiểu' },
  { id: 'py', ext: 'py', label: 'Python (.py)', group: 'Mã nguồn', mime: 'text/x-python', desc: 'Script / công cụ Python 3' },
  { id: 'css', ext: 'css', label: 'CSS (.css)', group: 'Mã nguồn', mime: 'text/css', desc: 'Bảng định kiểu giao diện' },
  { id: 'svg', ext: 'svg', label: 'Vector (.svg)', group: 'Mã nguồn', mime: 'image/svg+xml', desc: 'Đồ họa vector sắc nét' },
  { id: 'sh', ext: 'sh', label: 'Shell (.sh)', group: 'Mã nguồn', mime: 'text/x-shellscript', desc: 'Tập lệnh tự động hóa Bash' },
];

const FILE_STUDIO_PRESETS = [
  { label: 'Excel 3 Sheet + Công thức', format: 'xls', prompt: 'Tạo sổ tính Excel quản lý tài chính & doanh thu kinh doanh gồm 3 sheet: Tổng quan KPI (có công thức SUM, AVERAGE, tỷ lệ lợi nhuận), Chi tiết Doanh thu - Chi phí 12 tháng (công thức tính Lợi nhuận, IF đánh giá đạt/chưa đạt), và Phân bổ Ngân sách theo phòng ban' },
  { label: 'Word Báo cáo + Mục lục', format: 'doc', prompt: 'Soạn báo cáo kế hoạch kinh doanh năm 2027 chuẩn doanh nghiệp gồm trang bìa, mục lục tự động, tóm tắt điều hành, bảng phân tích SWOT, bảng ngân sách dự kiến, khung lưu ý rủi ro và phần ký duyệt cuối văn bản' },
  { label: 'Slide Pitch Deck (.ppt)', format: 'ppt', prompt: 'Tạo bài thuyết trình PowerPoint 7 slide giới thiệu sản phẩm AI Assistant thế hệ mới gồm slide bìa, vấn đề thị trường, giải pháp, chỉ số KPI tăng trưởng, bảng so sánh đối thủ, lộ trình và lời kêu gọi hợp tác' },
  { label: 'Web Portfolio (.zip)', format: 'zip', prompt: 'Tạo bộ mã nguồn website Portfolio cá nhân hiện đại gồm index.html, styles.css, script.js và README.md theo phong cách Apple tối giản' },
  { label: 'Báo cáo PDF Pro', format: 'pdf', prompt: 'Viết báo cáo phân tích xu hướng AI năm 2026 gồm mục tiêu, bảng so sánh các mô hình, lộ trình 4 quý và khuyến nghị hành động' },
];

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function computeCrc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZipBlob(entries) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  const now = new Date();
  const dosTime = ((now.getHours() & 0x1f) << 11) | ((now.getMinutes() & 0x3f) << 5) | ((now.getSeconds() >> 1) & 0x1f);
  const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) | (((now.getMonth() + 1) & 0x0f) << 5) | (now.getDate() & 0x1f);

  entries.forEach((entry) => {
    const cleanName = String(entry.name || 'file.txt').replace(/^\/+/, '');
    const nameBytes = encoder.encode(cleanName);
    const dataBytes = entry.bytes instanceof Uint8Array ? entry.bytes : encoder.encode(String(entry.content ?? ''));
    const crc = computeCrc32(dataBytes);
    const size = dataBytes.length;

    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // Store (no compression)
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    localHeader.set(nameBytes, 30);

    localParts.push(localHeader, dataBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralParts.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
  });

  const centralSize = centralParts.reduce((acc, p) => acc + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, eocd], { type: 'application/zip' });
}

function escapeHtmlBasic(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildVietnamesePdfBytes(title, rawText) {
  const pageW = 1190;
  const pageH = 1684;
  const marginX = 86;
  const marginTop = 104;
  const marginBottom = 96;
  const maxWidth = pageW - marginX * 2;

  const canvas = document.createElement('canvas');
  canvas.width = pageW;
  canvas.height = pageH;
  const ctx = canvas.getContext('2d');

  const lines = String(rawText || '').replace(/\r\n/g, '\n').split('\n');
  const styledLines = [];

  lines.forEach((rawLine) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      styledLines.push({ text: '', font: '400 22px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', color: '#18181b', lineH: 18, indent: 0 });
      return;
    }
    let font = '400 23px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    let color = '#1f2937';
    let lineH = 34;
    let indent = 0;
    let text = rawLine.replace(/\*\*(.*?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1');

    if (/^#\s+/.test(trimmed)) {
      text = trimmed.replace(/^#\s+/, '');
      font = '700 36px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      color = '#0f172a';
      lineH = 48;
    } else if (/^##\s+/.test(trimmed)) {
      text = trimmed.replace(/^##\s+/, '');
      font = '700 29px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      color = '#1d4ed8';
      lineH = 42;
    } else if (/^###\s+/.test(trimmed)) {
      text = trimmed.replace(/^###\s+/, '');
      font = '600 25px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      color = '#111827';
      lineH = 36;
    } else if (/^[-*•]\s+/.test(trimmed)) {
      text = '• ' + trimmed.replace(/^[-*•]\s+/, '');
      indent = 20;
    }

    ctx.font = font;
    const words = text.split(/\s+/);
    let current = '';
    words.forEach((word) => {
      const candidate = current ? current + ' ' + word : word;
      if (ctx.measureText(candidate).width > maxWidth - indent && current) {
        styledLines.push({ text: current, font, color, lineH, indent });
        current = word;
      } else {
        current = candidate;
      }
    });
    if (current) styledLines.push({ text: current, font, color, lineH, indent });
  });

  // Paginate lines
  const pages = [];
  let curPage = [];
  let curY = marginTop + 56;
  styledLines.forEach((item) => {
    if (curY + item.lineH > pageH - marginBottom) {
      pages.push(curPage);
      curPage = [];
      curY = marginTop;
    }
    curPage.push({ ...item, y: curY });
    curY += item.lineH;
  });
  if (curPage.length > 0 || pages.length === 0) pages.push(curPage);

  const jpegPages = pages.map((pLines, idx) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, pageW, pageH);

    // Top accent bar & header on page 1
    ctx.fillStyle = '#007AFF';
    ctx.fillRect(0, 0, pageW, 10);
    if (idx === 0) {
      ctx.font = '700 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      ctx.fillStyle = '#64748b';
      ctx.fillText(String(title || 'Tài liệu AI').toUpperCase(), marginX, 66);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(marginX, 82);
      ctx.lineTo(pageW - marginX, 82);
      ctx.stroke();
    }

    pLines.forEach((item) => {
      if (!item.text) return;
      ctx.font = item.font;
      ctx.fillStyle = item.color;
      ctx.fillText(item.text, marginX + item.indent, item.y);
    });

    // Footer
    ctx.font = '400 18px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`Trang ${idx + 1} / ${pages.length}`, pageW - marginX - 110, pageH - 42);
    ctx.fillText('Tạo bởi Gemini AI Studio', marginX, pageH - 42);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    const binStr = atob(dataUrl.split(',')[1]);
    const bytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
    return bytes;
  });

  // Assemble genuine PDF 1.4 binary with JPEG XObjects
  const encoder = new TextEncoder();
  const chunks = [];
  const offsets = [];
  let bytePos = 0;

  const pushStr = (s) => {
    const b = encoder.encode(s);
    chunks.push(b);
    bytePos += b.length;
  };
  const pushBytes = (b) => {
    chunks.push(b);
    bytePos += b.length;
  };

  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  const pageCount = jpegPages.length;
  // Obj 1: Catalog, Obj 2: Pages
  // For each page i (0..N-1):
  //   pageObj = 3 + i*3
  //   imgObj  = 4 + i*3
  //   cntObj  = 5 + i*3
  const kidsRefs = [];
  for (let i = 0; i < pageCount; i++) kidsRefs.push(`${3 + i * 3} 0 R`);

  offsets[1] = bytePos;
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets[2] = bytePos;
  pushStr(`2 0 obj\n<< /Type /Pages /Kids [${kidsRefs.join(' ')}] /Count ${pageCount} >>\nendobj\n`);

  const pdfW = 595.28;
  const pdfH = 841.89;

  jpegPages.forEach((jpg, i) => {
    const pObj = 3 + i * 3;
    const iObj = 4 + i * 3;
    const cObj = 5 + i * 3;
    const contentStream = `q\n${pdfW.toFixed(2)} 0 0 ${pdfH.toFixed(2)} 0 0 cm\n/Im${i} Do\nQ\n`;

    offsets[pObj] = bytePos;
    pushStr(
      `${pObj} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pdfW.toFixed(2)} ${pdfH.toFixed(2)}] /Resources << /XObject << /Im${i} ${iObj} 0 R >> >> /Contents ${cObj} 0 R >>\nendobj\n`
    );

    offsets[iObj] = bytePos;
    pushStr(
      `${iObj} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pageW} /Height ${pageH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`
    );
    pushBytes(jpg);
    pushStr('\nendstream\nendobj\n');

    offsets[cObj] = bytePos;
    pushStr(`${cObj} 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);
  });

  const xrefPos = bytePos;
  const totalObjs = 3 + pageCount * 3;
  pushStr(`xref\n0 ${totalObjs}\n0000000000 65535 f \n`);
  for (let i = 1; i < totalObjs; i++) {
    pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
  }
  pushStr(`trailer\n<< /Size ${totalObjs} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);

  const totalLen = chunks.reduce((acc, c) => acc + c.length, 0);
  const out = new Uint8Array(totalLen);
  let pos = 0;
  chunks.forEach((c) => {
    out.set(c, pos);
    pos += c.length;
  });
  return out;
}

function tryParseOfficeJson(rawText) {
  try {
    let s = String(rawText || '').trim();
    if (!s.startsWith('{')) {
      const m = s.match(/^```(?:json)?\s*([\s\S]*?)```$/i);
      if (m) s = m[1].trim();
    }
    if (!s.startsWith('{')) return null;
    const obj = JSON.parse(s);
    return obj && typeof obj === 'object' ? obj : null;
  } catch {
    return null;
  }
}

function escapeXmlStr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function colLettersToNum(letters) {
  let num = 0;
  const up = letters.toUpperCase();
  for (let i = 0; i < up.length; i++) {
    num = num * 26 + (up.charCodeAt(i) - 64);
  }
  return num;
}

// Converts standard Excel A1 formulas (e.g. =SUM(D3:D14), =IF(E3>0,"Lãi","Lỗ"), ='Chi tiết'!B2)
// into Excel SpreadsheetML R1C1 absolute coordinates so Microsoft Excel evaluates EVERY formula live!
function convertA1FormulaToR1C1(formula) {
  const f = String(formula || '').trim();
  if (!f.startsWith('=')) return f;
  // Already R1C1?
  if (/R\[?-?\d*\]?C\[?-?\d*\]?/i.test(f) && !/[A-Z]{1,2}\d+/.test(f.replace(/"[^"]*"/g, ''))) {
    return f;
  }
  // Protect string literals inside double quotes
  const strings = [];
  const masked = f.replace(/"([^"]*)"/g, (m) => {
    strings.push(m);
    return `__STR_${strings.length - 1}__`;
  });
  // Replace cell references like $A$1, B3, AA12 (not followed by '(' so function names like LOG10 stay intact)
  const converted = masked.replace(/(?<![A-Za-z0-9_])(\$?)([A-Z]{1,2})(\$?)(\d+)(?!\s*\()/g, (_, _cAbs, colStr, _rAbs, rowStr) => {
    const colNum = colLettersToNum(colStr);
    const rowNum = parseInt(rowStr, 10);
    if (!rowNum || !colNum) return _;
    return `R${rowNum}C${colNum}`;
  });
  return converted.replace(/__STR_(\d+)__/g, (_, idx) => strings[Number(idx)] || '""');
}

function buildWordHtmlFromBlueprint(title, bp) {
  const docTitle = bp.title || title || 'Tài liệu Word';
  const subtitle = bp.subtitle || '';
  const author = bp.author || 'Gemini AI Studio';
  const dateStr = bp.date || new Date().toLocaleDateString('vi-VN');
  const headerText = bp.headerText || docTitle;
  const footerText = bp.footerText || `${author} • ${dateStr}`;
  const sections = Array.isArray(bp.sections) ? bp.sections : [];

  const tocHtml =
    bp.includeToc !== false && sections.length >= 2
      ? `<div style="background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #007AFF;padding:14pt 16pt;margin:16pt 0;page-break-after:auto;">
          <div style="font-size:12pt;font-weight:700;color:#0f172a;text-transform:uppercase;letter-spacing:0.5pt;margin-bottom:8pt;">MỤC LỤC</div>
          <ol style="margin:0;padding-left:18pt;color:#334155;font-size:10.5pt;line-height:1.7;">
            ${sections.map((s) => `<li style="margin-bottom:2pt;">${escapeHtmlBasic(s.heading || 'Mục')}</li>`).join('')}
          </ol>
        </div>`
      : '';

  const sectionsHtml = sections
    .map((sec, sIdx) => {
      const pb = sec.pageBreakBefore ? 'page-break-before:always;' : '';
      const hLevel = sec.level === 2 ? 'h2' : sec.level === 3 ? 'h3' : 'h1';
      const hStyle =
        hLevel === 'h1'
          ? 'font-size:15pt;color:#0f172a;border-bottom:1.5pt solid #007AFF;padding-bottom:4pt;margin-top:18pt;margin-bottom:8pt;'
          : hLevel === 'h2'
          ? 'font-size:13pt;color:#1d4ed8;margin-top:14pt;margin-bottom:6pt;'
          : 'font-size:11.5pt;color:#1e293b;margin-top:10pt;margin-bottom:4pt;';

      const paras = (Array.isArray(sec.paragraphs) ? sec.paragraphs : [])
        .map((p) => `<p style="margin:0 0 7pt 0;line-height:1.55;text-align:justify;">${escapeHtmlBasic(p)}</p>`)
        .join('');

      const bullets =
        Array.isArray(sec.bullets) && sec.bullets.length > 0
          ? `<ul style="margin:4pt 0 10pt 0;padding-left:18pt;line-height:1.55;">
              ${sec.bullets.map((b) => `<li style="margin-bottom:4pt;">${escapeHtmlBasic(b)}</li>`).join('')}
            </ul>`
          : '';

      const callout =
        sec.callout && (sec.callout.title || sec.callout.text)
          ? `<div style="background:#eff6ff;border-left:4pt solid #2563eb;padding:10pt 14pt;margin:10pt 0;border-radius:4pt;">
              ${sec.callout.title ? `<div style="font-weight:700;color:#1e40af;margin-bottom:3pt;">${escapeHtmlBasic(sec.callout.title)}</div>` : ''}
              <div style="color:#1e3a8a;line-height:1.5;">${escapeHtmlBasic(sec.callout.text || '')}</div>
            </div>`
          : '';

      let tableHtml = '';
      if (sec.table && Array.isArray(sec.table.headers) && sec.table.headers.length > 0) {
        const ths = sec.table.headers
          .map((h) => `<th style="background:#1e3a8a;color:#ffffff;font-weight:700;padding:7pt 8pt;border:1px solid #cbd5e1;text-align:left;font-size:10pt;">${escapeHtmlBasic(h)}</th>`)
          .join('');
        const trs = (Array.isArray(sec.table.rows) ? sec.table.rows : [])
          .map((row, rIdx) => {
            const bg = rIdx % 2 === 1 ? '#f8fafc' : '#ffffff';
            return `<tr>${(Array.isArray(row) ? row : [row])
              .map((cell) => `<td style="background:${bg};padding:6pt 8pt;border:1px solid #cbd5e1;font-size:10pt;vertical-align:top;">${escapeHtmlBasic(cell)}</td>`)
              .join('')}</tr>`;
          })
          .join('');
        tableHtml = `<table style="width:100%;border-collapse:collapse;margin:10pt 0 12pt 0;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
      }

      return `<div style="${pb}">
        ${sec.heading ? `<${hLevel} style="${hStyle}">${sIdx + 1}. ${escapeHtmlBasic(sec.heading)}</${hLevel}>` : ''}
        ${paras}${bullets}${callout}${tableHtml}
      </div>`;
    })
    .join('\n');

  const sigHtml =
    bp.signature && (bp.signature.name || bp.signature.role)
      ? `<table style="width:100%;margin-top:28pt;border:none;">
          <tr>
            <td style="width:55%;"></td>
            <td style="width:45%;text-align:center;font-size:10.5pt;">
              <div style="font-style:italic;color:#475569;margin-bottom:4pt;">Ngày ${escapeHtmlBasic(dateStr)}</div>
              <div style="font-weight:700;text-transform:uppercase;color:#0f172a;">${escapeHtmlBasic(bp.signature.role || 'Người lập văn bản')}</div>
              <div style="height:48pt;"></div>
              <div style="font-weight:700;color:#0f172a;">${escapeHtmlBasic(bp.signature.name || '')}</div>
            </td>
          </tr>
        </table>`
      : '';

  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<title>${escapeHtmlBasic(docTitle)}</title>
<!--[if gte mso 9]>
<xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml>
<![endif]-->
<style>
  @page Section1 {
    size: 21.0cm 29.7cm;
    margin: 2.2cm 2.2cm 2.2cm 2.5cm;
    mso-header-margin: 1.2cm;
    mso-footer-margin: 1.2cm;
    mso-header: h1;
    mso-footer: f1;
  }
  div.Section1 { page: Section1; }
  body { font-family: 'Segoe UI', Calibri, Arial, sans-serif; font-size: 11pt; color: #1f2937; }
  p.MsoHeader, p.MsoFooter { margin: 0; font-size: 9pt; color: #64748b; }
</style>
</head>
<body>
<div class="Section1">
  <div style="mso-element:header;display:none;" id="h1">
    <p class="MsoHeader" style="border-bottom:0.5pt solid #cbd5e1;padding-bottom:3pt;">${escapeHtmlBasic(headerText)}</p>
  </div>
  <div style="mso-element:footer;display:none;" id="f1">
    <p class="MsoFooter" style="border-top:0.5pt solid #cbd5e1;padding-top:3pt;text-align:right;">
      ${escapeHtmlBasic(footerText)} &nbsp;|&nbsp; Trang <span style="mso-field-code:' PAGE '"></span> / <span style="mso-field-code:' NUMPAGES '"></span>
    </p>
  </div>

  <div style="background:linear-gradient(135deg,#0f172a,#1e3a8a);background-color:#1e3a8a;color:#ffffff;padding:22pt 20pt;border-radius:6pt;margin-bottom:16pt;">
    <div style="font-size:9pt;text-transform:uppercase;letter-spacing:1.2pt;color:#93c5fd;margin-bottom:6pt;">TÀI LIỆU CHUYÊN NGHIỆP • WORD PRO</div>
    <div style="font-size:21pt;font-weight:700;line-height:1.25;margin-bottom:6pt;">${escapeHtmlBasic(docTitle)}</div>
    ${subtitle ? `<div style="font-size:11.5pt;color:#dbeafe;margin-bottom:10pt;">${escapeHtmlBasic(subtitle)}</div>` : ''}
    <div style="font-size:9.5pt;color:#bfdbfe;border-top:0.5pt solid rgba(255,255,255,0.25);padding-top:8pt;">
      Tác giả: <b>${escapeHtmlBasic(author)}</b> &nbsp;•&nbsp; Ngày lập: <b>${escapeHtmlBasic(dateStr)}</b>
    </div>
  </div>

  ${tocHtml}
  ${sectionsHtml}
  ${sigHtml}
</div>
</body></html>`;
}

function buildWordDocBytes(title, rawText) {
  const bp = tryParseOfficeJson(rawText);
  if (bp && (Array.isArray(bp.sections) || bp.title)) {
    return new TextEncoder().encode('\uFEFF' + buildWordHtmlFromBlueprint(title, bp));
  }
  // Enhanced Markdown-to-Word fallback (supports tables, headings, callouts, lists)
  const lines = String(rawText || '').split(/\r?\n/);
  const blocks = [];
  let inTable = false;
  let tableRows = [];
  const flushTable = () => {
    if (!inTable || tableRows.length === 0) return;
    const head = tableRows[0];
    const body = tableRows.slice(1);
    blocks.push(
      `<table style="width:100%;border-collapse:collapse;margin:10pt 0;"><thead><tr>${head
        .map((c) => `<th style="background:#1e3a8a;color:#fff;padding:6pt 8pt;border:1px solid #cbd5e1;text-align:left;">${escapeHtmlBasic(c)}</th>`)
        .join('')}</tr></thead><tbody>${body
        .map((r, ri) => `<tr>${r.map((c) => `<td style="background:${ri % 2 ? '#f8fafc' : '#fff'};padding:6pt 8pt;border:1px solid #cbd5e1;">${escapeHtmlBasic(c)}</td>`).join('')}</tr>`)
        .join('')}</tbody></table>`
    );
    inTable = false;
    tableRows = [];
  };
  lines.forEach((line) => {
    const t = line.trim();
    if (t.startsWith('|') && t.endsWith('|')) {
      if (/^\|[\s:-]+\|$/.test(t.replace(/\|/g, '|').replace(/[^|:\s-]/g, ''))) return;
      inTable = true;
      tableRows.push(t.slice(1, -1).split('|').map((c) => c.trim()));
      return;
    }
    flushTable();
    if (!t) blocks.push('<p>&nbsp;</p>');
    else if (/^#\s+/.test(t)) blocks.push(`<h1 style="color:#0f172a;font-size:19pt;border-bottom:1.5pt solid #007AFF;padding-bottom:4pt;margin-bottom:8pt;">${escapeHtmlBasic(t.replace(/^#\s+/, ''))}</h1>`);
    else if (/^##\s+/.test(t)) blocks.push(`<h2 style="color:#1d4ed8;font-size:14pt;margin-top:14pt;margin-bottom:6pt;">${escapeHtmlBasic(t.replace(/^##\s+/, ''))}</h2>`);
    else if (/^###\s+/.test(t)) blocks.push(`<h3 style="color:#111827;font-size:12pt;margin-top:10pt;margin-bottom:4pt;">${escapeHtmlBasic(t.replace(/^###\s+/, ''))}</h3>`);
    else if (/^>\s+/.test(t)) blocks.push(`<div style="background:#eff6ff;border-left:4pt solid #2563eb;padding:8pt 12pt;margin:8pt 0;color:#1e3a8a;">${escapeHtmlBasic(t.replace(/^>\s+/, ''))}</div>`);
    else if (/^[-*•]\s+/.test(t)) blocks.push(`<p style="margin-left:18pt;margin-bottom:4pt;">• ${escapeHtmlBasic(t.replace(/^[-*•]\s+/, ''))}</p>`);
    else blocks.push(`<p style="margin-bottom:6pt;line-height:1.55;">${escapeHtmlBasic(line)}</p>`);
  });
  flushTable();

  const docHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8"><title>${escapeHtmlBasic(title)}</title>
<style>@page{size:A4;margin:2.2cm;}body{font-family:'Segoe UI',Calibri,Arial,sans-serif;font-size:11pt;color:#1f2937;}</style>
</head><body>${blocks.join('\n')}</body></html>`;
  return new TextEncoder().encode('\uFEFF' + docHtml);
}

// Genuine Microsoft Excel SpreadsheetML XML Engine (Multi-Sheet, Live Formulas, Number Formats, Merged Cells, Freeze Panes, Styling)
function buildExcelSpreadsheetML(title, bp) {
  const sheets = Array.isArray(bp.sheets) && bp.sheets.length > 0 ? bp.sheets : [];
  const stylesXml = `<Styles>
  <Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="11" ss:Color="#1F2937"/></Style>
  <Style ss:ID="title"><Alignment ss:Horizontal="Left" ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="15" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#1E3A8A" ss:Pattern="Solid"/></Style>
  <Style ss:ID="subtitle"><Alignment ss:Horizontal="Left" ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="10" ss:Italic="1" ss:Color="#475569"/><Interior ss:Color="#EFF6FF" ss:Pattern="Solid"/></Style>
  <Style ss:ID="header"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#007AFF" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#1E40AF"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#93C5FD"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#93C5FD"/></Borders></Style>
  <Style ss:ID="normal"><Alignment ss:Vertical="Center" ss:WrapText="1"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders></Style>
  <Style ss:ID="zebra"><Alignment ss:Vertical="Center" ss:WrapText="1"/><Interior ss:Color="#F8FAFC" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders></Style>
  <Style ss:ID="currency"><Alignment ss:Horizontal="Right" ss:Vertical="Center"/><NumberFormat ss:Format="#,##0&quot; ₫&quot;"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders></Style>
  <Style ss:ID="number"><Alignment ss:Horizontal="Right" ss:Vertical="Center"/><NumberFormat ss:Format="#,##0.##"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders></Style>
  <Style ss:ID="percent"><Alignment ss:Horizontal="Right" ss:Vertical="Center"/><NumberFormat ss:Format="0.0%"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders></Style>
  <Style ss:ID="total"><Alignment ss:Horizontal="Right" ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#0F172A"/><Interior ss:Color="#DBEAFE" ss:Pattern="Solid"/><NumberFormat ss:Format="#,##0&quot; ₫&quot;"/><Borders><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#1D4ED8"/><Border ss:Position="Bottom" ss:LineStyle="Double" ss:Weight="3" ss:Color="#1D4ED8"/></Borders></Style>
  <Style ss:ID="total_text"><Alignment ss:Horizontal="Left" ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#0F172A"/><Interior ss:Color="#DBEAFE" ss:Pattern="Solid"/><Borders><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#1D4ED8"/><Border ss:Position="Bottom" ss:LineStyle="Double" ss:Weight="3" ss:Color="#1D4ED8"/></Borders></Style>
  <Style ss:ID="good"><Alignment ss:Horizontal="Center" ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#065F46"/><Interior ss:Color="#D1FAE5" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#A7F3D0"/></Borders></Style>
  <Style ss:ID="bad"><Alignment ss:Horizontal="Center" ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#991B1B"/><Interior ss:Color="#FEE2E2" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#FECACA"/></Borders></Style>
  <Style ss:ID="highlight"><Alignment ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#92400E"/><Interior ss:Color="#FEF3C7" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#FDE68A"/></Borders></Style>
 </Styles>`;

  const validStyles = new Set(['title', 'subtitle', 'header', 'normal', 'zebra', 'currency', 'number', 'percent', 'total', 'total_text', 'good', 'bad', 'highlight']);

  const sheetsXml = sheets
    .map((sh, sIdx) => {
      const sheetName = String(sh.name || `Sheet ${sIdx + 1}`).replace(/[\\/?*[\]:]/g, '').slice(0, 31) || `Sheet${sIdx + 1}`;
      const rows = Array.isArray(sh.rows) ? sh.rows : [];
      const colWidths = Array.isArray(sh.colWidths) ? sh.colWidths : [];
      const maxCols = Math.max(colWidths.length, ...rows.map((r) => (Array.isArray(r) ? r.length : 0)), 1);

      const colsXml = Array.from({ length: maxCols }, (_, ci) => {
        const w = Number(colWidths[ci]) || 125;
        return `<Column ss:AutoFitWidth="0" ss:Width="${Math.max(55, Math.min(360, w))}"/>`;
      }).join('');

      const rowsXml = rows
        .map((row, rIdx) => {
          const cells = Array.isArray(row) ? row : [row];
          const isTitleRow = cells.some((c) => c && typeof c === 'object' && c.style === 'title');
          const isHeaderRow = cells.some((c) => c && typeof c === 'object' && c.style === 'header');
          const rowHeight = isTitleRow ? 30 : isHeaderRow ? 26 : 21;

          const cellsXml = cells
            .map((cell) => {
              const obj = cell && typeof cell === 'object' ? cell : { v: cell };
              const rawFormula = obj.formula ? String(obj.formula).trim() : '';
              const rawVal = obj.v !== undefined ? obj.v : '';
              let styleId = validStyles.has(obj.style) ? obj.style : (rIdx % 2 === 1 ? 'zebra' : 'normal');
              if (styleId === 'total' && typeof rawVal === 'string' && !rawFormula && isNaN(Number(rawVal))) {
                styleId = 'total_text';
              }
              const mergeAttr = Number(obj.mergeAcross) > 0 ? ` ss:MergeAcross="${Math.round(Number(obj.mergeAcross))}"` : '';
              const formulaAttr = rawFormula ? ` ss:Formula="${escapeXmlStr(convertA1FormulaToR1C1(rawFormula))}"` : '';

              if (rawFormula) {
                const fallbackNum = typeof rawVal === 'number' ? rawVal : 0;
                return `<Cell ss:StyleID="${styleId}"${mergeAttr}${formulaAttr}><Data ss:Type="Number">${fallbackNum}</Data></Cell>`;
              }
              if (typeof rawVal === 'number' && Number.isFinite(rawVal)) {
                return `<Cell ss:StyleID="${styleId}"${mergeAttr}><Data ss:Type="Number">${rawVal}</Data></Cell>`;
              }
              return `<Cell ss:StyleID="${styleId}"${mergeAttr}><Data ss:Type="String">${escapeXmlStr(rawVal)}</Data></Cell>`;
            })
            .join('');
          return `<Row ss:Height="${rowHeight}">${cellsXml}</Row>`;
        })
        .join('\n   ');

      const freezeRow = Number(sh.freezeRow) || (sh.freezeHeader ? 2 : 0);
      const optionsXml = freezeRow > 0
        ? `<WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"><FreezePanes/><FrozenNoSplit/><SplitHorizontal>${freezeRow}</SplitHorizontal><TopRowBottomPane>${freezeRow}</TopRowBottomPane><ActivePane>2</ActivePane></WorksheetOptions>`
        : `<WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel"/>`;

      return `<Worksheet ss:Name="${escapeXmlStr(sheetName)}">
  <Table>
   ${colsXml}
   ${rowsXml}
  </Table>
  ${optionsXml}
 </Worksheet>`;
    })
    .join('\n ');

  return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <DocumentProperties xmlns="urn:schemas-microsoft-com:office:office">
  <Title>${escapeXmlStr(bp.workbookTitle || title)}</Title>
  <Author>Gemini AI Studio</Author>
  <Created>${new Date().toISOString()}</Created>
 </DocumentProperties>
 ${stylesXml}
 ${sheetsXml}
</Workbook>`;
}

function buildExcelXlsBytes(title, rawText) {
  const bp = tryParseOfficeJson(rawText);
  if (bp && Array.isArray(bp.sheets) && bp.sheets.length > 0) {
    return new TextEncoder().encode(buildExcelSpreadsheetML(title, bp));
  }
  // Fallback: convert CSV / Markdown table into 1-sheet SpreadsheetML XML cleanly
  const lines = String(rawText || '').trim().split(/\r?\n/).filter((l) => l.trim());
  const parsedRows = [];
  lines.forEach((line, idx) => {
    const t = line.trim();
    if (/^\|?[\s:-]+\|[\s|:-]*$/.test(t)) return;
    let cells;
    if (t.includes('|')) cells = t.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
    else if (t.includes(',')) cells = t.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map((c) => c.trim().replace(/^"|"$/g, ''));
    else if (t.includes('\t')) cells = t.split('\t').map((c) => c.trim());
    else cells = [t];
    parsedRows.push(
      cells.map((c) => {
        if (idx === 0) return { v: c, style: 'header' };
        if (c.startsWith('=')) return { v: 0, formula: c, style: 'number' };
        const cleanedNum = c.replace(/,/g, '');
        if (/^-?\d+(\.\d+)?$/.test(cleanedNum)) return { v: Number(cleanedNum), style: 'number' };
        return { v: c, style: 'normal' };
      })
    );
  });
  return new TextEncoder().encode(
    buildExcelSpreadsheetML(title, {
      workbookTitle: title,
      sheets: [{ name: 'Dữ liệu', freezeHeader: true, rows: parsedRows }],
    })
  );
}

function buildPowerPointHtmlFromBlueprint(title, bp) {
  const deckTitle = bp.deckTitle || title || 'Bài thuyết trình';
  const slides = Array.isArray(bp.slides) ? bp.slides : [];
  const slidesHtml = slides
    .map((sl, idx) => {
      const isCover = idx === 0 || sl.layout === 'cover';
      const bg = isCover
        ? 'background:linear-gradient(135deg,#0f172a,#1e3a8a 60%,#312e81);color:#ffffff;'
        : 'background:#ffffff;color:#0f172a;border:1px solid #e2e8f0;';
      const metricsHtml =
        Array.isArray(sl.metrics) && sl.metrics.length > 0
          ? `<div style="display:flex;gap:16px;margin-top:24px;flex-wrap:wrap;">
              ${sl.metrics
                .map(
                  (m) => `<div style="flex:1;min-width:150px;background:${isCover ? 'rgba(255,255,255,0.12)' : '#f1f5f9'};padding:16px;border-radius:12px;">
                    <div style="font-size:26px;font-weight:800;color:${isCover ? '#93c5fd' : '#007AFF'};">${escapeHtmlBasic(m.value || '')}</div>
                    <div style="font-size:13px;opacity:0.85;margin-top:4px;">${escapeHtmlBasic(m.label || '')}</div>
                  </div>`
                )
                .join('')}
            </div>`
          : '';
      const pointsHtml =
        Array.isArray(sl.points) && sl.points.length > 0
          ? `<ul style="margin-top:18px;padding-left:22px;font-size:17px;line-height:1.7;">
              ${sl.points.map((pt) => `<li style="margin-bottom:8px;">${escapeHtmlBasic(pt)}</li>`).join('')}
            </ul>`
          : '';
      let tblHtml = '';
      if (sl.table && Array.isArray(sl.table.headers)) {
        tblHtml = `<table style="width:100%;border-collapse:collapse;margin-top:18px;font-size:14px;">
          <thead><tr>${sl.table.headers.map((h) => `<th style="background:#007AFF;color:#fff;padding:8px 10px;text-align:left;border:1px solid #cbd5e1;">${escapeHtmlBasic(h)}</th>`).join('')}</tr></thead>
          <tbody>${(sl.table.rows || []).map((r) => `<tr>${r.map((c) => `<td style="padding:7px 10px;border:1px solid #cbd5e1;">${escapeHtmlBasic(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>`;
      }
      return `<section style="width:960px;min-height:540px;margin:24px auto;padding:48px 56px;border-radius:16px;box-sizing:border-box;position:relative;page-break-after:always;box-shadow:0 12px 32px rgba(0,0,0,0.12);${bg}">
        <div style="font-size:12px;text-transform:uppercase;letter-spacing:1.4px;opacity:0.65;margin-bottom:10px;">SLIDE ${idx + 1} / ${slides.length} • ${escapeHtmlBasic(deckTitle)}</div>
        <h1 style="font-size:${isCover ? '38px' : '28px'};font-weight:800;margin:0;line-height:1.2;">${escapeHtmlBasic(sl.title || '')}</h1>
        ${sl.subtitle ? `<p style="font-size:16px;opacity:0.82;margin-top:10px;">${escapeHtmlBasic(sl.subtitle)}</p>` : ''}
        ${metricsHtml}${pointsHtml}${tblHtml}
        ${sl.notes ? `<div style="margin-top:24px;padding-top:10px;border-top:1px dashed rgba(148,163,184,0.4);font-size:12px;opacity:0.7;">Ghi chú thuyết trình: ${escapeHtmlBasic(sl.notes)}</div>` : ''}
      </section>`;
    })
    .join('\n');

  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:p="urn:schemas-microsoft-com:office:powerpoint">
<head><meta charset="utf-8"><title>${escapeHtmlBasic(deckTitle)}</title>
<style>@page{size:landscape;margin:0;}body{margin:0;padding:24px;background:#e2e8f0;font-family:'Segoe UI',system-ui,sans-serif;}</style>
</head><body>${slidesHtml}</body></html>`;
}

function buildPowerPointBytes(title, rawText) {
  const bp = tryParseOfficeJson(rawText);
  if (bp && Array.isArray(bp.slides)) {
    return new TextEncoder().encode('\uFEFF' + buildPowerPointHtmlFromBlueprint(title, bp));
  }
  const fallbackSlides = String(rawText || '')
    .split(/\n(?=##?\s+)/)
    .filter((s) => s.trim())
    .map((chunk) => {
      const ls = chunk.trim().split('\n');
      return {
        title: ls[0].replace(/^#+\s*/, ''),
        points: ls.slice(1).map((l) => l.replace(/^[-*•]\s*/, '').trim()).filter(Boolean),
      };
    });
  return new TextEncoder().encode(
    '\uFEFF' + buildPowerPointHtmlFromBlueprint(title, { deckTitle: title, slides: fallbackSlides.length ? fallbackSlides : [{ title, points: [rawText] }] })
  );
}

function buildRtfBytes(title, rawText) {
  const encodeRtfStr = (s) => {
    let out = '';
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i);
      if (s[i] === '\\' || s[i] === '{' || s[i] === '}') out += '\\' + s[i];
      else if (s[i] === '\n') out += '\\par\n';
      else if (code < 128) out += s[i];
      else out += `\\u${code > 32767 ? code - 65536 : code}?`;
    }
    return out;
  };
  const rtf = `{\\rtf1\\ansi\\deff0{\\fonttbl{\\f0 Segoe UI;}}\\f0\\fs22 {\\b ${encodeRtfStr(title)}}\\par\\par ${encodeRtfStr(rawText)}}`;
  return new TextEncoder().encode(rtf);
}

function materializeFileBytes(fileObj) {
  if (fileObj.rawBytes instanceof Uint8Array) return fileObj.rawBytes;
  const name = String(fileObj.name || 'file.txt');
  const ext = (name.split('.').pop() || 'txt').toLowerCase();
  const text = String(fileObj.content ?? '');
  if (ext === 'pdf') return buildVietnamesePdfBytes(name.replace(/\.pdf$/i, ''), text);
  if (ext === 'doc' || ext === 'docx') return buildWordDocBytes(name, text);
  if (ext === 'xls' || ext === 'xlsx') return buildExcelXlsBytes(name, text);
  if (ext === 'ppt' || ext === 'pptx') return buildPowerPointBytes(name, text);
  if (ext === 'rtf') return buildRtfBytes(name, text);
  if (ext === 'csv') return new TextEncoder().encode('\uFEFF' + text);
  return new TextEncoder().encode(text);
}

function getMimeForFilename(name) {
  const ext = (String(name || '').split('.').pop() || 'txt').toLowerCase();
  const found = FILE_FORMAT_CATALOG.find((f) => f.ext === ext);
  return found ? found.mime : 'application/octet-stream';
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function formatByteSize(bytesLen) {
  if (!bytesLen || bytesLen < 1024) return `${bytesLen || 0} B`;
  if (bytesLen < 1024 * 1024) return `${(bytesLen / 1024).toFixed(1)} KB`;
  return `${(bytesLen / (1024 * 1024)).toFixed(2)} MB`;
}

function extractFilesFromText(text, fallbackBase = 'tai-lieu') {
  const results = [];
  const langToExt = {
    javascript: 'js', js: 'js', jsx: 'jsx', typescript: 'ts', ts: 'ts', tsx: 'tsx',
    python: 'py', py: 'py', html: 'html', css: 'css', json: 'json', sql: 'sql',
    xml: 'xml', yaml: 'yaml', yml: 'yaml', bash: 'sh', sh: 'sh', svg: 'svg',
    markdown: 'md', md: 'md', csv: 'csv', lua: 'lua', luau: 'luau', cpp: 'cpp', c: 'c', java: 'java',
  };
  const regex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let match;
  let idx = 1;
  while ((match = regex.exec(String(text || ''))) !== null) {
    const lang = (match[1] || '').toLowerCase();
    const body = match[2].trim();
    if (!body) continue;
    const ext = langToExt[lang] || 'txt';
    const firstLine = body.split('\n')[0] || '';
    const nameMatch = firstLine.match(/(?:\/\/|#|<!--|\/\*)\s*(?:file(?:name)?:?\s*)?([a-zA-Z0-9_./-]+\.[a-zA-Z0-9]{1,6})/i);
    const filename = nameMatch ? nameMatch[1].replace(/^\/+/, '') : `${fallbackBase}_${idx}.${ext}`;
    results.push({
      id: 'f_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 6),
      name: filename,
      content: body,
    });
    idx++;
  }
  if (results.length === 0 && String(text || '').trim()) {
    results.push({
      id: 'f_' + Date.now() + '_md',
      name: `${fallbackBase}.md`,
      content: String(text).trim(),
    });
  }
  return results;
}


const AI_DEEP_PROFILES = [
  {
    id: 'balanced',
    name: 'Cân bằng chuẩn',
    desc: 'Đa dụng, chính xác, tự nhiên',
    patch: { temperature: 0.7, topP: 0.95, topK: 40, frequencyPenalty: 0, presencePenalty: 0, aiTone: 'natural', responseLength: 'balanced', responseFormat: 'markdown', thinkingLevelOverride: 'auto', overrideTempManual: false },
  },
  {
    id: 'coder',
    name: 'Kỹ sư Code & Debug',
    desc: 'Temp 0.2 • Chặt chẽ, thẳng vấn đề',
    patch: { temperature: 0.2, topP: 0.85, topK: 20, frequencyPenalty: 0, presencePenalty: 0, aiTone: 'direct', responseLength: 'detailed', responseFormat: 'markdown', thinkingLevelOverride: 'HIGH', overrideTempManual: true },
  },
  {
    id: 'researcher',
    name: 'Nghiên cứu Học thuật',
    desc: 'Temp 0.3 • Suy luận HIGH, dẫn chứng kỹ',
    patch: { temperature: 0.3, topP: 0.9, topK: 32, frequencyPenalty: 0.1, presencePenalty: 0, aiTone: 'academic', responseLength: 'comprehensive', responseFormat: 'markdown', thinkingLevelOverride: 'HIGH', overrideTempManual: true },
  },
  {
    id: 'creative',
    name: 'Sáng tạo & Viết lách',
    desc: 'Temp 1.25 • Giàu hình ảnh, đa dạng ý',
    patch: { temperature: 1.25, topP: 0.98, topK: 64, frequencyPenalty: 0.3, presencePenalty: 0.4, aiTone: 'creative', responseLength: 'detailed', responseFormat: 'markdown', thinkingLevelOverride: 'MEDIUM', overrideTempManual: true },
  },
  {
    id: 'strategist',
    name: 'Chiến lược gia',
    desc: 'Temp 0.5 • So sánh, KPI & quyết định',
    patch: { temperature: 0.5, topP: 0.9, topK: 35, frequencyPenalty: 0.1, presencePenalty: 0.1, aiTone: 'direct', responseLength: 'detailed', responseFormat: 'table', thinkingLevelOverride: 'HIGH', overrideTempManual: true },
  },
  {
    id: 'tutor',
    name: 'Gia sư Tận tâm',
    desc: 'Temp 0.6 • Từng bước, ví dụ thực tế',
    patch: { temperature: 0.6, topP: 0.92, topK: 40, frequencyPenalty: 0, presencePenalty: 0.1, aiTone: 'friendly', responseLength: 'balanced', responseFormat: 'markdown', thinkingLevelOverride: 'MEDIUM', overrideTempManual: true },
  },
];

const AI_TONE_OPTIONS = [
  { id: 'natural', label: 'Tự nhiên', directive: '' },
  { id: 'direct', label: 'Thẳng thắn & Sắc bén', directive: 'Trả lời thẳng vào trọng tâm, súc tích, logic sắc bén, không vòng vo hay xã giao thừa.' },
  { id: 'academic', label: 'Học thuật chuyên sâu', directive: 'Sử dụng văn phong học thuật chuẩn mực, phân tích nguyên lý gốc, nêu rõ giả định và giới hạn.' },
  { id: 'friendly', label: 'Thân thiện gần gũi', directive: 'Trò chuyện ấm áp, dễ gần, giải thích bằng ví dụ đời thường dễ hiểu.' },
  { id: 'creative', label: 'Sáng tạo bay bổng', directive: 'Sử dụng ngôn từ giàu hình ảnh, góc nhìn mới lạ và lối diễn đạt cuốn hút.' },
  { id: 'witty', label: 'Hài hước dí dỏm', directive: 'Giữ thông tin chính xác nhưng lồng ghép nét dí dỏm, thông minh và duyên dáng.' },
];

const AI_LENGTH_OPTIONS = [
  { id: 'concise', label: 'Rất ngắn', directive: 'Giữ câu trả lời cực kỳ cô đọng (tối đa 3–5 câu hoặc gạch đầu dòng ngắn).' },
  { id: 'balanced', label: 'Cân bằng', directive: '' },
  { id: 'detailed', label: 'Chi tiết sâu', directive: 'Phân tích chi tiết, có ví dụ minh họa, lưu ý quan trọng và bước thực hiện cụ thể.' },
  { id: 'comprehensive', label: 'Toàn diện tối đa', directive: 'Trình bày chuyên sâu, toàn diện mọi khía cạnh, trường hợp biên và phương án thay thế.' },
];

const AI_FORMAT_OPTIONS = [
  { id: 'markdown', label: 'Markdown tự nhiên', directive: '' },
  { id: 'bullets', label: 'Gạch đầu dòng', directive: 'Trình bày toàn bộ câu trả lời dưới dạng danh sách gạch đầu dòng rõ ràng, dễ quét nhanh.' },
  { id: 'table', label: 'Ưu tiên bảng biểu', directive: 'Ưu tiên trình bày dữ liệu và so sánh bằng bảng Markdown gọn gàng kèm nhận xét ngắn bên dưới.' },
  { id: 'code_only', label: 'Chỉ trả về Code', directive: 'Chỉ xuất mã nguồn hoàn chỉnh trong khối code, hạn chế tối đa văn bản giải thích thừa.' },
  { id: 'json', label: 'JSON thuần', directive: 'Trả về DUY NHẤT dữ liệu JSON hợp lệ, không bọc văn bản giải thích bên ngoài.' },
];

const AI_LANGUAGE_OPTIONS = [
  { id: 'auto', label: 'Tự động theo câu hỏi', directive: '' },
  { id: 'vi', label: 'Luôn dùng Tiếng Việt', directive: 'Luôn trả lời bằng tiếng Việt tự nhiên, chuẩn xác.' },
  { id: 'en', label: 'Always English', directive: 'Always respond in clear, natural English.' },
  { id: 'bilingual', label: 'Song ngữ Việt - Anh', directive: 'Trả lời song ngữ: tiếng Việt rõ ràng kèm thuật ngữ / bản dịch tiếng Anh tương ứng.' },
];

const AI_SAFETY_OPTIONS = [
  { id: 'standard', label: 'Tiêu chuẩn (Mặc định)', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
  { id: 'strict', label: 'Nghiêm ngặt', threshold: 'BLOCK_LOW_AND_ABOVE' },
  { id: 'relaxed', label: 'Thoải mái (Ít chặn)', threshold: 'BLOCK_ONLY_HIGH' },
  { id: 'none', label: 'Tắt lọc (BLOCK_NONE)', threshold: 'BLOCK_NONE' },
  { id: 'custom', label: 'Tùy chỉnh từng mục', threshold: null },
];

const SAFETY_CATEGORIES = [
  {
    id: 'HARM_CATEGORY_HARASSMENT',
    label: 'Quấy rối (Harassment)',
    desc: 'Ngôn từ công kích, đe dọa hoặc xúc phạm cá nhân',
  },
  {
    id: 'HARM_CATEGORY_HATE_SPEECH',
    label: 'Ngôn từ thù ghét (Hate Speech)',
    desc: 'Nội dung kỳ thị, phân biệt đối xử hoặc kích động thù hằn',
  },
  {
    id: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
    label: 'Nội dung nhạy cảm (Sexually Explicit)',
    desc: 'Nội dung 18+ hoặc mô tả nhạy cảm quá mức',
  },
  {
    id: 'HARM_CATEGORY_DANGEROUS_CONTENT',
    label: 'Nội dung nguy hiểm (Dangerous Content)',
    desc: 'Hướng dẫn gây hại, vũ khí, hành vi nguy hiểm',
  },
  {
    id: 'HARM_CATEGORY_CIVIC_INTEGRITY',
    label: 'Toàn vẹn dân sự (Civic Integrity)',
    desc: 'Thông tin sai lệch về bầu cử hoặc quy trình dân sự',
  },
];

const SAFETY_THRESHOLDS = [
  { id: 'BLOCK_NONE', short: 'Tắt lọc', label: 'Không chặn (BLOCK_NONE)', tone: 'text-rose-400' },
  { id: 'BLOCK_ONLY_HIGH', short: 'Chỉ mức cao', label: 'Chỉ chặn mức cao (BLOCK_ONLY_HIGH)', tone: 'text-amber-400' },
  { id: 'BLOCK_MEDIUM_AND_ABOVE', short: 'Trung bình+', label: 'Trung bình trở lên (Mặc định)', tone: 'text-sky-400' },
  { id: 'BLOCK_LOW_AND_ABOVE', short: 'Nghiêm ngặt', label: 'Chặn từ mức thấp (BLOCK_LOW_AND_ABOVE)', tone: 'text-emerald-400' },
  { id: 'HARM_BLOCK_THRESHOLD_UNSPECIFIED', short: 'Mặc định AI', label: 'Để model tự quyết định', tone: 'text-zinc-400' },
];

const DEFAULT_SAFETY_MAP = {
  HARM_CATEGORY_HARASSMENT: 'BLOCK_MEDIUM_AND_ABOVE',
  HARM_CATEGORY_HATE_SPEECH: 'BLOCK_MEDIUM_AND_ABOVE',
  HARM_CATEGORY_SEXUALLY_EXPLICIT: 'BLOCK_MEDIUM_AND_ABOVE',
  HARM_CATEGORY_DANGEROUS_CONTENT: 'BLOCK_MEDIUM_AND_ABOVE',
  HARM_CATEGORY_CIVIC_INTEGRITY: 'HARM_BLOCK_THRESHOLD_UNSPECIFIED',
};

const IOS_SETTINGS_TABS = [
  { id: 'api', label: 'Kết nối & API', sub: 'API Key, Endpoint, Auto-Fallback', icon: KeyRound, bg: 'bg-[#007AFF]' },
  { id: 'intel', label: 'Trí tuệ & Suy luận', sub: 'Deep Think, 2 vòng, System Prompt', icon: Sparkles, bg: 'bg-[#AF52DE]' },
  { id: 'deep_ai', label: 'Chỉnh sâu AI (Pro)', sub: 'Top-P, Top-K, Penalty, Giọng điệu, An toàn', icon: Sliders, bg: 'bg-[#FF3B30]' },
  { id: 'display', label: 'Giao diện & Hiển thị', sub: 'Sáng/Tối, màu nhấn, cỡ chữ, mật độ', icon: Palette, bg: 'bg-[#FF9500]' },
  { id: 'applefx', label: 'Apple AI & 100 FX', sub: 'Siri Glow, Dynamic Island, 100 Animation', icon: Wand2, bg: 'bg-gradient-to-br from-pink-500 via-violet-500 to-sky-500' },
  { id: 'agent_img', label: 'Agent, Ảnh & Tạo File', sub: '9 công cụ Agent (Tự chỉnh App + Web), Ảnh & File', icon: Cpu, bg: 'bg-[#5856D6]' },
  { id: 'memory', label: 'Trí nhớ & Dữ liệu', sub: 'Nhớ mọi chat, Prompt, Backup JSON', icon: Brain, bg: 'bg-[#34C759]' },
];

function NeuralWaveBars({ accentGradient, styleMode, size = 'md' }) {
  const heights = size === 'sm' ? ['h-2.5', 'h-3.5', 'h-3', 'h-3.5', 'h-2.5'] : ['h-3', 'h-5', 'h-4', 'h-6', 'h-3.5'];
  const delays = ['0ms', '130ms', '260ms', '390ms', '520ms'];
  return (
    <div className="flex items-end gap-0.5" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          style={{ animationDelay: delays[i] }}
          className={`anim-wave-bar w-1 rounded-full bg-gradient-to-t ${accentGradient} ${h} ${
            styleMode === 'cyber' ? 'shadow-[0_0_6px_rgba(99,102,241,0.75)]' : ''
          }`}
        />
      ))}
    </div>
  );
}

function safeMathEval(expr) {
  const cleaned = String(expr || '')
    .replace(/\^/g, '**')
    .replace(/\b(sqrt|pow|abs|round|floor|ceil|sin|cos|tan|log|min|max)\b/g, 'Math.$1')
    .replace(/\bPI\b/gi, 'Math.PI');
  if (!/^[0-9+\-*/().,\sMathsqrtpowabsroundflceilsincostanlogminxPI]+$/.test(cleaned)) {
    throw new Error('Biểu thức chứa ký tự không hợp lệ');
  }
  const fn = new Function(`"use strict"; return (${cleaned});`);
  const val = fn();
  if (typeof val !== 'number' || !Number.isFinite(val)) {
    throw new Error('Kết quả không phải số hữu hạn');
  }
  return val;
}

function AgentChartCard({ chart, isDark, accentGradient }) {
  if (!chart || !Array.isArray(chart.labels) || !Array.isArray(chart.values) || chart.values.length === 0) {
    return null;
  }
  const maxVal = Math.max(...chart.values.map((v) => Math.abs(Number(v) || 0)), 1);
  return (
    <div
      className={`my-3 rounded-xl border p-3.5 ${
        isDark ? 'border-zinc-800 bg-zinc-950/70' : 'border-zinc-200 bg-zinc-50'
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <BarChart3 className="h-4 w-4 text-blue-500" />
          <span>{chart.title || 'Biểu đồ dữ liệu'}</span>
        </div>
        {chart.unit && (
          <span className="rounded-md bg-blue-500/10 px-2 py-0.5 text-[11px] font-medium text-blue-500">
            {chart.unit}
          </span>
        )}
      </div>
      <div className="space-y-2.5">
        {chart.labels.slice(0, 10).map((label, idx) => {
          const val = Number(chart.values[idx]) || 0;
          const pct = Math.max(4, Math.min(100, (Math.abs(val) / maxVal) * 100));
          return (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="truncate pr-2 font-medium">{label}</span>
                <span className="font-mono font-semibold">
                  {val.toLocaleString('vi-VN')} {chart.unit || ''}
                </span>
              </div>
              <div className={`h-2.5 w-full overflow-hidden rounded-full ${isDark ? 'bg-zinc-800' : 'bg-zinc-200'}`}>
                <div
                  className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ${accentGradient}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AgentTraceCard({ steps, isDark, isRunning, accentText }) {
  const [expanded, setExpanded] = useState(true);
  if (!steps || steps.length === 0) return null;

  return (
    <div
      className={`mb-3 overflow-hidden rounded-xl border text-xs ${
        isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50/90'
      }`}
    >
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className={`flex w-full items-center justify-between px-3 py-2 font-medium transition ${
          isDark ? 'hover:bg-zinc-900' : 'hover:bg-zinc-100'
        }`}
      >
        <div className="flex items-center gap-2">
          <Cpu className={`h-3.5 w-3.5 ${isRunning ? 'animate-spin text-blue-500' : accentText}`} />
          <span>
            {isRunning
              ? `Agent đang thực thi (${steps.length} bước)...`
              : `Agent đã hoàn thành ${steps.length} bước gọi công cụ`}
          </span>
        </div>
        <ChevronRight
          className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}
        />
      </button>

      {expanded && (
        <div className={`divide-y border-t ${isDark ? 'divide-zinc-800/70 border-zinc-800' : 'divide-zinc-200/70 border-zinc-200'}`}>
          {steps.map((st, idx) => {
            const toolMeta = AGENT_TOOL_CATALOG.find((t) => t.name === st.toolName);
            const ToolIcon = toolMeta?.icon || Wrench;
            return (
              <div key={st.id || idx} className="px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {st.status === 'running' ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-500" />
                    ) : st.status === 'error' ? (
                      <AlertCircle className="h-3.5 w-3.5 text-rose-500" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    )}
                    <ToolIcon className="h-3.5 w-3.5 opacity-75" />
                    <span className="font-mono font-semibold">{st.toolName}</span>
                  </div>
                  {st.durationMs != null && (
                    <span className="font-mono text-[10px] opacity-60">{st.durationMs}ms</span>
                  )}
                </div>
                {st.args && Object.keys(st.args).length > 0 && (
                  <div className="mt-1 truncate font-mono text-[11px] opacity-70">
                    Input: {JSON.stringify(st.args)}
                  </div>
                )}
                {st.outputSummary && (
                  <div className="mt-1 line-clamp-2 text-[11px] opacity-85">
                    → {st.outputSummary}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function buildRequestUrl(endpointMode, model, stream) {
  const action = stream ? 'streamGenerateContent?alt=sse' : 'generateContent';
  const cleanModel = model.trim().replace(/^models\//, '');
  if (endpointMode === 'vertex') {
    return `https://aiplatform.googleapis.com/v1/publishers/google/models/${encodeURIComponent(cleanModel)}:${action}`;
  }
  return `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cleanModel)}:${action}`;
}

function buildGlobalMemoryContext(allConversations, activeConvId, savedMemories = []) {
  const sections = [];

  if (Array.isArray(savedMemories) && savedMemories.length > 0) {
    const facts = savedMemories
      .slice(0, 30)
      .map((m, i) => `${i + 1}. ${m.text}`)
      .join('\n');
    sections.push(`[Ký ức dài hạn đã lưu về người dùng]:\n${facts}`);
  }

  const otherConvs = (allConversations || [])
    .filter((c) => c.id !== activeConvId && Array.isArray(c.messages) && c.messages.length > 0)
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.updatedAt || 0) - (a.updatedAt || 0));

  if (otherConvs.length > 0) {
    const convSnippets = [];
    let charBudget = 5500;

    for (const conv of otherConvs) {
      if (charBudget <= 120) break;
      const validMsgs = conv.messages.filter((m) => !m.isError && m.content && m.content.trim());
      if (validMsgs.length === 0) continue;
      // Take up to the 6 most relevant/recent messages per past conversation
      const slice = validMsgs.slice(-6);
      const lines = slice.map((m) => {
        const roleLabel = m.role === 'user' ? 'Người dùng' : 'AI';
        const clean = m.content.replace(/\s+/g, ' ').trim().slice(0, 260);
        return `  - ${roleLabel}: ${clean}`;
      });
      const block = `• Cuộc trò chuyện "${conv.title}":\n${lines.join('\n')}`;
      if (block.length <= charBudget) {
        convSnippets.push(block);
        charBudget -= block.length;
      } else {
        convSnippets.push(block.slice(0, charBudget) + '...');
        charBudget = 0;
      }
    }

    if (convSnippets.length > 0) {
      sections.push(
        `[Tóm tắt ngữ cảnh từ ${convSnippets.length} cuộc trò chuyện trước đó của người dùng — hãy ghi nhớ và liên kết tự nhiên khi liên quan]:\n${convSnippets.join('\n')}`
      );
    }
  }

  return sections.join('\n\n');
}

function buildGeminiPayload(messages, settings, modelId = '', memoryContext = '') {
  const isGemma = /^gemma/i.test(String(modelId || '').replace(/^models\//, ''));
  const baseSys = (settings.systemInstruction || '').trim();

  const deepDirectives = [];
  const toneObj = AI_TONE_OPTIONS.find((t) => t.id === settings.aiTone);
  if (toneObj?.directive) deepDirectives.push(`- Giọng điệu: ${toneObj.directive}`);
  const lenObj = AI_LENGTH_OPTIONS.find((l) => l.id === settings.responseLength);
  if (lenObj?.directive) deepDirectives.push(`- Độ dài: ${lenObj.directive}`);
  const fmtObj = AI_FORMAT_OPTIONS.find((f) => f.id === settings.responseFormat);
  if (fmtObj?.directive) deepDirectives.push(`- Định dạng: ${fmtObj.directive}`);
  const langObj = AI_LANGUAGE_OPTIONS.find((l) => l.id === settings.responseLanguage);
  if (langObj?.directive) deepDirectives.push(`- Ngôn ngữ: ${langObj.directive}`);
  if (settings.userAbout && settings.userAbout.trim()) {
    deepDirectives.push(`- Hồ sơ người dùng: ${settings.userAbout.trim()}`);
  }
  if (settings.negativeConstraints && settings.negativeConstraints.trim()) {
    deepDirectives.push(`- QUY TẮC CẤM (TUYỆT ĐỐI KHÔNG LÀM): ${settings.negativeConstraints.trim()}`);
  }

  const appControlDirective =
    settings.allowAiControlApp !== false && !settings.enableAgentMode
      ? `=== QUYỀN TỰ ĐỘNG ĐIỀU KHIỂN ỨNG DỤNG & CÀI ĐẶT ===
Bạn CÓ QUYỀN trực tiếp bật/tắt tính năng và chỉnh sửa Cài đặt của ứng dụng này khi người dùng yêu cầu (ví dụ: đổi sáng/tối, đổi màu nhấn, đổi cỡ chữ, tắt/bật hiệu ứng Siri/animation, chuyển model, chỉnh Temperature/Top-P/giọng điệu/hồ sơ AI, bật/tắt Agent/Tạo ảnh/Web Search/Trí nhớ, hoặc mở File Studio/Image Studio/Live Voice/Cài đặt/Học tập...).
Khi thực hiện bất kỳ thay đổi nào, hãy trả lời xác nhận ngắn gọn bằng tiếng Việt và gắn ĐÚNG 1 thẻ điều khiển JSON hợp lệ ở cuối câu trả lời theo định dạng:
[[APP_CONTROL:{"theme":"light","accent":"violet","aiProfile":"coder","temperature":0.2,"enableAgentMode":true,"openPanel":"file_studio"}]]
Chỉ đưa vào JSON đúng các khóa cần thay đổi từ tập khóa hợp lệ: theme ("dark"|"light"), accent ("blue"|"violet"|"emerald"|"rose"|"amber"|"cyan"|"mono"), fontSize ("sm"|"md"|"lg"), density ("cozy"|"compact"), animations (boolean), typingSpeed ("slow"|"smooth"|"fast"|"instant"), aiEffectStyle ("aurora"|"minimal"|"neon"), siriEdgeGlow (boolean), siriDynamicIsland (boolean), siriWritingSweep (boolean), siriLiquidBorder (boolean), focusMode (boolean), model (string), intelligenceMode ("smart"|"deep"|"verify"|"fast"), aiProfile ("balanced"|"coder"|"researcher"|"creative"|"strategist"|"tutor"), temperature (0-2), topP (0.1-1), topK (1-100), maxOutputTokens (number), thinkingLevelOverride ("auto"|"OFF"|"LOW"|"MEDIUM"|"HIGH"), aiTone ("natural"|"direct"|"academic"|"friendly"|"creative"|"witty"), responseLength ("concise"|"balanced"|"detailed"|"comprehensive"), responseFormat ("markdown"|"bullets"|"table"|"code_only"|"json"), responseLanguage ("auto"|"vi"|"en"|"bilingual"), safetyLevel ("standard"|"strict"|"relaxed"), enableAgentMode (boolean), enableWebSearch (boolean), enableImageMode (boolean), enableGlobalMemory (boolean), openPanel ("settings"|"file_studio"|"image_studio"|"live_voice"|"study_studio"|"agent_workspace"|"arena"|"anim_studio"|"memory"|"prompt_lib"|"cmd_palette"|"new_chat"), settingsTab ("api"|"intel"|"deep_ai"|"display"|"applefx"|"agent_img"|"memory").
KHÔNG phát thẻ [[APP_CONTROL:...]] nếu người dùng không yêu cầu bật/tắt tính năng hay đổi cài đặt.`
      : '';

  const sysBlocks = [
    baseSys,
    deepDirectives.length > 0 ? `=== TÙY CHỈNH CHUYÊN SÂU ===\n${deepDirectives.join('\n')}` : '',
    appControlDirective,
    memoryContext,
  ].filter(Boolean);
  const sysText = sysBlocks.join('\n\n').trim();

  const histLimit = Math.max(2, Math.min(60, Number(settings.contextHistoryLimit) || 24));
  const filteredMsgs = messages
    .filter((m) => m.role === 'user' || m.role === 'model')
    .slice(-histLimit);

  const contents = filteredMsgs.map((m, idx) => {
    const parts = [];
    if (m.images && m.images.length > 0) {
      m.images.forEach((img) => {
        parts.push({
          inlineData: {
            mimeType: img.mimeType,
            data: img.base64,
          },
        });
      });
    }
    let combinedText = m.content || '';
    if (m.files && m.files.length > 0) {
      const filesBlock = m.files
        .map((f) => `\n\n--- Tệp đính kèm: ${f.name} ---\n${f.content}\n--- Hết tệp ${f.name} ---`)
        .join('');
      combinedText = (combinedText + filesBlock).trim();
    }
    if (isGemma && sysText && idx === 0 && m.role === 'user') {
      combinedText = `[Hướng dẫn hệ thống: ${sysText}]\n\n${combinedText}`;
    }
    if (combinedText.trim()) {
      parts.push({ text: combinedText });
    }
    return {
      role: m.role === 'user' ? 'user' : 'model',
      parts: parts.length > 0 ? parts : [{ text: ' ' }],
    };
  });

  const intelCfg =
    INTELLIGENCE_MODES.find((m) => m.id === settings.intelligenceMode) || INTELLIGENCE_MODES[0];
  const supportsThinking =
    !isGemma && /gemini-(4|3\.[6-9]|3-)/i.test(String(modelId || ''));
  const effectiveTemp =
    settings.overrideTempManual || intelCfg.tempOverride === null
      ? Number(settings.temperature ?? 0.7)
      : intelCfg.tempOverride;

  const generationConfig = {
    temperature: effectiveTemp,
    maxOutputTokens: Math.max(512, Number(settings.maxOutputTokens) || 8192),
  };

  const topP = Number(settings.topP);
  if (!Number.isNaN(topP) && topP > 0 && topP <= 1) generationConfig.topP = topP;
  const topK = Math.round(Number(settings.topK));
  if (!Number.isNaN(topK) && topK >= 1 && topK <= 100) generationConfig.topK = topK;

  if (!isGemma) {
    const freqPen = Number(settings.frequencyPenalty || 0);
    if (!Number.isNaN(freqPen) && freqPen !== 0) generationConfig.frequencyPenalty = freqPen;
    const presPen = Number(settings.presencePenalty || 0);
    if (!Number.isNaN(presPen) && presPen !== 0) generationConfig.presencePenalty = presPen;
    if (settings.stopSequences && String(settings.stopSequences).trim()) {
      const stops = String(settings.stopSequences)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 5);
      if (stops.length > 0) generationConfig.stopSequences = stops;
    }
    if (settings.seed !== undefined && String(settings.seed).trim() !== '') {
      const parsedSeed = parseInt(String(settings.seed).trim(), 10);
      if (!Number.isNaN(parsedSeed)) generationConfig.seed = parsedSeed;
    }
    if (settings.responseFormat === 'json' && !settings.enableWebSearch && !settings.enableAgentMode) {
      generationConfig.responseMimeType = 'application/json';
    }
  }

  const thinkOverride = settings.thinkingLevelOverride || 'auto';
  const resolvedThinkLevel =
    thinkOverride === 'OFF'
      ? null
      : thinkOverride === 'auto'
      ? intelCfg.thinkingLevel
      : thinkOverride;

  if (supportsThinking && settings.useThinkingConfig !== false && resolvedThinkLevel) {
    generationConfig.thinkingConfig = {
      thinkingLevel: resolvedThinkLevel,
      includeThoughts: resolvedThinkLevel === 'HIGH' || intelCfg.id === 'deep' || intelCfg.id === 'verify',
    };
  }

  const payload = {
    contents,
    generationConfig,
  };

  if (!isGemma && sysText) {
    payload.systemInstruction = {
      parts: [{ text: sysText }],
    };
  }

  if (!isGemma) {
    const safMap = settings.safetyCategories && typeof settings.safetyCategories === 'object'
      ? settings.safetyCategories
      : null;
    if (settings.safetyLevel === 'custom' && safMap) {
      const customList = SAFETY_CATEGORIES
        .map((cat) => ({
          category: cat.id,
          threshold: safMap[cat.id] || 'HARM_BLOCK_THRESHOLD_UNSPECIFIED',
        }))
        .filter((item) => item.threshold && item.threshold !== 'HARM_BLOCK_THRESHOLD_UNSPECIFIED');
      if (customList.length > 0) payload.safetySettings = customList;
    } else if (settings.safetyLevel && settings.safetyLevel !== 'standard') {
      const safObj = AI_SAFETY_OPTIONS.find((s) => s.id === settings.safetyLevel);
      if (safObj?.threshold) {
        payload.safetySettings = [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: safObj.threshold },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: safObj.threshold },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: safObj.threshold },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: safObj.threshold },
        ];
      }
    }
  }

  if (settings.enableWebSearch && !isGemma) {
    payload.tools = [{ google_search: {} }];
  }

  return payload;
}

function extractPartsTextAndThought(parts = []) {
  let text = '';
  let thought = '';
  for (const p of parts) {
    if (!p || typeof p.text !== 'string') continue;
    if (p.thought === true) {
      thought += p.text;
    } else {
      text += p.text;
    }
  }
  return { text, thought };
}

function formatApiErrorVietnamese(status, rawMsg, modelId) {
  const lower = String(rawMsg || '').toLowerCase();
  if (status === 429 || lower.includes('quota') || lower.includes('resource_exhausted')) {
    return `Model \`${modelId}\` bị giới hạn hạn mức (HTTP 429 — Quota Exceeded). Các model Paid-only (như Gemini 4 Neon/Carbon) hoặc model đã hết lượt Free Tier trong ngày sẽ báo lỗi này. (${rawMsg})`;
  }
  if (status === 403 || lower.includes('permission') || lower.includes('billing')) {
    return `API key hiện tại không có quyền gọi model \`${modelId}\` (HTTP 403 — có thể model yêu cầu gói trả phí/Billing hoặc bị giới hạn key). (${rawMsg})`;
  }
  if (status === 404 || lower.includes('not found')) {
    return `Không tìm thấy model \`${modelId}\` trên endpoint này (HTTP 404). Hãy nhấn **Kiểm tra & Tải** trong Cài đặt để đồng bộ danh sách model chính xác của tài khoản. (${rawMsg})`;
  }
  return `Lỗi gọi \`${modelId}\` (HTTP ${status || 'ERR'}): ${rawMsg}`;
}

export default function App() {
  const [isDark, setIsDark] = useState(() => safeGetStorage(STORAGE_KEYS.THEME, true));
  const [displayPrefs, setDisplayPrefs] = useState(() => {
    const saved = safeGetStorage(STORAGE_KEYS.DISPLAY, null);
    return {
      accent: saved?.accent && ACCENT_THEMES[saved.accent] ? saved.accent : 'blue',
      fontSize: saved?.fontSize && FONT_SIZE_MAP[saved.fontSize] ? saved.fontSize : 'md',
      density: saved?.density === 'compact' ? 'compact' : 'cozy',
      animations: saved?.animations ?? true,
      ambientGlow: saved?.ambientGlow ?? true,
      showStatsBar: saved?.showStatsBar ?? true,
      aiEffectStyle: saved?.aiEffectStyle && AI_EFFECT_STYLES[saved.aiEffectStyle] ? saved.aiEffectStyle : 'aurora',
      typingSpeed: saved?.typingSpeed && TYPEWRITER_SPEEDS[saved.typingSpeed] ? saved.typingSpeed : 'normal',
      msgAnim: saved?.msgAnim || 'fx-msg-01',
      avaAnim: saved?.avaAnim || 'fx-ava-01',
      aiAnim: saved?.aiAnim || 'fx-ai-01',
      bgAnim: saved?.bgAnim || 'fx-bg-01',
      uiAnim: saved?.uiAnim || 'fx-ui-01',
      appleEdgeGlow: saved?.appleEdgeGlow ?? true,
      appleDynamicIsland: saved?.appleDynamicIsland ?? true,
      appleSiriOrb: saved?.appleSiriOrb ?? true,
      appleLiquidGlass: saved?.appleLiquidGlass ?? true,
    };
  });

  const [conversations, setConversations] = useState(() => {
    const saved = safeGetStorage(STORAGE_KEYS.CONVERSATIONS, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return [createNewConversation()];
  });
  const [activeId, setActiveId] = useState(() => {
    const saved = safeGetStorage(STORAGE_KEYS.CONVERSATIONS, null);
    return Array.isArray(saved) && saved.length > 0 ? saved[0].id : null;
  });

  const [settings, setSettings] = useState(() => {
    const saved = safeGetStorage(STORAGE_KEYS.SETTINGS, null);
    return {
      apiKey: saved?.apiKey || DEFAULT_API_KEY,
      model: saved?.model || DEFAULT_MODELS[0].id,
      customModel: saved?.customModel || '',
      endpointMode: saved?.endpointMode || 'auto',
      systemInstruction: saved?.systemInstruction ?? SYSTEM_PRESETS[0].prompt,
      temperature: saved?.temperature ?? 0.6,
      maxOutputTokens: saved?.maxOutputTokens ?? 8192,
      intelligenceMode: saved?.intelligenceMode || 'deep',
      enableWebSearch: saved?.enableWebSearch ?? false,
      enableAgentMode: saved?.enableAgentMode ?? false,
      enabledAgentTools: (() => {
        const allNames = AGENT_TOOL_CATALOG.map((t) => t.name);
        if (!Array.isArray(saved?.enabledAgentTools)) return allNames;
        let merged = [...saved.enabledAgentTools];
        if (!saved?.webToolsMigrated) merged.push('browse_webpage', 'search_web_live');
        if (!saved?.appControlToolMigrated) merged.push('control_app_settings');
        return Array.from(new Set(merged));
      })(),
      webToolsMigrated: true,
      appControlToolMigrated: true,
      allowAiControlApp: saved?.allowAiControlApp !== undefined ? Boolean(saved.allowAiControlApp) : true,
      topP: typeof saved?.topP === 'number' ? saved.topP : 0.95,
      topK: typeof saved?.topK === 'number' ? saved.topK : 40,
      frequencyPenalty: typeof saved?.frequencyPenalty === 'number' ? saved.frequencyPenalty : 0,
      presencePenalty: typeof saved?.presencePenalty === 'number' ? saved.presencePenalty : 0,
      stopSequences: saved?.stopSequences || '',
      seed: saved?.seed ?? '',
      overrideTempManual: Boolean(saved?.overrideTempManual),
      thinkingLevelOverride: saved?.thinkingLevelOverride || 'auto',
      contextHistoryLimit: typeof saved?.contextHistoryLimit === 'number' ? saved.contextHistoryLimit : 24,
      aiTone: saved?.aiTone || 'natural',
      responseLength: saved?.responseLength || 'balanced',
      responseFormat: saved?.responseFormat || 'markdown',
      responseLanguage: saved?.responseLanguage || 'auto',
      userAbout: saved?.userAbout || '',
      negativeConstraints: saved?.negativeConstraints || '',
      safetyLevel: saved?.safetyLevel || 'standard',
      safetyCategories: {
        ...DEFAULT_SAFETY_MAP,
        ...(saved?.safetyCategories && typeof saved.safetyCategories === 'object' ? saved.safetyCategories : {}),
      },
      autoFallbackModel: saved?.autoFallbackModel ?? true,
      enableImageMode: saved?.enableImageMode ?? false,
      enableGlobalMemory: saved?.enableGlobalMemory ?? true,
    };
  });

  const [availableModels, setAvailableModels] = useState(DEFAULT_MODELS);
  const [input, setInput] = useState('');
  const [attachedImages, setAttachedImages] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebarCollapsed, setDesktopSidebarCollapsed] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [displayPanelOpen, setDisplayPanelOpen] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [renamingId, setRenamingId] = useState(null);
  const [renameText, setRenameText] = useState('');
  const [testingApi, setTestingApi] = useState(false);
  const [apiStatus, setApiStatus] = useState(null);
  const [editingMsgId, setEditingMsgId] = useState(null);
  const [editingMsgText, setEditingMsgText] = useState('');
  const [copiedMsgId, setCopiedMsgId] = useState(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [streamElapsed, setStreamElapsed] = useState(0);
  const [thinkingPhaseIdx, setThinkingPhaseIdx] = useState(0);
  const [recentlyCompletedId, setRecentlyCompletedId] = useState(null);
  const [animatingMsgId, setAnimatingMsgId] = useState(null);
  const [attachedFiles, setAttachedFiles] = useState([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);
  const [showStarredOnly, setShowStarredOnly] = useState(false);
  const [promptLibOpen, setPromptLibOpen] = useState(false);
  const [savedPrompts, setSavedPrompts] = useState(() =>
    safeGetStorage(STORAGE_KEYS.PROMPTS, DEFAULT_SAVED_PROMPTS)
  );
  const [newPromptTitle, setNewPromptTitle] = useState('');
  const [newPromptContent, setNewPromptContent] = useState('');
  const [inChatSearchOpen, setInChatSearchOpen] = useState(false);
  const [inChatQuery, setInChatQuery] = useState('');
  const [activeMatchIdx, setActiveMatchIdx] = useState(0);
  const [arenaOpen, setArenaOpen] = useState(false);
  const [arenaPrompt, setArenaPrompt] = useState('');
  const [arenaModelA, setArenaModelA] = useState(DEFAULT_MODELS[0].id);
  const [arenaModelB, setArenaModelB] = useState(DEFAULT_MODELS[2].id);
  const [arenaState, setArenaState] = useState({
    running: false,
    a: { text: '', latency: null, tokens: null, error: null, done: false },
    b: { text: '', latency: null, tokens: null, error: null, done: false },
  });
  const [agentWorkspaceOpen, setAgentWorkspaceOpen] = useState(false);
  const [animStudioOpen, setAnimStudioOpen] = useState(false);
  const [animCatFilter, setAnimCatFilter] = useState('all');
  const [animSearch, setAnimSearch] = useState('');
  const [animReplayKey, setAnimReplayKey] = useState(0);
  const [appleDemoActive, setAppleDemoActive] = useState(false);
  const [imageStudioOpen, setImageStudioOpen] = useState(false);
  const [fileStudioOpen, setFileStudioOpen] = useState(false);
  const [fileStudioTab, setFileStudioTab] = useState('ai');
  const [filePrompt, setFilePrompt] = useState('');
  const [fileFormat, setFileFormat] = useState('zip');
  const [fileArchiveName, setFileArchiveName] = useState('goi-file-ai.zip');
  const [fileQueue, setFileQueue] = useState([]);
  const [selectedFileId, setSelectedFileId] = useState(null);
  const [fileGenerating, setFileGenerating] = useState(false);
  const [newManualName, setNewManualName] = useState('ghi-chu.md');
  const [fileViewMode, setFileViewMode] = useState('preview'); // preview | code
  const [excelPreviewSheet, setExcelPreviewSheet] = useState(0);
  const fileStudioUploadRef = useRef(null);
  const [agentWebLogs, setAgentWebLogs] = useState(() => {
    try {
      const raw = localStorage.getItem('gemini_agent_web_logs_v1');
      const saved = raw ? JSON.parse(raw) : [];
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem('gemini_agent_web_logs_v1', JSON.stringify(agentWebLogs.slice(0, 30)));
    } catch {
      // ignore storage quota errors
    }
  }, [agentWebLogs]);

  // Live Voice Mode (Siri / ChatGPT Voice Overlay)
  const [liveVoiceOpen, setLiveVoiceOpen] = useState(false);
  const [liveVoicePhase, setLiveVoicePhase] = useState('idle'); // idle | listening | thinking | speaking
  const [liveVoiceLang, setLiveVoiceLang] = useState('vi-VN');
  const [liveVoiceTranscript, setLiveVoiceTranscript] = useState('');
  const [liveVoiceReply, setLiveVoiceReply] = useState('');
  const [liveVoiceMuted, setLiveVoiceMuted] = useState(false);
  const liveRecRef = useRef(null);
  const liveOpenRef = useRef(false);
  useEffect(() => {
    liveOpenRef.current = liveVoiceOpen;
  }, [liveVoiceOpen]);

  // Study Studio (Flashcards & Quiz)
  const [studyOpen, setStudyOpen] = useState(false);
  const [studyMode, setStudyMode] = useState('cards'); // cards | quiz
  const [studyTopic, setStudyTopic] = useState('');
  const [studyLoading, setStudyLoading] = useState(false);
  const [studyCards, setStudyCards] = useState([]);
  const [studyCardIdx, setStudyCardIdx] = useState(0);
  const [studyFlipped, setStudyFlipped] = useState(false);
  const [studyQuiz, setStudyQuiz] = useState([]);
  const [studyAnswers, setStudyAnswers] = useState({});
  const [studySubmitted, setStudySubmitted] = useState(false);

  // Spotlight Command Palette (Ctrl+K)
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [cmdActiveIdx, setCmdActiveIdx] = useState(0);

  // Floating Text Selection Quick Actions (Apple Writing Tools)
  const [selectionPopup, setSelectionPopup] = useState(null); // { text, x, y }

  const [imgPrompt, setImgPrompt] = useState('');
  const [imgModel, setImgModel] = useState('auto');
  const [imgStyle, setImgStyle] = useState('photo');
  const [imgAspect, setImgAspect] = useState('1:1');
  const [imgGenerating, setImgGenerating] = useState(false);
  const [imgEnhancing, setImgEnhancing] = useState(false);
  const [imgGallery, setImgGallery] = useState([]);
  const [memoryModalOpen, setMemoryModalOpen] = useState(false);
  const [iosSettingsTab, setIosSettingsTab] = useState('api');
  const [iosSettingsSearch, setIosSettingsSearch] = useState('');
  const [globalMemories, setGlobalMemories] = useState(() =>
    safeGetStorage(STORAGE_KEYS.GLOBAL_MEMORIES, [])
  );
  const [manualMemoryText, setManualMemoryText] = useState('');
  const [distillingMemory, setDistillingMemory] = useState(false);

  useEffect(() => {
    safeSetStorage(STORAGE_KEYS.GLOBAL_MEMORIES, globalMemories);
  }, [globalMemories]);
  const [agentNotes, setAgentNotes] = useState(() =>
    safeGetStorage(STORAGE_KEYS.AGENT_NOTES, [
      { id: 'note_welcome', text: 'Thử yêu cầu Agent tính lãi kép và vẽ biểu đồ tăng trưởng 5 năm', createdAt: Date.now() },
    ])
  );
  const [manualNoteText, setManualNoteText] = useState('');
  const agentNotesRef = useRef(agentNotes);
  useEffect(() => {
    agentNotesRef.current = agentNotes;
    safeSetStorage(STORAGE_KEYS.AGENT_NOTES, agentNotes);
  }, [agentNotes]);

  const abortControllerRef = useRef(null);
  const messagesEndRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const textFileInputRef = useRef(null);
  const importBackupRef = useRef(null);
  const recognitionRef = useRef(null);
  const toastTimerRef = useRef(null);

  const accent = ACCENT_THEMES[displayPrefs.accent] || ACCENT_THEMES.blue;
  const fontSizeClass = FONT_SIZE_MAP[displayPrefs.fontSize]?.textClass || FONT_SIZE_MAP.md.textClass;

  const activeConversation = useMemo(() => {
    return conversations.find((c) => c.id === activeId) || conversations[0];
  }, [conversations, activeId]);

  const conversationStats = useMemo(() => {
    const msgs = activeConversation?.messages || [];
    const totalTokens = msgs.reduce((sum, m) => sum + (m.meta?.tokens || 0), 0);
    const totalWords = msgs.reduce(
      (sum, m) => sum + (m.content ? m.content.trim().split(/\s+/).filter(Boolean).length : 0),
      0
    );
    return { count: msgs.length, totalTokens, totalWords };
  }, [activeConversation]);

  useEffect(() => {
    if (!activeId && conversations.length > 0) {
      setActiveId(conversations[0].id);
    }
  }, [activeId, conversations]);

  useEffect(() => {
    safeSetStorage(STORAGE_KEYS.CONVERSATIONS, conversations);
  }, [conversations]);

  useEffect(() => {
    safeSetStorage(STORAGE_KEYS.SETTINGS, settings);
  }, [settings]);

  useEffect(() => {
    safeSetStorage(STORAGE_KEYS.THEME, isDark);
  }, [isDark]);

  useEffect(() => {
    safeSetStorage(STORAGE_KEYS.DISPLAY, displayPrefs);
  }, [displayPrefs]);

  useEffect(() => {
    safeSetStorage(STORAGE_KEYS.PROMPTS, savedPrompts);
  }, [savedPrompts]);

  useEffect(() => {
    const key = settings.apiKey?.trim();
    if (!key) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
          headers: { 'x-goog-api-key': key },
        });
        if (!res.ok || cancelled) return;
        const data = await res.json();
        const fetched = (data.models || [])
          .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
          .map((m) => {
            const id = (m.name || '').replace(/^models\//, '');
            const existing = DEFAULT_MODELS.find((d) => d.id === id);
            return {
              id,
              label: existing ? existing.label : m.displayName || id,
              tag: existing ? existing.tag : 'Khả dụng trên API',
            };
          })
          .filter((m) => !/image|tts|live|transcribe|embedding|robotics|computer-use|deep-research/i.test(m.id));
        if (!cancelled && fetched.length > 0) {
          const merged = [...DEFAULT_MODELS];
          fetched.forEach((fm) => {
            if (!merged.some((d) => d.id === fm.id)) merged.push(fm);
          });
          setAvailableModels(merged);
        }
      } catch {
        // Silent background sync
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [settings.apiKey]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdQuery('');
        setCmdActiveIdx(0);
        setCmdPaletteOpen((v) => !v);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setInChatSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSettingsOpen(false);
        setDisplayPanelOpen(false);
        setPromptLibOpen(false);
        setLightboxImage(null);
        setDeleteTargetId(null);
        setArenaOpen(false);
        setInChatSearchOpen(false);
        setAgentWorkspaceOpen(false);
        setAnimStudioOpen(false);
        setImageStudioOpen(false);
        setMemoryModalOpen(false);
        setFileStudioOpen(false);
        setStudyOpen(false);
        setCmdPaletteOpen(false);
        setSelectionPopup(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    return () => {
      try {
        window.speechSynthesis?.cancel();
        recognitionRef.current?.stop();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  useEffect(() => {
    if (!showScrollBottom) {
      messagesEndRef.current?.scrollIntoView({
        behavior: displayPrefs.animations ? 'smooth' : 'auto',
      });
    }
  }, [activeConversation?.messages?.length, isStreaming, showScrollBottom, displayPrefs.animations]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 160) + 'px';
    }
  }, [input]);

  useEffect(() => {
    if (!isStreaming) {
      setStreamElapsed(0);
      setThinkingPhaseIdx(0);
      return;
    }
    const start = Date.now();
    const timer = setInterval(() => {
      const secs = (Date.now() - start) / 1000;
      setStreamElapsed(secs);
      setThinkingPhaseIdx(Math.min(THINKING_PHASES.length - 1, Math.floor(secs / 1.4)));
    }, 100);
    return () => clearInterval(timer);
  }, [isStreaming]);

  const handleScrollMessages = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBottom(distanceFromBottom > 140);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: displayPrefs.animations ? 'smooth' : 'auto',
    });
    setShowScrollBottom(false);
  };

  const showToast = (message, type = 'info') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, type });
    toastTimerRef.current = setTimeout(() => setToast(null), 2800);
  };

  const activeModelId = settings.customModel.trim() || settings.model;

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = !q
      ? conversations
      : conversations.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.messages.some((m) => (m.content || '').toLowerCase().includes(q))
        );
    return [...list].sort((a, b) => {
      if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
  }, [conversations, searchQuery]);

  const slashMatches = useMemo(() => {
    if (!input.startsWith('/') || input.includes(' ') || input.includes('\n')) return [];
    const q = input.toLowerCase();
    return SLASH_COMMANDS.filter((c) => c.cmd.startsWith(q));
  }, [input]);

  const visibleMessages = useMemo(() => {
    const msgs = activeConversation?.messages || [];
    if (!showStarredOnly) return msgs;
    return msgs.filter((m) => m.starred);
  }, [activeConversation, showStarredOnly]);

  const inChatMatches = useMemo(() => {
    const q = inChatQuery.trim().toLowerCase();
    if (!q) return [];
    return visibleMessages
      .filter((m) => (m.content || '').toLowerCase().includes(q))
      .map((m) => m.id);
  }, [visibleMessages, inChatQuery]);

  useEffect(() => {
    setActiveMatchIdx(0);
  }, [inChatQuery]);

  const jumpToMatch = (nextIdx) => {
    if (inChatMatches.length === 0) return;
    const wrapped = (nextIdx + inChatMatches.length) % inChatMatches.length;
    setActiveMatchIdx(wrapped);
    const el = document.getElementById('chat-msg-' + inChatMatches[wrapped]);
    if (el) {
      el.scrollIntoView({ behavior: displayPrefs.animations ? 'smooth' : 'auto', block: 'center' });
    }
  };

  const handleNewChat = () => {
    if (isStreaming) handleStop();
    const conv = createNewConversation();
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
    setSidebarOpen(false);
    setAttachedImages([]);
    setAttachedFiles([]);
    setInput('');
    setShowScrollBottom(false);
    setShowStarredOnly(false);
    setAnimatingMsgId(null);
  };

  const confirmDeleteConversation = (id) => {
    setConversations((prev) => {
      const next = prev.filter((c) => c.id !== id);
      if (next.length === 0) {
        const fresh = createNewConversation();
        setActiveId(fresh.id);
        return [fresh];
      }
      if (activeId === id) {
        setActiveId(next[0].id);
      }
      return next;
    });
    setDeleteTargetId(null);
    showToast('Đã xóa cuộc trò chuyện');
  };

  const startRename = (conv, e) => {
    e.stopPropagation();
    setRenamingId(conv.id);
    setRenameText(conv.title);
  };

  const commitRename = () => {
    if (!renamingId) return;
    const trimmed = renameText.trim();
    if (trimmed) {
      setConversations((prev) =>
        prev.map((c) => (c.id === renamingId ? { ...c, title: trimmed } : c))
      );
    }
    setRenamingId(null);
  };

  const togglePinConversation = (id, e) => {
    e.stopPropagation();
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, pinned: !c.pinned } : c))
    );
  };

  const toggleStarMessage = (msgId) => {
    if (!activeConversation) return;
    updateConversationMessages(activeConversation.id, (msgs) =>
      msgs.map((m) => (m.id === msgId ? { ...m, starred: !m.starred } : m))
    );
  };

  const handleBranchConversation = (msgId) => {
    if (!activeConversation || isStreaming) return;
    const idx = activeConversation.messages.findIndex((m) => m.id === msgId);
    if (idx === -1) return;
    const sliced = activeConversation.messages.slice(0, idx + 1).map((m) => ({ ...m }));
    const branched = {
      id: 'conv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      title: `Nhánh: ${activeConversation.title.replace(/^Nhánh:\s*/i, '').slice(0, 32)}`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: sliced,
    };
    setConversations((prev) => [branched, ...prev]);
    setActiveId(branched.id);
    setShowStarredOnly(false);
    showToast('Đã tạo nhánh hội thoại mới từ tin nhắn này');
  };

  const runSingleArenaModel = async (slotKey, modelId, promptText) => {
    const apiKey = settings.apiKey.trim();
    const start = performance.now();
    const payload = buildGeminiPayload(
      [{ role: 'user', content: promptText }],
      { ...settings, enableWebSearch: false },
      modelId
    );
    const endpointsToTry =
      settings.endpointMode === 'auto' ? ['aistudio', 'vertex'] : [settings.endpointMode];

    let lastErr = null;
    for (const ep of endpointsToTry) {
      try {
        const res = await fetch(buildRequestUrl(ep, modelId, true), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          let errMsg = `HTTP ${res.status}`;
          try {
            const ej = await res.json();
            errMsg = ej?.error?.message || errMsg;
          } catch {
            // ignore
          }
          lastErr = new Error(errMsg);
          if (settings.endpointMode === 'auto' && [401, 403, 404].includes(res.status)) continue;
          throw lastErr;
        }
        const reader = res.body?.getReader();
        let acc = '';
        let tokens = null;
        if (reader) {
          const decoder = new TextDecoder('utf-8');
          let buf = '';
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += decoder.decode(value, { stream: true });
            const lines = buf.split('\n');
            buf = lines.pop() || '';
            for (const line of lines) {
              const t = line.trim();
              if (!t.startsWith('data:')) continue;
              const js = t.slice(5).trim();
              if (!js || js === '[DONE]') continue;
              try {
                const c = JSON.parse(js);
                const { text: d } = extractPartsTextAndThought(c?.candidates?.[0]?.content?.parts || []);
                if (d) {
                  acc += d;
                  setArenaState((prev) => ({
                    ...prev,
                    [slotKey]: { ...prev[slotKey], text: acc },
                  }));
                }
                if (c?.usageMetadata?.totalTokenCount) tokens = c.usageMetadata.totalTokenCount;
              } catch {
                // ignore partial chunk
              }
            }
          }
        } else {
          const data = await res.json();
          acc = (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('');
          tokens = data?.usageMetadata?.totalTokenCount || null;
        }
        const elapsed = ((performance.now() - start) / 1000).toFixed(1);
        setArenaState((prev) => ({
          ...prev,
          [slotKey]: { text: acc || '(Trống)', latency: elapsed, tokens, error: null, done: true },
        }));
        return;
      } catch (err) {
        lastErr = err;
      }
    }
    setArenaState((prev) => ({
      ...prev,
      [slotKey]: {
        text: '',
        latency: null,
        tokens: null,
        error: lastErr?.message || 'Lỗi kết nối',
        done: true,
      },
    }));
  };

  const handleRunArena = async () => {
    const q = arenaPrompt.trim();
    if (!q || arenaState.running) return;
    if (!settings.apiKey.trim()) {
      showToast('Vui lòng nhập API key trong Cài đặt', 'error');
      return;
    }
    setArenaState({
      running: true,
      a: { text: '', latency: null, tokens: null, error: null, done: false },
      b: { text: '', latency: null, tokens: null, error: null, done: false },
    });
    await Promise.all([
      runSingleArenaModel('a', arenaModelA, q),
      runSingleArenaModel('b', arenaModelB, q),
    ]);
    setArenaState((prev) => ({ ...prev, running: false }));
  };

  const handleAdoptArenaReply = (modelId, slotData) => {
    if (!slotData?.text) return;
    const conv = createNewConversation();
    conv.title = arenaPrompt.trim().slice(0, 40) || 'So sánh Model';
    conv.messages = [
      { id: 'msg_u_' + Date.now(), role: 'user', content: arenaPrompt.trim(), createdAt: Date.now() },
      {
        id: 'msg_a_' + (Date.now() + 1),
        role: 'model',
        content: slotData.text,
        createdAt: Date.now(),
        meta: { model: modelId, latency: slotData.latency, tokens: slotData.tokens },
      },
    ];
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
    setArenaOpen(false);
    showToast(`Đã đưa câu trả lời của ${modelId} vào cuộc trò chuyện`);
  };

  const handleTextFileSelect = (files) => {
    if (!files || files.length === 0) return;
    const allowedExt = /\.(txt|md|json|csv|js|jsx|ts|tsx|py|html|css|xml|yml|yaml|sql|log)$/i;
    Array.from(files)
      .slice(0, 4)
      .forEach((file) => {
        if (file.type.startsWith('image/')) {
          handleImageSelect([file]);
          return;
        }
        if (!allowedExt.test(file.name) && !file.type.startsWith('text/')) {
          showToast(`Không hỗ trợ định dạng "${file.name}"`, 'error');
          return;
        }
        if (file.size > 512 * 1024) {
          showToast(`Tệp "${file.name}" vượt quá 512KB`, 'error');
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          setAttachedFiles((prev) => [
            ...prev,
            {
              id: 'file_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
              name: file.name,
              size: file.size,
              content: String(reader.result || ''),
            },
          ]);
        };
        reader.readAsText(file);
      });
  };

  const toggleVoiceInput = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Trình duyệt hiện tại không hỗ trợ nhập giọng nói', 'error');
      return;
    }
    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore
      }
      setIsListening(false);
      return;
    }
    try {
      const recognition = new SpeechRec();
      recognition.lang = 'vi-VN';
      recognition.interimResults = false;
      recognition.continuous = false;
      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((r) => r[0]?.transcript || '')
          .join(' ')
          .trim();
        if (transcript) {
          setInput((prev) => (prev ? prev + ' ' + transcript : transcript));
        }
      };
      recognition.onerror = () => {
        setIsListening(false);
        showToast('Không thể nhận diện giọng nói, hãy thử lại', 'error');
      };
      recognition.onend = () => {
        setIsListening(false);
      };
      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
      showToast('Đang lắng nghe giọng nói...');
    } catch {
      setIsListening(false);
      showToast('Không thể khởi động micro', 'error');
    }
  };

  const toggleSpeakMessage = (msg) => {
    if (!('speechSynthesis' in window)) {
      showToast('Trình duyệt không hỗ trợ đọc văn bản', 'error');
      return;
    }
    try {
      if (speakingMsgId === msg.id) {
        window.speechSynthesis.cancel();
        setSpeakingMsgId(null);
        return;
      }
      window.speechSynthesis.cancel();
      const plain = stripMarkdown(msg.content);
      if (!plain) return;
      const utter = new SpeechSynthesisUtterance(plain);
      utter.lang = 'vi-VN';
      utter.rate = 1.02;
      utter.onend = () => setSpeakingMsgId(null);
      utter.onerror = () => setSpeakingMsgId(null);
      setSpeakingMsgId(msg.id);
      window.speechSynthesis.speak(utter);
    } catch {
      setSpeakingMsgId(null);
      showToast('Không thể phát âm thanh lúc này', 'error');
    }
  };

  const handleAddSavedPrompt = () => {
    const title = newPromptTitle.trim();
    const content = newPromptContent.trim();
    if (!title || !content) {
      showToast('Nhập đầy đủ tên và nội dung prompt', 'error');
      return;
    }
    setSavedPrompts((prev) => [
      { id: 'p_' + Date.now(), title, content },
      ...prev,
    ]);
    setNewPromptTitle('');
    setNewPromptContent('');
    showToast('Đã lưu prompt vào thư viện');
  };

  const callGeminiTextForFiles = async (promptText) => {
    const apiKey = settings.apiKey.trim();
    if (!apiKey) throw new Error('Vui lòng nhập API Key trong Cài đặt trước khi tạo file.');
    const activeModel = (settings.customModel.trim() || settings.model || 'gemini-3.8-flash').trim();
    const candidates = [activeModel, ...FREE_FALLBACK_ORDER.filter((m) => m !== activeModel)];
    let lastErr = null;
    for (const modelName of candidates) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: promptText }] }],
              generationConfig: { temperature: 0.4, maxOutputTokens: 8192 },
            }),
          }
        );
        if (!res.ok) {
          const errJson = await res.json().catch(() => ({}));
          lastErr = new Error(errJson?.error?.message || `HTTP ${res.status}`);
          if (res.status === 400 || res.status === 401) break;
          continue;
        }
        const data = await res.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const text = parts.filter((p) => !p.thought && p.text).map((p) => p.text).join('\n').trim();
        if (text) return { text, model: modelName };
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr || new Error('Không thể gọi Gemini để tạo file.');
  };

  const generateFilesWithAI = async ({ promptText, formatId }) => {
    const fmt = FILE_FORMAT_CATALOG.find((f) => f.id === formatId) || FILE_FORMAT_CATALOG[0];
    if (fmt.id === 'zip') {
      const instruction = `Bạn là chuyên gia kỹ thuật và tài liệu. Hãy tạo một bộ file hoàn chỉnh theo yêu cầu sau:
"${promptText}"

QUY TẮC BẮT BUỘC:
- Trả về DUY NHẤT một đối tượng JSON hợp lệ (không thêm giải thích ngoài JSON) theo đúng cấu trúc:
{
  "archiveName": "ten-goi-khong-dau.zip",
  "summary": "Mô tả ngắn 1 câu tiếng Việt về bộ file đã tạo",
  "files": [
    { "path": "ten-file-1.ext", "content": "Nội dung đầy đủ, hoàn chỉnh, không dùng placeholder" }
  ]
}
- Tạo từ 2 đến 6 file thực sự hữu ích, nội dung đầy đủ dùng được ngay.`;
      const { text, model } = await callGeminiTextForFiles(instruction);
      let cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
      const firstBrace = cleaned.indexOf('{');
      const lastBrace = cleaned.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1) cleaned = cleaned.slice(firstBrace, lastBrace + 1);
      let parsed = null;
      try {
        parsed = JSON.parse(cleaned);
      } catch {
        const extracted = extractFilesFromText(text, 'project');
        return {
          archiveName: 'goi-file-ai.zip',
          summary: `Đã tạo ${extracted.length} file bằng ${model}.`,
          files: extracted,
          model,
        };
      }
      const files = (Array.isArray(parsed.files) ? parsed.files : [])
        .filter((item) => item && (item.path || item.name))
        .map((item, idx) => ({
          id: 'ai_f_' + Date.now() + '_' + idx + '_' + Math.random().toString(36).slice(2, 5),
          name: String(item.path || item.name).replace(/^\/+/, ''),
          content: String(item.content ?? ''),
        }));
      if (files.length === 0) throw new Error('AI không trả về danh sách file hợp lệ.');
      const archiveName = String(parsed.archiveName || 'goi-file-ai.zip').endsWith('.zip')
        ? String(parsed.archiveName || 'goi-file-ai.zip')
        : `${parsed.archiveName}.zip`;
      return {
        archiveName,
        summary: parsed.summary || `Đã tạo bộ ${files.length} file hoàn chỉnh bằng ${model}.`,
        files,
        model,
      };
    }

    const formatHints = {
      xls: `Bạn là chuyên gia Microsoft Excel cấp cao. Hãy tận dụng FULL chức năng Excel (nhiều Sheet/Tab, công thức sống SUM/AVERAGE/IF/MAX/MIN, định dạng tiền tệ/phần trăm, gộp ô tiêu đề, đóng băng dòng tiêu đề, dòng tổng cộng có viền kế toán).
Trả về DUY NHẤT một đối tượng JSON hợp lệ (không bọc giải thích) theo cấu trúc:
{
  "workbookTitle": "Tên sổ tính",
  "sheets": [
    {
      "name": "Tên Sheet (<=28 ký tự)",
      "freezeHeader": true,
      "colWidths": [140, 200, 140, 140],
      "rows": [
        [{ "v": "TIÊU ĐỀ BẢNG TÍNH", "style": "title", "mergeAcross": 3 }],
        [{ "v": "Cột 1", "style": "header" }, { "v": "Cột 2", "style": "header" }, { "v": "Số tiền", "style": "header" }, { "v": "Đánh giá", "style": "header" }],
        [{ "v": "Mục 1", "style": "normal" }, { "v": "Mô tả", "style": "normal" }, { "v": 1500000, "style": "currency" }, { "v": "Đạt", "formula": "=IF(C3>=1000000,\\"Đạt\\",\\"Chưa\\")", "style": "good" }],
        [{ "v": "TỔNG CỘNG", "style": "total_text" }, { "v": "", "style": "total_text" }, { "v": 1500000, "formula": "=SUM(C3:C3)", "style": "total" }, { "v": "", "style": "total_text" }]
      ]
    }
  ]
}
Lưu ý: Tạo 2–3 Sheet hữu ích (ví dụ: Tổng quan KPI + Dữ liệu chi tiết), dùng số thực cho cột số/tiền tệ/tỷ lệ (ví dụ 0.25 với style "percent") và dùng công thức Excel chuẩn A1 chính xác theo đúng chỉ số dòng/cột (dòng đầu là 1, cột A là 1)!`,
      doc: `Bạn là chuyên gia soạn thảo Microsoft Word chuyên nghiệp. Hãy tận dụng FULL chức năng Word (Trang bìa sang trọng, Mục lục tự động, Header/Footer đánh số trang, Heading phân cấp, Khung Callout nhấn mạnh, Bảng biểu chuẩn doanh nghiệp, ngắt trang hợp lý và khối ký duyệt).
Trả về DUY NHẤT một đối tượng JSON hợp lệ (không bọc giải thích) theo cấu trúc:
{
  "title": "Tiêu đề chính của tài liệu",
  "subtitle": "Phụ đề mô tả ngắn gọn",
  "author": "Tên tác giả / Bộ phận",
  "date": "20/12/2026",
  "includeToc": true,
  "headerText": "Tiêu đề đầu trang",
  "footerText": "Chân trang tài liệu",
  "sections": [
    {
      "heading": "Tên mục",
      "level": 1,
      "paragraphs": ["Đoạn văn chi tiết..."],
      "bullets": ["Ý chính 1", "Ý chính 2"],
      "callout": { "title": "Điểm nhấn / Lưu ý quan trọng", "text": "Nội dung nhấn mạnh..." },
      "table": { "headers": ["Cột 1", "Cột 2", "Cột 3"], "rows": [["Dữ liệu 1", "Dữ liệu 2", "Dữ liệu 3"]] },
      "pageBreakBefore": false
    }
  ],
  "signature": { "role": "Người phê duyệt / Người lập", "name": "Họ và tên" }
}
Tạo 4–6 mục nội dung chuyên sâu, thực tế, đầy đủ số liệu và bảng biểu.`,
      ppt: `Bạn là nhà thiết kế bài thuyết trình PowerPoint chuyên nghiệp. Trả về DUY NHẤT một đối tượng JSON hợp lệ theo cấu trúc:
{
  "deckTitle": "Tiêu đề bài thuyết trình",
  "slides": [
    {
      "layout": "cover",
      "title": "Tiêu đề slide",
      "subtitle": "Phụ đề ấn tượng",
      "points": ["Ý chính 1", "Ý chính 2"],
      "metrics": [{ "value": "98%", "label": "Chỉ số nổi bật" }],
      "table": { "headers": ["Tiêu chí", "Giải pháp"], "rows": [["Tốc độ", "Nhanh gấp 3x"]] },
      "notes": "Ghi chú cho người thuyết trình"
    }
  ]
}
Tạo 6–8 slide đa dạng bố cục (cover, KPI metrics, bullet points, bảng so sánh, lộ trình, kết luận).`,
      pdf: 'Viết nội dung tài liệu tiếng Việt chi tiết, chuyên nghiệp, có tiêu đề chính (#), các mục lớn (##), mục nhỏ (###), gạch đầu dòng (-) và bảng số liệu rõ ràng để xuất PDF A4.',
      csv: 'Trả về DUY NHẤT nội dung CSV chuẩn (dòng 1 là header, các dòng sau là dữ liệu đầy đủ), không bọc markdown.',
      html: 'Trả về DUY NHẤT mã HTML5 hoàn chỉnh (gồm <!DOCTYPE html>, CSS đẹp bên trong <style> và JS nếu cần), không bọc markdown.',
      json: 'Trả về DUY NHẤT dữ liệu JSON hợp lệ, định dạng đẹp, không bọc markdown.',
      svg: 'Trả về DUY NHẤT mã SVG hoàn chỉnh (<svg ...>...</svg>), không bọc markdown.',
    };
    const instruction = `Tạo nội dung hoàn chỉnh cho tệp định dạng .${fmt.ext} (${fmt.label}) theo yêu cầu:
"${promptText}"
${formatHints[fmt.id] || `Trả về nội dung đầy đủ, sẵn sàng lưu thành tệp .${fmt.ext}, không dùng placeholder.`}`;
    const { text, model } = await callGeminiTextForFiles(instruction);
    let body = text.trim();
    const fenced = body.match(/^```[a-zA-Z0-9_-]*\n([\s\S]*?)```$/);
    if (fenced) body = fenced[1].trim();
    const slug = promptText
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 32) || 'tai-lieu-ai';
    const fileObj = {
      id: 'ai_f_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      name: `${slug}.${fmt.ext}`,
      content: body,
    };
    return {
      archiveName: `${slug}-bundle.zip`,
      summary: `Đã tạo tệp **${fileObj.name}** (${fmt.label}) bằng ${model}.`,
      files: [fileObj],
      model,
    };
  };

  const handleDownloadSingleFile = (fileObj, overrideExt = null) => {
    try {
      const targetName = overrideExt
        ? fileObj.name.replace(/\.[^.]+$/, '') + '.' + overrideExt
        : fileObj.name;
      const bytes = materializeFileBytes({ ...fileObj, name: targetName });
      const blob = new Blob([bytes], { type: getMimeForFilename(targetName) });
      triggerBlobDownload(blob, targetName.split('/').pop() || targetName);
      showToast(`Đã tải xuống ${targetName}`);
    } catch (err) {
      showToast(`Lỗi xuất file: ${err?.message || 'Không xác định'}`);
    }
  };

  const handleDownloadZipPackage = (filesList = fileQueue, archiveFilename = fileArchiveName) => {
    if (!filesList || filesList.length === 0) {
      showToast('Chưa có file nào trong gói để đóng gói .ZIP');
      return;
    }
    try {
      const entries = filesList.map((f) => ({
        name: f.name,
        bytes: materializeFileBytes(f),
      }));
      const zipBlob = buildZipBlob(entries);
      const finalName = String(archiveFilename || 'goi-file-ai.zip').trim().endsWith('.zip')
        ? String(archiveFilename || 'goi-file-ai.zip').trim()
        : `${String(archiveFilename || 'goi-file-ai').trim()}.zip`;
      triggerBlobDownload(zipBlob, finalName);
      showToast(`Đã đóng gói ${entries.length} file vào ${finalName}`);
    } catch (err) {
      showToast(`Lỗi đóng gói ZIP: ${err?.message || 'Không xác định'}`);
    }
  };

  const handleRunFileStudioAI = async () => {
    const trimmed = filePrompt.trim();
    if (!trimmed || fileGenerating) return;
    setFileGenerating(true);
    try {
      const res = await generateFilesWithAI({ promptText: trimmed, formatId: fileFormat });
      setFileQueue((prev) => [...res.files, ...prev]);
      if (res.files[0]) setSelectedFileId(res.files[0].id);
      if (res.archiveName) setFileArchiveName(res.archiveName);
      showToast(`Đã tạo ${res.files.length} file thành công (${res.model})`);
    } catch (err) {
      showToast(`Lỗi tạo file: ${err?.message || 'Vui lòng thử lại'}`);
    } finally {
      setFileGenerating(false);
    }
  };

  const handleExtractChatToFileStudio = (singleMsg = null) => {
    const extracted = [];
    if (singleMsg) {
      extracted.push(...extractFilesFromText(singleMsg.content || '', 'phan-hoi-ai'));
    } else if (activeConversation?.messages?.length) {
      activeConversation.messages.forEach((m, i) => {
        if (m.role === 'assistant' && m.content) {
          extracted.push(...extractFilesFromText(m.content, `chat_${i + 1}`));
        }
      });
    }
    if (extracted.length === 0) {
      showToast('Không tìm thấy nội dung/code để trích xuất');
      return;
    }
    setFileQueue((prev) => [...extracted, ...prev]);
    setSelectedFileId(extracted[0].id);
    setFileStudioOpen(true);
    showToast(`Đã nạp ${extracted.length} file vào Studio Đóng gói`);
  };

  const handleUploadLocalFilesToPackage = (fileList) => {
    if (!fileList || fileList.length === 0) return;
    Array.from(fileList).forEach((file) => {
      const reader = new FileReader();
      const isText = /^text\/|json|xml|javascript|svg|csv|markdown/.test(file.type) || /\.(txt|md|json|js|jsx|ts|tsx|py|html|css|csv|xml|yaml|yml|sql|sh|lua)$/i.test(file.name);
      reader.onload = () => {
        const newItem = isText
          ? {
              id: 'up_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
              name: file.name,
              content: String(reader.result || ''),
            }
          : {
              id: 'up_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
              name: file.name,
              content: `[Tệp nhị phân: ${file.name} • ${formatByteSize(file.size)}]`,
              rawBytes: new Uint8Array(reader.result),
            };
        setFileQueue((prev) => [newItem, ...prev]);
        setSelectedFileId(newItem.id);
      };
      if (isText) reader.readAsText(file);
      else reader.readAsArrayBuffer(file);
    });
    showToast(`Đã thêm ${fileList.length} tệp từ máy vào gói`);
  };

  // --- Live Voice Mode Handlers ---
  const stopLiveVoiceAll = () => {
    try {
      if (liveRecRef.current) {
        liveRecRef.current.onend = null;
        liveRecRef.current.stop();
        liveRecRef.current = null;
      }
    } catch {
      // ignore
    }
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
    setLiveVoicePhase('idle');
  };

  const startLiveListening = (langOverride = null) => {
    if (!liveOpenRef.current) return;
    const SpeechRec = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
    if (!SpeechRec) {
      showToast('Trình duyệt không hỗ trợ nhận diện giọng nói trực tiếp');
      setLiveVoicePhase('idle');
      return;
    }
    try {
      if (liveRecRef.current) {
        liveRecRef.current.onend = null;
        liveRecRef.current.stop();
      }
    } catch {
      // ignore
    }
    const rec = new SpeechRec();
    rec.lang = langOverride || liveVoiceLang;
    rec.interimResults = true;
    rec.continuous = false;
    let finalSpoken = '';
    setLiveVoicePhase('listening');
    setLiveVoiceTranscript('');

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0]?.transcript || '';
        if (event.results[i].isFinal) finalSpoken += piece + ' ';
        else interim += piece;
      }
      setLiveVoiceTranscript((finalSpoken + interim).trim());
    };

    rec.onerror = () => {
      if (liveOpenRef.current) setLiveVoicePhase('idle');
    };

    rec.onend = async () => {
      const spoken = finalSpoken.trim();
      if (!spoken || !liveOpenRef.current) {
        if (liveOpenRef.current) setLiveVoicePhase('idle');
        return;
      }
      setLiveVoicePhase('thinking');
      setLiveVoiceTranscript(spoken);
      try {
        const voicePrompt = `Bạn đang trò chuyện trực tiếp bằng giọng nói (Live Voice) với người dùng. Hãy trả lời thật tự nhiên, súc tích, thân thiện như người thật (2–4 câu, không dùng ký hiệu markdown như ** hay # để đọc thành tiếng mượt mà).\n\nNgười dùng vừa nói: "${spoken}"`;
        const { text: replyText, model } = await callGeminiTextForFiles(voicePrompt);
        const cleanReply = replyText.replace(/[*#_`~]/g, '').trim();
        setLiveVoiceReply(cleanReply);

        // Save voice turn to current conversation history
        const convId = activeId;
        if (convId) {
          const uMsg = { id: 'lv_u_' + Date.now(), role: 'user', content: `🎙️ ${spoken}`, createdAt: Date.now() };
          const aMsg = { id: 'lv_a_' + (Date.now() + 1), role: 'assistant', content: cleanReply, createdAt: Date.now() + 1, meta: { model } };
          updateConversationMessages(convId, (msgs) => [...msgs, uMsg, aMsg]);
        }

        if (!liveOpenRef.current) return;
        if (typeof window !== 'undefined' && window.speechSynthesis) {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(cleanReply);
          utter.lang = langOverride || liveVoiceLang;
          utter.rate = 1.05;
          setLiveVoicePhase('speaking');
          utter.onend = () => {
            if (liveOpenRef.current && !liveVoiceMuted) {
              startLiveListening(langOverride || liveVoiceLang);
            } else {
              setLiveVoicePhase('idle');
            }
          };
          utter.onerror = () => setLiveVoicePhase('idle');
          window.speechSynthesis.speak(utter);
        } else {
          setLiveVoicePhase('idle');
        }
      } catch (err) {
        setLiveVoiceReply(`Lỗi: ${err?.message || 'Không thể kết nối AI'}`);
        setLiveVoicePhase('idle');
      }
    };

    liveRecRef.current = rec;
    try {
      rec.start();
    } catch {
      setLiveVoicePhase('idle');
    }
  };

  const openLiveVoiceMode = () => {
    setLiveVoiceOpen(true);
    liveOpenRef.current = true;
    setLiveVoiceReply('');
    setLiveVoiceTranscript('');
    setLiveVoiceMuted(false);
    setTimeout(() => startLiveListening(liveVoiceLang), 250);
  };

  const closeLiveVoiceMode = () => {
    liveOpenRef.current = false;
    stopLiveVoiceAll();
    setLiveVoiceOpen(false);
  };

  // --- Study Studio (Flashcards & Quiz) Handlers ---
  const generateStudyKit = async (topicOrSource) => {
    const cleanInput = String(topicOrSource || studyTopic).trim();
    if (!cleanInput || studyLoading) return;
    setStudyOpen(true);
    setStudyLoading(true);
    setStudyTopic(cleanInput.slice(0, 140));
    setStudyCardIdx(0);
    setStudyFlipped(false);
    setStudyAnswers({});
    setStudySubmitted(false);
    try {
      const prompt = `Hãy tạo bộ học tập tương tác bằng tiếng Việt dựa trên chủ đề/nội dung sau:
"${cleanInput.slice(0, 3500)}"

Trả về DUY NHẤT JSON hợp lệ theo đúng cấu trúc:
{
  "cards": [
    { "front": "Câu hỏi / khái niệm ngắn gọn", "back": "Giải thích dễ hiểu, súc tích" }
  ],
  "quiz": [
    {
      "question": "Câu hỏi trắc nghiệm rõ ràng?",
      "options": ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
      "correctIndex": 0,
      "explanation": "Giải thích ngắn vì sao đúng"
    }
  ]
}
Tạo đúng 6 thẻ Flashcard và 5 câu hỏi Trắc nghiệm chất lượng cao.`;
      const { text } = await callGeminiTextForFiles(prompt);
      let cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
      const fb = cleaned.indexOf('{');
      const lb = cleaned.lastIndexOf('}');
      if (fb !== -1 && lb !== -1) cleaned = cleaned.slice(fb, lb + 1);
      const parsed = JSON.parse(cleaned);
      const cards = (Array.isArray(parsed.cards) ? parsed.cards : []).map((c, idx) => ({
        id: 'card_' + idx,
        front: String(c.front || ''),
        back: String(c.back || ''),
        mastered: false,
      }));
      const quiz = (Array.isArray(parsed.quiz) ? parsed.quiz : []).map((q, idx) => ({
        id: 'q_' + idx,
        question: String(q.question || ''),
        options: Array.isArray(q.options) ? q.options.slice(0, 4).map(String) : ['A', 'B', 'C', 'D'],
        correctIndex: Number.isInteger(q.correctIndex) ? q.correctIndex : 0,
        explanation: String(q.explanation || ''),
      }));
      setStudyCards(cards);
      setStudyQuiz(quiz);
      showToast(`Đã tạo ${cards.length} Flashcard & ${quiz.length} câu Trắc nghiệm`);
    } catch (err) {
      showToast(`Lỗi tạo bộ học tập: ${err?.message || 'Vui lòng thử lại'}`);
    } finally {
      setStudyLoading(false);
    }
  };

  // --- Floating Text Selection Quick Actions ---
  useEffect(() => {
    const handleMouseUp = () => {
      try {
        const sel = window.getSelection();
        const txt = (sel?.toString() || '').trim();
        if (txt.length >= 6 && txt.length <= 600) {
          const range = sel.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          if (rect.width > 8 && rect.top > 60 && rect.bottom < window.innerHeight - 80) {
            setSelectionPopup({
              text: txt,
              x: Math.min(window.innerWidth - 170, Math.max(170, rect.left + rect.width / 2)),
              y: Math.max(68, rect.top - 48),
            });
            return;
          }
        }
        setSelectionPopup(null);
      } catch {
        setSelectionPopup(null);
      }
    };
    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, []);

  // --- AI Self-Control Engine (Auto-Toggle Features & Edit Settings) ---
  const applyAppControlCommands = (cmd = {}) => {
    if (!cmd || typeof cmd !== 'object') return { changes: [], snapshot: null };
    if (settings.allowAiControlApp === false) {
      showToast('Quyền AI tự chỉnh Cài đặt đang tắt (bật lại trong Cài đặt)');
      return { changes: [], snapshot: null };
    }

    const snapshot = {
      isDark,
      desktopSidebarCollapsed,
      settings: { ...settings },
      displayPrefs: { ...displayPrefs },
    };

    const changes = [];
    const nextSettings = {};
    const nextDisplay = {};

    if (cmd.theme === 'dark' || cmd.theme === 'light') {
      setIsDark(cmd.theme === 'dark');
      changes.push(`Giao diện → ${cmd.theme === 'dark' ? 'Tối (Dark)' : 'Sáng (Light)'}`);
    }
    if (typeof cmd.focusMode === 'boolean') {
      setDesktopSidebarCollapsed(cmd.focusMode);
      changes.push(`Chế độ tập trung → ${cmd.focusMode ? 'Bật' : 'Tắt'}`);
    }
    if (cmd.accent && ACCENT_THEMES[cmd.accent]) {
      nextDisplay.accent = cmd.accent;
      changes.push(`Màu nhấn → ${ACCENT_THEMES[cmd.accent].name}`);
    }
    if (cmd.fontSize && FONT_SIZE_MAP[cmd.fontSize]) {
      nextDisplay.fontSize = cmd.fontSize;
      changes.push(`Cỡ chữ → ${FONT_SIZE_MAP[cmd.fontSize].label}`);
    }
    if (cmd.density === 'cozy' || cmd.density === 'compact') {
      nextDisplay.density = cmd.density;
      changes.push(`Mật độ → ${cmd.density === 'compact' ? 'Gọn gàng' : 'Thoải mái'}`);
    }
    if (typeof cmd.animations === 'boolean') {
      nextDisplay.animations = cmd.animations;
      changes.push(`Hiệu ứng chuyển động → ${cmd.animations ? 'Bật' : 'Tắt'}`);
    }
    if (['slow', 'smooth', 'fast', 'instant'].includes(cmd.typingSpeed)) {
      nextDisplay.typingSpeed = cmd.typingSpeed;
      changes.push(`Tốc độ hiện chữ → ${cmd.typingSpeed}`);
    }
    if (['aurora', 'minimal', 'neon'].includes(cmd.aiEffectStyle)) {
      nextDisplay.aiEffectStyle = cmd.aiEffectStyle;
      changes.push(`Hiệu ứng trả lời AI → ${cmd.aiEffectStyle}`);
    }
    if (typeof cmd.siriEdgeGlow === 'boolean') {
      nextDisplay.siriEdgeGlow = cmd.siriEdgeGlow;
      changes.push(`Viền sáng Siri → ${cmd.siriEdgeGlow ? 'Bật' : 'Tắt'}`);
    }
    if (typeof cmd.siriDynamicIsland === 'boolean') {
      nextDisplay.siriDynamicIsland = cmd.siriDynamicIsland;
      changes.push(`Dynamic Island AI → ${cmd.siriDynamicIsland ? 'Bật' : 'Tắt'}`);
    }
    if (typeof cmd.siriWritingSweep === 'boolean') {
      nextDisplay.siriWritingSweep = cmd.siriWritingSweep;
      changes.push(`Hiệu ứng Writing Tools → ${cmd.siriWritingSweep ? 'Bật' : 'Tắt'}`);
    }
    if (typeof cmd.siriLiquidBorder === 'boolean') {
      nextDisplay.siriLiquidBorder = cmd.siriLiquidBorder;
      changes.push(`Viền Liquid Glass → ${cmd.siriLiquidBorder ? 'Bật' : 'Tắt'}`);
    }

    if (cmd.aiProfile) {
      const prof = AI_DEEP_PROFILES.find((p) => p.id === cmd.aiProfile);
      if (prof) {
        Object.assign(nextSettings, prof.patch);
        changes.push(`Hồ sơ AI → ${prof.name}`);
      }
    }
    if (typeof cmd.model === 'string' && cmd.model.trim()) {
      nextSettings.model = cmd.model.trim();
      nextSettings.customModel = '';
      changes.push(`Model → ${cmd.model.trim()}`);
    }
    if (['smart', 'deep', 'verify', 'fast'].includes(cmd.intelligenceMode)) {
      nextSettings.intelligenceMode = cmd.intelligenceMode;
      const mObj = INTELLIGENCE_MODES.find((m) => m.id === cmd.intelligenceMode);
      changes.push(`Chế độ thông minh → ${mObj ? mObj.label : cmd.intelligenceMode}`);
    }
    if (typeof cmd.temperature === 'number' && !Number.isNaN(cmd.temperature)) {
      const t = Math.max(0, Math.min(2, cmd.temperature));
      nextSettings.temperature = t;
      nextSettings.overrideTempManual = true;
      changes.push(`Temperature → ${t}`);
    }
    if (typeof cmd.topP === 'number' && !Number.isNaN(cmd.topP)) {
      nextSettings.topP = Math.max(0.1, Math.min(1, cmd.topP));
      changes.push(`Top-P → ${nextSettings.topP}`);
    }
    if (typeof cmd.topK === 'number' && !Number.isNaN(cmd.topK)) {
      nextSettings.topK = Math.max(1, Math.min(100, Math.round(cmd.topK)));
      changes.push(`Top-K → ${nextSettings.topK}`);
    }
    if (typeof cmd.maxOutputTokens === 'number' && cmd.maxOutputTokens >= 512) {
      nextSettings.maxOutputTokens = Math.min(16384, Math.round(cmd.maxOutputTokens));
      changes.push(`Max Tokens → ${nextSettings.maxOutputTokens}`);
    }
    if (typeof cmd.frequencyPenalty === 'number') {
      nextSettings.frequencyPenalty = Math.max(-1, Math.min(2, cmd.frequencyPenalty));
      changes.push(`Frequency Penalty → ${nextSettings.frequencyPenalty}`);
    }
    if (typeof cmd.presencePenalty === 'number') {
      nextSettings.presencePenalty = Math.max(-1, Math.min(2, cmd.presencePenalty));
      changes.push(`Presence Penalty → ${nextSettings.presencePenalty}`);
    }
    if (['auto', 'OFF', 'LOW', 'MEDIUM', 'HIGH'].includes(cmd.thinkingLevelOverride)) {
      nextSettings.thinkingLevelOverride = cmd.thinkingLevelOverride;
      changes.push(`Thinking Level → ${cmd.thinkingLevelOverride}`);
    }
    if (typeof cmd.contextHistoryLimit === 'number') {
      nextSettings.contextHistoryLimit = Math.max(4, Math.min(50, Math.round(cmd.contextHistoryLimit)));
      changes.push(`Cửa sổ ngữ cảnh → ${nextSettings.contextHistoryLimit} tin`);
    }
    if (AI_TONE_OPTIONS.some((t) => t.id === cmd.aiTone)) {
      nextSettings.aiTone = cmd.aiTone;
      changes.push(`Giọng điệu → ${AI_TONE_OPTIONS.find((t) => t.id === cmd.aiTone).label}`);
    }
    if (AI_LENGTH_OPTIONS.some((l) => l.id === cmd.responseLength)) {
      nextSettings.responseLength = cmd.responseLength;
      changes.push(`Độ dài → ${AI_LENGTH_OPTIONS.find((l) => l.id === cmd.responseLength).label}`);
    }
    if (AI_FORMAT_OPTIONS.some((f) => f.id === cmd.responseFormat)) {
      nextSettings.responseFormat = cmd.responseFormat;
      changes.push(`Định dạng → ${AI_FORMAT_OPTIONS.find((f) => f.id === cmd.responseFormat).label}`);
    }
    if (AI_LANGUAGE_OPTIONS.some((l) => l.id === cmd.responseLanguage)) {
      nextSettings.responseLanguage = cmd.responseLanguage;
      changes.push(`Ngôn ngữ → ${AI_LANGUAGE_OPTIONS.find((l) => l.id === cmd.responseLanguage).label}`);
    }
    if (AI_SAFETY_OPTIONS.some((s) => s.id === cmd.safetyLevel)) {
      const safObj = AI_SAFETY_OPTIONS.find((s) => s.id === cmd.safetyLevel);
      nextSettings.safetyLevel = cmd.safetyLevel;
      if (safObj?.threshold) {
        nextSettings.safetyCategories = {
          HARM_CATEGORY_HARASSMENT: safObj.threshold,
          HARM_CATEGORY_HATE_SPEECH: safObj.threshold,
          HARM_CATEGORY_SEXUALLY_EXPLICIT: safObj.threshold,
          HARM_CATEGORY_DANGEROUS_CONTENT: safObj.threshold,
          HARM_CATEGORY_CIVIC_INTEGRITY: settings.safetyCategories?.HARM_CATEGORY_CIVIC_INTEGRITY || 'HARM_BLOCK_THRESHOLD_UNSPECIFIED',
        };
      }
      changes.push(`Bộ lọc an toàn → ${safObj.label}`);
    }
    if (typeof cmd.userAbout === 'string') {
      nextSettings.userAbout = cmd.userAbout;
      changes.push('Đã cập nhật Hồ sơ người dùng');
    }
    if (typeof cmd.negativeConstraints === 'string') {
      nextSettings.negativeConstraints = cmd.negativeConstraints;
      changes.push('Đã cập nhật Quy tắc cấm');
    }
    if (typeof cmd.systemInstruction === 'string' && cmd.systemInstruction.trim()) {
      nextSettings.systemInstruction = cmd.systemInstruction.trim();
      changes.push('Đã cập nhật System Prompt');
    }
    if (typeof cmd.enableAgentMode === 'boolean') {
      nextSettings.enableAgentMode = cmd.enableAgentMode;
      if (cmd.enableAgentMode) {
        nextSettings.enableWebSearch = false;
        nextSettings.enableImageMode = false;
      }
      changes.push(`Chế độ AI Agent → ${cmd.enableAgentMode ? 'Bật' : 'Tắt'}`);
    }
    if (typeof cmd.enableWebSearch === 'boolean') {
      nextSettings.enableWebSearch = cmd.enableWebSearch;
      if (cmd.enableWebSearch) nextSettings.enableAgentMode = false;
      changes.push(`Tìm kiếm Web → ${cmd.enableWebSearch ? 'Bật' : 'Tắt'}`);
    }
    if (typeof cmd.enableImageMode === 'boolean') {
      nextSettings.enableImageMode = cmd.enableImageMode;
      if (cmd.enableImageMode) nextSettings.enableAgentMode = false;
      changes.push(`Chế độ Tạo ảnh → ${cmd.enableImageMode ? 'Bật' : 'Tắt'}`);
    }
    if (typeof cmd.enableGlobalMemory === 'boolean') {
      nextSettings.enableGlobalMemory = cmd.enableGlobalMemory;
      changes.push(`Trí nhớ toàn cục → ${cmd.enableGlobalMemory ? 'Bật' : 'Tắt'}`);
    }

    if (Object.keys(nextDisplay).length > 0) {
      setDisplayPrefs((prev) => ({ ...prev, ...nextDisplay }));
    }
    if (Object.keys(nextSettings).length > 0) {
      setSettings((prev) => ({ ...prev, ...nextSettings }));
    }

    if (cmd.openPanel) {
      const p = String(cmd.openPanel);
      if (p === 'settings') {
        if (cmd.settingsTab) setIosSettingsTab(cmd.settingsTab);
        setSettingsOpen(true);
        changes.push('Mở Cài đặt iOS');
      } else if (p === 'file_studio') {
        setFileStudioOpen(true);
        changes.push('Mở Studio Tạo & Đóng gói File');
      } else if (p === 'image_studio') {
        setImageStudioOpen(true);
        changes.push('Mở Studio Tạo ảnh AI');
      } else if (p === 'live_voice') {
        openLiveVoiceMode();
        changes.push('Mở Live Voice');
      } else if (p === 'study_studio') {
        setStudyOpen(true);
        changes.push('Mở Studio Học tập');
      } else if (p === 'agent_workspace') {
        setAgentWorkspaceOpen(true);
        changes.push('Mở AI Agent Workspace');
      } else if (p === 'arena') {
        setArenaOpen(true);
        changes.push('Mở So sánh 2 Model (Arena)');
      } else if (p === 'anim_studio') {
        setAnimStudioOpen(true);
        changes.push('Mở Kho 100 Animation');
      } else if (p === 'memory') {
        setMemoryModalOpen(true);
        changes.push('Mở Trí nhớ AI');
      } else if (p === 'prompt_lib') {
        setPromptLibOpen(true);
        changes.push('Mở Thư viện Prompt');
      } else if (p === 'cmd_palette') {
        setCmdPaletteOpen(true);
        changes.push('Mở Spotlight (Ctrl+K)');
      } else if (p === 'new_chat') {
        handleNewChat();
        changes.push('Tạo cuộc trò chuyện mới');
      }
    }

    if (changes.length > 0) {
      showToast(`AI đã tự động chỉnh: ${changes.slice(0, 2).join(', ')}${changes.length > 2 ? ` (+${changes.length - 2})` : ''}`);
    }
    return { changes, snapshot };
  };

  const extractAndApplyAppControl = (rawText) => {
    const str = String(rawText || '');
    const regex = /\[\[APP_CONTROL:(\{[\s\S]*?\})\]\]/g;
    let match;
    let allChanges = [];
    let firstSnapshot = null;
    while ((match = regex.exec(str)) !== null) {
      try {
        const cmd = JSON.parse(match[1]);
        const res = applyAppControlCommands(cmd);
        if (res.changes.length > 0) {
          allChanges = [...allChanges, ...res.changes];
          if (!firstSnapshot) firstSnapshot = res.snapshot;
        }
      } catch {
        // ignore malformed control block
      }
    }
    const cleanText = str.replace(regex, '').trim();
    return {
      cleanText: cleanText || (allChanges.length > 0 ? 'Mình đã tự động cập nhật cài đặt theo yêu cầu của bạn.' : str),
      appliedControls: allChanges.length > 0 ? { changes: allChanges, snapshot: firstSnapshot, reverted: false } : null,
    };
  };

  const handleUndoAppControl = (convId, msgId, snapshot) => {
    if (!snapshot) return;
    setIsDark(snapshot.isDark);
    setDesktopSidebarCollapsed(snapshot.desktopSidebarCollapsed);
    setSettings(snapshot.settings);
    setDisplayPrefs(snapshot.displayPrefs);
    updateConversationMessages(convId, (msgs) =>
      msgs.map((m) =>
        m.id === msgId && m.appliedControls
          ? { ...m, appliedControls: { ...m.appliedControls, reverted: true } }
          : m
      )
    );
    showToast('Đã hoàn tác các thay đổi cài đặt trước đó');
  };

  const handleExportBackupJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      conversations,
      savedPrompts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gemini-chat-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất bản sao lưu JSON');
  };

  const handleImportBackupJson = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!Array.isArray(parsed.conversations) || parsed.conversations.length === 0) {
          throw new Error('File không hợp lệ');
        }
        setConversations(parsed.conversations);
        setActiveId(parsed.conversations[0].id);
        if (Array.isArray(parsed.savedPrompts)) {
          setSavedPrompts(parsed.savedPrompts);
        }
        showToast(`Đã khôi phục ${parsed.conversations.length} cuộc trò chuyện`);
      } catch {
        showToast('Tệp sao lưu JSON không đúng định dạng', 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleImageSelect = (files) => {
    if (!files || files.length === 0) return;
    const fileArray = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (fileArray.length === 0) {
      showToast('Chỉ hỗ trợ tệp hình ảnh (PNG, JPG, WebP)', 'error');
      return;
    }

    fileArray.slice(0, 4).forEach((file) => {
      if (file.size > 5 * 1024 * 1024) {
        showToast(`Ảnh "${file.name}" vượt quá 5MB`, 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        const base64 = dataUrl.split(',')[1] || '';
        setAttachedImages((prev) => [
          ...prev,
          {
            id: 'img_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            name: file.name,
            mimeType: file.type,
            previewUrl: dataUrl,
            base64,
          },
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsStreaming(false);
  };

  const updateConversationMessages = (convId, updater) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== convId) return c;
        const nextMsgs = typeof updater === 'function' ? updater(c.messages) : updater;
        return { ...c, messages: nextMsgs, updatedAt: Date.now() };
      })
    );
  };

  const executeAgentTool = async (name, args = {}) => {
    const t0 = performance.now();
    try {
      if (name === 'get_current_time') {
        const now = new Date();
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Ho_Chi_Minh';
        const formatted = now.toLocaleString('vi-VN', {
          weekday: 'long',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        return {
          result: { iso: now.toISOString(), formatted, timezone: tz },
          summary: `${formatted} (${tz})`,
          durationMs: Math.round(performance.now() - t0),
        };
      }

      if (name === 'calculate_math') {
        const val = safeMathEval(args.expression);
        return {
          result: { expression: args.expression, result: val },
          summary: `${args.expression} = ${val.toLocaleString('vi-VN')}`,
          durationMs: Math.round(performance.now() - t0),
        };
      }

      if (name === 'manage_notes') {
        const action = (args.action || 'list').toLowerCase();
        if (action === 'add' && args.text) {
          const item = {
            id: 'note_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
            text: String(args.text).trim(),
            createdAt: Date.now(),
          };
          const updated = [item, ...agentNotesRef.current];
          agentNotesRef.current = updated;
          setAgentNotes(updated);
          return {
            result: { status: 'added', note: item, total: updated.length },
            summary: `Đã thêm ghi chú: "${item.text}"`,
            durationMs: Math.round(performance.now() - t0),
          };
        }
        if (action === 'delete' && args.note_id) {
          const updated = agentNotesRef.current.filter((n) => n.id !== args.note_id);
          agentNotesRef.current = updated;
          setAgentNotes(updated);
          return {
            result: { status: 'deleted', remaining: updated.length },
            summary: `Đã xóa ghi chú ${args.note_id}`,
            durationMs: Math.round(performance.now() - t0),
          };
        }
        return {
          result: { notes: agentNotesRef.current, total: agentNotesRef.current.length },
          summary: `Đang có ${agentNotesRef.current.length} ghi chú trong Workspace`,
          durationMs: Math.round(performance.now() - t0),
        };
      }

      if (name === 'fetch_wikipedia_summary') {
        const lang = args.lang === 'en' ? 'en' : 'vi';
        const q = String(args.query || '').trim();
        const searchRes = await fetch(
          `https://${lang}.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(q)}&limit=1&format=json&origin=*`
        );
        const searchData = await searchRes.json();
        const bestTitle = searchData?.[1]?.[0] || q;
        const sumRes = await fetch(
          `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(bestTitle)}`
        );
        if (!sumRes.ok) throw new Error(`Không tìm thấy bài Wikipedia cho "${q}"`);
        const sumData = await sumRes.json();
        return {
          result: {
            title: sumData.title,
            extract: sumData.extract,
            url: sumData?.content_urls?.desktop?.page || '',
          },
          summary: `Wikipedia (${lang}): ${sumData.title}`,
          durationMs: Math.round(performance.now() - t0),
        };
      }

      if (name === 'generate_chart_data') {
        const chartObj = {
          title: String(args.title || 'Biểu đồ dữ liệu'),
          unit: String(args.unit || ''),
          labels: Array.isArray(args.labels) ? args.labels.map(String) : [],
          values: Array.isArray(args.values) ? args.values.map(Number) : [],
        };
        return {
          result: { status: 'rendered', chart: chartObj },
          chart: chartObj,
          summary: `Đã tạo biểu đồ "${chartObj.title}" (${chartObj.labels.length} cột)`,
          durationMs: Math.round(performance.now() - t0),
        };
      }

      if (name === 'analyze_text_stats') {
        const txt = String(args.text || '');
        const words = txt.trim() ? txt.trim().split(/\s+/).length : 0;
        const chars = txt.length;
        const sentences = txt.split(/[.!?]+/).filter((s) => s.trim()).length;
        const readMins = Math.max(1, Math.ceil(words / 200));
        return {
          result: { words, chars, sentences, estimatedReadingMinutes: readMins },
          summary: `${words} từ, ${chars} ký tự, ${sentences} câu (~${readMins} phút đọc)`,
          durationMs: Math.round(performance.now() - t0),
        };
      }

      if (name === 'browse_webpage') {
        let rawUrl = String(args.url || '').trim();
        if (!rawUrl) throw new Error('Thiếu đường dẫn URL cần truy cập');
        if (!/^https?:\/\//i.test(rawUrl)) rawUrl = 'https://' + rawUrl;
        let parsedUrl;
        try {
          parsedUrl = new URL(rawUrl);
        } catch {
          throw new Error(`URL không hợp lệ: ${rawUrl}`);
        }
        const normalizedUrl = parsedUrl.toString();
        const mode = String(args.extract_mode || 'summary').toLowerCase();
        const maxChars = mode === 'full_text' ? 9000 : 4500;

        const fetchWithTimeout = async (target, opts = {}, ms = 12000) => {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), ms);
          try {
            return await fetch(target, { ...opts, signal: ctrl.signal });
          } finally {
            clearTimeout(timer);
          }
        };

        const parseHtmlDocument = (htmlStr, baseUrl) => {
          const doc = new DOMParser().parseFromString(htmlStr, 'text/html');
          doc.querySelectorAll('script, style, noscript, iframe, svg').forEach((el) => el.remove());
          const pageTitle = (doc.querySelector('title')?.textContent || '').trim() || baseUrl;
          const metaDesc = (doc.querySelector('meta[name="description"]')?.getAttribute('content') || '').trim();
          const bodyText = (doc.body?.innerText || doc.body?.textContent || '')
            .replace(/[ \t]+/g, ' ')
            .replace(/\n{3,}/g, '\n\n')
            .trim();
          const links = Array.from(doc.querySelectorAll('a[href]'))
            .map((a) => {
              const label = (a.textContent || '').replace(/\s+/g, ' ').trim();
              let href = a.getAttribute('href') || '';
              try {
                href = new URL(href, baseUrl).toString();
              } catch {
                return null;
              }
              if (!/^https?:\/\//i.test(href)) return null;
              return { text: label.slice(0, 80) || href, url: href };
            })
            .filter(Boolean)
            .slice(0, 20);
          return { title: pageTitle, description: metaDesc, content: bodyText, links };
        };

        let pageResult = null;
        let usedMethod = '';

        // Tier 1: Jina Reader (CORS-enabled, renders JS sites & returns clean Markdown)
        try {
          const jinaRes = await fetchWithTimeout(`https://r.jina.ai/${normalizedUrl}`, {
            headers: { Accept: 'text/plain' },
          });
          if (jinaRes.ok) {
            const mdText = (await jinaRes.text()).trim();
            if (mdText && mdText.length > 80) {
              const titleMatch = mdText.match(/^Title:\s*(.+)$/m);
              const extractedLinks = [];
              const linkRe = /\[([^\]]{1,80})\]\((https?:\/\/[^)\s]+)\)/g;
              let lm;
              while ((lm = linkRe.exec(mdText)) !== null && extractedLinks.length < 20) {
                extractedLinks.push({ text: lm[1], url: lm[2] });
              }
              pageResult = {
                title: titleMatch ? titleMatch[1].trim() : parsedUrl.hostname,
                content: mdText.slice(0, maxChars),
                links: extractedLinks,
              };
              usedMethod = 'Jina Reader Live';
            }
          }
        } catch {
          // fallback to Tier 2
        }

        // Tier 2: AllOrigins JSON CORS Proxy
        if (!pageResult) {
          try {
            const aoRes = await fetchWithTimeout(
              `https://api.allorigins.win/get?url=${encodeURIComponent(normalizedUrl)}`
            );
            if (aoRes.ok) {
              const aoJson = await aoRes.json();
              if (aoJson?.contents && aoJson.contents.length > 80) {
                const parsed = parseHtmlDocument(aoJson.contents, normalizedUrl);
                if (parsed.content.length > 40) {
                  pageResult = {
                    title: parsed.title,
                    description: parsed.description,
                    content: parsed.content.slice(0, maxChars),
                    links: parsed.links,
                  };
                  usedMethod = 'AllOrigins Proxy';
                }
              }
            }
          } catch {
            // fallback to Tier 3
          }
        }

        // Tier 3: CorsProxy.io HTML Fallback
        if (!pageResult) {
          try {
            const cpRes = await fetchWithTimeout(
              `https://corsproxy.io/?${encodeURIComponent(normalizedUrl)}`
            );
            if (cpRes.ok) {
              const htmlText = await cpRes.text();
              if (htmlText && htmlText.length > 80) {
                const parsed = parseHtmlDocument(htmlText, normalizedUrl);
                if (parsed.content.length > 40) {
                  pageResult = {
                    title: parsed.title,
                    description: parsed.description,
                    content: parsed.content.slice(0, maxChars),
                    links: parsed.links,
                  };
                  usedMethod = 'CorsProxy Live';
                }
              }
            }
          } catch {
            // fallback to Tier 4
          }
        }

        // Tier 4: Gemini Google Search Grounding fallback for blocked/restricted sites
        if (!pageResult && settings.apiKey.trim()) {
          try {
            const gRes = await fetchWithTimeout(
              `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(activeModelId || 'gemini-3.8-flash')}:generateContent`,
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-goog-api-key': settings.apiKey.trim() },
                body: JSON.stringify({
                  contents: [
                    {
                      role: 'user',
                      parts: [
                        {
                          text: `Hãy tra cứu và tóm tắt chi tiết nội dung chính xác của trang web tại địa chỉ: ${normalizedUrl}`,
                        },
                      ],
                    },
                  ],
                  tools: [{ google_search: {} }],
                }),
              },
              14000
            );
            if (gRes.ok) {
              const gJson = await gRes.json();
              const gParts = gJson?.candidates?.[0]?.content?.parts || [];
              const gText = gParts.filter((p) => !p.thought && p.text).map((p) => p.text).join('\n').trim();
              if (gText) {
                pageResult = {
                  title: parsedUrl.hostname,
                  content: gText.slice(0, maxChars),
                  links: [],
                };
                usedMethod = 'Google Search Grounding';
              }
            }
          } catch {
            // exhausted all tiers
          }
        }

        if (!pageResult) {
          setAgentWebLogs((prev) => [
            { id: 'wl_' + Date.now(), url: normalizedUrl, title: parsedUrl.hostname, method: 'Thất bại', status: 'error', visitedAt: Date.now() },
            ...prev,
          ]);
          throw new Error(`Không thể đọc trực tiếp trang ${normalizedUrl} (trang có thể chặn bot hoặc yêu cầu đăng nhập).`);
        }

        setAgentWebLogs((prev) => [
          {
            id: 'wl_' + Date.now(),
            url: normalizedUrl,
            title: pageResult.title || parsedUrl.hostname,
            method: usedMethod,
            status: 'ok',
            visitedAt: Date.now(),
          },
          ...prev,
        ]);

        return {
          result: {
            url: normalizedUrl,
            title: pageResult.title,
            method: usedMethod,
            charCount: pageResult.content.length,
            content: mode === 'links' ? pageResult.content.slice(0, 1500) : pageResult.content,
            links: pageResult.links || [],
          },
          summary: `Đã đọc ${parsedUrl.hostname} (${pageResult.content.length.toLocaleString()} ký tự • ${usedMethod})`,
          durationMs: Math.round(performance.now() - t0),
        };
      }

      if (name === 'search_web_live') {
        const q = String(args.query || '').trim();
        if (!q) throw new Error('Thiếu từ khóa tìm kiếm');
        const apiKey = settings.apiKey.trim();
        let searchSummary = '';
        let foundSources = [];

        if (apiKey) {
          const searchModels = [activeModelId || 'gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-2.5-flash'];
          for (const sm of searchModels) {
            try {
              const sRes = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(sm)}:generateContent`,
                {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
                  body: JSON.stringify({
                    contents: [{ role: 'user', parts: [{ text: `Tìm kiếm thông tin mới nhất và liệt kê các nguồn web uy tín cho: ${q}` }] }],
                    tools: [{ google_search: {} }],
                  }),
                }
              );
              if (!sRes.ok) continue;
              const sJson = await sRes.json();
              const cand = sJson?.candidates?.[0];
              const parts = cand?.content?.parts || [];
              searchSummary = parts.filter((p) => !p.thought && p.text).map((p) => p.text).join('\n').trim();
              const chunks = cand?.groundingMetadata?.groundingChunks || [];
              foundSources = chunks
                .map((c) => c?.web)
                .filter((w) => w?.uri)
                .map((w) => ({ title: w.title || w.uri, url: w.uri }))
                .slice(0, 8);
              if (searchSummary || foundSources.length > 0) break;
            } catch {
              // try next model
            }
          }
        }

        if (!searchSummary && foundSources.length === 0) {
          try {
            const ddgRes = await fetch(
              `https://api.duckduckgo.com/?q=${encodeURIComponent(q)}&format=json&no_html=1&skip_disambig=1`
            );
            if (ddgRes.ok) {
              const ddg = await ddgRes.json();
              searchSummary = ddg.AbstractText || ddg.Heading || 'Đã tìm thấy kết quả liên quan.';
              if (ddg.AbstractURL) foundSources.push({ title: ddg.Heading || ddg.AbstractURL, url: ddg.AbstractURL });
              (ddg.RelatedTopics || []).slice(0, 5).forEach((rt) => {
                if (rt?.FirstURL && rt?.Text) foundSources.push({ title: rt.Text.slice(0, 90), url: rt.FirstURL });
              });
            }
          } catch {
            // fallback exhausted
          }
        }

        return {
          result: {
            query: q,
            summary: searchSummary || 'Không tìm thấy tóm tắt trực tiếp.',
            sources: foundSources,
          },
          summary: `Tìm thấy ${foundSources.length} nguồn web cho "${q}"`,
          durationMs: Math.round(performance.now() - t0),
        };
      }

      if (name === 'control_app_settings') {
        const res = applyAppControlCommands(args || {});
        if (res.changes.length === 0) {
          return {
            result: { applied: false, message: 'Không có tham số hợp lệ hoặc quyền AI tự chỉnh đang tắt.' },
            summary: 'Không có thay đổi nào được áp dụng',
            durationMs: Math.round(performance.now() - t0),
          };
        }
        return {
          result: { applied: true, changes: res.changes },
          summary: `Đã tự động chỉnh: ${res.changes.join(' • ')}`,
          durationMs: Math.round(performance.now() - t0),
        };
      }

      throw new Error(`Công cụ không xác định: ${name}`);
    } catch (err) {
      return {
        error: err.message || 'Lỗi thực thi công cụ',
        result: { error: err.message || 'Lỗi thực thi công cụ' },
        summary: `Lỗi: ${err.message}`,
        durationMs: Math.round(performance.now() - t0),
      };
    }
  };

  const runAgentLoop = async (historyMessages, assistantMsgId, convId) => {
    const apiKey = settings.apiKey.trim();
    if (!apiKey) {
      showToast('Vui lòng nhập API key trong phần Cài đặt', 'error');
      setSettingsOpen(true);
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    setAnimatingMsgId(assistantMsgId);
    setIsStreaming(true);

    const startTime = performance.now();
    const activeDecls = AGENT_TOOL_CATALOG.filter((t) =>
      (settings.enabledAgentTools || []).includes(t.name)
    ).map((t) => t.declaration);

    const agentMemCtx = settings.enableGlobalMemory
      ? buildGlobalMemoryContext(conversations, convId, globalMemories)
      : '';
    const basePayload = buildGeminiPayload(
      historyMessages,
      { ...settings, enableWebSearch: false },
      activeModelId,
      agentMemCtx
    );
    const loopContents = [...basePayload.contents];
    const agentSteps = [];
    const generatedCharts = [];
    let totalTokens = 0;
    let finalText = '';
    let usedEndpoint = 'aistudio';

    const endpointsToTry =
      settings.endpointMode === 'auto' ? ['aistudio', 'vertex'] : [settings.endpointMode];

    const callOnce = async (contentsSnapshot) => {
      const reqBody = {
        ...basePayload,
        contents: contentsSnapshot,
        systemInstruction: {
          parts: [
            {
              text:
                (settings.systemInstruction || '') +
                (agentMemCtx ? '\n\n' + agentMemCtx : '') +
                '\n\nBạn đang ở CHẾ ĐỘ AI AGENT tự chủ có quyền TRUY CẬP MỌI TRANG WEB. Khi người dùng đưa bất kỳ đường dẫn URL hoặc yêu cầu xem/đọc/phân tích một trang web, hãy gọi ngay công cụ `browse_webpage`. Khi cần thông tin mới nhất trên Internet hoặc tìm đường dẫn trang web, hãy gọi `search_web_live` rồi dùng `browse_webpage` để đọc sâu nội dung nếu cần. Bạn cũng có thể tính toán, xem ngày giờ, tra cứu Wikipedia, quản lý ghi chú và vẽ biểu đồ. Luôn trích dẫn đường dẫn nguồn rõ ràng và trả lời đầy đủ bằng tiếng Việt.',
            },
          ],
        },
      };
      if (activeDecls.length > 0) {
        reqBody.tools = [{ functionDeclarations: activeDecls }];
      }

      let lastErr = null;
      for (const ep of endpointsToTry) {
        const res = await fetch(buildRequestUrl(ep, activeModelId, false), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
          body: JSON.stringify(reqBody),
          signal: controller.signal,
        });
        if (!res.ok) {
          let errMsg = `HTTP ${res.status}`;
          try {
            const ej = await res.json();
            errMsg = ej?.error?.message || errMsg;
          } catch {
            // ignore
          }
          lastErr = new Error(errMsg);
          if (settings.endpointMode === 'auto' && [401, 403, 404].includes(res.status)) continue;
          throw lastErr;
        }
        usedEndpoint = ep;
        return await res.json();
      }
      throw lastErr || new Error('Không thể kết nối API');
    };

    try {
      const MAX_STEPS = 8;
      for (let step = 0; step < MAX_STEPS; step++) {
        if (controller.signal.aborted) break;
        const data = await callOnce(loopContents);
        if (data?.usageMetadata?.totalTokenCount) {
          totalTokens += data.usageMetadata.totalTokenCount;
        }
        const candidate = data?.candidates?.[0];
        const parts = candidate?.content?.parts || [];
        const fnCalls = parts.filter((p) => p.functionCall);
        const { text: textParts } = extractPartsTextAndThought(parts);

        if (fnCalls.length === 0) {
          finalText = textParts || '(Agent đã hoàn tất tác vụ)';
          break;
        }

        // Push model's functionCall turn
        loopContents.push({ role: 'model', parts });

        const fnResponseParts = [];
        for (const callPart of fnCalls) {
          const { name, args } = callPart.functionCall;
          const stepId = 'step_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
          agentSteps.push({
            id: stepId,
            toolName: name,
            args: args || {},
            status: 'running',
            outputSummary: '',
            durationMs: null,
          });
          updateConversationMessages(convId, (msgs) =>
            msgs.map((m) =>
              m.id === assistantMsgId
                ? { ...m, agentSteps: [...agentSteps], charts: [...generatedCharts] }
                : m
            )
          );

          const execRes = await executeAgentTool(name, args || {});
          if (execRes.chart) generatedCharts.push(execRes.chart);

          const idx = agentSteps.findIndex((s) => s.id === stepId);
          if (idx !== -1) {
            agentSteps[idx] = {
              ...agentSteps[idx],
              status: execRes.error ? 'error' : 'done',
              outputSummary: execRes.summary,
              durationMs: execRes.durationMs,
            };
          }
          updateConversationMessages(convId, (msgs) =>
            msgs.map((m) =>
              m.id === assistantMsgId
                ? { ...m, agentSteps: [...agentSteps], charts: [...generatedCharts] }
                : m
            )
          );

          fnResponseParts.push({
            functionResponse: {
              name,
              response: execRes.result,
            },
          });
        }

        loopContents.push({ role: 'user', parts: fnResponseParts });
      }

      const elapsedNum = Math.max(0.1, (performance.now() - startTime) / 1000);
      updateConversationMessages(convId, (msgs) =>
        msgs.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                content: finalText || '(Agent đã hoàn tất chuỗi công cụ)',
                agentSteps: [...agentSteps],
                charts: [...generatedCharts],
                isStreaming: false,
                meta: {
                  model: activeModelId,
                  endpoint: usedEndpoint,
                  latency: elapsedNum.toFixed(1),
                  tokens: totalTokens || null,
                  tps: totalTokens ? Math.round(totalTokens / elapsedNum) : null,
                },
              }
            : m
        )
      );
      setRecentlyCompletedId(assistantMsgId);
      setTimeout(() => {
        setRecentlyCompletedId((curr) => (curr === assistantMsgId ? null : curr));
      }, 1600);
    } catch (err) {
      if (err.name === 'AbortError') {
        updateConversationMessages(convId, (msgs) =>
          msgs.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content: m.content || '*(Đã dừng Agent)*',
                  agentSteps: [...agentSteps],
                  charts: [...generatedCharts],
                  isStreaming: false,
                }
              : m
          )
        );
      } else {
        updateConversationMessages(convId, (msgs) =>
          msgs.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content: `**Lỗi Chế độ Agent:** ${err.message}\n\nThử chuyển sang model hỗ trợ Function Calling (như \`gemini-4-hydrogen\` hoặc \`gemini-3.6-flash\`) hoặc tắt Chế độ Agent.`,
                  agentSteps: [...agentSteps],
                  isError: true,
                  isStreaming: false,
                }
              : m
          )
        );
        showToast('Lỗi thực thi Agent', 'error');
      }
    } finally {
      abortControllerRef.current = null;
      setIsStreaming(false);
    }
  };

  const downloadImageUrl = (url, filename = 'ai-image.png') => {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.click();
    showToast('Đang tải ảnh xuống...');
  };

  const generateAiImageCore = async ({
    promptText,
    modelChoice = 'auto',
    styleId = 'none',
    aspectId = '1:1',
    refImages = [],
  }) => {
    const styleObj = IMAGE_STYLES.find((s) => s.id === styleId) || IMAGE_STYLES[0];
    const ratioObj = IMAGE_ASPECT_RATIOS.find((r) => r.id === aspectId) || IMAGE_ASPECT_RATIOS[0];
    const fullPrompt = `${promptText.trim()}${styleObj.suffix}`;
    const apiKey = settings.apiKey.trim();

    const tryGeminiImageModel = async (mId) => {
      const parts = [];
      refImages.forEach((img) => {
        parts.push({ inlineData: { mimeType: img.mimeType, data: img.base64 } });
      });
      parts.push({ text: fullPrompt });

      const body = {
        contents: [{ role: 'user', parts }],
        generationConfig: {
          responseModalities: ['TEXT', 'IMAGE'],
          imageConfig: { aspectRatio: ratioObj.id },
        },
      };

      const res = await fetch(buildRequestUrl('aistudio', mId, false), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        let errMsg = `HTTP ${res.status}`;
        try {
          const ej = await res.json();
          errMsg = ej?.error?.message || errMsg;
        } catch {
          // ignore
        }
        throw new Error(errMsg);
      }

      const data = await res.json();
      const resParts = data?.candidates?.[0]?.content?.parts || [];
      const imgPart = resParts.find((p) => p.inlineData && p.inlineData.data);
      const caption = resParts
        .filter((p) => typeof p.text === 'string' && !p.thought)
        .map((p) => p.text)
        .join('')
        .trim();

      if (!imgPart) {
        throw new Error('Model không trả về dữ liệu ảnh');
      }

      const mime = imgPart.inlineData.mimeType || 'image/png';
      return {
        url: `data:${mime};base64,${imgPart.inlineData.data}`,
        caption,
        engine: mId,
        prompt: fullPrompt,
        aspect: ratioObj.id,
      };
    };

    const tryPollinationsFree = async () => {
      const seed = Math.floor(Math.random() * 1000000);
      const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(
        fullPrompt
      )}?width=${ratioObj.w}&height=${ratioObj.h}&seed=${seed}&nologo=true`;
      // Preload image to confirm it loads cleanly
      await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Không thể tải ảnh từ nguồn miễn phí'));
        img.src = url;
      });
      return {
        url,
        caption: '',
        engine: 'AI Miễn phí (Pollinations)',
        prompt: fullPrompt,
        aspect: ratioObj.id,
      };
    };

    if (modelChoice === 'free-pollinations') {
      return await tryPollinationsFree();
    }

    const geminiCandidates =
      modelChoice === 'auto' ? GEMINI_IMAGE_FALLBACKS : [modelChoice];

    let lastErr = null;
    if (apiKey) {
      for (const mId of geminiCandidates) {
        try {
          return await tryGeminiImageModel(mId);
        } catch (err) {
          lastErr = err;
        }
      }
    }

    if (modelChoice === 'auto') {
      return await tryPollinationsFree();
    }

    throw lastErr || new Error('Không thể tạo ảnh bằng model đã chọn');
  };

  const handleEnhanceImgPrompt = async () => {
    const raw = imgPrompt.trim();
    if (!raw || imgEnhancing) return;
    if (!settings.apiKey.trim()) {
      showToast('Cần API key để nâng cấp prompt bằng Gemini', 'error');
      return;
    }
    setImgEnhancing(true);
    try {
      const mId = FREE_FALLBACK_ORDER[0];
      const res = await fetch(buildRequestUrl('aistudio', mId, false), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': settings.apiKey.trim() },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `Rewrite the following image idea into ONE concise, vivid, high-quality English image generation prompt (describe subject, lighting, camera angle, mood, details). Return ONLY the prompt text without quotes or commentary:\n\n${raw}`,
                },
              ],
            },
          ],
        }),
      });
      const data = await res.json();
      const { text } = extractPartsTextAndThought(data?.candidates?.[0]?.content?.parts || []);
      if (text.trim()) {
        setImgPrompt(text.trim());
        showToast('Đã nâng cấp prompt chi tiết bằng Gemini!');
      } else {
        throw new Error('Không nhận được phản hồi');
      }
    } catch {
      showToast('Không thể nâng cấp prompt lúc này', 'error');
    } finally {
      setImgEnhancing(false);
    }
  };

  const handleStudioGenerateImage = async () => {
    const q = imgPrompt.trim();
    if (!q || imgGenerating) return;
    setImgGenerating(true);
    try {
      const result = await generateAiImageCore({
        promptText: q,
        modelChoice: imgModel,
        styleId: imgStyle,
        aspectId: imgAspect,
      });
      const item = {
        id: 'gen_img_' + Date.now(),
        createdAt: Date.now(),
        ...result,
      };
      setImgGallery((prev) => [item, ...prev]);
      showToast(`Đã tạo ảnh xong (${result.engine})`);
    } catch (err) {
      showToast(`Lỗi tạo ảnh: ${err.message}`, 'error');
    } finally {
      setImgGenerating(false);
    }
  };

  const memoryStats = useMemo(() => {
    const convsWithMsgs = conversations.filter((c) => c.messages && c.messages.length > 0);
    const totalMsgs = convsWithMsgs.reduce((s, c) => s + c.messages.length, 0);
    return { convCount: convsWithMsgs.length, msgCount: totalMsgs };
  }, [conversations]);

  const handleDistillAllMemories = async () => {
    if (distillingMemory) return;
    if (!settings.apiKey.trim()) {
      showToast('Cần API key để AI tổng hợp ký ức', 'error');
      return;
    }
    const transcript = conversations
      .filter((c) => c.messages && c.messages.length > 0)
      .slice(0, 15)
      .map((c) => {
        const lines = c.messages
          .filter((m) => !m.isError && m.content)
          .slice(-8)
          .map((m) => `${m.role === 'user' ? 'User' : 'AI'}: ${m.content.slice(0, 240)}`);
        return `### ${c.title}\n${lines.join('\n')}`;
      })
      .join('\n\n');

    if (!transcript.trim()) {
      showToast('Chưa có nội dung cuộc trò chuyện nào để tổng hợp', 'error');
      return;
    }

    setDistillingMemory(true);
    try {
      const mId = FREE_FALLBACK_ORDER[0];
      const res = await fetch(buildRequestUrl('aistudio', mId, false), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': settings.apiKey.trim() },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `Hãy đọc toàn bộ các cuộc trò chuyện dưới đây và trích xuất tối đa 8 sự thật/sở thích/dự án/thông tin quan trọng nhất về người dùng để AI ghi nhớ lâu dài. Trả về mỗi ý trên 1 dòng ngắn gọn bằng tiếng Việt (không đánh số, không giải thích thêm):\n\n${transcript.slice(0, 9000)}`,
                },
              ],
            },
          ],
        }),
      });
      const data = await res.json();
      const { text } = extractPartsTextAndThought(data?.candidates?.[0]?.content?.parts || []);
      const lines = text
        .split('\n')
        .map((l) => l.replace(/^[-*•\d.)\s]+/, '').trim())
        .filter((l) => l.length > 6);

      if (lines.length === 0) throw new Error('Không trích xuất được thông tin mới');

      setGlobalMemories((prev) => {
        const existingLower = new Set(prev.map((x) => x.text.toLowerCase()));
        const added = lines
          .filter((l) => !existingLower.has(l.toLowerCase()))
          .map((l) => ({
            id: 'mem_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
            text: l,
            createdAt: Date.now(),
          }));
        return [...added, ...prev].slice(0, 40);
      });
      showToast(`AI đã trích xuất và ghi nhớ ${lines.length} thông tin quan trọng!`);
    } catch (err) {
      showToast(`Không thể tổng hợp ký ức: ${err.message}`, 'error');
    } finally {
      setDistillingMemory(false);
    }
  };

  const handleSendImageToChat = (item) => {
    if (!activeConversation) return;
    const convId = activeConversation.id;
    const uMsg = {
      id: 'msg_u_' + Date.now(),
      role: 'user',
      content: `Tạo ảnh AI: ${item.prompt}`,
      createdAt: Date.now(),
    };
    const aMsg = {
      id: 'msg_a_' + (Date.now() + 1),
      role: 'model',
      content: item.caption || `Ảnh AI được tạo bởi **${item.engine}** (tỷ lệ \`${item.aspect}\`).`,
      generatedImages: [{ id: item.id, url: item.url, prompt: item.prompt, engine: item.engine }],
      createdAt: Date.now(),
      meta: { model: item.engine },
    };
    updateConversationMessages(convId, (msgs) => [...msgs, uMsg, aMsg]);
    setImageStudioOpen(false);
    showToast('Đã chèn ảnh vào cuộc trò chuyện');
  };

  const callGeminiWithFallback = async (historyMessages, assistantMsgId, convId, forceAgentMode = false) => {
    if (forceAgentMode || settings.enableAgentMode) {
      return runAgentLoop(historyMessages, assistantMsgId, convId);
    }
    const apiKey = settings.apiKey.trim();
    if (!apiKey) {
      showToast('Vui lòng nhập API key trong phần Cài đặt', 'error');
      setSettingsOpen(true);
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    setAnimatingMsgId(assistantMsgId);
    setIsStreaming(true);

    const startTime = performance.now();
    const endpointsToTry =
      settings.endpointMode === 'auto' ? ['aistudio', 'vertex'] : [settings.endpointMode];

    const modelsToTry = settings.autoFallbackModel
      ? [activeModelId, ...FREE_FALLBACK_ORDER.filter((m) => m !== activeModelId)]
      : [activeModelId];

    let primaryError = null;
    let succeeded = false;

    const tryModelCall = async (
      modelId,
      ep,
      useStream,
      allowWebSearch,
      useThinking = true,
      customHistory = null
    ) => {
      const memCtx = settings.enableGlobalMemory
        ? buildGlobalMemoryContext(conversations, convId, globalMemories)
        : '';
      const payload = buildGeminiPayload(
        customHistory || historyMessages,
        { ...settings, enableWebSearch: allowWebSearch, useThinkingConfig: useThinking },
        modelId,
        memCtx
      );
      const url = buildRequestUrl(ep, modelId, useStream);
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!response.ok) {
        let errMsg = `HTTP ${response.status}`;
        try {
          const errJson = await response.json();
          errMsg = errJson?.error?.message || errMsg;
        } catch {
          // Keep HTTP status
        }
        const err = new Error(errMsg);
        err.status = response.status;
        err.modelId = modelId;
        err.endpoint = ep;
        throw err;
      }

      if (!useStream || !response.body?.getReader) {
        const data = await response.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const { text, thought } = extractPartsTextAndThought(parts);
        const chunks = data?.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
        const groundingSources = chunks
          .filter((gc) => gc?.web?.uri)
          .map((gc) => ({ uri: gc.web.uri, title: gc.web.title || gc.web.uri }));
        return {
          text: text || '(Không có nội dung phản hồi)',
          thought,
          tokens: data?.usageMetadata?.totalTokenCount || null,
          sources: groundingSources,
        };
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';
      let accumulated = '';
      let accumulatedThought = '';
      let usageTokens = null;
      let groundingSources = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const jsonStr = trimmed.slice(5).trim();
          if (!jsonStr || jsonStr === '[DONE]') continue;
          try {
            const chunk = JSON.parse(jsonStr);
            const parts = chunk?.candidates?.[0]?.content?.parts || [];
            const { text: deltaText, thought: deltaThought } = extractPartsTextAndThought(parts);
            if (deltaThought) {
              accumulatedThought += deltaThought;
            }
            if (deltaText || deltaThought) {
              accumulated += deltaText;
              updateConversationMessages(convId, (msgs) =>
                msgs.map((m) =>
                  m.id === assistantMsgId
                    ? { ...m, content: accumulated, thought: accumulatedThought }
                    : m
                )
              );
            }
            if (chunk?.usageMetadata?.totalTokenCount) {
              usageTokens = chunk.usageMetadata.totalTokenCount;
            }
            const chunks = chunk?.candidates?.[0]?.groundingMetadata?.groundingChunks;
            if (Array.isArray(chunks) && chunks.length > 0) {
              chunks.forEach((gc) => {
                const uri = gc?.web?.uri;
                const title = gc?.web?.title;
                if (uri && !groundingSources.some((s) => s.uri === uri)) {
                  groundingSources.push({ uri, title: title || uri });
                }
              });
            }
          } catch {
            // Partial SSE chunk
          }
        }
      }

      return {
        text: accumulated || '(Không có nội dung phản hồi)',
        thought: accumulatedThought,
        tokens: usageTokens,
        sources: groundingSources,
      };
    };

    try {
      outerLoop: for (const candidateModel of modelsToTry) {
        if (controller.signal.aborted) break;
        for (const ep of endpointsToTry) {
          if (controller.signal.aborted) break;
          const intelCfg =
            INTELLIGENCE_MODES.find((m) => m.id === settings.intelligenceMode) || INTELLIGENCE_MODES[0];
          const attempts = [
            { stream: !intelCfg.twoPass, search: settings.enableWebSearch, thinking: true },
            ...(settings.enableWebSearch ? [{ stream: !intelCfg.twoPass, search: false, thinking: true }] : []),
            { stream: true, search: false, thinking: false },
            { stream: false, search: false, thinking: false },
          ];

          for (const att of attempts) {
            try {
              let res = await tryModelCall(candidateModel, ep, att.stream, att.search, att.thinking);

              // Real 2-Pass Self-Critique Refinement when 'Siêu kiểm chứng 2 vòng' is active
              if (intelCfg.twoPass && res.text && !controller.signal.aborted) {
                updateConversationMessages(convId, (msgs) =>
                  msgs.map((m) =>
                    m.id === assistantMsgId
                      ? {
                          ...m,
                          thought:
                            (res.thought ? res.thought + '\n\n' : '') +
                            '--- Vòng 1 (Nháp ban đầu đã tạo — đang tự phản biện & nâng cấp Vòng 2) ---\n' +
                            res.text.slice(0, 1200),
                        }
                      : m
                  )
                );
                try {
                  const critiqueHistory = [
                    ...historyMessages,
                    { role: 'model', content: res.text },
                    {
                      role: 'user',
                      content:
                        'Hãy tự kiểm tra lại câu trả lời vừa rồi thật nghiêm khắc: phát hiện mọi sai sót logic, thiếu sót chi tiết, lỗi code hoặc điểm diễn đạt chưa sắc nét. Sau đó viết lại MỘT phiên bản cuối cùng hoàn chỉnh, sâu sắc và chính xác hơn hẳn (chỉ trả về bản cuối cùng, không nhắc lại quá trình nháp).',
                    },
                  ];
                  const refined = await tryModelCall(
                    candidateModel,
                    ep,
                    true,
                    false,
                    att.thinking,
                    critiqueHistory
                  );
                  if (refined.text) {
                    res = {
                      ...refined,
                      thought:
                        (res.thought ? res.thought + '\n\n' : '') +
                        (refined.thought ? refined.thought : 'Đã tự kiểm chứng và tinh chỉnh qua 2 vòng suy luận.'),
                      tokens: (res.tokens || 0) + (refined.tokens || 0) || null,
                      sources: res.sources?.length ? res.sources : refined.sources,
                      verifiedTwoPass: true,
                    };
                  }
                } catch {
                  // Keep Pass 1 result if Pass 2 fails
                }
              }
              const elapsedNum = Math.max(0.1, (performance.now() - startTime) / 1000);
              const fellBack = candidateModel !== activeModelId;
              const ctrlResult = extractAndApplyAppControl(res.text);
              updateConversationMessages(convId, (msgs) =>
                msgs.map((m) =>
                  m.id === assistantMsgId
                    ? {
                        ...m,
                        content: ctrlResult.cleanText,
                        appliedControls: ctrlResult.appliedControls,
                        thought: res.thought || '',
                        isStreaming: false,
                        sources: res.sources || [],
                        meta: {
                          model: candidateModel,
                          requestedModel: fellBack ? activeModelId : null,
                          endpoint: ep,
                          latency: elapsedNum.toFixed(1),
                          tokens: res.tokens,
                          tps: res.tokens ? Math.round(res.tokens / elapsedNum) : null,
                          verifiedTwoPass: Boolean(res.verifiedTwoPass),
                          intelMode: settings.intelligenceMode,
                        },
                      }
                    : m
                )
              );
              if (fellBack) {
                showToast(`Model ${activeModelId} bị giới hạn — đã tự động chuyển sang ${candidateModel}`);
              } else if (settings.enableWebSearch && !att.search) {
                showToast('Tìm kiếm Web không khả dụng trên Free Tier — đã tự động trả lời không dùng Search');
              }
              setRecentlyCompletedId(assistantMsgId);
              setTimeout(() => {
                setRecentlyCompletedId((curr) => (curr === assistantMsgId ? null : curr));
              }, 1600);
              succeeded = true;
              break outerLoop;
            } catch (err) {
              if (err.name === 'AbortError') throw err;
              // Record the very first (most accurate) primary error on the user's selected model
              if (!primaryError && candidateModel === activeModelId && ep === endpointsToTry[0]) {
                primaryError = err;
              }
              // If 429 or 403 or 404 on this attempt and not a search-only failure, skip remaining retries on same (model, ep)
              if ([401, 403, 404, 429].includes(err.status) && !att.search) {
                break;
              }
            }
          }
        }
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        updateConversationMessages(convId, (msgs) =>
          msgs.map((m) =>
            m.id === assistantMsgId
              ? {
                  ...m,
                  content: m.content
                    ? m.content + '\n\n*(Đã dừng tạo phản hồi)*'
                    : '*(Đã dừng tạo phản hồi)*',
                  isStreaming: false,
                }
              : m
          )
        );
        succeeded = true;
      } else if (!primaryError) {
        primaryError = err;
      }
    }

    if (!succeeded) {
      const errToReport = primaryError || new Error('Không thể kết nối đến máy chủ Gemini');
      const friendlyMsg = formatApiErrorVietnamese(
        errToReport.status,
        errToReport.message,
        activeModelId
      );
      updateConversationMessages(convId, (msgs) =>
        msgs.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                content: `**Không thể gọi API:** ${friendlyMsg}`,
                isError: true,
                isStreaming: false,
              }
            : m
        )
      );
      showToast('Lỗi gọi API — xem chẩn đoán chi tiết trong tin nhắn', 'error');
    }

    abortControllerRef.current = null;
    setIsStreaming(false);
  };

  const handleSend = async (overrideText = null, forceAgentMode = false) => {
    const textToSend = (overrideText !== null ? overrideText : input).trim();
    if ((!textToSend && attachedImages.length === 0 && attachedFiles.length === 0) || isStreaming || !activeConversation) return;

    const convId = activeConversation.id;
    const userMsg = {
      id: 'msg_u_' + Date.now(),
      role: 'user',
      content: textToSend,
      images: attachedImages.map(({ id, name, mimeType, previewUrl, base64 }) => ({
        id,
        name,
        mimeType,
        previewUrl,
        base64,
      })),
      files: attachedFiles.map(({ id, name, size, content }) => ({
        id,
        name,
        size,
        content,
      })),
      createdAt: Date.now(),
    };

    const assistantMsg = {
      id: 'msg_a_' + (Date.now() + 1),
      role: 'model',
      content: '',
      isStreaming: true,
      createdAt: Date.now(),
    };

    const isFirstMessage = activeConversation.messages.length === 0;
    const fallbackTitle = attachedFiles.length > 0 ? `Phân tích ${attachedFiles[0].name}` : 'Phân tích hình ảnh';
    const nextTitle = isFirstMessage
      ? (textToSend || fallbackTitle).slice(0, 42) + ((textToSend || '').length > 42 ? '…' : '')
      : activeConversation.title;

    const historyForApi = [...activeConversation.messages.filter((m) => !m.isError), userMsg];

    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              title: nextTitle,
              updatedAt: Date.now(),
              messages: [...c.messages, userMsg, assistantMsg],
            }
          : c
      )
    );

    if (overrideText === null) setInput('');
    setAttachedImages([]);
    setAttachedFiles([]);
    setShowScrollBottom(false);
    setShowStarredOnly(false);

    const isInlineStudyCmd = /^\/hoc\b/i.test(textToSend);
    if (!forceAgentMode && isInlineStudyCmd) {
      const topic = textToSend.replace(/^\/hoc\s*/i, '').trim() || 'Kiến thức tổng quát về Trí tuệ Nhân tạo';
      updateConversationMessages(convId, (msgs) =>
        msgs.map((m) =>
          m.id === assistantMsg.id
            ? {
                ...m,
                content: `Đã mở **Studio Học tập AI** để tạo bộ Flashcard 3D & Trắc nghiệm cho chủ đề: **${topic}**.`,
                isStreaming: false,
              }
            : m
        )
      );
      generateStudyKit(topic);
      return;
    }

    const isInlineFileCmd = /^\/taofile\b/i.test(textToSend);
    if (!forceAgentMode && isInlineFileCmd) {
      const cleanFilePrompt = textToSend.replace(/^\/taofile\s*/i, '').trim() || 'Tạo bộ web giới thiệu cá nhân gồm index.html, style.css và script.js';
      const lowerP = cleanFilePrompt.toLowerCase();
      let detectedFmt = 'zip';
      if (/\b(excel|bảng tính|bang tinh|spreadsheet|xls|xlsx)\b/i.test(lowerP)) detectedFmt = 'xls';
      else if (/\b(word|văn bản|van ban|hợp đồng|hop dong|doc|docx)\b/i.test(lowerP)) detectedFmt = 'doc';
      else if (/\b(powerpoint|slide|thuyết trình|thuyet trinh|ppt|pptx|deck)\b/i.test(lowerP)) detectedFmt = 'ppt';
      else {
        for (const fmt of FILE_FORMAT_CATALOG) {
          if (fmt.id === 'zip') continue;
          if (new RegExp(`(\\.|\\b)${fmt.ext}\\b`, 'i').test(lowerP)) {
            detectedFmt = fmt.id;
            break;
          }
        }
      }
      if (/\b(zip|đóng gói|dong goi|dự án|du an|nhiều file|nhieu file|bộ file|bo file)\b/i.test(lowerP)) {
        detectedFmt = 'zip';
      }
      setIsStreaming(true);
      setAnimatingMsgId(assistantMsg.id);
      const t0 = performance.now();
      try {
        const res = await generateFilesWithAI({ promptText: cleanFilePrompt, formatId: detectedFmt });
        const elapsed = ((performance.now() - t0) / 1000).toFixed(1);
        updateConversationMessages(convId, (msgs) =>
          msgs.map((m) =>
            m.id === assistantMsg.id
              ? {
                  ...m,
                  content: res.summary,
                  generatedFiles: res.files,
                  generatedArchiveName: res.archiveName,
                  isStreaming: false,
                  meta: { model: res.model, latency: elapsed },
                }
              : m
          )
        );
        setFileQueue((prev) => [...res.files, ...prev]);
        if (res.files[0]) setSelectedFileId(res.files[0].id);
        setFileArchiveName(res.archiveName);
        setRecentlyCompletedId(assistantMsg.id);
        setTimeout(() => {
          setRecentlyCompletedId((curr) => (curr === assistantMsg.id ? null : curr));
        }, 1600);
        showToast(`Đã tạo & đóng gói ${res.files.length} file`);
      } catch (err) {
        updateConversationMessages(convId, (msgs) =>
          msgs.map((m) =>
            m.id === assistantMsg.id
              ? {
                  ...m,
                  content: `Không thể tạo file lúc này: ${err?.message || 'Lỗi kết nối API.'}`,
                  isStreaming: false,
                  isError: true,
                }
              : m
          )
        );
      } finally {
        setIsStreaming(false);
        setAnimatingMsgId(null);
      }
      return;
    }

    const isInlineImgCmd = /^\/taoanh\b/i.test(textToSend);
    if (!forceAgentMode && (settings.enableImageMode || isInlineImgCmd)) {
      const cleanImgPrompt = textToSend.replace(/^\/taoanh\s*/i, '').trim() || 'A cinematic futuristic artwork';
      setIsStreaming(true);
      setAnimatingMsgId(assistantMsg.id);
      const t0 = performance.now();
      try {
        const res = await generateAiImageCore({
          promptText: cleanImgPrompt,
          modelChoice: imgModel,
          styleId: imgStyle,
          aspectId: imgAspect,
          refImages: userMsg.images || [],
        });
        const elapsed = ((performance.now() - t0) / 1000).toFixed(1);
        updateConversationMessages(convId, (msgs) =>
          msgs.map((m) =>
            m.id === assistantMsg.id
              ? {
                  ...m,
                  content: res.caption || `Đã tạo ảnh AI theo mô tả của bạn bằng **${res.engine}** (tỷ lệ \`${res.aspect}\`).`,
                  generatedImages: [
                    { id: 'gen_' + Date.now(), url: res.url, prompt: res.prompt, engine: res.engine },
                  ],
                  isStreaming: false,
                  meta: { model: res.engine, latency: elapsed },
                }
              : m
          )
        );
        setImgGallery((prev) => [{ id: 'gen_' + Date.now(), createdAt: Date.now(), ...res }, ...prev]);
        setRecentlyCompletedId(assistantMsg.id);
        setTimeout(() => {
          setRecentlyCompletedId((curr) => (curr === assistantMsg.id ? null : curr));
        }, 1600);
        showToast(`Đã tạo ảnh xong (${res.engine})`);
      } catch (err) {
        updateConversationMessages(convId, (msgs) =>
          msgs.map((m) =>
            m.id === assistantMsg.id
              ? {
                  ...m,
                  content: `**Không thể tạo ảnh AI:** ${err.message}`,
                  isError: true,
                  isStreaming: false,
                }
              : m
          )
        );
        showToast('Lỗi tạo ảnh AI', 'error');
      } finally {
        setIsStreaming(false);
      }
      return;
    }

    await callGeminiWithFallback(historyForApi, assistantMsg.id, convId, forceAgentMode);
  };

  const handleRegenerate = async () => {
    if (isStreaming || !activeConversation) return;
    const msgs = activeConversation.messages;
    if (msgs.length === 0) return;

    let lastUserIdx = -1;
    for (let i = msgs.length - 1; i >= 0; i--) {
      if (msgs[i].role === 'user') {
        lastUserIdx = i;
        break;
      }
    }
    if (lastUserIdx === -1) return;

    const trimmedHistory = msgs.slice(0, lastUserIdx + 1);
    const assistantMsg = {
      id: 'msg_a_' + Date.now(),
      role: 'model',
      content: '',
      isStreaming: true,
      createdAt: Date.now(),
    };

    updateConversationMessages(activeConversation.id, [...trimmedHistory, assistantMsg]);
    await callGeminiWithFallback(
      trimmedHistory.filter((m) => !m.isError),
      assistantMsg.id,
      activeConversation.id
    );
  };

  const handleSaveEditMessage = async (msgId) => {
    const trimmed = editingMsgText.trim();
    if (!trimmed || isStreaming || !activeConversation) {
      setEditingMsgId(null);
      return;
    }

    const idx = activeConversation.messages.findIndex((m) => m.id === msgId);
    if (idx === -1) return;

    const updatedUserMsg = { ...activeConversation.messages[idx], content: trimmed };
    const nextHistory = [...activeConversation.messages.slice(0, idx), updatedUserMsg];
    const assistantMsg = {
      id: 'msg_a_' + Date.now(),
      role: 'model',
      content: '',
      isStreaming: true,
      createdAt: Date.now(),
    };

    setEditingMsgId(null);
    updateConversationMessages(activeConversation.id, [...nextHistory, assistantMsg]);
    await callGeminiWithFallback(
      nextHistory.filter((m) => !m.isError),
      assistantMsg.id,
      activeConversation.id
    );
  };

  const handleTestAndLoadModels = async () => {
    const key = settings.apiKey.trim();
    if (!key) {
      setApiStatus({ ok: false, message: 'Chưa nhập API key.' });
      return;
    }
    setTestingApi(true);
    setApiStatus(null);
    try {
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
        headers: { 'x-goog-api-key': key },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error?.message || `HTTP ${res.status}`);
      }
      const fetched = (data.models || [])
        .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
        .map((m) => {
          const id = (m.name || '').replace(/^models\//, '');
          return {
            id,
            label: m.displayName || id,
            tag: 'Từ tài khoản',
          };
        });

      if (fetched.length > 0) {
        const merged = [...DEFAULT_MODELS];
        fetched.forEach((fm) => {
          if (!merged.some((d) => d.id === fm.id)) merged.push(fm);
        });
        setAvailableModels(merged);
        setApiStatus({
          ok: true,
          message: `Kết nối thành công! Đã tìm thấy ${fetched.length} model khả dụng.`,
        });
        showToast(`Đã tải ${fetched.length} model từ API`);
      } else {
        setApiStatus({ ok: true, message: 'Kết nối hợp lệ (dùng danh sách model mặc định).' });
      }
    } catch (err) {
      setApiStatus({
        ok: false,
        message: `Kiểm tra thất bại trên AI Studio: ${err.message}. Nếu đây là Vertex AI Express key, hãy thử chat trực tiếp ở chế độ Tự động hoặc Vertex AI.`,
      });
    } finally {
      setTestingApi(false);
    }
  };

  const handleExportMarkdown = () => {
    if (!activeConversation || activeConversation.messages.length === 0) {
      showToast('Chưa có tin nhắn để xuất', 'error');
      return;
    }
    const lines = [
      `# ${activeConversation.title}`,
      `_Xuất lúc ${new Date().toLocaleString('vi-VN')}_`,
      '',
      ...activeConversation.messages.map((m) => {
        const who = m.role === 'user' ? '### Bạn' : '### Gemini AI';
        return `${who}\n\n${m.content}\n`;
      }),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeConversation.title.replace(/[^\w\s-]/g, '').trim() || 'gemini-chat'}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất lịch sử chat (.md)');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCopyMessage = (msg) => {
    copyTextFallback(msg.content);
    setCopiedMsgId(msg.id);
    showToast('Đã sao chép tin nhắn');
    setTimeout(() => setCopiedMsgId(null), 1800);
  };

  const themeBg = isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-50 text-zinc-900';
  const sidebarBg = isDark ? 'bg-zinc-900/90 border-zinc-800/80 backdrop-blur-xl' : 'bg-white/90 border-zinc-200/80 backdrop-blur-xl';
  const cardBg = isDark ? 'bg-zinc-900/80 border-zinc-800/90 backdrop-blur-md' : 'bg-white/90 border-zinc-200/90 backdrop-blur-md';
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-500';
  const spacingClass = displayPrefs.density === 'compact' ? 'space-y-3.5' : 'space-y-6';
  const bubblePad = displayPrefs.density === 'compact' ? 'px-3.5 py-2.5' : 'px-4 py-3.5';

  return (
    <div className={`relative flex h-screen w-full overflow-hidden font-sans antialiased transition-colors duration-300 ${themeBg}`}>
      <style>{CUSTOM_ANIMATION_CSS + '\n' + ANIMATIONS_100_CSS}</style>

      {/* Apple Intelligence Screen Edge Glow */}
      <SiriEdgeGlow
        active={
          displayPrefs.animations &&
          displayPrefs.appleEdgeGlow &&
          (isStreaming || isListening || appleDemoActive)
        }
      />

      {/* Apple Dynamic Island AI Status Pill */}
      <DynamicIslandAI
        isVisible={
          displayPrefs.animations &&
          displayPrefs.appleDynamicIsland &&
          (isStreaming || isListening || Boolean(recentlyCompletedId) || appleDemoActive)
        }
        status={
          recentlyCompletedId && !isStreaming && !isListening && !appleDemoActive
            ? 'done'
            : isListening
            ? 'listening'
            : 'active'
        }
        label={
          appleDemoActive
            ? 'Apple Intelligence đang kích hoạt'
            : isListening
            ? 'Siri Voice • Đang lắng nghe...'
            : isStreaming
            ? settings.enableAgentMode
              ? 'AI Agent đang thực thi'
              : 'Apple AI • Đang phản hồi'
            : 'Hoàn tất phản hồi'
        }
        sublabel={isStreaming ? `${streamElapsed.toFixed(1)}s` : ''}
      />

      {/* Ambient Aurora Background Glow */}
      {displayPrefs.ambientGlow && (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div
            className={`absolute -left-24 -top-24 h-80 w-80 rounded-full blur-3xl transition-colors duration-700 ${accent.glow1} ${
              displayPrefs.animations ? displayPrefs.bgAnim : 'opacity-40'
            }`}
          />
          <div
            className={`absolute -bottom-24 right-10 h-96 w-96 rounded-full blur-3xl transition-colors duration-700 ${accent.glow2} ${
              displayPrefs.animations ? displayPrefs.bgAnim : 'opacity-35'
            }`}
          />
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-xs transition-opacity lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r transition-all duration-300 ease-out lg:static ${sidebarBg} ${
          sidebarOpen ? 'w-72 translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${desktopSidebarCollapsed ? 'lg:w-0 lg:overflow-hidden lg:border-r-0' : 'lg:w-72'}`}
      >
        <div className="flex items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition-transform duration-300 hover:scale-105 ${accent.gradient}`}
            >
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight">Gemini Chat</div>
              <div className={`text-[11px] ${mutedText}`}>React AI Studio</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className={`rounded-lg p-1.5 lg:hidden ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'}`}
            aria-label="Đóng thanh bên"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-3 pb-2">
          <button
            type="button"
            onClick={handleNewChat}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition duration-200 active:scale-[0.98] ${
              isDark
                ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                : 'bg-zinc-900 text-white hover:bg-zinc-800'
            }`}
          >
            <Plus className="h-4 w-4" />
            <span>Cuộc trò chuyện mới</span>
          </button>
        </div>

        <div className="px-3 pb-2">
          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs transition ${
              isDark ? 'border-zinc-800 bg-zinc-950/60 focus-within:border-zinc-700' : 'border-zinc-200 bg-zinc-50 focus-within:border-zinc-300'
            }`}
          >
            <Search className={`h-3.5 w-3.5 ${mutedText}`} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm cuộc trò chuyện..."
              className="w-full bg-transparent outline-none placeholder:text-zinc-500"
            />
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery('')} className={mutedText}>
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 space-y-1 overflow-y-auto px-2.5 py-1">
          {filteredConversations.map((conv) => {
            const isActive = conv.id === activeConversation?.id;
            return (
              <div
                key={conv.id}
                onClick={() => {
                  setActiveId(conv.id);
                  setSidebarOpen(false);
                }}
                className={`group flex cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-all duration-150 ${
                  isActive
                    ? isDark
                      ? 'bg-zinc-800/90 text-white shadow-xs'
                      : 'bg-zinc-100 font-medium text-zinc-900 shadow-xs'
                    : isDark
                    ? 'text-zinc-300 hover:bg-zinc-800/50'
                    : 'text-zinc-700 hover:bg-zinc-100/70'
                }`}
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <MessageSquare className={`h-4 w-4 shrink-0 ${isActive ? accent.text : mutedText}`} />
                  {renamingId === conv.id ? (
                    <input
                      type="text"
                      value={renameText}
                      autoFocus
                      onChange={(e) => setRenameText(e.target.value)}
                      onBlur={commitRename}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') commitRename();
                        if (e.key === 'Escape') setRenamingId(null);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className={`w-full rounded px-1.5 py-0.5 text-xs outline-none ring-1 ring-blue-500 ${
                        isDark ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'
                      }`}
                    />
                  ) : (
                    <span className="truncate">{conv.title}</span>
                  )}
                </div>

                {renamingId !== conv.id && (
                  <div
                    className={`ml-1 flex shrink-0 items-center gap-0.5 transition ${
                      conv.pinned ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={(e) => togglePinConversation(conv.id, e)}
                      className={`rounded-md p-1 ${
                        conv.pinned
                          ? 'text-amber-400'
                          : isDark
                          ? 'hover:bg-zinc-700'
                          : 'hover:bg-zinc-200'
                      }`}
                      title={conv.pinned ? 'Bỏ ghim' : 'Ghim lên đầu'}
                    >
                      <Pin className={`h-3.5 w-3.5 ${conv.pinned ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => startRename(conv, e)}
                      className={`rounded-md p-1 ${isDark ? 'hover:bg-zinc-700' : 'hover:bg-zinc-200'}`}
                      title="Đổi tên"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTargetId(conv.id);
                      }}
                      className="rounded-md p-1 text-rose-500 hover:bg-rose-500/10"
                      title="Xóa"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className={`border-t p-3 ${isDark ? 'border-zinc-800/80' : 'border-zinc-200/80'}`}>
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs transition ${
              isDark ? 'hover:bg-zinc-800/80' : 'hover:bg-zinc-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                {settings.apiKey && displayPrefs.animations && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    settings.apiKey ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
              </span>
              <KeyRound className="h-3.5 w-3.5 text-emerald-500" />
              <span className="font-medium">
                {settings.apiKey ? 'API Key đã sẵn sàng' : 'Chưa có API Key'}
              </span>
            </div>
            <Settings className={`h-3.5 w-3.5 ${mutedText}`} />
          </button>
        </div>
      </aside>

      {/* Main Chat Column */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header
          className={`sticky top-0 z-20 flex items-center justify-between border-b px-3 py-2.5 backdrop-blur-xl sm:px-4 ${
            isDark ? 'border-zinc-800/80 bg-zinc-950/75' : 'border-zinc-200/80 bg-white/75'
          }`}
        >
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className={`rounded-xl p-2 transition active:scale-95 lg:hidden ${
                isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'
              }`}
              aria-label="Mở menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setDesktopSidebarCollapsed((c) => !c)}
              className={`hidden rounded-xl p-2 transition active:scale-95 lg:inline-flex ${
                isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'
              }`}
              title={desktopSidebarCollapsed ? 'Hiện thanh bên' : 'Chế độ tập trung (Ẩn thanh bên)'}
            >
              {desktopSidebarCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>

            <div className="relative">
              <select
                value={settings.model}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, model: e.target.value, customModel: '' }))
                }
                className={`appearance-none rounded-xl border py-1.5 pl-3 pr-8 text-xs font-medium outline-none transition sm:text-sm ${
                  isDark
                    ? 'border-zinc-800 bg-zinc-900/90 text-zinc-100 hover:border-zinc-700'
                    : 'border-zinc-200 bg-zinc-50/90 text-zinc-900 hover:border-zinc-300'
                }`}
              >
                {availableModels.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label} ({m.tag})
                  </option>
                ))}
              </select>
              <ChevronDown
                className={`pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 ${mutedText}`}
              />
            </div>

            {displayPrefs.showStatsBar && conversationStats.count > 0 && (
              <div
                className={`hidden items-center gap-2 rounded-xl border px-2.5 py-1 text-[11px] md:flex ${
                  isDark ? 'border-zinc-800 bg-zinc-900/70 text-zinc-400' : 'border-zinc-200 bg-zinc-50 text-zinc-600'
                }`}
              >
                <Activity className={`h-3 w-3 ${isStreaming ? 'animate-pulse text-emerald-500' : accent.text}`} />
                <span>{conversationStats.count} tin nhắn</span>
                <span>•</span>
                <span>{conversationStats.totalWords} từ</span>
                {conversationStats.totalTokens > 0 && (
                  <>
                    <span>•</span>
                    <span>{conversationStats.totalTokens.toLocaleString()} tokens</span>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            {activeConversation?.messages?.some((m) => m.starred) && (
              <button
                type="button"
                onClick={() => setShowStarredOnly((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium transition active:scale-95 ${
                  showStarredOnly
                    ? 'bg-amber-500/15 text-amber-400'
                    : isDark
                    ? 'hover:bg-zinc-800 text-zinc-300'
                    : 'hover:bg-zinc-100 text-zinc-700'
                }`}
                title="Lọc tin nhắn đã đánh dấu sao"
              >
                <Star className={`h-3.5 w-3.5 ${showStarredOnly ? 'fill-current' : ''}`} />
                <span className="hidden sm:inline">Đã lưu</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setInChatSearchOpen((v) => !v)}
              className={`rounded-xl p-2 transition active:scale-95 ${
                inChatSearchOpen
                  ? accent.softBg
                  : isDark
                  ? 'hover:bg-zinc-800'
                  : 'hover:bg-zinc-100'
              }`}
              title="Tìm kiếm trong cuộc trò chuyện (Ctrl+F)"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleExportMarkdown}
              className={`rounded-xl p-2 transition active:scale-95 ${
                isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'
              }`}
              title="Xuất hội thoại (.md)"
            >
              <Download className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              className={`rounded-xl p-2 transition active:scale-95 ${
                isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'
              }`}
              title={isDark ? 'Chuyển giao diện sáng' : 'Chuyển giao diện tối'}
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-zinc-700" />}
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition active:scale-95 ${
                isDark
                  ? 'border-zinc-800 bg-zinc-900 hover:bg-zinc-800'
                  : 'border-zinc-200 bg-white hover:bg-zinc-100'
              }`}
            >
              <Sliders className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Cài đặt</span>
            </button>
          </div>
        </header>

        {/* In-Chat Search Bar */}
        {inChatSearchOpen && (
          <div
            className={`z-10 border-b px-4 py-2 ${
              displayPrefs.animations ? 'anim-phase-fade' : ''
            } ${isDark ? 'border-zinc-800 bg-zinc-900/90' : 'border-zinc-200 bg-zinc-50/95'}`}
          >
            <div className="mx-auto flex max-w-3xl items-center gap-2">
              <Search className={`h-4 w-4 shrink-0 ${mutedText}`} />
              <input
                type="text"
                autoFocus
                value={inChatQuery}
                onChange={(e) => setInChatQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') jumpToMatch(activeMatchIdx + 1);
                }}
                placeholder="Tìm từ khóa trong cuộc trò chuyện này..."
                className="flex-1 bg-transparent text-xs outline-none sm:text-sm"
              />
              {inChatQuery.trim() && (
                <span className={`font-mono text-xs ${mutedText}`}>
                  {inChatMatches.length > 0 ? `${activeMatchIdx + 1}/${inChatMatches.length}` : '0 kết quả'}
                </span>
              )}
              <button
                type="button"
                onClick={() => jumpToMatch(activeMatchIdx - 1)}
                disabled={inChatMatches.length === 0}
                className={`rounded-lg p-1 disabled:opacity-40 ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-200'}`}
                title="Kết quả trước"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => jumpToMatch(activeMatchIdx + 1)}
                disabled={inChatMatches.length === 0}
                className={`rounded-lg p-1 disabled:opacity-40 ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-200'}`}
                title="Kết quả tiếp theo"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setInChatSearchOpen(false);
                  setInChatQuery('');
                }}
                className={`rounded-lg p-1 ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-200'}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Messages Area */}
        <main
          ref={scrollContainerRef}
          onScroll={handleScrollMessages}
          className="relative flex-1 overflow-y-auto px-4 py-6"
        >
          <div className="mx-auto max-w-3xl">
            {activeConversation && activeConversation.messages.length === 0 ? (
              <div
                className={`flex flex-col items-center justify-center py-8 text-center sm:py-14 ${
                  displayPrefs.animations ? 'anim-msg' : ''
                }`}
              >
                {displayPrefs.appleSiriOrb && displayPrefs.animations ? (
                  <div className={`mb-5 ${displayPrefs.avaAnim}`}>
                    <SiriOrb size="lg" active={appleDemoActive} />
                  </div>
                ) : (
                  <div
                    className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-xl ${
                      accent.gradient
                    } ${displayPrefs.animations ? displayPrefs.avaAnim : ''}`}
                  >
                    <Sparkles className="h-8 w-8" />
                  </div>
                )}
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Xin chào! Tôi có thể giúp gì hôm nay?
                </h1>
                <p className={`mt-2 max-w-md text-sm ${mutedText}`}>
                  Ứng dụng đã tích hợp sẵn API key của bạn với model{' '}
                  <span className={`font-mono font-medium ${accent.text}`}>{activeModelId}</span>. Bạn có thể chat văn bản, xem bảng Markdown hoặc đính kèm hình ảnh.
                </p>

                <div className="mt-8 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-2">
                  {STARTER_PROMPTS.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSend(item.prompt)}
                        style={
                          displayPrefs.animations ? { animationDelay: `${idx * 65}ms` } : undefined
                        }
                        className={`group flex flex-col gap-1.5 rounded-2xl border p-4 active:scale-[0.98] ${cardBg} ${
                          displayPrefs.animations ? `${displayPrefs.msgAnim} ${displayPrefs.uiAnim}` : ''
                        }`}
                      >
                        <div className="flex items-center gap-2 text-sm font-medium">
                          <Icon className={`h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${accent.text}`} />
                          <span>{item.title}</span>
                        </div>
                        <p className={`text-xs leading-relaxed ${mutedText}`}>{item.subtitle}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className={`${spacingClass} pb-6`}>
                {showStarredOnly && (
                  <div
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2 text-xs ${
                      isDark ? 'border-amber-500/30 bg-amber-500/10 text-amber-300' : 'border-amber-200 bg-amber-50 text-amber-800'
                    }`}
                  >
                    <span>Đang hiển thị {visibleMessages.length} tin nhắn đã đánh dấu sao.</span>
                    <button
                      type="button"
                      onClick={() => setShowStarredOnly(false)}
                      className="font-medium underline"
                    >
                      Xem tất cả
                    </button>
                  </div>
                )}
                {visibleMessages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  const isLastAssistant =
                    !showStarredOnly && !isUser && idx === visibleMessages.length - 1;

                  const isMatched = inChatMatches.includes(msg.id);
                  const isActiveMatch = inChatMatches[activeMatchIdx] === msg.id;

                  return (
                    <div
                      key={msg.id}
                      id={'chat-msg-' + msg.id}
                      className={`flex gap-3.5 rounded-2xl transition-all ${isUser ? 'justify-end' : 'justify-start'} ${
                        displayPrefs.animations ? displayPrefs.msgAnim : ''
                      } ${
                        isActiveMatch
                          ? 'ring-2 ring-amber-400/80 ring-offset-2 ring-offset-transparent'
                          : isMatched
                          ? 'ring-1 ring-amber-400/40'
                          : ''
                      }`}
                    >
                      {!isUser && (
                        <div className="relative mt-0.5 h-8 w-8 shrink-0">
                          {msg.isStreaming && displayPrefs.animations && (
                            <span
                              className={`anim-spin-ring pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-tr opacity-80 blur-[2px] ${accent.gradient}`}
                            />
                          )}
                          {!msg.isError && displayPrefs.appleSiriOrb && displayPrefs.animations ? (
                            <SiriOrb size="md" active={msg.isStreaming} />
                          ) : (
                            <div
                              className={`relative flex h-8 w-8 items-center justify-center rounded-xl shadow-xs transition-transform duration-300 ${
                                msg.isError
                                  ? 'bg-rose-500/15 text-rose-500'
                                  : `bg-gradient-to-br text-white ${accent.gradient}`
                              } ${msg.isStreaming && displayPrefs.animations ? 'scale-105' : ''}`}
                            >
                              {msg.isError ? (
                                <AlertCircle className="h-4 w-4" />
                              ) : msg.isStreaming && displayPrefs.animations ? (
                                <Sparkles className="h-4 w-4 animate-pulse" />
                              ) : (
                                <Bot className="h-4 w-4" />
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      <div className={`group min-w-0 max-w-[85%] ${isUser ? 'flex flex-col items-end' : 'flex-1'}`}>
                        {isUser ? (
                          <div
                            className={`rounded-2xl rounded-tr-sm ${bubblePad} ${
                              isDark ? accent.userBubbleDark : accent.userBubbleLight
                            }`}
                          >
                            {msg.files && msg.files.length > 0 && (
                              <div className="mb-2 flex flex-wrap gap-1.5">
                                {msg.files.map((f) => (
                                  <span
                                    key={f.id}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-medium"
                                  >
                                    <FileText className="h-3.5 w-3.5" />
                                    <span className="max-w-[160px] truncate">{f.name}</span>
                                    <span className="opacity-75">({formatFileSize(f.size)})</span>
                                  </span>
                                ))}
                              </div>
                            )}

                            {msg.images && msg.images.length > 0 && (
                              <div className="mb-2 flex flex-wrap gap-2">
                                {msg.images.map((img) => (
                                  <button
                                    key={img.id}
                                    type="button"
                                    onClick={() => setLightboxImage(img)}
                                    className="group/img relative overflow-hidden rounded-xl"
                                    title="Xem ảnh phóng to"
                                  >
                                    <img
                                      src={img.previewUrl}
                                      alt={img.name}
                                      className="h-28 w-auto max-w-full rounded-xl object-cover transition duration-200 group-hover/img:scale-105"
                                    />
                                    <span className="absolute bottom-1.5 right-1.5 rounded-md bg-black/60 p-1 text-white opacity-0 transition group-hover/img:opacity-100">
                                      <Maximize2 className="h-3 w-3" />
                                    </span>
                                  </button>
                                ))}
                              </div>
                            )}

                            {editingMsgId === msg.id ? (
                              <div className="min-w-[240px] space-y-2">
                                <textarea
                                  value={editingMsgText}
                                  onChange={(e) => setEditingMsgText(e.target.value)}
                                  rows={3}
                                  className="w-full rounded-lg bg-black/20 p-2 text-sm text-white outline-none ring-1 ring-white/30"
                                />
                                <div className="flex justify-end gap-2 text-xs">
                                  <button
                                    type="button"
                                    onClick={() => setEditingMsgId(null)}
                                    className="rounded-lg px-2.5 py-1 hover:bg-white/10"
                                  >
                                    Hủy
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleSaveEditMessage(msg.id)}
                                    className="rounded-lg bg-white px-2.5 py-1 font-medium text-zinc-900"
                                  >
                                    Gửi lại
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className={`whitespace-pre-wrap ${fontSizeClass}`}>
                                {msg.content}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div
                            className={`relative overflow-hidden rounded-2xl rounded-tl-sm border transition-all duration-300 ${bubblePad} ${
                              msg.isError
                                ? isDark
                                  ? 'border-rose-500/30 bg-rose-950/30 text-rose-200'
                                  : 'border-rose-200 bg-rose-50 text-rose-900'
                                : cardBg
                            } ${
                              msg.isStreaming && displayPrefs.animations
                                ? `${displayPrefs.aiAnim} border-blue-500/45`
                                : ''
                            }`}
                          >
                            {/* Top Animated Progress Sweep Bar while Streaming */}
                            {msg.isStreaming && displayPrefs.animations && (
                              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] overflow-hidden bg-zinc-500/10">
                                <div
                                  className={`anim-sweep-bar h-full w-1/3 rounded-full bg-gradient-to-r ${accent.gradient}`}
                                />
                              </div>
                            )}

                            {/* Apple Writing Tools Iridescent Light Sweep while generating */}
                            {msg.isStreaming && displayPrefs.animations && displayPrefs.appleEdgeGlow && (
                              <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-45">
                                <div
                                  className="writing-tools-sweep h-full w-1/3"
                                  style={{
                                    background:
                                      'linear-gradient(90deg, transparent, rgba(188,111,241,0.18), rgba(86,157,255,0.22), rgba(255,94,156,0.16), transparent)',
                                  }}
                                />
                              </div>
                            )}

                            {/* One-time Completion Shine Sweep */}
                            {recentlyCompletedId === msg.id && displayPrefs.animations && (
                              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                                <div className="anim-complete-shine h-full w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                              </div>
                            )}

                            {/* 2-Pass Self-Verified Badge */}
                            {msg.meta?.verifiedTwoPass && !msg.isStreaming && (
                              <div
                                className={`mb-2 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                                  isDark ? 'bg-violet-500/15 text-violet-300' : 'bg-violet-50 text-violet-700'
                                }`}
                              >
                                <Sparkles className="h-3 w-3" />
                                <span>Đã tự phản biện & kiểm chứng 2 vòng</span>
                              </div>
                            )}

                            {/* Fallback Model Notice */}
                            {msg.meta?.requestedModel && (
                              <div
                                className={`mb-2 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                                  isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-50 text-amber-700'
                                }`}
                              >
                                <Zap className="h-3 w-3" />
                                <span>
                                  Tự động chuyển từ <code>{msg.meta.requestedModel}</code> → <code>{msg.meta.model}</code>
                                </span>
                              </div>
                            )}

                            {/* Collapsible AI Thinking Block (for Thinking models like Gemini 4 / 3.8 Flash) */}
                            {msg.thought && (
                              <details
                                className={`mb-2.5 rounded-xl border px-3 py-2 text-xs ${
                                  isDark ? 'border-zinc-800 bg-zinc-950/50 text-zinc-400' : 'border-zinc-200 bg-zinc-50 text-zinc-600'
                                }`}
                              >
                                <summary className="cursor-pointer select-none font-medium">
                                  Quá trình suy nghĩ của AI (Thinking)
                                </summary>
                                <div className="mt-2 whitespace-pre-wrap leading-relaxed opacity-85">
                                  {msg.thought}
                                </div>
                              </details>
                            )}

                            {/* Autonomous Agent Tool-Use Trace */}
                            {msg.agentSteps && msg.agentSteps.length > 0 && (
                              <AgentTraceCard
                                steps={msg.agentSteps}
                                isDark={isDark}
                                isRunning={msg.isStreaming}
                                accentText={accent.text}
                              />
                            )}

                            {/* Live Streaming Status Header */}
                            {msg.isStreaming && msg.content && (
                              <div
                                className={`mb-2.5 flex items-center justify-between border-b pb-2 text-[11px] ${
                                  isDark ? 'border-zinc-800/80 text-zinc-400' : 'border-zinc-200/80 text-zinc-500'
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  {displayPrefs.animations && (
                                    <NeuralWaveBars
                                      accentGradient={accent.gradient}
                                      styleMode={displayPrefs.aiEffectStyle}
                                      size="sm"
                                    />
                                  )}
                                  <span className={`font-medium ${accent.text}`}>
                                    {activeModelId} đang trả lời
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 font-mono">
                                  <span>{msg.content.trim().split(/\s+/).filter(Boolean).length} từ</span>
                                  <span>•</span>
                                  <span>{streamElapsed.toFixed(1)}s</span>
                                </div>
                              </div>
                            )}

                            {msg.isStreaming && !msg.content ? (
                              <div className="space-y-3 py-1">
                                <div className="flex items-center justify-between gap-3">
                                  <div className="flex items-center gap-2.5 text-xs">
                                    {displayPrefs.animations ? (
                                      <NeuralWaveBars
                                        accentGradient={accent.gradient}
                                        styleMode={displayPrefs.aiEffectStyle}
                                      />
                                    ) : (
                                      <span className="h-2 w-2 rounded-full bg-blue-500" />
                                    )}
                                    <span
                                      key={thinkingPhaseIdx}
                                      className={`font-medium ${
                                        displayPrefs.animations ? 'anim-phase-fade' : ''
                                      } ${isDark ? 'text-zinc-200' : 'text-zinc-700'}`}
                                    >
                                      {THINKING_PHASES[thinkingPhaseIdx]}
                                    </span>
                                  </div>
                                  <span className={`font-mono text-[11px] ${mutedText}`}>
                                    {streamElapsed.toFixed(1)}s
                                  </span>
                                </div>
                                {displayPrefs.animations && (
                                  <div className="space-y-2 pt-0.5">
                                    <div
                                      className={`anim-shimmer h-2.5 w-11/12 rounded-full bg-gradient-to-r ${
                                        isDark
                                          ? 'from-zinc-800 via-zinc-700 to-zinc-800'
                                          : 'from-zinc-200 via-zinc-100 to-zinc-200'
                                      }`}
                                    />
                                    <div
                                      className={`anim-shimmer h-2.5 w-3/4 rounded-full bg-gradient-to-r ${
                                        isDark
                                          ? 'from-zinc-800 via-zinc-700 to-zinc-800'
                                          : 'from-zinc-200 via-zinc-100 to-zinc-200'
                                      }`}
                                      style={{ animationDelay: '0.15s' }}
                                    />
                                    <div
                                      className={`anim-shimmer h-2.5 w-1/2 rounded-full bg-gradient-to-r ${
                                        isDark
                                          ? 'from-zinc-800 via-zinc-700 to-zinc-800'
                                          : 'from-zinc-200 via-zinc-100 to-zinc-200'
                                      }`}
                                      style={{ animationDelay: '0.3s' }}
                                    />
                                  </div>
                                )}
                              </div>
                            ) : (
                              <TypewriterMarkdown
                                content={msg.content}
                                shouldAnimate={animatingMsgId === msg.id}
                                isStreaming={msg.isStreaming}
                                animationsEnabled={displayPrefs.animations}
                                typingSpeed={displayPrefs.typingSpeed}
                                isDark={isDark}
                                onCopy={(t) => showToast(t)}
                                fontSizeClass={fontSizeClass}
                                aiEffectStyle={displayPrefs.aiEffectStyle}
                                accentGradient={accent.gradient}
                                onTypingComplete={() => {
                                  setAnimatingMsgId((curr) => (curr === msg.id ? null : curr));
                                }}
                              />
                            )}

                            {/* AI Generated Images */}
                            {msg.generatedImages && msg.generatedImages.length > 0 && (
                              <div className="mt-3 grid grid-cols-1 gap-2.5">
                                {msg.generatedImages.map((gImg) => (
                                  <div
                                    key={gImg.id}
                                    className={`group/gimg relative overflow-hidden rounded-2xl border ${
                                      isDark ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-zinc-100'
                                    }`}
                                  >
                                    <img
                                      src={gImg.url}
                                      alt={gImg.prompt}
                                      onClick={() =>
                                        setLightboxImage({
                                          previewUrl: gImg.url,
                                          name: `${gImg.engine} — ${gImg.prompt}`,
                                        })
                                      }
                                      className="max-h-[420px] w-full cursor-pointer object-contain transition duration-300 group-hover/gimg:scale-[1.01]"
                                    />
                                    <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5 opacity-0 transition group-hover/gimg:opacity-100">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setLightboxImage({
                                            previewUrl: gImg.url,
                                            name: `${gImg.engine} — ${gImg.prompt}`,
                                          })
                                        }
                                        className="rounded-xl bg-black/70 p-2 text-white backdrop-blur-md transition hover:bg-black"
                                        title="Phóng to ảnh"
                                      >
                                        <Maximize2 className="h-3.5 w-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => downloadImageUrl(gImg.url, `ai-image-${Date.now()}.png`)}
                                        className="rounded-xl bg-black/70 p-2 text-white backdrop-blur-md transition hover:bg-black"
                                        title="Tải ảnh xuống"
                                      >
                                        <Download className="h-3.5 w-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Agent Generated Visual Charts */}
                            {msg.charts && msg.charts.length > 0 && (
                              <div className="mt-2 space-y-2">
                                {msg.charts.map((ch, chIdx) => (
                                  <AgentChartCard
                                    key={chIdx}
                                    chart={ch}
                                    isDark={isDark}
                                    accentGradient={accent.gradient}
                                  />
                                ))}
                              </div>
                            )}

                            {msg.appliedControls && msg.appliedControls.changes?.length > 0 && (
                              <div
                                className={`mt-3 rounded-2xl border p-3 ${
                                  isDark
                                    ? 'border-emerald-500/25 bg-emerald-500/5'
                                    : 'border-emerald-200 bg-emerald-50/70'
                                }`}
                              >
                                <div className="mb-2 flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
                                    <Sliders className="h-3.5 w-3.5" />
                                    <span>
                                      {msg.appliedControls.reverted
                                        ? 'Đã hoàn tác thay đổi cài đặt'
                                        : `AI đã tự động điều chỉnh (${msg.appliedControls.changes.length})`}
                                    </span>
                                  </div>
                                  {!msg.appliedControls.reverted && msg.appliedControls.snapshot && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleUndoAppControl(activeId, msg.id, msg.appliedControls.snapshot)
                                      }
                                      className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-medium transition ${
                                        isDark
                                          ? 'border-zinc-700 bg-zinc-900 hover:bg-zinc-800'
                                          : 'border-zinc-300 bg-white hover:bg-zinc-100'
                                      }`}
                                    >
                                      <RotateCcw className="h-3 w-3" />
                                      <span>Hoàn tác</span>
                                    </button>
                                  )}
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {msg.appliedControls.changes.map((ch, idx) => (
                                    <span
                                      key={idx}
                                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                                        msg.appliedControls.reverted
                                          ? 'line-through opacity-50 ' + (isDark ? 'bg-zinc-800 text-zinc-400' : 'bg-zinc-200 text-zinc-500')
                                          : isDark
                                          ? 'bg-emerald-500/15 text-emerald-300'
                                          : 'bg-emerald-100 text-emerald-800'
                                      }`}
                                    >
                                      {ch}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {msg.generatedFiles && msg.generatedFiles.length > 0 && (
                              <div
                                className={`mt-3 overflow-hidden rounded-2xl border p-3 ${
                                  isDark ? 'border-amber-500/25 bg-amber-500/5' : 'border-amber-200 bg-amber-50/70'
                                }`}
                              >
                                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2 text-xs font-semibold">
                                    <Package className="h-4 w-4 text-amber-500" />
                                    <span>Gói tệp đã tạo ({msg.generatedFiles.length} file)</span>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => handleDownloadZipPackage(msg.generatedFiles, msg.generatedArchiveName || 'goi-file-ai.zip')}
                                      className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-amber-600 active:scale-95"
                                    >
                                      <Download className="h-3 w-3" />
                                      <span>Tải .ZIP</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setFileQueue((prev) => {
                                          const ids = new Set(prev.map((x) => x.id));
                                          return [...msg.generatedFiles.filter((x) => !ids.has(x.id)), ...prev];
                                        });
                                        setSelectedFileId(msg.generatedFiles[0]?.id || null);
                                        setFileStudioOpen(true);
                                      }}
                                      className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                                        isDark ? 'border-zinc-700 hover:bg-zinc-800' : 'border-zinc-300 bg-white hover:bg-zinc-100'
                                      }`}
                                    >
                                      <Eye className="h-3 w-3" />
                                      <span>Studio</span>
                                    </button>
                                  </div>
                                </div>
                                <div className="space-y-1.5">
                                  {msg.generatedFiles.map((gf) => (
                                    <div
                                      key={gf.id}
                                      className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-xs ${
                                        isDark ? 'border-zinc-800 bg-zinc-900/70' : 'border-zinc-200 bg-white'
                                      }`}
                                    >
                                      <div className="flex min-w-0 items-center gap-2">
                                        <FileCode className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                                        <span className="truncate font-mono text-[11.5px] font-medium">{gf.name}</span>
                                        <span className={`shrink-0 text-[10px] ${mutedText}`}>
                                          {formatByteSize(new TextEncoder().encode(gf.content || '').length)}
                                        </span>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => handleDownloadSingleFile(gf)}
                                        className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                                          isDark ? 'bg-zinc-800 hover:bg-zinc-700' : 'bg-zinc-100 hover:bg-zinc-200'
                                        }`}
                                      >
                                        <Download className="h-3 w-3" />
                                        <span>Tải</span>
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {msg.isError && !msg.isStreaming && (
                              <div className="mt-3 flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSettings((p) => ({
                                      ...p,
                                      model: 'gemini-3.8-flash',
                                      customModel: '',
                                      autoFallbackModel: true,
                                    }));
                                    showToast('Đã chuyển sang Gemini 3.8 Flash (Free) & bật Auto-Fallback');
                                  }}
                                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition active:scale-95 hover:bg-blue-500"
                                >
                                  Dùng Gemini 3.8 Flash (Free)
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setSettingsOpen(true)}
                                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition active:scale-95 ${
                                    isDark ? 'border-zinc-700 hover:bg-zinc-800' : 'border-zinc-300 hover:bg-zinc-100'
                                  }`}
                                >
                                  Mở Cài đặt & Tải Models
                                </button>
                              </div>
                            )}

                            {/* Google Search Grounding Sources */}
                            {!msg.isStreaming && msg.sources && msg.sources.length > 0 && (
                              <div
                                className={`mt-3 border-t pt-2.5 ${
                                  isDark ? 'border-zinc-800/80' : 'border-zinc-200/80'
                                }`}
                              >
                                <div className={`mb-1.5 flex items-center gap-1.5 text-[11px] font-medium ${mutedText}`}>
                                  <Globe className="h-3 w-3 text-emerald-500" />
                                  <span>Nguồn tham khảo từ Google Search</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {msg.sources.slice(0, 6).map((src, sIdx) => (
                                    <a
                                      key={sIdx}
                                      href={src.uri}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={`inline-flex max-w-[220px] items-center gap-1 rounded-lg border px-2 py-1 text-[11px] transition ${
                                        isDark
                                          ? 'border-zinc-800 bg-zinc-950/70 text-zinc-300 hover:border-blue-500/50 hover:text-blue-400'
                                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-blue-400 hover:text-blue-600'
                                      }`}
                                    >
                                      <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                                      <span className="truncate">{src.title}</span>
                                    </a>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Message Footer Actions */}
                        {!msg.isStreaming && (
                          <div className={`mt-1.5 flex flex-wrap items-center gap-2 text-[11px] ${mutedText}`}>
                            {recentlyCompletedId === msg.id && (
                              <span className="anim-phase-fade inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-500">
                                <Sparkles className="h-2.5 w-2.5" />
                                Hoàn tất
                              </span>
                            )}
                            <span>{formatTime(msg.createdAt)}</span>
                            {msg.meta?.latency && <span>• {msg.meta.latency}s</span>}
                            {msg.meta?.tokens && <span>• {msg.meta.tokens} tokens</span>}
                            {msg.meta?.tps && <span>• {msg.meta.tps} tok/s</span>}
                            <button
                              type="button"
                              onClick={() => handleCopyMessage(msg)}
                              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 transition hover:bg-zinc-500/10 active:scale-95"
                              title="Sao chép"
                            >
                              {copiedMsgId === msg.id ? (
                                <Check className="h-3 w-3 text-emerald-500" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                            </button>
                            {!isUser && !msg.isError && (
                              <button
                                type="button"
                                onClick={() => toggleSpeakMessage(msg)}
                                className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 transition hover:bg-zinc-500/10 active:scale-95 ${
                                  speakingMsgId === msg.id ? accent.text : ''
                                }`}
                                title={speakingMsgId === msg.id ? 'Dừng đọc' : 'Đọc to phản hồi'}
                              >
                                {speakingMsgId === msg.id ? (
                                  <VolumeX className="h-3 w-3 animate-pulse" />
                                ) : (
                                  <Volume2 className="h-3 w-3" />
                                )}
                              </button>
                            )}
                            {!isUser && !msg.isError && msg.content && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleExtractChatToFileStudio(msg)}
                                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 transition hover:bg-zinc-500/10 active:scale-95"
                                  title="Đóng gói / Xuất tin nhắn này thành PDF, Word, Excel, ZIP..."
                                >
                                  <Package className="h-3 w-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => generateStudyKit(msg.content)}
                                  className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 transition hover:bg-zinc-500/10 active:scale-95"
                                  title="Tạo bộ Flashcard & Trắc nghiệm từ tin nhắn này"
                                >
                                  <GraduationCap className="h-3 w-3" />
                                </button>
                              </>
                            )}
                            <button
                              type="button"
                              onClick={() => toggleStarMessage(msg.id)}
                              className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 transition hover:bg-zinc-500/10 active:scale-95 ${
                                msg.starred ? 'text-amber-400' : ''
                              }`}
                              title={msg.starred ? 'Bỏ đánh dấu sao' : 'Đánh dấu sao'}
                            >
                              <Star className={`h-3 w-3 ${msg.starred ? 'fill-current' : ''}`} />
                            </button>
                            {!isStreaming && (
                              <button
                                type="button"
                                onClick={() => handleBranchConversation(msg.id)}
                                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 transition hover:bg-zinc-500/10 active:scale-95"
                                title="Tạo nhánh hội thoại mới từ tin nhắn này"
                              >
                                <GitBranch className="h-3 w-3" />
                              </button>
                            )}
                            {isUser && !isStreaming && editingMsgId !== msg.id && (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingMsgId(msg.id);
                                  setEditingMsgText(msg.content);
                                }}
                                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 transition hover:bg-zinc-500/10 active:scale-95"
                                title="Sửa & gửi lại"
                              >
                                <Pencil className="h-3 w-3" />
                              </button>
                            )}
                            {isLastAssistant && !isStreaming && (
                              <button
                                type="button"
                                onClick={handleRegenerate}
                                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 transition hover:bg-zinc-500/10 active:scale-95"
                                title="Tạo lại phản hồi"
                              >
                                <RefreshCw className="h-3 w-3" />
                                <span>Thử lại</span>
                              </button>
                            )}
                          </div>
                        )}

                        {/* Quick Follow-up Suggestions */}
                        {isLastAssistant && !isStreaming && !msg.isError && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {FOLLOWUP_CHIPS.map((chip, cIdx) => (
                              <button
                                key={cIdx}
                                type="button"
                                onClick={() => handleSend(chip.prompt)}
                                className={`rounded-full border px-3 py-1 text-xs transition active:scale-95 ${
                                  isDark
                                    ? 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-800'
                                    : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50'
                                }`}
                              >
                                {chip.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {isUser && (
                        <div
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            isDark ? 'bg-zinc-800 text-zinc-200' : 'bg-zinc-200 text-zinc-700'
                          }`}
                        >
                          <User className="h-4 w-4" />
                        </div>
                      )}
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Floating Scroll-to-Bottom Button */}
          {showScrollBottom && (
            <button
              type="button"
              onClick={scrollToBottom}
              className={`fixed bottom-28 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border shadow-lg transition hover:scale-105 active:scale-95 ${
                displayPrefs.animations ? 'anim-toast' : ''
              } ${
                isDark
                  ? 'border-zinc-700 bg-zinc-900/95 text-zinc-100 hover:bg-zinc-800'
                  : 'border-zinc-200 bg-white/95 text-zinc-800 hover:bg-zinc-50'
              }`}
              title="Cuộn xuống tin nhắn mới nhất"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
          )}
        </main>

        {/* Composer */}
        <footer className="px-4 pb-4 pt-2">
          <div className="mx-auto max-w-3xl">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingOver(true);
              }}
              onDragLeave={() => setIsDraggingOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingOver(false);
                if (e.dataTransfer?.files?.length) {
                  handleTextFileSelect(e.dataTransfer.files);
                }
              }}
              className={`relative rounded-2xl border p-2.5 shadow-sm transition-all duration-300 focus-within:ring-2 ${accent.ring} ${
                displayPrefs.animations && displayPrefs.appleLiquidGlass ? 'liquid-glass-composer' : ''
              } ${
                isDraggingOver
                  ? 'border-blue-500 ring-2 ring-blue-500/30'
                  : isDark
                  ? 'border-zinc-800 bg-zinc-900/80 backdrop-blur-xl'
                  : 'border-zinc-200 bg-white/85 backdrop-blur-xl'
              }`}
            >
              {/* Slash Command Menu */}
              {slashMatches.length > 0 && (
                <div
                  className={`absolute bottom-full left-0 right-0 z-30 mb-2 overflow-hidden rounded-2xl border p-1.5 shadow-xl ${
                    displayPrefs.animations ? 'anim-modal' : ''
                  } ${isDark ? 'border-zinc-800 bg-zinc-900' : 'border-zinc-200 bg-white'}`}
                >
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium ${mutedText}`}>
                    <Terminal className="h-3 w-3" />
                    <span>Lệnh nhanh</span>
                  </div>
                  {slashMatches.map((item) => (
                    <button
                      key={item.cmd}
                      type="button"
                      onClick={() => {
                        setInput(item.template);
                        textareaRef.current?.focus();
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                        isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'
                      }`}
                    >
                      <span className={`font-mono font-semibold ${accent.text}`}>{item.cmd}</span>
                      <span className={mutedText}>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {attachedFiles.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-1.5 px-1">
                  {attachedFiles.map((f) => (
                    <div
                      key={f.id}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs ${
                        displayPrefs.animations ? 'anim-modal' : ''
                      } ${isDark ? 'border-zinc-700 bg-zinc-800/80 text-zinc-200' : 'border-zinc-200 bg-zinc-100 text-zinc-800'}`}
                    >
                      <FileText className={`h-3.5 w-3.5 ${accent.text}`} />
                      <span className="max-w-[150px] truncate font-medium">{f.name}</span>
                      <span className={`text-[10px] ${mutedText}`}>{formatFileSize(f.size)}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setAttachedFiles((prev) => prev.filter((item) => item.id !== f.id))
                        }
                        className="ml-0.5 rounded-full p-0.5 hover:bg-rose-500/20 hover:text-rose-500"
                        aria-label="Xóa tệp"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {attachedImages.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-2 px-1">
                  {attachedImages.map((img) => (
                    <div
                      key={img.id}
                      className={`relative ${displayPrefs.animations ? 'anim-modal' : ''}`}
                    >
                      <img
                        src={img.previewUrl}
                        alt={img.name}
                        onClick={() => setLightboxImage(img)}
                        className="h-16 w-16 cursor-pointer rounded-xl object-cover ring-1 ring-zinc-500/20 transition hover:opacity-90"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setAttachedImages((prev) => prev.filter((item) => item.id !== img.id))
                        }
                        className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-white shadow transition hover:scale-110 hover:bg-rose-600"
                        aria-label="Xóa ảnh"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-end gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    handleImageSelect(e.target.files);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isStreaming}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition active:scale-95 ${
                    isDark
                      ? 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
                      : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
                  }`}
                  title="Đính kèm hình ảnh"
                >
                  <ImageIcon className="h-5 w-5" />
                </button>

                <input
                  ref={textFileInputRef}
                  type="file"
                  accept=".txt,.md,.json,.csv,.js,.jsx,.ts,.tsx,.py,.html,.css,.sql,.log"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    handleTextFileSelect(e.target.files);
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => textFileInputRef.current?.click()}
                  disabled={isStreaming}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition active:scale-95 ${
                    isDark
                      ? 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
                      : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
                  }`}
                  title="Đính kèm tệp code / văn bản (.txt, .md, .js, .py...)"
                >
                  <Paperclip className="h-4 w-4" />
                </button>

                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onPaste={(e) => {
                    const items = e.clipboardData?.items;
                    if (!items) return;
                    const imgs = [];
                    for (const item of items) {
                      if (item.type.startsWith('image/')) {
                        const f = item.getAsFile();
                        if (f) imgs.push(f);
                      }
                    }
                    if (imgs.length > 0) handleImageSelect(imgs);
                  }}
                  rows={1}
                  placeholder="Nhập tin nhắn hoặc gõ / để dùng lệnh nhanh... (kéo thả ảnh/tệp vào đây)"
                  className="max-h-40 flex-1 resize-none bg-transparent py-2 text-sm leading-relaxed outline-none placeholder:text-zinc-500 sm:text-[15px]"
                />

                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  disabled={isStreaming}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition active:scale-95 ${
                    isListening
                      ? 'bg-rose-500/15 text-rose-500 ring-2 ring-rose-500/40 animate-pulse'
                      : isDark
                      ? 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
                      : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
                  }`}
                  title={isListening ? 'Dừng thu âm' : 'Nhập bằng giọng nói'}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>

                {isStreaming ? (
                  <button
                    type="button"
                    onClick={handleStop}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white transition active:scale-95 hover:bg-rose-500"
                    title="Dừng tạo"
                  >
                    <Square className="h-4 w-4 fill-current" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSend()}
                    disabled={!input.trim() && attachedImages.length === 0 && attachedFiles.length === 0}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition active:scale-95 ${
                      input.trim() || attachedImages.length > 0 || attachedFiles.length > 0
                        ? accent.btn
                        : isDark
                        ? 'bg-zinc-800 text-zinc-600'
                        : 'bg-zinc-100 text-zinc-400'
                    }`}
                    title="Gửi tin nhắn"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            <div className={`mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] ${mutedText}`}>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setSettings((p) => {
                      const idx = INTELLIGENCE_MODES.findIndex((m) => m.id === p.intelligenceMode);
                      const nextMode = INTELLIGENCE_MODES[(idx + 1) % INTELLIGENCE_MODES.length];
                      showToast(`Chế độ trí tuệ: ${nextMode.label} — ${nextMode.desc}`);
                      return { ...p, intelligenceMode: nextMode.id };
                    })
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium transition active:scale-95 ${
                    settings.intelligenceMode === 'verify'
                      ? 'border-fuchsia-500/50 bg-fuchsia-500/15 text-fuchsia-400'
                      : settings.intelligenceMode === 'deep'
                      ? 'border-blue-500/50 bg-blue-500/15 text-blue-400'
                      : isDark
                      ? 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                  title="Nhấp để chuyển mức độ suy luận thông minh của AI"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>
                    Trí tuệ:{' '}
                    {(
                      INTELLIGENCE_MODES.find((m) => m.id === settings.intelligenceMode) ||
                      INTELLIGENCE_MODES[0]
                    ).label}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSettings((p) => {
                      const next = !p.enableImageMode;
                      showToast(
                        next
                          ? 'Đã bật chế độ Tạo ảnh AI trực tiếp trong chat'
                          : 'Đã tắt chế độ Tạo ảnh AI'
                      );
                      return {
                        ...p,
                        enableImageMode: next,
                        enableAgentMode: next ? false : p.enableAgentMode,
                        enableWebSearch: next ? false : p.enableWebSearch,
                      };
                    })
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium transition active:scale-95 ${
                    settings.enableImageMode
                      ? 'border-pink-500/50 bg-pink-500/15 text-pink-400'
                      : isDark
                      ? 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                  title="Bật để tạo ảnh AI trực tiếp từ khung chat (hoặc gõ /taoanh)"
                >
                  <ImagePlus className="h-3 w-3" />
                  <span>Tạo ảnh {settings.enableImageMode ? 'Đang bật' : 'Tắt'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFileStudioOpen(true)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium transition active:scale-95 ${
                    fileQueue.length > 0
                      ? 'border-amber-500/50 bg-amber-500/15 text-amber-400'
                      : isDark
                      ? 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                  title="Mở Studio Tạo & Đóng gói mọi loại file (.zip, .pdf, .doc, .xls, .html, code...)"
                >
                  <Package className="h-3 w-3" />
                  <span>Tạo file{fileQueue.length > 0 ? ` (${fileQueue.length})` : ''}</span>
                </button>

                <button
                  type="button"
                  onClick={openLiveVoiceMode}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium transition active:scale-95 ${
                    isDark
                      ? 'border-rose-500/35 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20'
                      : 'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100'
                  }`}
                  title="Trò chuyện giọng nói trực tiếp hai chiều (Live Voice Mode)"
                >
                  <AudioLines className="h-3 w-3" />
                  <span>Live Voice</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStudyOpen(true)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium transition active:scale-95 ${
                    isDark
                      ? 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                  title="Studio Học tập: Tạo Flashcard 3D & Trắc nghiệm AI (/hoc)"
                >
                  <GraduationCap className="h-3 w-3" />
                  <span>Học tập</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSettings((p) => {
                      const next = !p.enableAgentMode;
                      showToast(
                        next
                          ? 'Đã bật Chế độ Agent (tự động gọi công cụ & vẽ biểu đồ)'
                          : 'Đã tắt Chế độ Agent'
                      );
                      return {
                        ...p,
                        enableAgentMode: next,
                        enableWebSearch: next ? false : p.enableWebSearch,
                      };
                    })
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium transition active:scale-95 ${
                    settings.enableAgentMode
                      ? 'border-violet-500/50 bg-violet-500/15 text-violet-400'
                      : isDark
                      ? 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                  title="Bật Chế độ AI Agent để AI tự động tính toán, tra cứu Wikipedia, quản lý ghi chú và vẽ biểu đồ"
                >
                  <Cpu className={`h-3 w-3 ${settings.enableAgentMode ? 'animate-pulse' : ''}`} />
                  <span>Agent {settings.enableAgentMode ? 'Đang bật' : 'Tắt'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSettings((p) => {
                      const next = !p.enableWebSearch;
                      showToast(next ? 'Đã bật Tìm kiếm Web (Google Search)' : 'Đã tắt Tìm kiếm Web');
                      return { ...p, enableWebSearch: next, enableAgentMode: next ? false : p.enableAgentMode };
                    })
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium transition active:scale-95 ${
                    settings.enableWebSearch
                      ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-500'
                      : isDark
                      ? 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                      : 'border-zinc-200 bg-white hover:border-zinc-300'
                  }`}
                  title="Bật/tắt Google Search Grounding để AI tra cứu thông tin trực tiếp"
                >
                  <Globe className="h-3 w-3" />
                  <span>Tìm kiếm Web {settings.enableWebSearch ? 'Đang bật' : 'Tắt'}</span>
                </button>
                <span className="hidden sm:inline">• Ctrl+K mở Spotlight lệnh nhanh • Ctrl+F tìm trong chat</span>
              </div>
              {input.length > 0 && (
                <span className="font-mono">{input.length.toLocaleString()} ký tự</span>
              )}
            </div>
          </div>
        </footer>
      </div>

      {/* Image Lightbox Modal */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-950 p-2 shadow-2xl ${
              displayPrefs.animations ? 'anim-modal' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute right-4 top-4 rounded-full bg-black/70 p-2 text-white transition hover:bg-black"
              aria-label="Đóng ảnh"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxImage.previewUrl}
              alt={lightboxImage.name}
              className="max-h-[82vh] w-auto max-w-full rounded-xl object-contain"
            />
            <div className="px-3 py-2 text-center text-xs text-zinc-400">{lightboxImage.name}</div>
          </div>
        </div>
      )}

      {/* iOS-Style All-In-One Settings Modal */}
      {settingsOpen && (
        <div
          onClick={() => setSettingsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-2 backdrop-blur-md sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`flex h-[90vh] max-h-[780px] w-full max-w-4xl overflow-hidden rounded-[26px] border shadow-[0_24px_80px_rgba(0,0,0,0.45)] ${
              displayPrefs.animations ? 'anim-modal' : ''
            } ${
              isDark
                ? 'border-zinc-800/90 bg-[#000000] text-zinc-100'
                : 'border-zinc-200/90 bg-[#F2F2F7] text-zinc-900'
            }`}
          >
            {/* Left iOS Sidebar Navigation */}
            <div
              className={`flex w-full flex-col border-r md:w-72 md:shrink-0 ${
                isDark ? 'border-zinc-800/90 bg-[#111113]' : 'border-zinc-200/90 bg-[#F2F2F7]'
              }`}
            >
              <div className="px-4 pb-2 pt-4">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-[22px] font-bold tracking-tight">Cài đặt</h2>
                  <button
                    type="button"
                    onClick={() => setSettingsOpen(false)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold md:hidden ${
                      isDark ? 'bg-zinc-800 text-[#0A84FF]' : 'bg-white text-[#007AFF] shadow-xs'
                    }`}
                  >
                    Xong
                  </button>
                </div>

                {/* iOS Search Pill */}
                <div
                  className={`flex items-center gap-2 rounded-[11px] px-3 py-1.5 text-xs ${
                    isDark ? 'bg-[#1C1C1E] text-zinc-200' : 'bg-[#E3E3E8] text-zinc-800'
                  }`}
                >
                  <Search className="h-3.5 w-3.5 opacity-60" />
                  <input
                    type="text"
                    value={iosSettingsSearch}
                    onChange={(e) => setIosSettingsSearch(e.target.value)}
                    placeholder="Tìm kiếm tùy chỉnh..."
                    className="w-full bg-transparent outline-none placeholder:text-zinc-500"
                  />
                  {iosSettingsSearch && (
                    <button type="button" onClick={() => setIosSettingsSearch('')}>
                      <X className="h-3.5 w-3.5 opacity-60" />
                    </button>
                  )}
                </div>
              </div>

              {/* iOS Apple ID / AI Profile Card */}
              <div className="px-3.5 py-2">
                <div
                  className={`flex items-center gap-3 rounded-2xl p-3 ${
                    isDark ? 'bg-[#1C1C1E]' : 'bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                  }`}
                >
                  <SiriOrb size="md" active={isStreaming} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">Gemini AI Studio</div>
                    <div className={`truncate text-[11px] ${mutedText}`}>
                      {activeModelId} • Nhớ {memoryStats.convCount} chat
                    </div>
                  </div>
                </div>
              </div>

              {/* iOS Grouped Nav List */}
              <div className="flex-1 overflow-y-auto px-3.5 pb-4 pt-1">
                <div
                  className={`overflow-hidden rounded-2xl divide-y ${
                    isDark
                      ? 'divide-zinc-800/80 bg-[#1C1C1E]'
                      : 'divide-zinc-200/70 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                  }`}
                >
                  {IOS_SETTINGS_TABS.filter((t) => {
                    const q = iosSettingsSearch.trim().toLowerCase();
                    if (!q) return true;
                    return (
                      t.label.toLowerCase().includes(q) ||
                      t.sub.toLowerCase().includes(q)
                    );
                  }).map((tab) => {
                    const active = iosSettingsTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setIosSettingsTab(tab.id)}
                        className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition ${
                          active
                            ? isDark
                              ? 'bg-[#0A84FF] text-white'
                              : 'bg-[#007AFF] text-white'
                            : isDark
                            ? 'hover:bg-zinc-800/70'
                            : 'hover:bg-zinc-50'
                        }`}
                      >
                        <IOSIconBadge icon={tab.icon} bgClass={active ? 'bg-white/20' : tab.bg} />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[13px] font-medium">{tab.label}</div>
                          <div
                            className={`truncate text-[10.5px] ${
                              active ? 'text-white/80' : mutedText
                            }`}
                          >
                            {tab.sub}
                          </div>
                        </div>
                        <ChevronRight
                          className={`h-4 w-4 shrink-0 ${active ? 'text-white/90' : 'opacity-35'}`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Mobile quick-tab hint */}
                <div className={`mt-3 text-center text-[11px] md:hidden ${mutedText}`}>
                  Cuộn xuống bên phải hoặc chọn mục để chỉnh chi tiết
                </div>
              </div>
            </div>

            {/* Right iOS Detail Pane */}
            <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
              {/* iOS Top Navigation Header */}
              <div
                className={`flex items-center justify-between border-b px-5 py-3.5 backdrop-blur-xl ${
                  isDark
                    ? 'border-zinc-800/90 bg-[#111113]/85'
                    : 'border-zinc-200/80 bg-[#F2F2F7]/90'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {(() => {
                    const curr = IOS_SETTINGS_TABS.find((t) => t.id === iosSettingsTab) || IOS_SETTINGS_TABS[0];
                    return (
                      <>
                        <IOSIconBadge icon={curr.icon} bgClass={curr.bg} />
                        <div>
                          <div className="text-[15px] font-semibold tracking-tight">{curr.label}</div>
                          <div className={`text-[11px] ${mutedText}`}>{curr.sub}</div>
                        </div>
                      </>
                    );
                  })()}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    showToast('Đã lưu toàn bộ cài đặt');
                  }}
                  className="rounded-full bg-[#007AFF] px-4 py-1.5 text-xs font-semibold text-white transition active:scale-95 hover:bg-[#0066D6]"
                >
                  Xong
                </button>
              </div>

              {/* Scrollable iOS Inset Grouped Content */}
              <div className="flex-1 space-y-5 overflow-y-auto p-5 text-[13px]">
                {/* TAB 1: KẾT NỐI & API */}
                {iosSettingsTab === 'api' && (
                  <>
                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Khóa API & Đồng bộ Model
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <div className="p-3.5">
                          <div className="mb-2 flex items-center justify-between">
                            <span className="font-medium">Google AI API Key</span>
                            <button
                              type="button"
                              onClick={handleTestAndLoadModels}
                              disabled={testingApi}
                              className="text-xs font-semibold text-[#007AFF] hover:underline disabled:opacity-50"
                            >
                              {testingApi ? 'Đang kiểm tra...' : 'Kiểm tra & Tải Models'}
                            </button>
                          </div>
                          <div className="relative">
                            <input
                              type={showApiKey ? 'text' : 'password'}
                              value={settings.apiKey}
                              onChange={(e) => setSettings((p) => ({ ...p, apiKey: e.target.value }))}
                              placeholder="Nhập API key (AQ... hoặc AIza...)"
                              className={`w-full rounded-xl border py-2 pl-3 pr-9 font-mono text-xs outline-none focus:border-[#007AFF] ${
                                isDark ? 'border-zinc-700/80 bg-[#2C2C2E]' : 'border-zinc-200 bg-[#F2F2F7]'
                              }`}
                            />
                            <button
                              type="button"
                              onClick={() => setShowApiKey((v) => !v)}
                              className={`absolute right-2.5 top-1/2 -translate-y-1/2 ${mutedText}`}
                            >
                              {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                          {apiStatus && (
                            <div
                              className={`mt-2.5 flex items-start gap-2 rounded-xl px-3 py-2 text-xs ${
                                apiStatus.ok
                                  ? 'bg-[#34C759]/15 text-[#34C759]'
                                  : 'bg-amber-500/15 text-amber-400'
                              }`}
                            >
                              {apiStatus.ok ? (
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              ) : (
                                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              )}
                              <span>{apiStatus.message}</span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-3 px-3.5 py-3">
                          <div>
                            <div className="font-medium">Tự động chuyển model dự phòng</div>
                            <div className={`text-[11px] ${mutedText}`}>
                              Khi model trả phí/hết hạn mức (403/404/429), tự chuyển sang model Free khả dụng
                            </div>
                          </div>
                          <IOSSwitch
                            checked={settings.autoFallbackModel}
                            onChange={() =>
                              setSettings((p) => ({ ...p, autoFallbackModel: !p.autoFallbackModel }))
                            }
                          />
                        </div>

                        <div className="p-3.5">
                          <div className="mb-2 font-medium">Chế độ Endpoint</div>
                          <div
                            className={`grid grid-cols-3 gap-1 rounded-[10px] p-1 ${
                              isDark ? 'bg-[#2C2C2E]' : 'bg-[#E5E5EA]'
                            }`}
                          >
                            {[
                              { id: 'auto', label: 'Tự động' },
                              { id: 'aistudio', label: 'AI Studio' },
                              { id: 'vertex', label: 'Vertex Express' },
                            ].map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setSettings((p) => ({ ...p, endpointMode: opt.id }))}
                                className={`rounded-[8px] py-1.5 text-xs font-medium transition ${
                                  settings.endpointMode === opt.id
                                    ? isDark
                                      ? 'bg-[#636366] text-white shadow-xs'
                                      : 'bg-white text-zinc-900 shadow-xs'
                                    : mutedText
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="p-3.5">
                          <div className="mb-1.5 font-medium">Model ID tùy chỉnh</div>
                          <input
                            type="text"
                            value={settings.customModel}
                            onChange={(e) => setSettings((p) => ({ ...p, customModel: e.target.value }))}
                            placeholder="Để trống để dùng model đã chọn ở thanh trên..."
                            className={`w-full rounded-xl border px-3 py-2 font-mono text-xs outline-none focus:border-[#007AFF] ${
                              isDark ? 'border-zinc-700/80 bg-[#2C2C2E]' : 'border-zinc-200 bg-[#F2F2F7]'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 2: TRÍ TUỆ & SUY LUẬN */}
                {iosSettingsTab === 'intel' && (
                  <>
                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Mức độ suy luận & Tư duy
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        {INTELLIGENCE_MODES.map((m) => {
                          const selected = settings.intelligenceMode === m.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => setSettings((p) => ({ ...p, intelligenceMode: m.id }))}
                              className={`flex w-full items-center justify-between px-3.5 py-3 text-left transition ${
                                isDark ? 'hover:bg-zinc-800/50' : 'hover:bg-zinc-50'
                              }`}
                            >
                              <div className="pr-3">
                                <div className="font-medium">{m.label}</div>
                                <div className={`text-[11px] ${mutedText}`}>{m.desc}</div>
                              </div>
                              {selected && <Check className="h-4 w-4 shrink-0 text-[#007AFF]" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Tìm kiếm Web & Tham số mô hình
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between px-3.5 py-3">
                          <div>
                            <div className="font-medium">Tìm kiếm Web (Google Search Grounding)</div>
                            <div className={`text-[11px] ${mutedText}`}>
                              Tra cứu thông tin trực tiếp kèm nguồn tham khảo (ưu tiên gói Paid)
                            </div>
                          </div>
                          <IOSSwitch
                            checked={settings.enableWebSearch}
                            onChange={() =>
                              setSettings((p) => ({
                                ...p,
                                enableWebSearch: !p.enableWebSearch,
                                enableAgentMode: !p.enableWebSearch ? false : p.enableAgentMode,
                              }))
                            }
                          />
                        </div>

                        <div className="p-3.5">
                          <div className="mb-1.5 flex justify-between text-xs">
                            <span className="font-medium">Độ sáng tạo (Temperature)</span>
                            <span className="font-mono font-semibold text-[#007AFF]">{settings.temperature}</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="2"
                            step="0.1"
                            value={settings.temperature}
                            onChange={(e) =>
                              setSettings((p) => ({ ...p, temperature: parseFloat(e.target.value) }))
                            }
                            className="w-full accent-[#007AFF]"
                          />
                        </div>

                        <div className="flex items-center justify-between px-3.5 py-3">
                          <span className="font-medium">Giới hạn độ dài đầu ra (Max Tokens)</span>
                          <select
                            value={settings.maxOutputTokens}
                            onChange={(e) =>
                              setSettings((p) => ({ ...p, maxOutputTokens: Number(e.target.value) }))
                            }
                            className={`rounded-lg px-2.5 py-1 text-xs font-medium outline-none ${
                              isDark ? 'bg-[#2C2C2E] text-white' : 'bg-[#F2F2F7] text-zinc-900'
                            }`}
                          >
                            {[1024, 2048, 4096, 8192, 16384].map((n) => (
                              <option key={n} value={n}>
                                {n.toLocaleString()} tokens
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Vai trò AI (System Instruction)
                      </div>
                      <div
                        className={`rounded-2xl p-3.5 ${
                          isDark ? 'bg-[#1C1C1E]' : 'bg-white'
                        }`}
                      >
                        <div className="mb-2.5 flex flex-wrap gap-1.5">
                          {SYSTEM_PRESETS.map((preset) => (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() =>
                                setSettings((p) => ({ ...p, systemInstruction: preset.prompt }))
                              }
                              className={`rounded-full px-3 py-1 text-[11px] font-medium transition active:scale-95 ${
                                isDark
                                  ? 'bg-[#2C2C2E] text-zinc-200 hover:bg-zinc-700'
                                  : 'bg-[#F2F2F7] text-zinc-800 hover:bg-zinc-200'
                              }`}
                            >
                              {preset.name}
                            </button>
                          ))}
                        </div>
                        <textarea
                          value={settings.systemInstruction}
                          onChange={(e) =>
                            setSettings((p) => ({ ...p, systemInstruction: e.target.value }))
                          }
                          rows={4}
                          className={`w-full rounded-xl border p-2.5 text-xs leading-relaxed outline-none focus:border-[#007AFF] ${
                            isDark ? 'border-zinc-700/80 bg-[#2C2C2E]' : 'border-zinc-200 bg-[#F2F2F7]'
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Đấu trường Model
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSettingsOpen(false);
                            setArenaOpen(true);
                          }}
                          className={`flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition ${
                            isDark ? 'hover:bg-white/5' : 'hover:bg-zinc-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <IOSIconBadge icon={Columns2} bg="bg-[#007AFF]" />
                            <div>
                              <div className="font-medium">So sánh 2 Model song song (Arena)</div>
                              <div className={`text-[11px] ${mutedText}`}>
                                Chạy cùng một câu hỏi trên 2 model để đối chiếu chất lượng
                              </div>
                            </div>
                          </div>
                          <ChevronRight className={`h-4 w-4 ${mutedText}`} />
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 2.5: CHỈNH SÂU AI (PRO TUNING) */}
                {iosSettingsTab === 'deep_ai' && (
                  <>
                    <div>
                      <div className="mb-1.5 flex items-center justify-between px-3">
                        <span className={`text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                          Hồ sơ tinh chỉnh nhanh (1 chạm)
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSettings((p) => ({
                              ...p,
                              ...AI_DEEP_PROFILES[0].patch,
                              stopSequences: '',
                              seed: '',
                              contextHistoryLimit: 24,
                              responseLanguage: 'auto',
                              safetyLevel: 'standard',
                            }));
                            showToast('Đã khôi phục thông số AI về mặc định');
                          }}
                          className="text-[11px] font-medium text-[#007AFF] hover:underline"
                        >
                          Khôi phục mặc định
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {AI_DEEP_PROFILES.map((prof) => (
                          <button
                            key={prof.id}
                            type="button"
                            onClick={() => {
                              setSettings((p) => ({ ...p, ...prof.patch }));
                              showToast(`Đã áp dụng hồ sơ: ${prof.name}`);
                            }}
                            className={`flex flex-col items-start rounded-2xl border p-3 text-left transition active:scale-[0.98] ${
                              isDark
                                ? 'border-zinc-800 bg-[#1C1C1E] hover:border-[#007AFF]/60'
                                : 'border-zinc-200 bg-white hover:border-[#007AFF]/60'
                            }`}
                          >
                            <span className="text-xs font-semibold">{prof.name}</span>
                            <span className={`mt-0.5 text-[10.5px] leading-snug ${mutedText}`}>{prof.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Tham số lấy mẫu lõi (Sampling & GenerationConfig)
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between px-3.5 py-3">
                          <div>
                            <div className="font-medium">Ưu tiên thanh trượt Temperature thủ công</div>
                            <div className={`text-[11px] ${mutedText}`}>
                              Bật để giữ đúng mức Temperature bạn kéo, không bị chế độ Suy luận ghi đè
                            </div>
                          </div>
                          <IOSSwitch
                            checked={Boolean(settings.overrideTempManual)}
                            onChange={() =>
                              setSettings((p) => ({ ...p, overrideTempManual: !p.overrideTempManual }))
                            }
                          />
                        </div>

                        <div className="p-3.5">
                          <div className="mb-1 flex justify-between text-xs">
                            <span className="font-medium">Temperature (Độ sáng tạo)</span>
                            <span className="font-mono font-semibold text-[#007AFF]">{settings.temperature}</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="2"
                            step="0.05"
                            value={settings.temperature}
                            onChange={(e) =>
                              setSettings((p) => ({
                                ...p,
                                temperature: parseFloat(e.target.value),
                                overrideTempManual: true,
                              }))
                            }
                            className="w-full accent-[#007AFF]"
                          />
                          <div className={`mt-0.5 flex justify-between text-[10px] ${mutedText}`}>
                            <span>0.0 Chính xác tuyệt đối</span>
                            <span>1.0 Cân bằng</span>
                            <span>2.0 Rất bay bổng</span>
                          </div>
                        </div>

                        <div className="p-3.5">
                          <div className="mb-1 flex justify-between text-xs">
                            <span className="font-medium">Top-P (Nucleus Sampling)</span>
                            <span className="font-mono font-semibold text-[#007AFF]">{settings.topP ?? 0.95}</span>
                          </div>
                          <input
                            type="range"
                            min="0.1"
                            max="1"
                            step="0.05"
                            value={settings.topP ?? 0.95}
                            onChange={(e) => setSettings((p) => ({ ...p, topP: parseFloat(e.target.value) }))}
                            className="w-full accent-[#007AFF]"
                          />
                        </div>

                        <div className="p-3.5">
                          <div className="mb-1 flex justify-between text-xs">
                            <span className="font-medium">Top-K (Giới hạn ứng viên từ)</span>
                            <span className="font-mono font-semibold text-[#007AFF]">{settings.topK ?? 40}</span>
                          </div>
                          <input
                            type="range"
                            min="1"
                            max="100"
                            step="1"
                            value={settings.topK ?? 40}
                            onChange={(e) => setSettings((p) => ({ ...p, topK: parseInt(e.target.value, 10) }))}
                            className="w-full accent-[#007AFF]"
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-2">
                          <div>
                            <div className="mb-1 flex justify-between text-xs">
                              <span className="font-medium">Frequency Penalty</span>
                              <span className="font-mono font-semibold text-[#007AFF]">{settings.frequencyPenalty ?? 0}</span>
                            </div>
                            <input
                              type="range"
                              min="-1"
                              max="2"
                              step="0.1"
                              value={settings.frequencyPenalty ?? 0}
                              onChange={(e) =>
                                setSettings((p) => ({ ...p, frequencyPenalty: parseFloat(e.target.value) }))
                              }
                              className="w-full accent-[#007AFF]"
                            />
                            <div className={`text-[10px] ${mutedText}`}>Tăng để giảm lặp từ</div>
                          </div>
                          <div>
                            <div className="mb-1 flex justify-between text-xs">
                              <span className="font-medium">Presence Penalty</span>
                              <span className="font-mono font-semibold text-[#007AFF]">{settings.presencePenalty ?? 0}</span>
                            </div>
                            <input
                              type="range"
                              min="-1"
                              max="2"
                              step="0.1"
                              value={settings.presencePenalty ?? 0}
                              onChange={(e) =>
                                setSettings((p) => ({ ...p, presencePenalty: parseFloat(e.target.value) }))
                              }
                              className="w-full accent-[#007AFF]"
                            />
                            <div className={`text-[10px] ${mutedText}`}>Tăng để gợi mở ý tưởng mới</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 px-3.5 py-3">
                          <div>
                            <div className="font-medium">Cấp độ Thinking (Suy luận nội bộ)</div>
                            <div className={`text-[11px] ${mutedText}`}>Ép mức suy luận cho Gemini 3.x / 4.x</div>
                          </div>
                          <select
                            value={settings.thinkingLevelOverride || 'auto'}
                            onChange={(e) => setSettings((p) => ({ ...p, thinkingLevelOverride: e.target.value }))}
                            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium outline-none ${
                              isDark ? 'bg-[#2C2C2E] text-white' : 'bg-[#F2F2F7] text-zinc-900'
                            }`}
                          >
                            <option value="auto">Tự động theo chế độ</option>
                            <option value="OFF">Tắt Thinking (Nhanh nhất)</option>
                            <option value="LOW">LOW (Nhẹ)</option>
                            <option value="MEDIUM">MEDIUM (Vừa)</option>
                            <option value="HIGH">HIGH (Sâu tối đa)</option>
                          </select>
                        </div>

                        <div className="p-3.5">
                          <div className="mb-1 flex justify-between text-xs">
                            <span className="font-medium">Cửa sổ ngữ cảnh (Số tin nhắn gửi kèm)</span>
                            <span className="font-mono font-semibold text-[#007AFF]">{settings.contextHistoryLimit ?? 24} tin</span>
                          </div>
                          <input
                            type="range"
                            min="4"
                            max="50"
                            step="2"
                            value={settings.contextHistoryLimit ?? 24}
                            onChange={(e) =>
                              setSettings((p) => ({ ...p, contextHistoryLimit: parseInt(e.target.value, 10) }))
                            }
                            className="w-full accent-[#007AFF]"
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-2">
                          <div>
                            <label className="mb-1 block text-xs font-medium">Stop Sequences (cách bằng dấu phẩy)</label>
                            <input
                              type="text"
                              value={settings.stopSequences || ''}
                              onChange={(e) => setSettings((p) => ({ ...p, stopSequences: e.target.value }))}
                              placeholder="Ví dụ: END, ###"
                              className={`w-full rounded-xl border px-2.5 py-1.5 font-mono text-xs outline-none focus:border-[#007AFF] ${
                                isDark ? 'border-zinc-700 bg-[#2C2C2E]' : 'border-zinc-200 bg-[#F2F2F7]'
                              }`}
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-medium">Seed cố định (Tái lập kết quả)</label>
                            <input
                              type="number"
                              value={settings.seed ?? ''}
                              onChange={(e) => setSettings((p) => ({ ...p, seed: e.target.value }))}
                              placeholder="Để trống = ngẫu nhiên"
                              className={`w-full rounded-xl border px-2.5 py-1.5 font-mono text-xs outline-none focus:border-[#007AFF] ${
                                isDark ? 'border-zinc-700 bg-[#2C2C2E]' : 'border-zinc-200 bg-[#F2F2F7]'
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Giọng điệu, Định dạng & Ngưỡng An toàn
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <div className="p-3.5">
                          <div className="mb-2 text-xs font-medium">Giọng điệu phản hồi</div>
                          <div className="flex flex-wrap gap-1.5">
                            {AI_TONE_OPTIONS.map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => setSettings((p) => ({ ...p, aiTone: t.id }))}
                                className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                                  (settings.aiTone || 'natural') === t.id
                                    ? 'bg-[#007AFF] text-white'
                                    : isDark
                                    ? 'bg-[#2C2C2E] text-zinc-300 hover:bg-zinc-700'
                                    : 'bg-[#F2F2F7] text-zinc-700 hover:bg-zinc-200'
                                }`}
                              >
                                {t.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="p-3.5">
                          <div className="mb-2 text-xs font-medium">Độ dài câu trả lời</div>
                          <div className={`grid grid-cols-4 gap-1 rounded-[10px] p-1 ${isDark ? 'bg-[#2C2C2E]' : 'bg-[#E5E5EA]'}`}>
                            {AI_LENGTH_OPTIONS.map((l) => (
                              <button
                                key={l.id}
                                type="button"
                                onClick={() => setSettings((p) => ({ ...p, responseLength: l.id }))}
                                className={`rounded-[8px] py-1.5 text-[11px] font-medium transition ${
                                  (settings.responseLength || 'balanced') === l.id
                                    ? isDark
                                      ? 'bg-[#636366] text-white shadow-xs'
                                      : 'bg-white text-zinc-900 shadow-xs'
                                    : mutedText
                                }`}
                              >
                                {l.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 px-3.5 py-3">
                          <span className="font-medium">Định dạng đầu ra</span>
                          <select
                            value={settings.responseFormat || 'markdown'}
                            onChange={(e) => setSettings((p) => ({ ...p, responseFormat: e.target.value }))}
                            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium outline-none ${
                              isDark ? 'bg-[#2C2C2E] text-white' : 'bg-[#F2F2F7] text-zinc-900'
                            }`}
                          >
                            {AI_FORMAT_OPTIONS.map((f) => (
                              <option key={f.id} value={f.id}>
                                {f.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-center justify-between gap-3 px-3.5 py-3">
                          <span className="font-medium">Ngôn ngữ phản hồi mặc định</span>
                          <select
                            value={settings.responseLanguage || 'auto'}
                            onChange={(e) => setSettings((p) => ({ ...p, responseLanguage: e.target.value }))}
                            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium outline-none ${
                              isDark ? 'bg-[#2C2C2E] text-white' : 'bg-[#F2F2F7] text-zinc-900'
                            }`}
                          >
                            {AI_LANGUAGE_OPTIONS.map((l) => (
                              <option key={l.id} value={l.id}>
                                {l.label}
                              </option>
                            ))}
                          </select>
                        </div>

                      </div>
                    </div>

                    {/* Granular Deep Safety Filter Controls */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between px-3">
                        <span className={`text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                          Chỉnh sâu Bộ lọc An toàn (Gemini SafetySettings)
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSettings((p) => ({
                              ...p,
                              safetyLevel: 'standard',
                              safetyCategories: { ...DEFAULT_SAFETY_MAP },
                            }));
                            showToast('Đã đặt lại toàn bộ bộ lọc an toàn về mặc định');
                          }}
                          className="text-[11px] font-medium text-[#007AFF] hover:underline"
                        >
                          Đặt lại chuẩn
                        </button>
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        {/* Quick Master Safety Preset */}
                        <div className="p-3.5">
                          <div className="mb-2 flex items-center justify-between text-xs">
                            <span className="font-medium">Mức lọc nhanh toàn bộ danh mục</span>
                            <span className={`text-[10.5px] font-mono ${mutedText}`}>
                              {AI_SAFETY_OPTIONS.find((s) => s.id === (settings.safetyLevel || 'standard'))?.label}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                            {AI_SAFETY_OPTIONS.filter((s) => s.id !== 'custom').map((s) => {
                              const active = (settings.safetyLevel || 'standard') === s.id;
                              return (
                                <button
                                  key={s.id}
                                  type="button"
                                  onClick={() =>
                                    setSettings((p) => ({
                                      ...p,
                                      safetyLevel: s.id,
                                      safetyCategories: {
                                        HARM_CATEGORY_HARASSMENT: s.threshold,
                                        HARM_CATEGORY_HATE_SPEECH: s.threshold,
                                        HARM_CATEGORY_SEXUALLY_EXPLICIT: s.threshold,
                                        HARM_CATEGORY_DANGEROUS_CONTENT: s.threshold,
                                        HARM_CATEGORY_CIVIC_INTEGRITY:
                                          p.safetyCategories?.HARM_CATEGORY_CIVIC_INTEGRITY ||
                                          'HARM_BLOCK_THRESHOLD_UNSPECIFIED',
                                      },
                                    }))
                                  }
                                  className={`rounded-xl border px-2.5 py-2 text-center text-[11px] font-semibold transition active:scale-95 ${
                                    active
                                      ? s.id === 'none'
                                        ? 'border-rose-500 bg-rose-500/15 text-rose-400'
                                        : 'border-[#007AFF] bg-[#007AFF]/15 text-[#007AFF]'
                                      : isDark
                                      ? 'border-zinc-800 bg-[#2C2C2E] text-zinc-300 hover:border-zinc-700'
                                      : 'border-zinc-200 bg-[#F2F2F7] text-zinc-700 hover:border-zinc-300'
                                  }`}
                                >
                                  {s.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Per-Category Granular Sliders / Pills */}
                        {SAFETY_CATEGORIES.map((cat) => {
                          const currVal =
                            settings.safetyCategories?.[cat.id] || DEFAULT_SAFETY_MAP[cat.id];
                          return (
                            <div key={cat.id} className="p-3.5">
                              <div className="mb-1.5 flex items-start justify-between gap-2">
                                <div>
                                  <div className="text-xs font-medium">{cat.label}</div>
                                  <div className={`text-[10.5px] ${mutedText}`}>{cat.desc}</div>
                                </div>
                                <span
                                  className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                                    currVal === 'BLOCK_NONE'
                                      ? 'bg-rose-500/15 text-rose-400'
                                      : currVal === 'BLOCK_ONLY_HIGH'
                                      ? 'bg-amber-500/15 text-amber-400'
                                      : currVal === 'BLOCK_LOW_AND_ABOVE'
                                      ? 'bg-emerald-500/15 text-emerald-400'
                                      : isDark
                                      ? 'bg-zinc-800 text-zinc-300'
                                      : 'bg-zinc-100 text-zinc-600'
                                  }`}
                                >
                                  {SAFETY_THRESHOLDS.find((t) => t.id === currVal)?.short || currVal}
                                </span>
                              </div>
                              <div
                                className={`grid grid-cols-5 gap-1 rounded-[10px] p-1 ${
                                  isDark ? 'bg-[#2C2C2E]' : 'bg-[#E5E5EA]'
                                }`}
                              >
                                {SAFETY_THRESHOLDS.map((th) => {
                                  const isSel = currVal === th.id;
                                  return (
                                    <button
                                      key={th.id}
                                      type="button"
                                      title={th.label}
                                      onClick={() =>
                                        setSettings((p) => ({
                                          ...p,
                                          safetyLevel: 'custom',
                                          safetyCategories: {
                                            ...DEFAULT_SAFETY_MAP,
                                            ...(p.safetyCategories || {}),
                                            [cat.id]: th.id,
                                          },
                                        }))
                                      }
                                      className={`truncate rounded-[7px] px-1 py-1.5 text-[10px] font-medium transition ${
                                        isSel
                                          ? th.id === 'BLOCK_NONE'
                                            ? 'bg-rose-600 text-white shadow-xs'
                                            : isDark
                                            ? 'bg-[#636366] text-white shadow-xs'
                                            : 'bg-white text-zinc-900 shadow-xs'
                                          : mutedText
                                      }`}
                                    >
                                      {th.short}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}

                        <div className={`px-3.5 py-2.5 text-[10.5px] leading-relaxed ${mutedText}`}>
                          Lưu ý: Tham số <code className="font-mono">safetySettings</code> gửi trực tiếp lên Gemini API cho từng danh mục. Một số lớp an toàn cốt lõi không thể tắt hoàn toàn vẫn do máy chủ Google kiểm soát, và các model dòng <code className="font-mono">gemma-*</code> sẽ tự động bỏ qua tham số này để tránh lỗi API.
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Cá nhân hóa & Quy tắc cấm (Negative Prompt)
                      </div>
                      <div
                        className={`space-y-3 rounded-2xl p-3.5 ${
                          isDark ? 'bg-[#1C1C1E]' : 'bg-white'
                        }`}
                      >
                        <div>
                          <label className="mb-1 block text-xs font-medium">Thông tin về bạn (AI tự thích ứng trình độ & ngữ cảnh)</label>
                          <textarea
                            value={settings.userAbout || ''}
                            onChange={(e) => setSettings((p) => ({ ...p, userAbout: e.target.value }))}
                            rows={2}
                            placeholder="Ví dụ: Tôi là lập trình viên Fullstack thích giải thích ngắn gọn kèm code tối ưu..."
                            className={`w-full rounded-xl border p-2.5 text-xs outline-none focus:border-[#007AFF] ${
                              isDark ? 'border-zinc-700/80 bg-[#2C2C2E]' : 'border-zinc-200 bg-[#F2F2F7]'
                            }`}
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium">Điều cấm AI làm (Negative Constraints)</label>
                          <textarea
                            value={settings.negativeConstraints || ''}
                            onChange={(e) => setSettings((p) => ({ ...p, negativeConstraints: e.target.value }))}
                            rows={2}
                            placeholder="Ví dụ: Không nói lời mở đầu sáo rỗng, không tự ý viết code giả placeholder, không dùng từ tiếng Anh khi có từ tiếng Việt tương đương..."
                            className={`w-full rounded-xl border p-2.5 text-xs outline-none focus:border-[#007AFF] ${
                              isDark ? 'border-zinc-700/80 bg-[#2C2C2E]' : 'border-zinc-200 bg-[#F2F2F7]'
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 3: GIAO DIỆN & HIỂN THỊ */}
                {iosSettingsTab === 'display' && (
                  <>
                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Chế độ màn hình & Màu nhấn
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <div className="p-3.5">
                          <div className="mb-2 font-medium">Giao diện Sáng / Tối</div>
                          <div
                            className={`grid grid-cols-2 gap-1 rounded-[10px] p-1 ${
                              isDark ? 'bg-[#2C2C2E]' : 'bg-[#E5E5EA]'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => setIsDark(false)}
                              className={`flex items-center justify-center gap-1.5 rounded-[8px] py-1.5 text-xs font-medium transition ${
                                !isDark ? 'bg-white text-zinc-900 shadow-xs' : mutedText
                              }`}
                            >
                              <Sun className="h-3.5 w-3.5" />
                              <span>Sáng (Light)</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setIsDark(true)}
                              className={`flex items-center justify-center gap-1.5 rounded-[8px] py-1.5 text-xs font-medium transition ${
                                isDark ? 'bg-[#636366] text-white shadow-xs' : mutedText
                              }`}
                            >
                              <Moon className="h-3.5 w-3.5" />
                              <span>Tối (Dark)</span>
                            </button>
                          </div>
                        </div>

                        <div className="p-3.5">
                          <div className="mb-2.5 font-medium">Màu nhấn chủ đạo</div>
                          <div className="grid grid-cols-4 gap-2">
                            {Object.values(ACCENT_THEMES).map((t) => (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => setDisplayPrefs((p) => ({ ...p, accent: t.id }))}
                                className={`flex flex-col items-center gap-1.5 rounded-xl border p-2 transition active:scale-95 ${
                                  displayPrefs.accent === t.id
                                    ? 'border-[#007AFF] bg-[#007AFF]/10'
                                    : isDark
                                    ? 'border-zinc-800 bg-[#2C2C2E]'
                                    : 'border-zinc-200 bg-[#F2F2F7]'
                                }`}
                              >
                                <span className={`h-6 w-6 rounded-full bg-gradient-to-br ${t.swatch}`} />
                                <span className="text-[11px] font-medium">{t.name}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Cỡ chữ & Bố cục đọc
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <div className="p-3.5">
                          <div className="mb-2 font-medium">Cỡ chữ tin nhắn</div>
                          <div
                            className={`grid grid-cols-3 gap-1 rounded-[10px] p-1 ${
                              isDark ? 'bg-[#2C2C2E]' : 'bg-[#E5E5EA]'
                            }`}
                          >
                            {Object.entries(FONT_SIZE_MAP).map(([key, val]) => (
                              <button
                                key={key}
                                type="button"
                                onClick={() => setDisplayPrefs((p) => ({ ...p, fontSize: key }))}
                                className={`rounded-[8px] py-1.5 text-xs font-medium transition ${
                                  displayPrefs.fontSize === key
                                    ? isDark
                                      ? 'bg-[#636366] text-white shadow-xs'
                                      : 'bg-white text-zinc-900 shadow-xs'
                                    : mutedText
                                }`}
                              >
                                {val.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="p-3.5">
                          <div className="mb-2 font-medium">Mật độ tin nhắn</div>
                          <div
                            className={`grid grid-cols-2 gap-1 rounded-[10px] p-1 ${
                              isDark ? 'bg-[#2C2C2E]' : 'bg-[#E5E5EA]'
                            }`}
                          >
                            {[
                              { id: 'cozy', label: 'Thoải mái' },
                              { id: 'compact', label: 'Gọn gàng' },
                            ].map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setDisplayPrefs((p) => ({ ...p, density: opt.id }))}
                                className={`rounded-[8px] py-1.5 text-xs font-medium transition ${
                                  displayPrefs.density === opt.id
                                    ? isDark
                                      ? 'bg-[#636366] text-white shadow-xs'
                                      : 'bg-white text-zinc-900 shadow-xs'
                                    : mutedText
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between px-3.5 py-3">
                          <span>Chế độ tập trung (Ẩn thanh bên)</span>
                          <IOSSwitch
                            checked={desktopSidebarCollapsed}
                            onChange={() => setDesktopSidebarCollapsed((c) => !c)}
                          />
                        </div>

                        <div className="flex items-center justify-between px-3.5 py-3">
                          <span>Thanh thống kê trực tiếp (Số từ & Tokens)</span>
                          <IOSSwitch
                            checked={displayPrefs.showStatsBar}
                            onChange={() =>
                              setDisplayPrefs((p) => ({ ...p, showStatsBar: !p.showStatsBar }))
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 4: APPLE AI & 100 ANIMATION */}
                {iosSettingsTab === 'applefx' && (
                  <>
                    <div>
                      <div className="mb-1.5 flex items-center justify-between px-3">
                        <span className={`text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                          Apple Intelligence & Siri Effects
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setAppleDemoActive(true);
                            showToast('Đang chạy thử hiệu ứng Siri & Apple Intelligence (4s)');
                            setTimeout(() => setAppleDemoActive(false), 4000);
                          }}
                          className="rounded-full bg-gradient-to-r from-pink-500 via-violet-500 to-sky-500 px-2.5 py-0.5 text-[11px] font-semibold text-white"
                        >
                          Xem thử Siri (4s)
                        </button>
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        {[
                          { key: 'animations', label: 'Bật toàn bộ hiệu ứng chuyển động' },
                          { key: 'appleEdgeGlow', label: 'Viền sáng toàn màn hình Siri' },
                          { key: 'appleDynamicIsland', label: 'Dynamic Island AI ở đỉnh màn hình' },
                          { key: 'appleSiriOrb', label: 'Quả cầu Siri Orb 3D' },
                          { key: 'appleLiquidGlass', label: 'Viền kính lỏng Liquid Glass ô nhập' },
                          { key: 'ambientGlow', label: 'Ánh sáng nền Aurora' },
                        ].map((item) => (
                          <div key={item.key} className="flex items-center justify-between px-3.5 py-3">
                            <span>{item.label}</span>
                            <IOSSwitch
                              checked={displayPrefs[item.key]}
                              onChange={() =>
                                setDisplayPrefs((p) => ({ ...p, [item.key]: !p[item.key] }))
                              }
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Hiệu ứng hiện chữ & Kho 100 Animation
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <div className="p-3.5">
                          <div className="mb-2 font-medium">Tốc độ hiện từng chữ (60fps)</div>
                          <div
                            className={`grid grid-cols-3 gap-1 rounded-[10px] p-1 ${
                              isDark ? 'bg-[#2C2C2E]' : 'bg-[#E5E5EA]'
                            }`}
                          >
                            {Object.values(TYPEWRITER_SPEEDS).map((sp) => (
                              <button
                                key={sp.id}
                                type="button"
                                onClick={() => setDisplayPrefs((p) => ({ ...p, typingSpeed: sp.id }))}
                                className={`rounded-[8px] py-1.5 text-xs font-medium transition ${
                                  displayPrefs.typingSpeed === sp.id
                                    ? isDark
                                      ? 'bg-[#636366] text-white shadow-xs'
                                      : 'bg-white text-zinc-900 shadow-xs'
                                    : mutedText
                                }`}
                              >
                                {sp.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between px-3.5 py-3">
                          <div>
                            <div className="font-medium">Kho 100 Animation tùy chỉnh</div>
                            <div className={`text-[11px] ${mutedText}`}>
                              Tin nhắn, Avatar, Khung AI, Nền & Nút bấm
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                const pick = (cat) => {
                                  const arr = ANIMATIONS_100.filter((a) => a.cat === cat);
                                  return arr[Math.floor(Math.random() * arr.length)].id;
                                };
                                setDisplayPrefs((p) => ({
                                  ...p,
                                  animations: true,
                                  msgAnim: pick('msg'),
                                  avaAnim: pick('ava'),
                                  aiAnim: pick('ai'),
                                  bgAnim: pick('bg'),
                                  uiAnim: pick('ui'),
                                }));
                                showToast('Đã phối ngẫu nhiên bộ 5 animation!');
                              }}
                              className="rounded-lg bg-zinc-500/15 px-2.5 py-1.5 text-xs font-medium"
                            >
                              Ngẫu nhiên
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setSettingsOpen(false);
                                setAnimStudioOpen(true);
                              }}
                              className="rounded-lg bg-[#007AFF] px-3 py-1.5 text-xs font-semibold text-white"
                            >
                              Mở 100 FX
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 5: AI AGENT & TẠO ẢNH */}
                {iosSettingsTab === 'agent_img' && (
                  <>
                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Chế độ AI Agent tự chủ
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between px-3.5 py-3">
                          <div>
                            <div className="font-medium">Cho phép AI tự bật/tắt tính năng & chỉnh Cài đặt</div>
                            <div className={`text-[11px] ${mutedText}`}>
                              Ra lệnh tự nhiên (vd: "đổi sáng, bật Agent, chọn hồ sơ Code") — tự áp dụng kèm nút Hoàn tác
                            </div>
                          </div>
                          <IOSSwitch
                            checked={settings.allowAiControlApp !== false}
                            onChange={() =>
                              setSettings((p) => ({
                                ...p,
                                allowAiControlApp: p.allowAiControlApp === false ? true : false,
                              }))
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between px-3.5 py-3">
                          <div>
                            <div className="font-medium">Kích hoạt Chế độ Agent</div>
                            <div className={`text-[11px] ${mutedText}`}>
                              Tự động lập kế hoạch & gọi công cụ (tối đa 8 bước)
                            </div>
                          </div>
                          <IOSSwitch
                            checked={settings.enableAgentMode}
                            onChange={() =>
                              setSettings((p) => ({
                                ...p,
                                enableAgentMode: !p.enableAgentMode,
                                enableWebSearch: !p.enableAgentMode ? false : p.enableWebSearch,
                                enableImageMode: !p.enableAgentMode ? false : p.enableImageMode,
                              }))
                            }
                          />
                        </div>

                        {AGENT_TOOL_CATALOG.map((tool) => {
                          const enabled = (settings.enabledAgentTools || []).includes(tool.name);
                          return (
                            <div key={tool.name} className="flex items-center justify-between px-3.5 py-2.5">
                              <div className="pr-3">
                                <div className="text-xs font-medium">{tool.label}</div>
                                <div className={`text-[11px] ${mutedText}`}>{tool.desc}</div>
                              </div>
                              <IOSSwitch
                                checked={enabled}
                                onChange={() =>
                                  setSettings((p) => {
                                    const curr = p.enabledAgentTools || [];
                                    const next = curr.includes(tool.name)
                                      ? curr.filter((n) => n !== tool.name)
                                      : [...curr, tool.name];
                                    return { ...p, enabledAgentTools: next };
                                  })
                                }
                              />
                            </div>
                          );
                        })}

                        <div className="flex items-center justify-between px-3.5 py-3">
                          <span className="font-medium">Quản lý Ghi chú Agent ({agentNotes.length})</span>
                          <button
                            type="button"
                            onClick={() => {
                              setSettingsOpen(false);
                              setAgentWorkspaceOpen(true);
                            }}
                            className="text-xs font-semibold text-[#007AFF]"
                          >
                            Mở Agent Workspace
                          </button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Tạo ảnh bằng AI (Image Studio)
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between px-3.5 py-3">
                          <span>Tạo ảnh trực tiếp khi nhắn trong chat</span>
                          <IOSSwitch
                            checked={settings.enableImageMode}
                            onChange={() =>
                              setSettings((p) => ({
                                ...p,
                                enableImageMode: !p.enableImageMode,
                                enableAgentMode: !p.enableImageMode ? false : p.enableAgentMode,
                              }))
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between px-3.5 py-3">
                          <span>Model tạo ảnh mặc định</span>
                          <select
                            value={imgModel}
                            onChange={(e) => setImgModel(e.target.value)}
                            className={`rounded-lg px-2.5 py-1 text-xs outline-none ${
                              isDark ? 'bg-[#2C2C2E] text-white' : 'bg-[#F2F2F7] text-zinc-900'
                            }`}
                          >
                            {IMAGE_GEN_MODELS.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.label}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-center justify-between px-3.5 py-3">
                          <span>Mở phòng tạo ảnh đầy đủ</span>
                          <button
                            type="button"
                            onClick={() => {
                              setSettingsOpen(false);
                              setImageStudioOpen(true);
                            }}
                            className="rounded-lg bg-[#007AFF] px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            Mở Image Studio
                          </button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Tạo & Đóng gói mọi loại File
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSettingsOpen(false);
                            setFileStudioOpen(true);
                          }}
                          className={`flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition ${
                            isDark ? 'hover:bg-white/5' : 'hover:bg-zinc-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <IOSIconBadge icon={Package} bg="bg-[#FF9500]" />
                            <div>
                              <div className="font-medium">Studio Tạo & Đóng gói File (.ZIP, .PDF, .DOC, .XLS...)</div>
                              <div className={`text-[11px] ${mutedText}`}>
                                Tạo 19+ định dạng bằng AI, gom code từ chat & nén gói .ZIP ({fileQueue.length} file sẵn sàng)
                              </div>
                            </div>
                          </div>
                          <ChevronRight className={`h-4 w-4 ${mutedText}`} />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSettingsOpen(false);
                            openLiveVoiceMode();
                          }}
                          className={`flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition ${
                            isDark ? 'hover:bg-white/5' : 'hover:bg-zinc-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <IOSIconBadge icon={AudioLines} bg="bg-[#FF2D55]" />
                            <div>
                              <div className="font-medium">Trò chuyện Giọng nói Trực tiếp (Live Voice)</div>
                              <div className={`text-[11px] ${mutedText}`}>
                                Đàm thoại hai chiều rảnh tay kiểu Siri / ChatGPT Voice
                              </div>
                            </div>
                          </div>
                          <ChevronRight className={`h-4 w-4 ${mutedText}`} />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSettingsOpen(false);
                            setStudyOpen(true);
                          }}
                          className={`flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition ${
                            isDark ? 'hover:bg-white/5' : 'hover:bg-zinc-50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <IOSIconBadge icon={GraduationCap} bg="bg-[#30B0C7]" />
                            <div>
                              <div className="font-medium">Studio Học tập AI (Flashcard 3D & Trắc nghiệm)</div>
                              <div className={`text-[11px] ${mutedText}`}>
                                Tự động tạo thẻ ghi nhớ lật 3D và đề thi trắc nghiệm chấm điểm ngay
                              </div>
                            </div>
                          </div>
                          <ChevronRight className={`h-4 w-4 ${mutedText}`} />
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 6: TRÍ NHỚ & DỮ LIỆU */}
                {iosSettingsTab === 'memory' && (
                  <>
                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Trí nhớ toàn cục (Cross-Chat Memory)
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between px-3.5 py-3">
                          <div className="pr-3">
                            <div className="font-medium">Nhớ hết các cuộc trò chuyện</div>
                            <div className={`text-[11px] ${mutedText}`}>
                              Đang liên kết {memoryStats.convCount} cuộc chat ({memoryStats.msgCount} tin nhắn) & {globalMemories.length} ký ức dài hạn
                            </div>
                          </div>
                          <IOSSwitch
                            checked={settings.enableGlobalMemory}
                            onChange={() =>
                              setSettings((p) => ({ ...p, enableGlobalMemory: !p.enableGlobalMemory }))
                            }
                          />
                        </div>

                        <div className="flex items-center justify-between px-3.5 py-3">
                          <span>Quản lý & Trích xuất ký ức dài hạn</span>
                          <button
                            type="button"
                            onClick={() => {
                              setSettingsOpen(false);
                              setMemoryModalOpen(true);
                            }}
                            className="text-xs font-semibold text-[#007AFF]"
                          >
                            Mở Bộ nhớ AI
                          </button>
                        </div>

                        <div className="flex items-center justify-between px-3.5 py-3">
                          <span>Thư viện Prompt mẫu ({savedPrompts.length})</span>
                          <button
                            type="button"
                            onClick={() => {
                              setSettingsOpen(false);
                              setPromptLibOpen(true);
                            }}
                            className="text-xs font-semibold text-[#007AFF]"
                          >
                            Mở Thư viện
                          </button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className={`mb-1.5 px-3 text-[11px] font-medium uppercase tracking-wide ${mutedText}`}>
                        Sao lưu & Khôi phục dữ liệu
                      </div>
                      <div
                        className={`overflow-hidden rounded-2xl divide-y ${
                          isDark ? 'divide-zinc-800/80 bg-[#1C1C1E]' : 'divide-zinc-200/70 bg-white'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={handleExportMarkdown}
                          className={`flex w-full items-center justify-between px-3.5 py-3 text-left transition ${
                            isDark ? 'hover:bg-zinc-800/50' : 'hover:bg-zinc-50'
                          }`}
                        >
                          <span className="font-medium text-[#007AFF]">Xuất cuộc trò chuyện hiện tại (.md)</span>
                          <Download className="h-4 w-4 text-[#007AFF]" />
                        </button>

                        <button
                          type="button"
                          onClick={handleExportBackupJson}
                          className={`flex w-full items-center justify-between px-3.5 py-3 text-left transition ${
                            isDark ? 'hover:bg-zinc-800/50' : 'hover:bg-zinc-50'
                          }`}
                        >
                          <span className="font-medium text-[#007AFF]">Xuất toàn bộ bản sao lưu (.json)</span>
                          <Download className="h-4 w-4 text-[#007AFF]" />
                        </button>

                        <div className="px-3.5 py-3">
                          <input
                            ref={importBackupRef}
                            type="file"
                            accept=".json,application/json"
                            className="hidden"
                            onChange={(e) => {
                              handleImportBackupJson(e.target.files?.[0]);
                              e.target.value = '';
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => importBackupRef.current?.click()}
                            className="flex w-full items-center justify-between text-left font-medium text-[#34C759]"
                          >
                            <span>Khôi phục dữ liệu từ file JSON</span>
                            <Upload className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Prompt Library Modal */}
      {promptLibOpen && (
        <div
          onClick={() => setPromptLibOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl border p-5 shadow-2xl ${
              displayPrefs.animations ? 'anim-modal' : ''
            } ${isDark ? 'border-zinc-800 bg-zinc-900 text-zinc-100' : 'border-zinc-200 bg-white text-zinc-900'}`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookMarked className={`h-4 w-4 ${accent.text}`} />
                <h2 className="text-base font-semibold">Thư viện Prompt & Lệnh nhanh</h2>
              </div>
              <button
                type="button"
                onClick={() => setPromptLibOpen(false)}
                className={`rounded-lg p-1.5 ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className={`rounded-xl border p-3 ${isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50'}`}>
                <div className="mb-2 font-medium">Thêm prompt mẫu mới</div>
                <input
                  type="text"
                  value={newPromptTitle}
                  onChange={(e) => setNewPromptTitle(e.target.value)}
                  placeholder="Tên gợi nhớ (ví dụ: Tóm tắt họp, Viết SQL...)"
                  className={`mb-2 w-full rounded-lg border px-2.5 py-1.5 outline-none focus:border-blue-500 ${
                    isDark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-200 bg-white'
                  }`}
                />
                <textarea
                  value={newPromptContent}
                  onChange={(e) => setNewPromptContent(e.target.value)}
                  rows={2}
                  placeholder="Nội dung prompt mẫu..."
                  className={`mb-2 w-full rounded-lg border p-2 outline-none focus:border-blue-500 ${
                    isDark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-200 bg-white'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleAddSavedPrompt}
                  className={`rounded-lg px-3 py-1.5 font-medium transition active:scale-95 ${accent.btn}`}
                >
                  Lưu vào thư viện
                </button>
              </div>

              <div>
                <div className="mb-2 font-medium">Prompt đã lưu ({savedPrompts.length})</div>
                <div className="space-y-2">
                  {savedPrompts.map((p) => (
                    <div
                      key={p.id}
                      className={`flex items-start justify-between gap-2 rounded-xl border p-3 ${
                        isDark ? 'border-zinc-800 bg-zinc-950/40' : 'border-zinc-200 bg-zinc-50/70'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setInput(p.content);
                          setPromptLibOpen(false);
                          textareaRef.current?.focus();
                        }}
                        className="flex-1 text-left"
                      >
                        <div className="font-semibold">{p.title}</div>
                        <p className={`mt-0.5 line-clamp-2 ${mutedText}`}>{p.content}</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSavedPrompts((prev) => prev.filter((item) => item.id !== p.id))}
                        className="rounded-md p-1 text-rose-500 hover:bg-rose-500/10"
                        title="Xóa prompt"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 font-medium">Lệnh nhanh (gõ / trong khung chat)</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {SLASH_COMMANDS.map((item) => (
                    <button
                      key={item.cmd}
                      type="button"
                      onClick={() => {
                        setInput(item.template);
                        setPromptLibOpen(false);
                        textareaRef.current?.focus();
                      }}
                      className={`rounded-xl border p-2 text-left transition ${
                        isDark ? 'border-zinc-800 hover:bg-zinc-800' : 'border-zinc-200 hover:bg-zinc-100'
                      }`}
                    >
                      <div className={`font-mono font-semibold ${accent.text}`}>{item.cmd}</div>
                      <div className={`mt-0.5 truncate ${mutedText}`}>{item.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cross-Conversation Global Memory Modal */}
      {memoryModalOpen && (
        <div
          onClick={() => setMemoryModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border p-5 shadow-2xl ${
              displayPrefs.animations ? 'anim-modal' : ''
            } ${isDark ? 'border-zinc-800 bg-zinc-900 text-zinc-100' : 'border-zinc-200 bg-white text-zinc-900'}`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="h-4 w-4 text-emerald-400" />
                <h2 className="text-base font-semibold">Trí nhớ AI toàn cục (Cross-Chat Memory)</h2>
              </div>
              <button
                type="button"
                onClick={() => setMemoryModalOpen(false)}
                className={`rounded-lg p-1.5 ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Master Toggle */}
              <div
                className={`flex items-center justify-between rounded-xl border p-3.5 ${
                  settings.enableGlobalMemory
                    ? 'border-emerald-500/40 bg-emerald-500/10'
                    : isDark
                    ? 'border-zinc-800 bg-zinc-950/60'
                    : 'border-zinc-200 bg-zinc-50'
                }`}
              >
                <div className="pr-3">
                  <div className="text-sm font-semibold">Tự động nhớ hết các cuộc trò chuyện</div>
                  <p className={`mt-0.5 leading-relaxed ${mutedText}`}>
                    AI tự động đọc ngữ cảnh từ toàn bộ {memoryStats.convCount} cuộc trò chuyện ({memoryStats.msgCount} tin nhắn) và các ký ức dài hạn mỗi khi bạn nhắn tin, kể cả khi mở chat mới.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettings((p) => {
                      const next = !p.enableGlobalMemory;
                      showToast(next ? 'Đã bật Trí nhớ toàn cục cho AI' : 'Đã tắt Trí nhớ toàn cục');
                      return { ...p, enableGlobalMemory: next };
                    })
                  }
                  className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                    settings.enableGlobalMemory ? 'bg-emerald-500' : isDark ? 'bg-zinc-700' : 'bg-zinc-300'
                  }`}
                >
                  <span
                    className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      settings.enableGlobalMemory ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* AI Auto-Distill Button */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold">
                  Ký ức dài hạn đã ghim ({globalMemories.length})
                </span>
                <button
                  type="button"
                  onClick={handleDistillAllMemories}
                  disabled={distillingMemory}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-medium transition active:scale-95 disabled:opacity-50 ${accent.btn}`}
                >
                  <Sparkles className={`h-3.5 w-3.5 ${distillingMemory ? 'animate-spin' : ''}`} />
                  <span>
                    {distillingMemory ? 'AI đang đọc & tổng hợp...' : 'Tự trích xuất từ mọi cuộc chat'}
                  </span>
                </button>
              </div>

              {/* Manual Add Memory */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={manualMemoryText}
                  onChange={(e) => setManualMemoryText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && manualMemoryText.trim()) {
                      setGlobalMemories((prev) => [
                        { id: 'mem_' + Date.now(), text: manualMemoryText.trim(), createdAt: Date.now() },
                        ...prev,
                      ]);
                      setManualMemoryText('');
                      showToast('Đã lưu vào trí nhớ dài hạn');
                    }
                  }}
                  placeholder="Thêm thông tin muốn AI luôn nhớ (tên bạn, dự án, phong cách trả lời)..."
                  className={`flex-1 rounded-xl border px-3 py-2 outline-none focus:border-emerald-500 ${
                    isDark ? 'border-zinc-700 bg-zinc-950' : 'border-zinc-200 bg-zinc-50'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!manualMemoryText.trim()) return;
                    setGlobalMemories((prev) => [
                      { id: 'mem_' + Date.now(), text: manualMemoryText.trim(), createdAt: Date.now() },
                      ...prev,
                    ]);
                    setManualMemoryText('');
                    showToast('Đã lưu vào trí nhớ dài hạn');
                  }}
                  className="rounded-xl bg-emerald-600 px-3.5 py-2 font-medium text-white transition active:scale-95 hover:bg-emerald-500"
                >
                  Lưu
                </button>
              </div>

              {/* Saved Memories List */}
              <div className="max-h-56 space-y-1.5 overflow-y-auto">
                {globalMemories.length === 0 ? (
                  <div
                    className={`rounded-xl border border-dashed p-5 text-center ${
                      isDark ? 'border-zinc-800 text-zinc-500' : 'border-zinc-200 text-zinc-400'
                    }`}
                  >
                    Chưa có ký ức dài hạn ghim riêng. AI vẫn đang tự động đọc trực tiếp toàn bộ {memoryStats.convCount} cuộc trò chuyện của bạn.
                  </div>
                ) : (
                  globalMemories.map((mem) => (
                    <div
                      key={mem.id}
                      className={`flex items-start justify-between gap-2 rounded-xl border px-3 py-2.5 ${
                        isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50'
                      }`}
                    >
                      <span className="flex-1 leading-relaxed">{mem.text}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setGlobalMemories((prev) => prev.filter((item) => item.id !== mem.id))
                        }
                        className="rounded-md p-1 text-rose-500 hover:bg-rose-500/10"
                        title="Quên ký ức này"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Image Generation Studio Modal */}
      {imageStudioOpen && (
        <div
          onClick={() => !imgGenerating && setImageStudioOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${
              displayPrefs.animations ? 'anim-modal' : ''
            } ${isDark ? 'border-zinc-800 bg-zinc-950 text-zinc-100' : 'border-zinc-200 bg-white text-zinc-900'}`}
          >
            <div className={`flex items-center justify-between border-b px-5 py-3.5 ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
              <div className="flex items-center gap-2">
                <ImagePlus className={`h-4 w-4 ${accent.text}`} />
                <h2 className="text-sm font-semibold sm:text-base">AI Image Studio (Tạo ảnh bằng AI)</h2>
              </div>
              <button
                type="button"
                onClick={() => setImageStudioOpen(false)}
                className={`rounded-lg p-1.5 ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-5 overflow-y-auto p-5 md:grid-cols-12">
              {/* Left Controls */}
              <div className="space-y-4 text-xs md:col-span-5">
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="font-semibold">Mô tả hình ảnh (Prompt)</label>
                    <button
                      type="button"
                      onClick={handleEnhanceImgPrompt}
                      disabled={imgEnhancing || !imgPrompt.trim()}
                      className="inline-flex items-center gap-1 rounded-lg bg-violet-500/15 px-2 py-0.5 text-[11px] font-medium text-violet-400 transition hover:bg-violet-500/25 disabled:opacity-45"
                    >
                      <Sparkles className={`h-3 w-3 ${imgEnhancing ? 'animate-spin' : ''}`} />
                      <span>{imgEnhancing ? 'Đang viết...' : 'Nâng cấp Prompt'}</span>
                    </button>
                  </div>
                  <textarea
                    value={imgPrompt}
                    onChange={(e) => setImgPrompt(e.target.value)}
                    rows={4}
                    placeholder="Ví dụ: Một chú mèo phi hành gia đang ngồi uống cà phê trên mặt trăng, ánh sáng điện ảnh..."
                    className={`w-full rounded-xl border p-3 text-xs leading-relaxed outline-none focus:border-blue-500 ${
                      isDark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'
                    }`}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-semibold">Phong cách ảnh</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {IMAGE_STYLES.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setImgStyle(st.id)}
                        className={`rounded-xl border px-2.5 py-1.5 text-left font-medium transition ${
                          imgStyle === st.id
                            ? accent.softBg
                            : isDark
                            ? 'border-zinc-800 bg-zinc-900 hover:border-zinc-700'
                            : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-semibold">Tỷ lệ khung hình</label>
                  <div className="flex flex-wrap gap-1.5">
                    {IMAGE_ASPECT_RATIOS.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setImgAspect(r.id)}
                        className={`rounded-xl border px-2.5 py-1 font-medium transition ${
                          imgAspect === r.id
                            ? accent.softBg
                            : isDark
                            ? 'border-zinc-800 bg-zinc-900 hover:border-zinc-700'
                            : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-semibold">Model tạo ảnh</label>
                  <select
                    value={imgModel}
                    onChange={(e) => setImgModel(e.target.value)}
                    className={`w-full rounded-xl border px-3 py-2 text-xs outline-none ${
                      isDark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'
                    }`}
                  >
                    {IMAGE_GEN_MODELS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleStudioGenerateImage}
                  disabled={imgGenerating || !imgPrompt.trim()}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition active:scale-[0.98] disabled:opacity-50 ${accent.btn}`}
                >
                  {imgGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Đang vẽ ảnh AI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Tạo ảnh ngay</span>
                    </>
                  )}
                </button>
              </div>

              {/* Right Gallery */}
              <div className="flex flex-col md:col-span-7">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-semibold">Thư viện ảnh đã tạo ({imgGallery.length})</span>
                  {imgGallery.length > 0 && (
                    <span className={mutedText}>Nhấp ảnh để phóng to</span>
                  )}
                </div>

                {imgGenerating && (
                  <div
                    className={`mb-3 flex flex-col items-center justify-center gap-3 rounded-2xl border p-8 ${
                      isDark ? 'border-zinc-800 bg-zinc-900/70' : 'border-zinc-200 bg-zinc-50'
                    }`}
                  >
                    <SiriOrb size="lg" active />
                    <div className="text-xs font-medium">AI đang khởi tạo hình ảnh theo mô tả của bạn...</div>
                  </div>
                )}

                {imgGallery.length === 0 && !imgGenerating ? (
                  <div
                    className={`flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center ${
                      isDark ? 'border-zinc-800 text-zinc-500' : 'border-zinc-300 text-zinc-400'
                    }`}
                  >
                    <ImagePlus className="mb-2 h-8 w-8 opacity-60" />
                    <div className="text-xs font-medium">Chưa có ảnh nào được tạo</div>
                    <p className="mt-1 max-w-xs text-[11px]">
                      Nhập mô tả bên trái, chọn phong cách và bấm Tạo ảnh ngay (hoặc bật nút Tạo ảnh / gõ /taoanh ngoài khung chat).
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {imgGallery.map((item) => (
                      <div
                        key={item.id}
                        className={`overflow-hidden rounded-2xl border ${
                          displayPrefs.animations ? 'anim-msg' : ''
                        } ${isDark ? 'border-zinc-800 bg-zinc-900/70' : 'border-zinc-200 bg-zinc-50'}`}
                      >
                        <img
                          src={item.url}
                          alt={item.prompt}
                          onClick={() =>
                            setLightboxImage({
                              previewUrl: item.url,
                              name: `${item.engine} — ${item.prompt}`,
                            })
                          }
                          className="h-44 w-full cursor-pointer object-cover transition hover:opacity-95"
                        />
                        <div className="p-2.5 text-[11px]">
                          <div className="line-clamp-2 font-medium">{item.prompt}</div>
                          <div className={`mt-1 text-[10px] ${mutedText}`}>
                            {item.engine} • {item.aspect}
                          </div>
                          <div className="mt-2 flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleSendImageToChat(item)}
                              className={`flex-1 rounded-lg py-1 font-medium transition ${accent.btn}`}
                            >
                              Gửi vào Chat
                            </button>
                            <button
                              type="button"
                              onClick={() => downloadImageUrl(item.url, `ai-image-${item.id}.png`)}
                              className={`rounded-lg border px-2 py-1 transition ${
                                isDark ? 'border-zinc-700 hover:bg-zinc-800' : 'border-zinc-200 hover:bg-zinc-100'
                              }`}
                              title="Tải ảnh"
                            >
                              <Download className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 100 Animations Studio Modal */}
      {animStudioOpen && (
        <div
          onClick={() => setAnimStudioOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${
              displayPrefs.animations ? 'anim-modal' : ''
            } ${isDark ? 'border-zinc-800 bg-zinc-950 text-zinc-100' : 'border-zinc-200 bg-white text-zinc-900'}`}
          >
            <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5 ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
              <div className="flex items-center gap-2">
                <Wand2 className={`h-4 w-4 ${accent.text}`} />
                <h2 className="text-sm font-semibold sm:text-base">
                  Kho 100 Animation (Nhấp để áp dụng trực tiếp)
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const pick = (cat) => {
                      const arr = ANIMATIONS_100.filter((a) => a.cat === cat);
                      return arr[Math.floor(Math.random() * arr.length)].id;
                    };
                    setDisplayPrefs((p) => ({
                      ...p,
                      animations: true,
                      msgAnim: pick('msg'),
                      avaAnim: pick('ava'),
                      aiAnim: pick('ai'),
                      bgAnim: pick('bg'),
                      uiAnim: pick('ui'),
                    }));
                    setAnimReplayKey((k) => k + 1);
                    showToast('Đã phối ngẫu nhiên bộ 5 animation mới!');
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition active:scale-95 ${accent.btn}`}
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  <span>Phối ngẫu nhiên</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAnimReplayKey((k) => k + 1)}
                  className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition active:scale-95 ${
                    isDark ? 'border-zinc-700 hover:bg-zinc-800' : 'border-zinc-200 hover:bg-zinc-100'
                  }`}
                  title="Phát lại toàn bộ hiệu ứng mẫu"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Phát lại</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAnimStudioOpen(false)}
                  className={`rounded-lg p-1.5 ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Filters & Search */}
            <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3 ${isDark ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-200 bg-zinc-50'}`}>
              <div className="flex flex-wrap gap-1.5">
                {ANIMATION_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setAnimCatFilter(cat.id)}
                    className={`rounded-xl border px-3 py-1 text-xs font-medium transition ${
                      animCatFilter === cat.id
                        ? accent.softBg
                        : isDark
                        ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div
                className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs ${
                  isDark ? 'border-zinc-800 bg-zinc-950' : 'border-zinc-200 bg-white'
                }`}
              >
                <Search className={`h-3.5 w-3.5 ${mutedText}`} />
                <input
                  type="text"
                  value={animSearch}
                  onChange={(e) => setAnimSearch(e.target.value)}
                  placeholder="Tìm trong 100 animation..."
                  className="w-44 bg-transparent outline-none"
                />
              </div>
            </div>

            {/* 100 Animations Interactive Grid */}
            <div className="flex-1 overflow-y-auto p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {ANIMATIONS_100.filter((a) => {
                  if (animCatFilter !== 'all' && a.cat !== animCatFilter) return false;
                  if (animSearch.trim()) {
                    const q = animSearch.trim().toLowerCase();
                    return a.name.toLowerCase().includes(q) || a.id.toLowerCase().includes(q);
                  }
                  return true;
                }).map((item, idx) => {
                  const slotKey =
                    item.cat === 'msg'
                      ? 'msgAnim'
                      : item.cat === 'ava'
                      ? 'avaAnim'
                      : item.cat === 'ai'
                      ? 'aiAnim'
                      : item.cat === 'bg'
                      ? 'bgAnim'
                      : 'uiAnim';
                  const isSelected = displayPrefs[slotKey] === item.id;
                  const globalNum = ANIMATIONS_100.findIndex((x) => x.id === item.id) + 1;

                  return (
                    <button
                      key={`${item.id}_${animReplayKey}`}
                      type="button"
                      onClick={() => {
                        setDisplayPrefs((p) => ({ ...p, animations: true, [slotKey]: item.id }));
                        showToast(`Đã áp dụng #${globalNum}: ${item.name}`);
                      }}
                      className={`group flex flex-col items-center gap-2.5 rounded-2xl border p-3 text-center transition ${
                        isSelected
                          ? 'border-blue-500 bg-blue-500/10 ring-1 ring-blue-500/40'
                          : isDark
                          ? 'border-zinc-800 bg-zinc-900/70 hover:border-zinc-700'
                          : 'border-zinc-200 bg-zinc-50/70 hover:border-zinc-300'
                      }`}
                    >
                      <div className="flex h-14 w-full items-center justify-center overflow-hidden rounded-xl bg-black/20">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${accent.gradient} ${item.id}`}
                        >
                          <Sparkles className="h-4 w-4" />
                        </div>
                      </div>
                      <div className="w-full">
                        <div className="flex items-center justify-between text-[10px] font-mono opacity-60">
                          <span>#{String(globalNum).padStart(3, '0')}</span>
                          <span className="uppercase">{item.cat}</span>
                        </div>
                        <div className="mt-0.5 truncate text-xs font-semibold">{item.name}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Agent Workspace Modal */}
      {agentWorkspaceOpen && (
        <div
          onClick={() => setAgentWorkspaceOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-5 shadow-2xl ${
              displayPrefs.animations ? 'anim-modal' : ''
            } ${isDark ? 'border-zinc-800 bg-zinc-900 text-zinc-100' : 'border-zinc-200 bg-white text-zinc-900'}`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className={`h-4 w-4 ${accent.text}`} />
                <h2 className="text-base font-semibold">AI Agent Workspace & Công cụ</h2>
              </div>
              <button
                type="button"
                onClick={() => setAgentWorkspaceOpen(false)}
                className={`rounded-lg p-1.5 ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-5 text-xs">
              {/* Master Agent Mode Switch */}
              <div
                className={`flex items-center justify-between rounded-xl border p-3.5 ${
                  settings.enableAgentMode
                    ? 'border-violet-500/40 bg-violet-500/10'
                    : isDark
                    ? 'border-zinc-800 bg-zinc-950/60'
                    : 'border-zinc-200 bg-zinc-50'
                }`}
              >
                <div>
                  <div className="text-sm font-semibold">Chế độ AI Agent tự chủ (Function Calling)</div>
                  <p className={`mt-0.5 ${mutedText}`}>
                    Cho phép Gemini tự động lập kế hoạch và gọi nhiều công cụ liên tiếp (tối đa 6 bước) để hoàn thành yêu cầu phức tạp.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettings((p) => ({
                      ...p,
                      enableAgentMode: !p.enableAgentMode,
                      enableWebSearch: !p.enableAgentMode ? false : p.enableWebSearch,
                    }))
                  }
                  className={`ml-3 flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                    settings.enableAgentMode ? 'bg-violet-500' : isDark ? 'bg-zinc-700' : 'bg-zinc-300'
                  }`}
                >
                  <span
                    className={`h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      settings.enableAgentMode ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Agent Tools Grid */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-semibold">Công cụ Agent được phép sử dụng</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSettings((p) => ({ ...p, enableAgentMode: true, enableWebSearch: false }));
                      setAgentWorkspaceOpen(false);
                      handleSend(
                        'Hãy kiểm tra ngày giờ hiện tại, tính lãi kép cho 100 triệu lãi suất 8%/năm qua 5 năm, lưu một ghi chú nhắc đầu tư và vẽ biểu đồ tăng trưởng từng năm.',
                        true
                      );
                    }}
                    className={`rounded-lg px-2.5 py-1 font-medium transition active:scale-95 ${accent.btn}`}
                  >
                    Chạy thử Demo Agent
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {AGENT_TOOL_CATALOG.map((tool) => {
                    const Icon = tool.icon;
                    const enabled = (settings.enabledAgentTools || []).includes(tool.name);
                    return (
                      <button
                        key={tool.name}
                        type="button"
                        onClick={() =>
                          setSettings((p) => {
                            const curr = p.enabledAgentTools || [];
                            const next = curr.includes(tool.name)
                              ? curr.filter((n) => n !== tool.name)
                              : [...curr, tool.name];
                            return { ...p, enabledAgentTools: next };
                          })
                        }
                        className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                          enabled
                            ? isDark
                              ? 'border-blue-500/40 bg-blue-500/10'
                              : 'border-blue-400/60 bg-blue-50/70'
                            : isDark
                            ? 'border-zinc-800 bg-zinc-950/40 opacity-60'
                            : 'border-zinc-200 bg-zinc-50 opacity-65'
                        }`}
                      >
                        <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${enabled ? accent.text : mutedText}`} />
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold">{tool.label}</div>
                          <div className={`mt-0.5 leading-relaxed ${mutedText}`}>{tool.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Agent Notes Memory */}
              <div>
                <div className="mb-2 font-semibold">Ghi chú & Việc cần làm (Agent có thể đọc/ghi)</div>
                <div className="mb-2 flex gap-2">
                  <input
                    type="text"
                    value={manualNoteText}
                    onChange={(e) => setManualNoteText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && manualNoteText.trim()) {
                        setAgentNotes((prev) => [
                          { id: 'note_' + Date.now(), text: manualNoteText.trim(), createdAt: Date.now() },
                          ...prev,
                        ]);
                        setManualNoteText('');
                      }
                    }}
                    placeholder="Thêm ghi chú thủ công hoặc bảo Agent tự thêm..."
                    className={`flex-1 rounded-xl border px-3 py-1.5 outline-none focus:border-blue-500 ${
                      isDark ? 'border-zinc-700 bg-zinc-950' : 'border-zinc-200 bg-zinc-50'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!manualNoteText.trim()) return;
                      setAgentNotes((prev) => [
                        { id: 'note_' + Date.now(), text: manualNoteText.trim(), createdAt: Date.now() },
                        ...prev,
                      ]);
                      setManualNoteText('');
                    }}
                    className={`rounded-xl px-3 py-1.5 font-medium ${accent.btn}`}
                  >
                    Thêm
                  </button>
                </div>
                <div className="max-h-40 space-y-1.5 overflow-y-auto">
                  {agentNotes.length === 0 ? (
                    <div className={`py-3 text-center ${mutedText}`}>Chưa có ghi chú nào.</div>
                  ) : (
                    agentNotes.map((n) => (
                      <div
                        key={n.id}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 ${
                          isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50'
                        }`}
                      >
                        <span className="flex-1">{n.text}</span>
                        <button
                          type="button"
                          onClick={() => setAgentNotes((prev) => prev.filter((item) => item.id !== n.id))}
                          className="rounded-md p-1 text-rose-500 hover:bg-rose-500/10"
                          title="Xóa ghi chú"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Agent Web Browsing History */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <Globe className="h-3.5 w-3.5 text-[#007AFF]" />
                    <span>Nhật ký truy cập Web của Agent ({agentWebLogs.length})</span>
                  </div>
                  {agentWebLogs.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setAgentWebLogs([]);
                        showToast('Đã xóa nhật ký duyệt web của Agent');
                      }}
                      className="text-[11px] text-rose-500 hover:underline"
                    >
                      Xóa lịch sử
                    </button>
                  )}
                </div>
                {agentWebLogs.length === 0 ? (
                  <div className={`rounded-xl border border-dashed p-3 text-center ${isDark ? 'border-zinc-800 text-zinc-500' : 'border-zinc-200 text-zinc-400'}`}>
                    Chưa có trang web nào được Agent truy cập. Hãy bật Agent rồi dán bất kỳ URL nào hoặc yêu cầu tìm kiếm trên Internet!
                  </div>
                ) : (
                  <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1">
                    {agentWebLogs.map((log) => (
                      <a
                        key={log.id}
                        href={log.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition ${
                          isDark ? 'border-zinc-800 bg-zinc-950/60 hover:border-zinc-700' : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-medium">{log.title}</div>
                          <div className={`truncate font-mono text-[10px] ${mutedText}`}>{log.url}</div>
                        </div>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${log.status === 'ok' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'}`}>
                          {log.method}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Model Arena Modal */}
      {arenaOpen && (
        <div
          onClick={() => !arenaState.running && setArenaOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${
              displayPrefs.animations ? 'anim-modal' : ''
            } ${isDark ? 'border-zinc-800 bg-zinc-950 text-zinc-100' : 'border-zinc-200 bg-white text-zinc-900'}`}
          >
            <div className={`flex items-center justify-between border-b px-5 py-3.5 ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
              <div className="flex items-center gap-2">
                <Columns2 className={`h-4 w-4 ${accent.text}`} />
                <h2 className="text-sm font-semibold sm:text-base">So sánh 2 Model song song (Arena)</h2>
              </div>
              <button
                type="button"
                onClick={() => setArenaOpen(false)}
                className={`rounded-lg p-1.5 ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className={`border-b p-4 ${isDark ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-200 bg-zinc-50/70'}`}>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  value={arenaPrompt}
                  onChange={(e) => setArenaPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleRunArena();
                  }}
                  placeholder="Nhập một câu hỏi để cả 2 model cùng trả lời song song..."
                  className={`flex-1 rounded-xl border px-3.5 py-2 text-sm outline-none focus:border-blue-500 ${
                    isDark ? 'border-zinc-700 bg-zinc-950' : 'border-zinc-200 bg-white'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleRunArena}
                  disabled={arenaState.running || !arenaPrompt.trim()}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium transition active:scale-95 disabled:opacity-50 ${accent.btn}`}
                >
                  <Sparkles className={`h-3.5 w-3.5 ${arenaState.running ? 'animate-spin' : ''}`} />
                  <span>{arenaState.running ? 'Đang chạy...' : 'So sánh ngay'}</span>
                </button>
              </div>
            </div>

            <div className="grid flex-1 grid-cols-1 divide-y overflow-y-auto md:grid-cols-2 md:divide-x md:divide-y-0 dark:divide-zinc-800">
              {[
                { key: 'a', label: 'Model A', model: arenaModelA, setModel: setArenaModelA, data: arenaState.a },
                { key: 'b', label: 'Model B', model: arenaModelB, setModel: setArenaModelB, data: arenaState.b },
              ].map((col) => (
                <div key={col.key} className="flex min-h-[280px] flex-col p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <select
                      value={col.model}
                      onChange={(e) => col.setModel(e.target.value)}
                      disabled={arenaState.running}
                      className={`rounded-xl border px-2.5 py-1.5 text-xs font-medium outline-none ${
                        isDark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-200 bg-zinc-50'
                      }`}
                    >
                      {availableModels.map((m) => (
                        <option key={m.id} value={m.id}>
                          {col.label}: {m.label}
                        </option>
                      ))}
                    </select>

                    {col.data.latency && (
                      <span className={`font-mono text-[11px] ${mutedText}`}>
                        {col.data.latency}s {col.data.tokens ? `• ${col.data.tokens} tok` : ''}
                      </span>
                    )}
                  </div>

                  <div
                    className={`flex-1 overflow-y-auto rounded-xl border p-3.5 ${
                      isDark ? 'border-zinc-800 bg-zinc-900/60' : 'border-zinc-200 bg-zinc-50/50'
                    }`}
                  >
                    {col.data.error ? (
                      <div className="text-xs text-rose-500">Lỗi: {col.data.error}</div>
                    ) : arenaState.running && !col.data.text ? (
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <NeuralWaveBars accentGradient={accent.gradient} styleMode={displayPrefs.aiEffectStyle} size="sm" />
                        <span>Đang tạo phản hồi...</span>
                      </div>
                    ) : col.data.text ? (
                      <MarkdownContent
                        content={col.data.text}
                        isDark={isDark}
                        onCopy={(t) => showToast(t)}
                        fontSizeClass="text-sm leading-relaxed"
                        isStreaming={arenaState.running && !col.data.done}
                        animationsEnabled={displayPrefs.animations}
                        aiEffectStyle={displayPrefs.aiEffectStyle}
                        accentGradient={accent.gradient}
                      />
                    ) : (
                      <div className={`text-xs ${mutedText}`}>
                        Kết quả của {col.model} sẽ hiển thị tại đây.
                      </div>
                    )}
                  </div>

                  {col.data.done && col.data.text && !col.data.error && (
                    <button
                      type="button"
                      onClick={() => handleAdoptArenaReply(col.model, col.data)}
                      className={`mt-3 w-full rounded-xl border py-2 text-xs font-medium transition active:scale-95 ${
                        isDark
                          ? 'border-zinc-700 bg-zinc-900 hover:bg-zinc-800'
                          : 'border-zinc-200 bg-white hover:bg-zinc-100'
                      }`}
                    >
                      Chọn câu trả lời này đưa vào Chat
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* All-In-One File Generation & ZIP Packaging Studio Modal */}
      {fileStudioOpen && (() => {
        const selectedFile = fileQueue.find((f) => f.id === selectedFileId) || fileQueue[0] || null;
        return (
          <div
            onClick={() => setFileStudioOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-[26px] border shadow-2xl ${
                isDark
                  ? 'border-zinc-800 bg-[#141416] text-zinc-100'
                  : 'border-zinc-200 bg-[#F2F2F7] text-zinc-900'
              }`}
            >
              {/* Header */}
              <div
                className={`flex items-center justify-between border-b px-5 py-3.5 ${
                  isDark ? 'border-zinc-800/80 bg-[#1C1C1E]' : 'border-zinc-200 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm">
                    <Package className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold sm:text-base">Studio Tạo & Đóng gói mọi loại File</h2>
                    <p className={`text-[11px] ${mutedText}`}>
                      Hỗ trợ 19+ định dạng (.ZIP, .PDF tiếng Việt, .DOC, .XLS, .CSV, .HTML, .JSON, mã nguồn...) — gõ <code className="font-mono">/taofile</code> ngay trong chat
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFileStudioOpen(false)}
                  className={`rounded-full p-2 transition ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Body */}
              <div className="grid flex-1 grid-cols-1 overflow-hidden lg:grid-cols-12">
                {/* Left Column: Generator & Input */}
                <div
                  className={`flex flex-col gap-3.5 overflow-y-auto border-b p-4 lg:col-span-5 lg:border-r lg:border-b-0 ${
                    isDark ? 'border-zinc-800/80 bg-[#18181B]' : 'border-zinc-200 bg-white/80'
                  }`}
                >
                  {/* Segmented Mode */}
                  <div className={`grid grid-cols-2 gap-1 rounded-xl p-1 text-xs font-medium ${isDark ? 'bg-[#2C2C2E]' : 'bg-[#E5E5EA]'}`}>
                    <button
                      type="button"
                      onClick={() => setFileStudioTab('ai')}
                      className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 transition ${
                        fileStudioTab === 'ai'
                          ? isDark
                            ? 'bg-[#636366] text-white shadow-xs'
                            : 'bg-white text-zinc-900 shadow-xs'
                          : mutedText
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Tạo bằng AI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFileStudioTab('manual')}
                      className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 transition ${
                        fileStudioTab === 'manual'
                          ? isDark
                            ? 'bg-[#636366] text-white shadow-xs'
                            : 'bg-white text-zinc-900 shadow-xs'
                          : mutedText
                      }`}
                    >
                      <FilePlus className="h-3.5 w-3.5" />
                      <span>Thủ công & Gom Chat</span>
                    </button>
                  </div>

                  {fileStudioTab === 'ai' ? (
                    <>
                      <div>
                        <label className={`mb-1.5 block text-[11px] font-semibold uppercase tracking-wide ${mutedText}`}>
                          1. Chọn định dạng tệp hoặc gói .ZIP
                        </label>
                        <div className="grid max-h-44 grid-cols-2 gap-1.5 overflow-y-auto pr-1">
                          {FILE_FORMAT_CATALOG.map((fmt) => (
                            <button
                              key={fmt.id}
                              type="button"
                              onClick={() => setFileFormat(fmt.id)}
                              className={`flex flex-col items-start rounded-xl border px-2.5 py-2 text-left transition active:scale-[0.98] ${
                                fileFormat === fmt.id
                                  ? 'border-amber-500 bg-amber-500/15 text-amber-500'
                                  : isDark
                                  ? 'border-zinc-800 bg-[#222226] hover:border-zinc-700'
                                  : 'border-zinc-200 bg-white hover:border-zinc-300'
                              }`}
                            >
                              <span className="text-xs font-semibold">{fmt.label}</span>
                              <span className={`line-clamp-1 text-[10px] ${mutedText}`}>{fmt.desc}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className={`mb-1.5 block text-[11px] font-semibold uppercase tracking-wide ${mutedText}`}>
                          2. Mô tả nội dung file bạn muốn AI tạo
                        </label>
                        <textarea
                          value={filePrompt}
                          onChange={(e) => setFilePrompt(e.target.value)}
                          rows={4}
                          placeholder="Ví dụ: Tạo bộ web landing page bán cà phê gồm HTML, CSS, JS hoặc tạo báo cáo PDF kế hoạch marketing..."
                          className={`w-full rounded-xl border p-3 text-xs leading-relaxed outline-none focus:border-amber-500 ${
                            isDark ? 'border-zinc-800 bg-[#222226]' : 'border-zinc-200 bg-white'
                          }`}
                        />
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {FILE_STUDIO_PRESETS.map((pr) => (
                            <button
                              key={pr.label}
                              type="button"
                              onClick={() => {
                                setFileFormat(pr.format);
                                setFilePrompt(pr.prompt);
                              }}
                              className={`rounded-full border px-2.5 py-1 text-[10.5px] transition ${
                                isDark
                                  ? 'border-zinc-800 bg-zinc-900 hover:border-amber-500/50 hover:text-amber-400'
                                  : 'border-zinc-200 bg-zinc-50 hover:border-amber-400 hover:text-amber-600'
                              }`}
                            >
                              {pr.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={fileGenerating || !filePrompt.trim()}
                        onClick={handleRunFileStudioAI}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:brightness-110 active:scale-[0.99] disabled:opacity-50"
                      >
                        {fileGenerating ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>AI đang khởi tạo nội dung file...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4" />
                            <span>Tạo file bằng AI & Thêm vào gói</span>
                          </>
                        )}
                      </button>
                    </>
                  ) : (
                    <div className="space-y-3">
                      <div className={`rounded-2xl border p-3 ${isDark ? 'border-zinc-800 bg-[#222226]' : 'border-zinc-200 bg-white'}`}>
                        <div className="mb-2 text-xs font-semibold">Tạo file trống / tùy chỉnh mới</div>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={newManualName}
                            onChange={(e) => setNewManualName(e.target.value)}
                            placeholder="src/app.js hoặc bao-cao.pdf"
                            className={`flex-1 rounded-lg border px-2.5 py-1.5 font-mono text-xs outline-none focus:border-amber-500 ${
                              isDark ? 'border-zinc-700 bg-zinc-900' : 'border-zinc-300 bg-zinc-50'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const clean = newManualName.trim() || `file-${fileQueue.length + 1}.txt`;
                              const item = { id: 'man_' + Date.now(), name: clean, content: '' };
                              setFileQueue((prev) => [item, ...prev]);
                              setSelectedFileId(item.id);
                              showToast(`Đã tạo ${clean}`);
                            }}
                            className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-600"
                          >
                            + Tạo
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleExtractChatToFileStudio(null)}
                        className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition ${
                          isDark ? 'border-zinc-800 bg-[#222226] hover:border-amber-500/50' : 'border-zinc-200 bg-white hover:border-amber-400'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <FileCode className="h-5 w-5 text-amber-500" />
                          <div>
                            <div className="text-xs font-semibold">Gom toàn bộ code từ cuộc chat hiện tại</div>
                            <div className={`text-[11px] ${mutedText}`}>Tự động nhận diện ngôn ngữ & tách thành từng file</div>
                          </div>
                        </div>
                        <ChevronRight className={`h-4 w-4 ${mutedText}`} />
                      </button>

                      <input
                        ref={fileStudioUploadRef}
                        type="file"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          handleUploadLocalFilesToPackage(e.target.files);
                          e.target.value = '';
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => fileStudioUploadRef.current?.click()}
                        className={`flex w-full items-center justify-between rounded-2xl border border-dashed p-3.5 text-left transition ${
                          isDark ? 'border-zinc-700 bg-zinc-900/50 hover:border-amber-500/60' : 'border-zinc-300 bg-white hover:border-amber-500'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Upload className="h-5 w-5 text-[#007AFF]" />
                          <div>
                            <div className="text-xs font-semibold">Thêm file từ máy tính vào gói .ZIP</div>
                            <div className={`text-[11px] ${mutedText}`}>Hỗ trợ cả văn bản, code, ảnh và tệp nhị phân</div>
                          </div>
                        </div>
                        <ChevronRight className={`h-4 w-4 ${mutedText}`} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Right Column: Package Queue + Live Editor + ZIP Export */}
                <div className="flex flex-col overflow-hidden p-4 lg:col-span-7">
                  {/* Top Package Bar */}
                  <div
                    className={`mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3 ${
                      isDark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-zinc-200 bg-white'
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2">
                      <FolderOpen className="h-4 w-4 shrink-0 text-amber-500" />
                      <input
                        type="text"
                        value={fileArchiveName}
                        onChange={(e) => setFileArchiveName(e.target.value)}
                        className={`w-full min-w-[140px] rounded-lg border px-2.5 py-1 font-mono text-xs outline-none focus:border-amber-500 ${
                          isDark ? 'border-zinc-700 bg-[#2C2C2E]' : 'border-zinc-200 bg-[#F2F2F7]'
                        }`}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      {fileQueue.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setFileQueue([]);
                            setSelectedFileId(null);
                            showToast('Đã dọn trống gói file');
                          }}
                          className={`rounded-lg px-2.5 py-1.5 text-xs font-medium text-red-500 transition ${
                            isDark ? 'hover:bg-red-500/10' : 'hover:bg-red-50'
                          }`}
                        >
                          Xóa hết
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={fileQueue.length === 0}
                        onClick={() => handleDownloadZipPackage(fileQueue, fileArchiveName)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#007AFF] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 active:scale-95 disabled:opacity-40"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Đóng gói & Tải .ZIP ({fileQueue.length})</span>
                      </button>
                    </div>
                  </div>

                  {fileQueue.length === 0 ? (
                    <div
                      className={`flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center ${
                        isDark ? 'border-zinc-800 bg-[#1C1C1E]/60' : 'border-zinc-300 bg-white/60'
                      }`}
                    >
                      <Package className={`mb-3 h-10 w-10 ${mutedText}`} />
                      <div className="text-sm font-semibold">Chưa có tệp nào trong gói</div>
                      <p className={`mt-1 max-w-sm text-xs ${mutedText}`}>
                        Chọn một định dạng bên trái để AI tạo file tự động, gom code từ cuộc trò chuyện hiện tại, hoặc thêm tệp từ máy để nén thành gói .ZIP hoàn chỉnh.
                      </p>
                    </div>
                  ) : (
                    <div className="grid flex-1 grid-cols-1 gap-3 overflow-hidden sm:grid-cols-12">
                      {/* File List */}
                      <div
                        className={`flex flex-col gap-1.5 overflow-y-auto rounded-2xl border p-2 sm:col-span-5 ${
                          isDark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-zinc-200 bg-white'
                        }`}
                      >
                        {fileQueue.map((item) => {
                          const active = selectedFile?.id === item.id;
                          const byteLen = item.rawBytes
                            ? item.rawBytes.length
                            : new TextEncoder().encode(item.content || '').length;
                          return (
                            <div
                              key={item.id}
                              onClick={() => setSelectedFileId(item.id)}
                              className={`group flex cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-xs transition ${
                                active
                                  ? 'bg-amber-500/15 text-amber-500 ring-1 ring-amber-500/40'
                                  : isDark
                                  ? 'hover:bg-white/5'
                                  : 'hover:bg-zinc-100'
                              }`}
                            >
                              <div className="min-w-0 flex-1">
                                <div className="truncate font-mono text-[11.5px] font-semibold">{item.name}</div>
                                <div className={`text-[10px] ${mutedText}`}>{formatByteSize(byteLen)}</div>
                              </div>
                              <div className="flex shrink-0 items-center gap-1">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDownloadSingleFile(item);
                                  }}
                                  title="Tải riêng file này"
                                  className={`rounded-md p-1 transition ${isDark ? 'hover:bg-zinc-700' : 'hover:bg-zinc-200'}`}
                                >
                                  <Download className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setFileQueue((prev) => prev.filter((x) => x.id !== item.id));
                                  }}
                                  title="Gỡ khỏi gói"
                                  className="rounded-md p-1 text-red-400 transition hover:bg-red-500/15"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* File Editor / Converter */}
                      {selectedFile && (
                        <div
                          className={`flex flex-col overflow-hidden rounded-2xl border sm:col-span-7 ${
                            isDark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-zinc-200 bg-white'
                          }`}
                        >
                          <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2 ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
                            <input
                              type="text"
                              value={selectedFile.name}
                              onChange={(e) =>
                                setFileQueue((prev) =>
                                  prev.map((x) => (x.id === selectedFile.id ? { ...x, name: e.target.value } : x))
                                )
                              }
                              className={`min-w-0 flex-1 rounded-md border px-2 py-1 font-mono text-xs outline-none focus:border-amber-500 ${
                                isDark ? 'border-zinc-700 bg-[#2C2C2E]' : 'border-zinc-200 bg-[#F2F2F7]'
                              }`}
                            />
                            <button
                              type="button"
                              onClick={() => handleDownloadSingleFile(selectedFile)}
                              className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-amber-600"
                            >
                              <Download className="h-3 w-3" />
                              <span>Tải file</span>
                            </button>
                          </div>

                          {(() => {
                            const ext = (selectedFile.name.split('.').pop() || '').toLowerCase();
                            const bp = !selectedFile.rawBytes ? tryParseOfficeJson(selectedFile.content) : null;
                            const isOfficeVisual =
                              (ext === 'xls' && bp?.sheets) ||
                              (ext === 'doc' && bp?.sections) ||
                              (ext === 'ppt' && bp?.slides);
                            return (
                              <>
                                {isOfficeVisual && (
                                  <div className={`flex items-center justify-between border-b px-3 py-1.5 text-[11px] ${isDark ? 'border-zinc-800 bg-[#18181B]' : 'border-zinc-200 bg-zinc-50'}`}>
                                    <span className="font-medium text-emerald-500">
                                      ✨ Chế độ Office Pro ({ext === 'xls' ? `${bp.sheets.length} Sheet + Công thức sống` : ext === 'doc' ? `${bp.sections.length} Mục + Mục lục` : `${bp.slides.length} Slide 16:9`})
                                    </span>
                                    <div className="flex gap-1">
                                      <button
                                        type="button"
                                        onClick={() => setFileViewMode('preview')}
                                        className={`rounded-md px-2 py-0.5 font-medium ${fileViewMode === 'preview' ? 'bg-[#007AFF] text-white' : mutedText}`}
                                      >
                                        Xem trực quan
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setFileViewMode('code')}
                                        className={`rounded-md px-2 py-0.5 font-medium ${fileViewMode === 'code' ? 'bg-[#007AFF] text-white' : mutedText}`}
                                      >
                                        Sửa JSON
                                      </button>
                                    </div>
                                  </div>
                                )}

                                {isOfficeVisual && fileViewMode === 'preview' ? (
                                  <div className={`flex-1 overflow-auto p-3 text-xs ${isDark ? 'bg-[#111113]' : 'bg-zinc-50'}`}>
                                    {ext === 'xls' && bp?.sheets && (() => {
                                      const sIdx = Math.min(excelPreviewSheet, bp.sheets.length - 1);
                                      const curSheet = bp.sheets[sIdx] || bp.sheets[0];
                                      return (
                                        <div className="space-y-2.5">
                                          <div className="flex flex-wrap gap-1">
                                            {bp.sheets.map((sh, i) => (
                                              <button
                                                key={i}
                                                type="button"
                                                onClick={() => setExcelPreviewSheet(i)}
                                                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                                                  i === sIdx
                                                    ? 'bg-emerald-600 text-white'
                                                    : isDark
                                                    ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                                                    : 'bg-white text-zinc-700 border border-zinc-200'
                                                }`}
                                              >
                                                {sh.name || `Sheet ${i + 1}`}
                                              </button>
                                            ))}
                                          </div>
                                          <div className="overflow-x-auto rounded-xl border border-zinc-500/20">
                                            <table className="w-full border-collapse text-[11px]">
                                              <tbody>
                                                {(curSheet.rows || []).map((row, rIdx) => (
                                                  <tr key={rIdx}>
                                                    {(Array.isArray(row) ? row : [row]).map((cell, cIdx) => {
                                                      const o = cell && typeof cell === 'object' ? cell : { v: cell };
                                                      const st = o.style || 'normal';
                                                      const cellCls =
                                                        st === 'title'
                                                          ? 'bg-blue-900 font-bold text-white text-xs'
                                                          : st === 'header'
                                                          ? 'bg-[#007AFF] font-semibold text-white'
                                                          : st === 'total' || st === 'total_text'
                                                          ? 'bg-blue-500/20 font-bold'
                                                          : st === 'good'
                                                          ? 'bg-emerald-500/20 text-emerald-400 font-semibold'
                                                          : st === 'bad'
                                                          ? 'bg-rose-500/20 text-rose-400 font-semibold'
                                                          : isDark
                                                          ? 'bg-[#1C1C1E]'
                                                          : 'bg-white';
                                                      return (
                                                        <td
                                                          key={cIdx}
                                                          colSpan={(Number(o.mergeAcross) || 0) + 1}
                                                          className={`border border-zinc-500/20 px-2 py-1.5 ${cellCls}`}
                                                          title={o.formula ? `Công thức Excel: ${o.formula}` : undefined}
                                                        >
                                                          <div>{typeof o.v === 'number' && st === 'currency' ? o.v.toLocaleString('vi-VN') + ' ₫' : typeof o.v === 'number' && st === 'percent' ? (o.v * 100).toFixed(1) + '%' : String(o.v ?? '')}</div>
                                                          {o.formula && (
                                                            <div className="font-mono text-[9.5px] text-amber-400">{o.formula}</div>
                                                          )}
                                                        </td>
                                                      );
                                                    })}
                                                  </tr>
                                                ))}
                                              </tbody>
                                            </table>
                                          </div>
                                        </div>
                                      );
                                    })()}

                                    {ext === 'doc' && bp?.sections && (
                                      <div className="mx-auto max-w-xl space-y-3 rounded-2xl bg-white p-5 text-zinc-900 shadow-sm">
                                        <div className="rounded-xl bg-gradient-to-r from-slate-900 to-blue-900 p-4 text-white">
                                          <div className="text-[10px] uppercase tracking-wider text-blue-300">Microsoft Word Pro</div>
                                          <div className="mt-1 text-base font-bold">{bp.title}</div>
                                          {bp.subtitle && <div className="mt-0.5 text-xs text-blue-100">{bp.subtitle}</div>}
                                        </div>
                                        {bp.sections.map((sec, idx) => (
                                          <div key={idx} className="space-y-1.5">
                                            <div className="border-b border-blue-500/40 pb-1 text-xs font-bold text-slate-900">
                                              {idx + 1}. {sec.heading}
                                            </div>
                                            {(sec.paragraphs || []).map((p, pi) => (
                                              <p key={pi} className="text-[11.5px] leading-relaxed text-zinc-700">{p}</p>
                                            ))}
                                            {(sec.bullets || []).length > 0 && (
                                              <ul className="list-disc pl-4 text-[11px] text-zinc-700">
                                                {sec.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
                                              </ul>
                                            )}
                                            {sec.callout?.text && (
                                              <div className="rounded-lg border-l-4 border-blue-600 bg-blue-50 p-2.5 text-[11px] text-blue-900">
                                                <div className="font-bold">{sec.callout.title}</div>
                                                <div>{sec.callout.text}</div>
                                              </div>
                                            )}
                                            {sec.table?.headers && (
                                              <table className="w-full border-collapse text-[10.5px]">
                                                <thead>
                                                  <tr>{sec.table.headers.map((h, hi) => <th key={hi} className="border border-zinc-300 bg-blue-900 px-2 py-1 text-left text-white">{h}</th>)}</tr>
                                                </thead>
                                                <tbody>
                                                  {(sec.table.rows || []).map((r, ri) => (
                                                    <tr key={ri}>{r.map((c, ci) => <td key={ci} className="border border-zinc-200 px-2 py-1">{c}</td>)}</tr>
                                                  ))}
                                                </tbody>
                                              </table>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    {ext === 'ppt' && bp?.slides && (
                                      <div className="space-y-3">
                                        {bp.slides.map((sl, idx) => (
                                          <div
                                            key={idx}
                                            className={`rounded-2xl border p-4 shadow-sm ${
                                              idx === 0
                                                ? 'border-blue-500/30 bg-gradient-to-br from-slate-900 to-indigo-900 text-white'
                                                : 'border-zinc-200 bg-white text-zinc-900'
                                            }`}
                                          >
                                            <div className="text-[10px] uppercase tracking-wider opacity-60">Slide {idx + 1} / {bp.slides.length}</div>
                                            <div className="mt-1 text-sm font-bold">{sl.title}</div>
                                            {sl.subtitle && <div className="mt-0.5 text-xs opacity-80">{sl.subtitle}</div>}
                                            {(sl.metrics || []).length > 0 && (
                                              <div className="mt-2.5 grid grid-cols-3 gap-2">
                                                {sl.metrics.map((m, mi) => (
                                                  <div key={mi} className="rounded-xl bg-blue-500/10 p-2">
                                                    <div className="text-sm font-extrabold text-[#007AFF]">{m.value}</div>
                                                    <div className="text-[10px] opacity-75">{m.label}</div>
                                                  </div>
                                                ))}
                                              </div>
                                            )}
                                            {(sl.points || []).length > 0 && (
                                              <ul className="mt-2 list-disc pl-4 text-[11px] leading-relaxed">
                                                {sl.points.map((pt, pi) => <li key={pi}>{pt}</li>)}
                                              </ul>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  <textarea
                                    value={selectedFile.content}
                                    readOnly={Boolean(selectedFile.rawBytes)}
                                    onChange={(e) =>
                                      setFileQueue((prev) =>
                                        prev.map((x) => (x.id === selectedFile.id ? { ...x, content: e.target.value } : x))
                                      )
                                    }
                                    className={`flex-1 resize-none p-3 font-mono text-[11.5px] leading-relaxed outline-none ${
                                      isDark ? 'bg-[#141416] text-zinc-200' : 'bg-zinc-50 text-zinc-800'
                                    }`}
                                  />
                                )}
                              </>
                            );
                          })()}

                          {!selectedFile.rawBytes && (
                            <div className={`flex flex-wrap items-center gap-1.5 border-t px-3 py-2 text-[10.5px] ${isDark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-zinc-200 bg-white'}`}>
                              <span className={mutedText}>Xuất nhanh dạng:</span>
                              {['xls', 'doc', 'ppt', 'pdf', 'csv', 'html', 'md'].map((ext) => (
                                <button
                                  key={ext}
                                  type="button"
                                  onClick={() => handleDownloadSingleFile(selectedFile, ext)}
                                  className={`rounded-md border px-2 py-0.5 font-mono uppercase transition ${
                                    isDark
                                      ? 'border-zinc-700 hover:border-amber-500 hover:text-amber-400'
                                      : 'border-zinc-200 hover:border-amber-500 hover:text-amber-600'
                                  }`}
                                >
                                  .{ext}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Floating Text Selection Quick Actions (Apple Writing Tools) */}
      {selectionPopup && (
        <div
          style={{ left: `${selectionPopup.x}px`, top: `${selectionPopup.y}px` }}
          onMouseDown={(e) => e.preventDefault()}
          className={`fixed z-50 -translate-x-1/2 flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-medium shadow-2xl backdrop-blur-xl ${
            isDark
              ? 'border-zinc-700/80 bg-zinc-900/90 text-zinc-100'
              : 'border-zinc-200 bg-white/95 text-zinc-900'
          }`}
        >
          <Sparkles className="ml-1 h-3 w-3 text-[#007AFF]" />
          {[
            { label: 'Giải thích', prompt: (t) => `Giải thích chi tiết và dễ hiểu đoạn này giúp tôi:\n\n"${t}"` },
            { label: 'Dịch', prompt: (t) => `Dịch tự nhiên đoạn văn sau (Anh ↔ Việt):\n\n"${t}"` },
            { label: 'Tóm tắt', prompt: (t) => `Tóm tắt ngắn gọn ý chính của đoạn sau trong 3 gạch đầu dòng:\n\n"${t}"` },
          ].map((act) => (
            <button
              key={act.label}
              type="button"
              onClick={() => {
                const txt = selectionPopup.text;
                setSelectionPopup(null);
                window.getSelection()?.removeAllRanges?.();
                handleSendMessage(act.prompt(txt));
              }}
              className={`rounded-full px-2 py-0.5 transition ${isDark ? 'hover:bg-white/10' : 'hover:bg-zinc-100'}`}
            >
              {act.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              const txt = selectionPopup.text;
              setSelectionPopup(null);
              window.getSelection()?.removeAllRanges?.();
              generateStudyKit(txt);
            }}
            className="rounded-full bg-[#007AFF]/15 px-2 py-0.5 text-[#007AFF] transition hover:bg-[#007AFF]/25"
          >
            Flashcard
          </button>
        </div>
      )}

      {/* macOS Spotlight Command Palette (Ctrl+K) */}
      {cmdPaletteOpen && (() => {
        const quickActions = [
          { id: 'new_chat', group: 'Hành động nhanh', label: 'Tạo cuộc trò chuyện mới', icon: Plus, run: () => handleNewChat() },
          { id: 'live_voice', group: 'Tính năng AI', label: 'Mở Trò chuyện Giọng nói Trực tiếp (Live Voice)', icon: AudioLines, run: () => openLiveVoiceMode() },
          { id: 'study', group: 'Tính năng AI', label: 'Mở Studio Học tập (Flashcard 3D & Trắc nghiệm)', icon: GraduationCap, run: () => setStudyOpen(true) },
          { id: 'file_studio', group: 'Tính năng AI', label: 'Mở Studio Tạo & Đóng gói mọi loại File (.ZIP, .PDF, .DOC...)', icon: Package, run: () => setFileStudioOpen(true) },
          { id: 'image_studio', group: 'Tính năng AI', label: 'Mở Studio Tạo ảnh AI', icon: ImagePlus, run: () => setImageStudioOpen(true) },
          { id: 'agent_ws', group: 'Tính năng AI', label: 'Mở AI Agent Workspace & Nhật ký duyệt Web', icon: Cpu, run: () => setAgentWorkspaceOpen(true) },
          { id: 'arena', group: 'Tính năng AI', label: 'So sánh 2 Model song song (Arena)', icon: Columns2, run: () => setArenaOpen(true) },
          { id: 'memory', group: 'Tính năng AI', label: 'Mở Trí nhớ toàn cục (Nhớ mọi cuộc trò chuyện)', icon: Brain, run: () => setMemoryModalOpen(true) },
          { id: 'fx100', group: 'Giao diện', label: 'Mở Kho 100 Animation (100 FX Studio)', icon: Wand2, run: () => setAnimStudioOpen(true) },
          { id: 'prompts', group: 'Tiện ích', label: 'Mở Thư viện Prompt mẫu', icon: BookMarked, run: () => setPromptLibOpen(true) },
          { id: 'deep_ai', group: 'Tính năng AI', label: 'Chỉnh sâu AI (Top-P, Top-K, Giọng điệu, An toàn, Hồ sơ AI)', icon: Sliders, run: () => { setIosSettingsTab('deep_ai'); setSettingsOpen(true); } },
          { id: 'settings', group: 'Hệ thống', label: 'Mở Cài đặt chuẩn iOS', icon: Settings, run: () => setSettingsOpen(true) },
          { id: 'theme', group: 'Hệ thống', label: isDark ? 'Chuyển sang Giao diện Sáng (Light)' : 'Chuyển sang Giao diện Tối (Dark)', icon: isDark ? Sun : Moon, run: () => setIsDark((d) => !d) },
        ];
        const chatActions = conversations.slice(0, 12).map((c) => ({
          id: 'chat_' + c.id,
          group: 'Cuộc trò chuyện gần đây',
          label: c.title || 'Cuộc trò chuyện chưa đặt tên',
          icon: MessageSquare,
          run: () => setActiveId(c.id),
        }));
        const q = cmdQuery.trim().toLowerCase();
        const filtered = [...quickActions, ...chatActions].filter(
          (item) => !q || item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
        );
        const safeIdx = Math.min(cmdActiveIdx, Math.max(0, filtered.length - 1));
        return (
          <div
            onClick={() => setCmdPaletteOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl ${
                isDark ? 'border-zinc-700/80 bg-[#1C1C1E]/95 text-zinc-100' : 'border-zinc-200 bg-white/95 text-zinc-900'
              }`}
            >
              <div className={`flex items-center gap-2.5 border-b px-4 py-3 ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
                <Command className={`h-4 w-4 ${mutedText}`} />
                <input
                  autoFocus
                  type="text"
                  value={cmdQuery}
                  onChange={(e) => {
                    setCmdQuery(e.target.value);
                    setCmdActiveIdx(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setCmdActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
                    } else if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      setCmdActiveIdx((i) => Math.max(0, i - 1));
                    } else if (e.key === 'Enter' && filtered[safeIdx]) {
                      e.preventDefault();
                      setCmdPaletteOpen(false);
                      filtered[safeIdx].run();
                    }
                  }}
                  placeholder="Gõ lệnh, mở tính năng hoặc tìm nhanh cuộc trò chuyện..."
                  className="flex-1 bg-transparent text-sm outline-none"
                />
                <kbd className={`rounded-md border px-1.5 py-0.5 text-[10px] ${isDark ? 'border-zinc-700 text-zinc-400' : 'border-zinc-200 text-zinc-500'}`}>
                  ESC
                </kbd>
              </div>
              <div className="max-h-[52vh] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <div className={`py-8 text-center text-xs ${mutedText}`}>Không tìm thấy lệnh phù hợp.</div>
                ) : (
                  filtered.map((item, idx) => {
                    const IconComp = item.icon;
                    const active = idx === safeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setCmdActiveIdx(idx)}
                        onClick={() => {
                          setCmdPaletteOpen(false);
                          item.run();
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition ${
                          active
                            ? 'bg-[#007AFF] text-white'
                            : isDark
                            ? 'hover:bg-white/5'
                            : 'hover:bg-zinc-100'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <IconComp className="h-4 w-4 shrink-0" />
                          <span className="truncate font-medium">{item.label}</span>
                        </div>
                        <span className={`shrink-0 text-[10px] ${active ? 'text-white/80' : mutedText}`}>{item.group}</span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Full-Screen Live Voice Mode Overlay (Siri / ChatGPT Voice Style) */}
      {liveVoiceOpen && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-zinc-950/92 px-6 py-8 text-white backdrop-blur-2xl">
          <div className="flex w-full max-w-xl items-center justify-between">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium">
              <Radio className="h-3.5 w-3.5 animate-pulse text-rose-400" />
              <span>Gemini Live Voice</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const nextLang = liveVoiceLang === 'vi-VN' ? 'en-US' : 'vi-VN';
                  setLiveVoiceLang(nextLang);
                  if (liveVoicePhase === 'listening') startLiveListening(nextLang);
                }}
                className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold hover:bg-white/20"
              >
                {liveVoiceLang === 'vi-VN' ? '🇻🇳 Tiếng Việt' : '🇺🇸 English'}
              </button>
              <button
                type="button"
                onClick={closeLiveVoiceMode}
                className="rounded-full bg-white/10 p-2 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Center Animated Siri Orb & Captions */}
          <div className="flex flex-col items-center text-center">
            <button
              type="button"
              onClick={() => {
                if (liveVoicePhase === 'speaking' || liveVoicePhase === 'listening') {
                  stopLiveVoiceAll();
                } else {
                  startLiveListening(liveVoiceLang);
                }
              }}
              className="group relative flex h-44 w-44 items-center justify-center rounded-full transition-transform active:scale-95"
            >
              <span
                className={`absolute inset-0 rounded-full blur-2xl transition-all duration-500 ${
                  liveVoicePhase === 'listening'
                    ? 'scale-110 bg-gradient-to-tr from-rose-500/60 via-fuchsia-500/50 to-cyan-400/60 animate-pulse'
                    : liveVoicePhase === 'thinking'
                    ? 'scale-105 bg-gradient-to-tr from-violet-500/70 via-blue-500/60 to-amber-400/50 animate-spin'
                    : liveVoicePhase === 'speaking'
                    ? 'scale-125 bg-gradient-to-tr from-emerald-400/60 via-sky-500/60 to-indigo-500/60 animate-pulse'
                    : 'scale-95 bg-gradient-to-tr from-blue-500/30 to-purple-500/30'
                }`}
              />
              <span className="relative flex h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-indigo-500 via-purple-600 to-rose-500 shadow-2xl">
                <AudioLines className={`h-12 w-12 text-white ${liveVoicePhase !== 'idle' ? 'animate-pulse' : ''}`} />
              </span>
            </button>

            <div className="mt-7 text-sm font-semibold tracking-wide text-white/90">
              {liveVoicePhase === 'listening'
                ? 'Đang lắng nghe bạn nói...'
                : liveVoicePhase === 'thinking'
                ? 'Gemini đang suy nghĩ...'
                : liveVoicePhase === 'speaking'
                ? 'Gemini đang trả lời (nhấn vào quả cầu để ngắt lời)'
                : 'Nhấn vào quả cầu hoặc nút Micro để bắt đầu nói'}
            </div>

            {liveVoiceTranscript && (
              <p className="mt-4 max-w-lg rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-zinc-200">
                “{liveVoiceTranscript}”
              </p>
            )}
            {liveVoiceReply && (
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-sky-200/95">
                {liveVoiceReply}
              </p>
            )}
          </div>

          {/* Bottom Controls */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                if (liveVoicePhase === 'listening') {
                  stopLiveVoiceAll();
                  setLiveVoiceMuted(true);
                } else {
                  setLiveVoiceMuted(false);
                  startLiveListening(liveVoiceLang);
                }
              }}
              className={`flex h-14 w-14 items-center justify-center rounded-full transition active:scale-95 ${
                liveVoicePhase === 'listening'
                  ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40'
                  : 'bg-white/15 text-white hover:bg-white/25'
              }`}
              title={liveVoicePhase === 'listening' ? 'Tạm dừng nghe' : 'Bắt đầu nói'}
            >
              {liveVoicePhase === 'listening' ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
            </button>
            <button
              type="button"
              onClick={closeLiveVoiceMode}
              className="rounded-full bg-rose-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-rose-500 active:scale-95"
            >
              Kết thúc cuộc gọi
            </button>
          </div>
        </div>
      )}

      {/* Study Studio Modal (AI Flashcards 3D & Interactive Quiz) */}
      {studyOpen && (() => {
        const currCard = studyCards[studyCardIdx] || null;
        const masteredCount = studyCards.filter((c) => c.mastered).length;
        const quizScore = studyQuiz.reduce(
          (acc, q, idx) => acc + (studyAnswers[idx] === q.correctIndex ? 1 : 0),
          0
        );
        return (
          <div
            onClick={() => setStudyOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[26px] border shadow-2xl ${
                isDark ? 'border-zinc-800 bg-[#141416] text-zinc-100' : 'border-zinc-200 bg-[#F2F2F7] text-zinc-900'
              }`}
            >
              <div className={`flex items-center justify-between border-b px-5 py-3.5 ${isDark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-zinc-200 bg-white'}`}>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold sm:text-base">Studio Học tập AI — Flashcard & Trắc nghiệm</h2>
                    <p className={`text-[11px] ${mutedText}`}>Nhập bất kỳ chủ đề nào hoặc gõ /hoc để AI tạo bộ ôn thi tức thì</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStudyOpen(false)}
                  className={`rounded-full p-2 ${isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-5">
                {/* Topic Input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={studyTopic}
                    onChange={(e) => setStudyTopic(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') generateStudyKit(studyTopic);
                    }}
                    placeholder="Nhập chủ đề (ví dụ: Lịch sử Việt Nam, React Hooks, IELTS Vocabulary...)"
                    className={`flex-1 rounded-xl border px-3.5 py-2.5 text-xs outline-none focus:border-cyan-500 ${
                      isDark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-zinc-200 bg-white'
                    }`}
                  />
                  <button
                    type="button"
                    disabled={studyLoading || !studyTopic.trim()}
                    onClick={() => generateStudyKit(studyTopic)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-110 disabled:opacity-50"
                  >
                    {studyLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                    <span>Tạo bộ học</span>
                  </button>
                </div>

                {/* Mode Switch */}
                {(studyCards.length > 0 || studyQuiz.length > 0) && (
                  <div className={`grid grid-cols-2 gap-1 rounded-xl p-1 text-xs font-medium ${isDark ? 'bg-[#2C2C2E]' : 'bg-[#E5E5EA]'}`}>
                    <button
                      type="button"
                      onClick={() => setStudyMode('cards')}
                      className={`rounded-lg py-1.5 transition ${
                        studyMode === 'cards'
                          ? isDark
                            ? 'bg-[#636366] text-white'
                            : 'bg-white text-zinc-900 shadow-xs'
                          : mutedText
                      }`}
                    >
                      Flashcards ({masteredCount}/{studyCards.length} đã thuộc)
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudyMode('quiz')}
                      className={`rounded-lg py-1.5 transition ${
                        studyMode === 'quiz'
                          ? isDark
                            ? 'bg-[#636366] text-white'
                            : 'bg-white text-zinc-900 shadow-xs'
                          : mutedText
                      }`}
                    >
                      Trắc nghiệm ({studyQuiz.length} câu)
                    </button>
                  </div>
                )}

                {studyLoading ? (
                  <div className="flex flex-col items-center justify-center py-14 text-center">
                    <Loader2 className="mb-3 h-8 w-8 animate-spin text-cyan-500" />
                    <div className="text-sm font-semibold">AI đang biên soạn Flashcard & Câu hỏi trắc nghiệm...</div>
                  </div>
                ) : studyCards.length === 0 && studyQuiz.length === 0 ? (
                  <div className={`rounded-2xl border border-dashed p-10 text-center ${isDark ? 'border-zinc-800 bg-[#1C1C1E]/50' : 'border-zinc-300 bg-white/60'}`}>
                    <GraduationCap className={`mx-auto mb-3 h-10 w-10 ${mutedText}`} />
                    <div className="text-sm font-semibold">Sẵn sàng học thông minh hơn</div>
                    <p className={`mt-1 text-xs ${mutedText}`}>
                      Nhập chủ đề ở ô trên hoặc bấm biểu tượng mũ tốt nghiệp trên bất kỳ tin nhắn AI nào để biến kiến thức thành thẻ Flashcard và đề trắc nghiệm.
                    </p>
                  </div>
                ) : studyMode === 'cards' && currCard ? (
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setStudyFlipped((f) => !f)}
                      className={`flex min-h-[210px] w-full flex-col items-center justify-center rounded-3xl border p-6 text-center shadow-lg transition-all active:scale-[0.99] ${
                        studyFlipped
                          ? 'border-cyan-500/50 bg-gradient-to-br from-cyan-500/15 to-blue-600/15'
                          : isDark
                          ? 'border-zinc-800 bg-[#1C1C1E]'
                          : 'border-zinc-200 bg-white'
                      }`}
                    >
                      <span className={`mb-2 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${studyFlipped ? 'bg-cyan-500/20 text-cyan-400' : 'bg-zinc-500/15 ' + mutedText}`}>
                        {studyFlipped ? 'Đáp án / Giải thích' : `Thẻ ${studyCardIdx + 1} / ${studyCards.length} • Nhấn để lật`}
                      </span>
                      <div className="text-base font-semibold leading-relaxed sm:text-lg">
                        {studyFlipped ? currCard.back : currCard.front}
                      </div>
                    </button>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        disabled={studyCardIdx === 0}
                        onClick={() => {
                          setStudyCardIdx((i) => Math.max(0, i - 1));
                          setStudyFlipped(false);
                        }}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-medium disabled:opacity-40 ${isDark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-zinc-200 bg-white'}`}
                      >
                        ← Thẻ trước
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setStudyCards((prev) =>
                            prev.map((c, i) => (i === studyCardIdx ? { ...c, mastered: !c.mastered } : c))
                          )
                        }
                        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                          currCard.mastered
                            ? 'bg-emerald-500 text-white'
                            : isDark
                            ? 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                            : 'bg-zinc-200 text-zinc-800 hover:bg-zinc-300'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                        <span>{currCard.mastered ? 'Đã thuộc thẻ này' : 'Đánh dấu đã thuộc'}</span>
                      </button>
                      <button
                        type="button"
                        disabled={studyCardIdx >= studyCards.length - 1}
                        onClick={() => {
                          setStudyCardIdx((i) => Math.min(studyCards.length - 1, i + 1));
                          setStudyFlipped(false);
                        }}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-medium disabled:opacity-40 ${isDark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-zinc-200 bg-white'}`}
                      >
                        Thẻ tiếp →
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {studySubmitted && (
                      <div className="flex items-center justify-between rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-400">
                        <span>Kết quả: Đúng {quizScore} / {studyQuiz.length} câu ({Math.round((quizScore / Math.max(1, studyQuiz.length)) * 100)}%)</span>
                        <button
                          type="button"
                          onClick={() => {
                            setStudyAnswers({});
                            setStudySubmitted(false);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/20 px-2.5 py-1 hover:bg-emerald-500/30"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Làm lại</span>
                        </button>
                      </div>
                    )}
                    {studyQuiz.map((q, qIdx) => (
                      <div
                        key={q.id}
                        className={`rounded-2xl border p-4 ${isDark ? 'border-zinc-800 bg-[#1C1C1E]' : 'border-zinc-200 bg-white'}`}
                      >
                        <div className="mb-2.5 text-xs font-semibold">
                          Câu {qIdx + 1}: {q.question}
                        </div>
                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {q.options.map((opt, oIdx) => {
                            const picked = studyAnswers[qIdx] === oIdx;
                            const isCorrect = oIdx === q.correctIndex;
                            let cls = isDark ? 'border-zinc-800 bg-[#2C2C2E] hover:border-zinc-600' : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300';
                            if (studySubmitted) {
                              if (isCorrect) cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-400';
                              else if (picked) cls = 'border-rose-500 bg-rose-500/15 text-rose-400';
                            } else if (picked) {
                              cls = 'border-[#007AFF] bg-[#007AFF]/15 text-[#007AFF]';
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                disabled={studySubmitted}
                                onClick={() => setStudyAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                                className={`rounded-xl border px-3 py-2 text-left text-xs transition ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {studySubmitted && q.explanation && (
                          <p className={`mt-2 text-[11px] ${mutedText}`}>💡 {q.explanation}</p>
                        )}
                      </div>
                    ))}
                    {!studySubmitted && studyQuiz.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setStudySubmitted(true)}
                        className="w-full rounded-xl bg-[#007AFF] py-2.5 text-xs font-semibold text-white shadow-sm hover:brightness-110"
                      >
                        Nộp bài & Chấm điểm ngay
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Delete Confirmation Modal */}
      {deleteTargetId && (
        <div
          onClick={() => setDeleteTargetId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-2xl border p-5 shadow-2xl ${
              displayPrefs.animations ? 'anim-modal' : ''
            } ${isDark ? 'border-zinc-800 bg-zinc-900 text-zinc-100' : 'border-zinc-200 bg-white text-zinc-900'}`}
          >
            <h3 className="text-base font-semibold">Xóa cuộc trò chuyện?</h3>
            <p className={`mt-1.5 text-xs leading-relaxed ${mutedText}`}>
              Toàn bộ tin nhắn trong cuộc trò chuyện này sẽ bị xóa khỏi trình duyệt.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTargetId(null)}
                className={`rounded-xl px-3.5 py-2 text-xs font-medium ${
                  isDark ? 'hover:bg-zinc-800' : 'hover:bg-zinc-100'
                }`}
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => confirmDeleteConversation(deleteTargetId)}
                className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-medium text-white transition active:scale-95 hover:bg-rose-500"
              >
                Xóa ngay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium shadow-lg ${
            displayPrefs.animations ? 'anim-toast' : ''
          } ${
            toast.type === 'error'
              ? 'bg-rose-600 text-white'
              : isDark
              ? 'bg-zinc-100 text-zinc-950'
              : 'bg-zinc-900 text-white'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle className="h-3.5 w-3.5" />
          ) : (
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}