import React, { useState, useRef, useEffect } from "react";
import { 
  Scissors, 
  Paintbrush, 
  Trash2, 
  Sparkles, 
  Download, 
  RotateCcw, 
  RotateCw, 
  Undo, 
  Redo, 
  Image as ImageIcon, 
  Upload, 
  HelpCircle, 
  Grid,
  Info,
  CheckCircle2,
  Minimize,
  Sliders,
  Maximize2,
  Check,
  Eye,
  Settings,
  Wand2,
  ChevronRight,
  FileText,
  Printer,
  BookOpen,
  Globe
} from "lucide-react";
import { 
  SymmetryType, 
  ToolType, 
  Point, 
  Stroke, 
  StampPreset,
  PapercutPath,
  FloraFaunaEntry
} from "./types";
import { ENCYCLOPEDIA } from "./encyclopedia";
import { useLang } from "./LanguageContext";
import { symbolismEn } from "./i18n";

// Traditional Chinese Stamp patterns (Paths fit inside relative bounds -25 to +25)
const STAMPS: StampPreset[] = [
  {
    id: "crescent",
    name: "月牙纹 (Crescent)",
    category: "classic",
    d: "M 0 -15 C 8 -15 15 -7 15 0 C 15 7 8 15 0 15 C 5 10 7 5 7 0 C 7 -5 5 -10 0 -15 Z",
    iconSvg: "M 10 5 C 14 5 17 8 17 12 C 17 16 14 19 10 19 C 12 16 13 13 13 12 C 13 11 12 8 10 5 Z"
  },
  {
    id: "sawtooth",
    name: "锯齿纹 (Sawtooth)",
    category: "classic",
    d: "M -20 -5 L -15 10 L -10 -5 L -5 10 L 0 -5 L 5 10 L 10 -5 L 15 10 L 20 -5 Z",
    iconSvg: "M 5 15 L 8 8 L 11 15 L 14 8 L 17 15"
  },
  {
    id: "cloud",
    name: "祥云纹 (Cloud)",
    category: "classic",
    d: "M -15 3 C -15 -3 -10 -6 -5 -6 C -3 -12 5 -12 8 -6 C 13 -6 16 -3 16 3 C 16 7 11 10 5 10 L -5 10 C -11 10 -15 7 -15 3 Z",
    iconSvg: "M 7 11 C 7 9.5 8 9 9 9 C 9.5 7.5 11 7.5 12 9 C 13.5 9 14.5 9.5 14.5 11 C 14.5 12 13 13 11 13 L 9 13 C 7.5 13 7 12 7 11 Z"
  },
  {
    id: "plum",
    name: "梅花瓣 (Plum Petal)",
    category: "flower",
    d: "M 0 0 C -12 -12 -18 -2 -5 5 C -2 8 2 8 5 5 C 18 -2 12 -12 0 0 Z",
    iconSvg: "M 10 10 C 6 6 4 10 8 12 C 9 13 11 13 12 12 C 16 10 14 6 10 10 Z"
  },
  {
    id: "ruyi",
    name: "如意纹 (Ruyi Motif)",
    category: "classic",
    d: "M 0 0 C -8 -10 -15 -2 -10 6 C -6 10 6 10 10 6 C 15 -2 8 -10 0 0 Z",
    iconSvg: "M 10 13 C 7.5 11 5 13 7 15 C 8 16 12 16 13 15 C 15 13 12.5 11 10 13 Z"
  },
  {
    id: "leaf",
    name: "吉祥柳叶 (Willow Leaf)",
    category: "flower",
    d: "M -20 0 C -10 -10 10 -10 20 0 C 10 10 -10 10 -20 0 Z",
    iconSvg: "M 5 12 C 9 8 11 8 15 12 C 11 16 9 16 5 12 Z"
  },
  {
    id: "heart",
    name: "同心桃 (Heart Cutout)",
    category: "geometry",
    d: "M 0 -10 C -8 -20 -18 -8 0 10 C 18 -8 8 -20 0 -10 Z",
    iconSvg: "M 10 7 C 7 4 4 7 10 13 C 16 7 13 4 10 7 Z"
  },
  {
    id: "comb",
    name: "水波纹 (Water Ripple)",
    category: "geometry",
    d: "M -20 0 C -10 -15 0 15 10 -15 C 20 15 30 -5 30 -5",
    iconSvg: "M 4 12 C 8 8 12 16 16 12"
  }
];

// Rich palette for paper materials
const PAPER_COLORS = [
  { id: "red", name: "绯红 (Classic Crimson)", hex: "#dc2626", bg: "bg-red-600" },
  { id: "gold", name: "金色 (Imperial Gold)", hex: "#d97706", bg: "bg-amber-600" },
  { id: "emerald", name: "翡翠 (Emerald Jade)", hex: "#059669", bg: "bg-emerald-600" },
  { id: "purple", name: "祥紫 (Royal Purple)", hex: "#7c3aed", bg: "bg-purple-600" },
  { id: "blue", name: "青花 (Cobalt Blue)", hex: "#1d4ed8", bg: "bg-blue-700" },
  { id: "dark", name: "墨玄 (Black Obsidian)", hex: "#1c1917", bg: "bg-stone-900" }
];

export default function App() {
  const { lang, toggleLang, t } = useLang();

  // Helper: get localized stamp name
  const getStampName = (stampId: string) => {
    const key = `stamp.${stampId}`;
    const translated = t(key);
    return translated !== key ? translated : stampId;
  };

  // Helper: get localized paper color name
  const getColorName = (colorId: string) => {
    return t(`color.${colorId}`);
  };

  // Helper: get localized symbolism for an encyclopedia entry
  const getSymbolism = (entry: FloraFaunaEntry) => {
    if (lang === "en") return symbolismEn[entry.id] || entry.symbolism;
    return entry.symbolism;
  };

  // Mode Switch: "pro" = Professional, "lazy" = Lazy Mode
  const [appMode, setAppMode] = useState<"pro" | "lazy">("pro");

  // App States
  const [symmetry, setSymmetry] = useState<SymmetryType>("vertical");
  const [activeEntry, setActiveEntry] = useState<FloraFaunaEntry | null>(ENCYCLOPEDIA[0]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  
  // Custom design vectors
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [presetPaths, setPresetPaths] = useState<PapercutPath[]>([]);
  const [artTitle, setArtTitle] = useState<string>(lang === "en" ? "Double Happiness" : "双喜临门");
  const [artDesc, setArtDesc] = useState<string>(lang === "en" ? "Use the drawing tools above to paint on the left grid. The system will perfectly mirror your strokes in real-time." : "点击上方绘制工具，可直接在左图网格中涂抹绘制，系统完美同步镜像渲染。");
  
  // Tool Controls
  const [currentTool, setCurrentTool] = useState<ToolType>("brush");
  const [brushWidth, setBrushWidth] = useState<number>(10);
  const [paperColor, setPaperColor] = useState(PAPER_COLORS[0]);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [showFoldLines, setShowFoldLines] = useState<boolean>(true);
  const [paperShadow, setPaperShadow] = useState<number>(12); // physically simulated shadow depth
  
  // Undo/Redo States
  const [undoStack, setUndoStack] = useState<Stroke[][]>([]);
  const [redoStack, setRedoStack] = useState<Stroke[][]>([]);
  
  // Drawing Canvas Internal References
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const drawingCanvasRef = useRef<SVGSVGElement>(null);
  
  // Active Stamp Placement States
  const [selectedStamp, setSelectedStamp] = useState<StampPreset | null>(null);
  const [stampX, setStampX] = useState<number>(100);
  const [stampY, setStampY] = useState<number>(200);
  const [stampScale, setStampScale] = useState<number>(1.0);
  const [stampRotation, setStampRotation] = useState<number>(0);
  
  // AI Co-creation Generation States
  const [prompt, setPrompt] = useState<string>("");
  const [isAiGenerating, setIsAiGenerating] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [hasServerCheck, setHasServerCheck] = useState<boolean>(true);
  
  // Base64 upload tracking
  const [uploadedImageBase64, setUploadedImageBase64] = useState<string | null>(null);
  const [uploadedImageMime, setUploadedImageMime] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Lazy Mode States
  const [lazyPrompt, setLazyPrompt] = useState<string>("");
  const [lazySymmetry, setLazySymmetry] = useState<SymmetryType>("vertical");
  const [lazyPaperColor, setLazyPaperColor] = useState(PAPER_COLORS[0]);
  const [lazyIsGenerating, setLazyIsGenerating] = useState<boolean>(false);
  const [lazyError, setLazyError] = useState<string | null>(null);
  const [lazyResult, setLazyResult] = useState<{
    title: string;
    description: string;
    halfPaths: PapercutPath[];
    foldingGuide: string[];
    cuttingGuide: string[];
  } | null>(null);
  const lazyFileInputRef = useRef<HTMLInputElement>(null);
  const [lazyUploadedImageBase64, setLazyUploadedImageBase64] = useState<string | null>(null);
  const [lazyUploadedImageMime, setLazyUploadedImageMime] = useState<string | null>(null);

  // Initialize with the first preset on launch
  useEffect(() => {
    loadEntry(ENCYCLOPEDIA[0]);
    checkServerHealth();
  }, []);

  const checkServerHealth = async () => {
    try {
      const res = await fetch("/api/health");
      const data = await res.json();
      setHasServerCheck(data.hasApiKey);
    } catch {
      setHasServerCheck(false);
    }
  };

  // Encyclopedia entry loader
  const loadEntry = (entry: FloraFaunaEntry) => {
    setActiveEntry(entry);
    setSymmetry(entry.symmetry);
    // Validate SVG paths before loading
    const validPaths = entry.halfPaths.filter((p, idx) => {
      const isValid = p.d && p.d.trim().startsWith('M');
      if (!isValid) {
        console.warn(`Invalid SVG path at index ${idx} in entry "${entry.name}": path does not start with 'M'`);
      }
      return isValid;
    });
    setPresetPaths(validPaths);
    setStrokes([]);
    setArtTitle(lang === "en" ? entry.nameEn : entry.name);
    setArtDesc(getSymbolism(entry));
    setUndoStack([]);
    setRedoStack([]);
    setSelectedStamp(null);
  };

  // Convert client pointers into coordinate space [X: 0 to 200, Y: 0 to 400]
  const getCoordinates = (
    e: React.MouseEvent<SVGSVGElement> | React.TouchEvent<SVGSVGElement>
  ): Point | null => {
    if (!drawingCanvasRef.current) return null;
    const svg = drawingCanvasRef.current;
    const rect = svg.getBoundingClientRect();
    
    let clientX = 0;
    let clientY = 0;
    
    if ("touches" in e) {
      if (e.touches.length === 0) return null;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    // Scale accurately to our viewBox="0 0 200 400"
    const x = ((clientX - rect.left) / rect.width) * 200;
    const y = ((clientY - rect.top) / rect.height) * 400;
    
    return {
      x: Math.max(0, Math.min(200, x)),
      y: Math.max(0, Math.min(400, y))
    };
  };

  // Mouse & Touch events implementation for drawing
  const handlePointerDown = (e: React.MouseEvent<SVGSVGElement> | React.TouchEvent<SVGSVGElement>) => {
    e.preventDefault();
    
    // If placing standard Stamp: click positions the center of stamp
    if (selectedStamp) {
      const coords = getCoordinates(e);
      if (coords) {
        setStampX(Math.round(coords.x));
        setStampY(Math.round(coords.y));
      }
      return;
    }

    const coords = getCoordinates(e);
    if (!coords) return;

    setIsDrawing(true);
    setUndoStack(prev => [...prev, JSON.parse(JSON.stringify(strokes))]);
    setRedoStack([]);

    const id = "stroke_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4);
    const newStroke: Stroke = {
      id,
      points: [coords],
      type: currentTool === "cutter" ? "negative" : "positive",
      width: brushWidth
    };

    setStrokes(prev => [...prev, newStroke]);
  };

  const handlePointerMove = (e: React.MouseEvent<SVGSVGElement> | React.TouchEvent<SVGSVGElement>) => {
    if (selectedStamp || !isDrawing) return;
    
    const coords = getCoordinates(e);
    if (!coords) return;

    setStrokes(prev => {
      if (prev.length === 0) return prev;
      const copy = [...prev];
      const active = { ...copy[copy.length - 1] };
      
      // Prevent duplicating exact same points to save performance
      const lastPoint = active.points[active.points.length - 1];
      const dist = lastPoint ? Math.hypot(coords.x - lastPoint.x, coords.y - lastPoint.y) : 999;
      
      if (dist > 1.5) {
        active.points = [...active.points, coords];
        copy[copy.length - 1] = active;
      }
      return copy;
    });
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
  };

  // Canvas Actions
  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const last = undoStack[undoStack.length - 1];
    setRedoStack(prev => [...prev, JSON.parse(JSON.stringify(strokes))]);
    setStrokes(last);
    setUndoStack(prev => prev.slice(0, -1));
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setUndoStack(prev => [...prev, JSON.parse(JSON.stringify(strokes))]);
    setStrokes(next);
    setRedoStack(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    setUndoStack(prev => [...prev, JSON.parse(JSON.stringify(strokes))]);
    setStrokes([]);
    setPresetPaths([]);
    setSelectedStamp(null);
  };

  // Stamp Placement Operations
  const handleSelectStamp = (stamp: StampPreset) => {
    setSelectedStamp(stamp);
    setCurrentTool("stamp");
    // Initial position in center of workspace
    setStampX(100);
    setStampY(200);
    setStampScale(1.0);
    setStampRotation(0);
  };

  const applyStampToCanvas = () => {
    if (!selectedStamp) return;
    
    setUndoStack(prev => [...prev, JSON.parse(JSON.stringify(strokes))]);
    setRedoStack([]);

    const id = "stamp_" + Date.now();
    const newStroke: Stroke = {
      id,
      points: [{ x: stampX, y: stampY }],
      type: currentTool === "cutter" ? "negative" : "positive",
      width: brushWidth,
      isStamp: true,
      stampId: selectedStamp.id,
      stampX,
      stampY,
      angle: stampRotation,
      size: stampScale
    };

    setStrokes(prev => [...prev, newStroke]);
    setSelectedStamp(null);
    setCurrentTool("brush"); // Reset to standard drawing
  };

  // File Upload base64 Conversion
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert(t("alert.invalidImage"));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(t("alert.imageTooLarge"));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const resultStr = reader.result as string;
      const base64Data = resultStr.split(",")[1];
      setUploadedImageBase64(base64Data);
      setUploadedImageMime(file.type);
    };
    reader.readAsDataURL(file);
  };

  const triggerUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const clearUploadedImage = () => {
    setUploadedImageBase64(null);
    setUploadedImageMime(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Lazy Mode: Image upload handler
  const handleLazyImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    if (file.size > 5 * 1024 * 1024) {
      setLazyError(t("alert.imageTooLargeLazy"));
      return;
    }
    setLazyError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const resultStr = reader.result as string;
      setLazyUploadedImageBase64(resultStr.split(",")[1]);
      setLazyUploadedImageMime(file.type);
    };
    reader.readAsDataURL(file);
  };

  // Lazy Mode: AI generation with folding & cutting guide
  const handleLazyGenerate = async () => {
    setLazyIsGenerating(true);
    setLazyError(null);
    setLazyResult(null);

    try {
      const response = await fetch("/api/generate-papercut", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: lazyPrompt,
          imageBase64: lazyUploadedImageBase64,
          imageMime: lazyUploadedImageMime,
          symmetry: lazySymmetry
        })
      });

      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || t("error.generateFailed"));
      }

      if (data.halfPaths && Array.isArray(data.halfPaths)) {
        // Build folding guide based on symmetry type
        const foldingGuide = getFoldingGuide(lazySymmetry);
        // Build cutting guide based on result
        const cuttingGuide = getCuttingGuide(lazySymmetry, data.halfPaths?.length || 0);

        setLazyResult({
          title: data.title || t("ai.defaultTitle"),
          description: data.description || t("ai.defaultDescLazy"),
          halfPaths: data.halfPaths,
          foldingGuide,
          cuttingGuide
        });
      } else {
        throw new Error(t("error.parseError"));
      }
    } catch (err: any) {
      console.error(err);
      setLazyError(err.message || t("error.connectionFailed"));
    } finally {
      setLazyIsGenerating(false);
    }
  };

  // Generate folding instructions based on symmetry type
  const getFoldingGuide = (sym: SymmetryType): string[] => {
    switch (sym) {
      case "vertical":
        return [t("fold.vertical.1"), t("fold.vertical.2"), t("fold.vertical.3"), t("fold.vertical.4")];
      case "horizontal":
        return [t("fold.horizontal.1"), t("fold.horizontal.2"), t("fold.horizontal.3"), t("fold.horizontal.4")];
      case "quad":
        return [t("fold.quad.1"), t("fold.quad.2"), t("fold.quad.3"), t("fold.quad.4"), t("fold.quad.5")];
      case "radial6":
        return [t("fold.radial6.1"), t("fold.radial6.2"), t("fold.radial6.3"), t("fold.radial6.4"), t("fold.radial6.5")];
      case "radial8":
        return [t("fold.radial8.1"), t("fold.radial8.2"), t("fold.radial8.3"), t("fold.radial8.4"), t("fold.radial8.5"), t("fold.radial8.6")];
      default:
        return [t("fold.default")];
    }
  };

  // Generate cutting instructions
  const getCuttingGuide = (sym: SymmetryType, pathCount: number): string[] => {
    const base = [
      t("cut.print1"),
      t("cut.print2"),
      t("cut.print3")
    ];
    const detail = [
      t("cut.carveCount", { count: pathCount }),
      t("cut.carve3"),
      t("cut.carve4"),
      t("cut.carve5")
    ];
    const finish = [
      t("cut.finish1"),
      t("cut.finish2"),
      t("cut.finish3"),
      t("cut.finish4")
    ];
    return [...base, ...detail, ...finish];
  };

  // Lazy Mode: Export SVG
  const handleLazyExportSvg = () => {
    if (!lazyResult) return;
    const activeColor = lazyPaperColor.hex;
    let innerGroupContent = "";
    lazyResult.halfPaths.forEach((path, idx) => {
      innerGroupContent += `<path d="${path.d}" fill="${activeColor}" fill-rule="${path.fillRule || 'evenodd'}" id="path_${idx}" />\n`;
    });

    const transforms = getSymmetryTransformsForMode(lazySymmetry);
    let symmetricUses = "";
    transforms.forEach((tr, i) => {
      symmetricUses += `<use href="#original-half" transform="${tr.transform}" />\n`;
    });

    const svgContent = `<?xml version="1.0" encoding="utf-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 400 400" style="background:#ffffff;">
  <defs><g id="original-half">${innerGroupContent}</g></defs>
  <rect width="100%" height="100%" fill="#ffffff" />
  <g id="full-artwork"><use href="#original-half" />${symmetricUses}</g>
</svg>`;

    const blob = new Blob([svgContent], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `LazyPapercut_${lazyResult.title.replace(/\s+/g, "_")}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Symmetry transforms helper (reusable for lazy mode)
  const getSymmetryTransformsForMode = (sym: SymmetryType) => {
    switch (sym) {
      case "vertical": return [{ transform: "translate(400, 0) scale(-1, 1)" }];
      case "horizontal": return [{ transform: "translate(0, 400) scale(1, -1)" }];
      case "quad": return [
        { transform: "translate(400, 0) scale(-1, 1)" },
        { transform: "translate(0, 400) scale(1, -1)" },
        { transform: "translate(400, 400) scale(-1, -1)" }
      ];
      case "radial6": return [
        { transform: "rotate(60, 200, 200)" }, { transform: "rotate(120, 200, 200)" },
        { transform: "rotate(180, 200, 200)" }, { transform: "rotate(240, 200, 200)" },
        { transform: "rotate(300, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(60, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(120, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(180, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(240, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(300, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1)" }
      ];
      case "radial8": return [
        { transform: "rotate(45, 200, 200)" }, { transform: "rotate(90, 200, 200)" },
        { transform: "rotate(135, 200, 200)" }, { transform: "rotate(180, 200, 200)" },
        { transform: "rotate(225, 200, 200)" }, { transform: "rotate(270, 200, 200)" },
        { transform: "rotate(315, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(45, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(90, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(135, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(180, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(225, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(270, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1) rotate(315, 200, 200)" },
        { transform: "translate(400, 0) scale(-1, 1)" }
      ];
      default: return [];
    }
  };

  // Server-side AI Papercut generation trigger
  const handleAiGenerate = async () => {
    setIsAiGenerating(true);
    setAiError(null);

    try {
      const response = await fetch("/api/generate-papercut", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: prompt,
          imageBase64: uploadedImageBase64,
          imageMime: uploadedImageMime
        })
      });

      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data.error || t("error.generateFailedServer"));
      }

      // Populate AI-Model generated paths
      if (data.halfPaths && Array.isArray(data.halfPaths)) {
        setPresetPaths(data.halfPaths);
        setArtTitle(data.title || t("ai.defaultTitle"));
        setArtDesc(data.description || t("ai.defaultDesc"));
        // Maintain custom strokes empty or save them
        setUndoStack(prev => [...prev, JSON.parse(JSON.stringify(strokes))]);
        setStrokes([]);
        setSymmetry("vertical"); // Auto switch to classic bilateral symmetry
        setSelectedStamp(null);
      } else {
        throw new Error(t("error.parseErrorPro"));
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || t("error.connectionFailedPro"));
    } finally {
      setIsAiGenerating(false);
    }
  };

  // SVG Renderer helper: builds SVG path string from points array
  const renderFreehandPath = (stroke: Stroke): string => {
    if (stroke.points.length === 0) return "";
    if (stroke.points.length === 1) {
      return `M ${stroke.points[0].x - stroke.width/2} ${stroke.points[0].y} A ${stroke.width/2} ${stroke.width/2} 0 1 0 ${stroke.points[0].x + stroke.width/2} ${stroke.points[0].y} Z`;
    }
    
    // Draw thick stroke
    let path = `M ${stroke.points[0].x} ${stroke.points[0].y}`;
    for (let i = 1; i < stroke.points.length; i++) {
      path += ` L ${stroke.points[i].x} ${stroke.points[i].y}`;
    }
    return path;
  };

  // Check if a stroke is standard stamp or line
  const renderStrokeElement = (stroke: Stroke) => {
    if (stroke.isStamp && stroke.stampId) {
      const stampMeta = STAMPS.find(s => s.id === stroke.stampId);
      if (!stampMeta) return null;
      return (
        <path
          key={stroke.id}
          d={stampMeta.d}
          transform={`translate(${stroke.stampX}, ${stroke.stampY}) scale(${stroke.size}) rotate(${stroke.angle})`}
          fill={stroke.type === "positive" ? paperColor.hex : "#ffffff"}
          fillRule="evenodd"
          id={stroke.id}
        />
      );
    }

    return (
      <path
        key={stroke.id}
        d={renderFreehandPath(stroke)}
        fill="none"
        stroke={stroke.type === "positive" ? paperColor.hex : "#ffffff"}
        strokeWidth={stroke.width}
        strokeLinecap="round"
        strokeLinejoin="round"
        id={stroke.id}
      />
    );
  };

  // Compute transform parameters for different symmetry modes in layout
  // We use SVG <g> and <use> transformation replication
  const getSymmetryTransforms = () => {
    switch (symmetry) {
      case "vertical":
        // Symmetric axis at X=200. Flipped copy translates and scales -1 on X
        return [
          { transform: "translate(400, 0) scale(-1, 1)" }
        ];
      case "horizontal":
        // Symmetric axis at Y=200. Flipped copy translates and scales -1 on Y
        return [
          { transform: "translate(0, 400) scale(1, -1)" }
        ];
      case "quad":
        // Mirrors in X, Y, and both
        return [
          { transform: "translate(400, 0) scale(-1, 1)" }, // Right
          { transform: "translate(0, 400) scale(1, -1)" }, // Bottom
          { transform: "translate(400, 400) scale(-1, -1)" } // Opposite corner
        ];
      case "radial6":
        // Center of canvas is (200, 200). Draw 6 rotated slices (60 degrees each) with flipped mirrors
         return [
           { transform: "rotate(60, 200, 200)" },
           { transform: "rotate(120, 200, 200)" },
           { transform: "rotate(180, 200, 200)" },
           { transform: "rotate(240, 200, 200)" },
           { transform: "rotate(300, 200, 200)" },
           // Mirrored slices to make fold symmetric
           { transform: "translate(400, 0) scale(-1, 1) rotate(60, 200, 200)" },
           { transform: "translate(400, 0) scale(-1, 1) rotate(120, 200, 200)" },
           { transform: "translate(400, 0) scale(-1, 1) rotate(180, 200, 200)" },
           { transform: "translate(400, 0) scale(-1, 1) rotate(240, 200, 200)" },
           { transform: "translate(400, 0) scale(-1, 1) rotate(300, 200, 200)" },
           { transform: "translate(400, 0) scale(-1, 1)" }
         ];
      case "radial8":
        // Center is (200, 200). radial of 8 branches (45 deg) with flipped mirrors
        return [
          { transform: "rotate(45, 200, 200)" },
          { transform: "rotate(90, 200, 200)" },
          { transform: "rotate(135, 200, 200)" },
          { transform: "rotate(180, 200, 200)" },
          { transform: "rotate(225, 200, 200)" },
          { transform: "rotate(270, 200, 200)" },
          { transform: "rotate(315, 200, 200)" },
          // Flipped mirrors
          { transform: "translate(400, 0) scale(-1, 1) rotate(45, 200, 200)" },
          { transform: "translate(400, 0) scale(-1, 1) rotate(90, 200, 200)" },
          { transform: "translate(400, 0) scale(-1, 1) rotate(135, 200, 200)" },
          { transform: "translate(400, 0) scale(-1, 1) rotate(180, 200, 200)" },
          { transform: "translate(400, 0) scale(-1, 1) rotate(225, 200, 200)" },
          { transform: "translate(400, 0) scale(-1, 1) rotate(270, 200, 200)" },
          { transform: "translate(400, 0) scale(-1, 1) rotate(315, 200, 200)" },
          { transform: "translate(400, 0) scale(-1, 1)" }
        ];
      default:
        return [];
    }
  };

  // Compile full SVG code structure for direct user export
  const buildCompleteSvgString = (): string => {
    const activeColor = paperColor.hex;
    const basePaperType: string = "none";
    
    // Generate inner group content
    let innerGroupContent = "";
    
    // 1. Draw base shapes if needed
    if (basePaperType === "circle") {
      innerGroupContent += `<circle cx="200" cy="200" r="185" fill="${activeColor}15" stroke="${activeColor}" stroke-width="2" stroke-dasharray="4 4" />\n`;
    } else if (basePaperType === "square") {
      innerGroupContent += `<rect x="15" y="15" width="370" height="370" rx="10" fill="${activeColor}10" stroke="${activeColor}" stroke-width="2" stroke-dasharray="4 4" />\n`;
    }

    // 2. Render presetPaths
    presetPaths.forEach((path, idx) => {
      innerGroupContent += `<path d="${path.d}" fill="${activeColor}" fill-rule="${path.fillRule || 'evenodd'}" id="preset_path_${idx}" />\n`;
    });

    // 3. Render strokes
    strokes.forEach(stroke => {
      if (stroke.isStamp && stroke.stampId) {
        const stampMeta = STAMPS.find(s => s.id === stroke.stampId);
        if (stampMeta) {
          innerGroupContent += `<path d="${stampMeta.d}" transform="translate(${stroke.stampX}, ${stroke.stampY}) scale(${stroke.size}) rotate(${stroke.angle})" fill="${stroke.type === "positive" ? activeColor : "#ffffff"}" fill-rule="evenodd" />\n`;
        }
      } else {
        innerGroupContent += `<path d="${renderFreehandPath(stroke)}" fill="none" stroke="${stroke.type === "positive" ? activeColor : "#ffffff"}" stroke-width="${stroke.width}" stroke-linecap="round" stroke-linejoin="round" />\n`;
      }
    });

    const transforms = getSymmetryTransforms();
    let symmetricUses = "";
    transforms.forEach((tr, i) => {
      symmetricUses += `<use href="#original-half" transform="${tr.transform}" />\n`;
    });

    return `<?xml version="1.0" encoding="utf-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 400 400" style="background:#ffffff;">
  <style>
    .symmetry-line { stroke: ${activeColor}40; stroke-dasharray: 4 4; stroke-width: 1; }
  </style>
  <defs>
    <g id="original-half">
      ${innerGroupContent}
    </g>
  </defs>

  <!-- Background Layer -->
  <rect width="100%" height="100%" fill="#ffffff" />
  
  <!-- Symmetric Layout Structure -->
  <g id="full-artwork">
    <use href="#original-half" />
    ${symmetricUses}
  </g>

  ${showFoldLines ? `
  <!-- Fold Guide Lines -->
  ${symmetry === "vertical" ? `<line x1="200" y1="0" x2="200" y2="400" class="symmetry-line" />` : ""}
  ${symmetry === "horizontal" ? `<line x1="0" y1="200" x2="400" y2="200" class="symmetry-line" />` : ""}
  ${symmetry === "quad" ? `
    <line x1="200" y1="0" x2="200" y2="400" class="symmetry-line" />
    <line x1="0" y1="200" x2="400" y2="200" class="symmetry-line" />
  ` : ""}
  ${(symmetry === "radial6" || symmetry === "radial8") ? `
    <line x1="200" y1="0" x2="200" y2="400" class="symmetry-line" />
    <line x1="0" y1="200" x2="400" y2="200" class="symmetry-line" />
    <line x1="0" y1="0" x2="400" y2="400" class="symmetry-line" />
    <line x1="400" y1="0" x2="0" y2="400" class="symmetry-line" />
  ` : ""}
  ` : ""}
</svg>`;
  };

  const handleExportSvg = () => {
    const svgContent = buildCompleteSvgString();
    const blob = new Blob([svgContent], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Symmetry_Papercut_${artTitle.replace(/\s+/g, "_")}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="papercut-root" className="min-h-screen bg-stone-50 select-none pb-12 font-sans" style={{ background: "radial-gradient(circle at top right, #fff9f9 0%, #f5f5f4 80%, #eaeae9 100%)" }}>
      
      {/* 1. Glassmorphism Top Navigation */}
      <header id="studio-header" className="sticky top-0 z-40 h-16 w-full backdrop-blur-md bg-white/60 border-b border-stone-200/50 px-6 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-md transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            <Scissors id="cutting-logo-icon" className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-stone-800 font-serif">{t("header.title")}</h1>
              <span className="text-[11px] bg-red-50 text-red-600 border border-red-200/60 font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Symmetry Papercut
              </span>
            </div>
            <p className="text-[10px] text-stone-400 font-mono tracking-widest uppercase">Traditional Craft Co-Creation Suite</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Mode Toggle Switch */}
          <div className="flex items-center bg-stone-100 rounded-full p-1 border border-stone-200/60">
            <button
              id="mode-pro-btn"
              onClick={() => {
                setAppMode("pro");
                // Reset lazy mode state
                setLazyResult(null);
                setLazyError(null);
                setLazyPrompt("");
                setLazyUploadedImageBase64(null);
                setLazyUploadedImageMime(null);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                appMode === "pro"
                  ? "bg-red-600 text-white shadow-sm"
                  : "text-stone-500 hover:text-stone-700"
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              {t("header.modePro")}
            </button>
            <button
              id="mode-lazy-btn"
              onClick={() => {
                setAppMode("lazy");
                // Reset pro mode drawing state
                setStrokes([]);
                setUndoStack([]);
                setRedoStack([]);
                setSelectedStamp(null);
                setCurrentTool("brush");
                // Initialize lazy result from current active entry
                if (activeEntry && !lazyResult) {
                  setLazySymmetry(activeEntry.symmetry);
                  setLazyResult({
                    title: activeEntry.name,
                    description: activeEntry.symbolism,
                    halfPaths: activeEntry.halfPaths,
                    foldingGuide: getFoldingGuide(activeEntry.symmetry),
                    cuttingGuide: getCuttingGuide(activeEntry.symmetry, activeEntry.halfPaths.length)
                  });
                }
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                appMode === "lazy"
                  ? "bg-amber-500 text-white shadow-sm"
                  : "text-stone-500 hover:text-stone-700"
              }`}
            >
              <Wand2 className="w-3.5 h-3.5" />
              {t("header.modeLazy")}
            </button>
          </div>

          {/* Quick Stats or status indicators */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-100 border border-stone-200/40 text-xs text-stone-500 font-medium">
            <span className={`w-2.5 h-2.5 rounded-full ${hasServerCheck ? "bg-green-500" : "bg-amber-400"}`}></span>
            {t("header.aiAssistant")} {hasServerCheck ? t("header.aiOnline") : t("header.aiOffline")}
          </div>

          {/* Language Switch Button */}
          <button
            id="lang-switch-btn"
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-stone-200 hover:bg-stone-50 text-xs font-bold text-stone-600 hover:text-stone-800 transition-all cursor-pointer shadow-sm"
            title={lang === "zh" ? "Switch to English" : "切换到中文"}
          >
            <Globe className="w-3.5 h-3.5" />
            {t("header.langSwitch")}
          </button>

          <button
            id="export-svg-btn"
            onClick={appMode === "pro" ? handleExportSvg : handleLazyExportSvg}
            disabled={appMode === "lazy" ? !lazyResult : (presetPaths.length === 0 && strokes.length === 0)}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 active:transform active:scale-95 text-white text-xs font-bold rounded-full shadow-lg shadow-red-200 hover:shadow-red-300/50 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4 text-white" />
            {t("header.exportSvg")}
          </button>
        </div>
      </header>

      {/* 2. Main Studio Workspace Layout */}
      {appMode === "pro" ? (
      <main id="studio-workspace" className="max-w-7xl mx-auto px-4 md:px-6 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT WORKSPACE SIDEBAR - Controls & Tools (lg:col-span-4) */}
        <div id="controls-panel-col" className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Preset Masterpieces Selectors */}
          <div id="encyclopedia-card" className="backdrop-blur-xl bg-white/70 border border-white/80 p-5 rounded-3xl shadow-lg shadow-stone-200/40">
            <div className="flex items-center justify-between mb-3 border-b border-stone-200/10 pb-2">
              <p className="text-[11px] font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> {t("encyclopedia.title")}
              </p>
              <span className="text-[10px] text-stone-500 font-serif">{ENCYCLOPEDIA.length} {t("encyclopedia.count")}</span>
            </div>
            {/* Search Input */}
            <div className="relative mb-3">
              <input
                id="encyclopedia-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("encyclopedia.searchPlaceholder")}
                className="w-full bg-white/80 border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all"
              />
            </div>
            {/* Category filter + List */}
            <div className="max-h-[320px] overflow-y-auto space-y-1.5 pr-1">
              {ENCYCLOPEDIA
                .filter(e => {
                  if (!searchQuery.trim()) return true;
                  const q = searchQuery.toLowerCase();
                  return e.name.includes(q) || e.nameEn.toLowerCase().includes(q) || e.keywords.some(k => k.toLowerCase().includes(q));
                })
                .map((entry) => (
                <button
                  key={entry.id}
                  id={`entry-btn-${entry.id}`}
                  onClick={() => loadEntry(entry)}
                  className={`w-full p-2.5 rounded-xl flex items-center gap-3 text-left border transition-all cursor-pointer ${
                    activeEntry?.id === entry.id
                      ? "bg-amber-50 border-amber-300/80 shadow-inner"
                      : "bg-white/40 border-stone-200/60 hover:bg-white hover:border-stone-300"
                  }`}
                >
                  {/* Mini preview */}
                  <div className="w-10 h-10 bg-white rounded-lg border border-stone-100 flex items-center justify-center shrink-0 overflow-hidden">
                    <svg viewBox="0 0 400 400" className="w-full h-full">
                      <defs>
                        <g id={`mini-${entry.id}`}>
                          {entry.halfPaths.slice(0, 3).map((p, i) => (
                            <path key={i} d={p.d} fill="#dc2626" fillRule={p.fillRule || "evenodd"} />
                          ))}
                        </g>
                      </defs>
                      <use href={`#mini-${entry.id}`} />
                      <use href={`#mini-${entry.id}`} transform="translate(400, 0) scale(-1, 1)" />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-xs font-bold ${activeEntry?.id === entry.id ? "text-amber-700" : "text-stone-700"}`}>
                        {lang === "en" ? entry.nameEn : entry.name}
                      </span>
                      <span className="text-[9px] text-stone-400 font-mono">{lang === "en" ? entry.name : entry.nameEn}</span>
                    </div>
                    <p className="text-[10px] text-stone-400 truncate mt-0.5">{getSymbolism(entry)}</p>
                  </div>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold shrink-0 ${
                    entry.category === "bird" ? "bg-sky-50 text-sky-600" :
                    entry.category === "animal" ? "bg-amber-50 text-amber-600" :
                    entry.category === "fish" ? "bg-blue-50 text-blue-600" :
                    entry.category === "insect" ? "bg-lime-50 text-lime-600" :
                    "bg-green-50 text-green-600"
                  }`}>
                    {entry.category === "bird" ? t("encyclopedia.catBird") : entry.category === "animal" ? t("encyclopedia.catAnimal") : entry.category === "fish" ? t("encyclopedia.catFish") : entry.category === "insect" ? t("encyclopedia.catInsect") : t("encyclopedia.catPlant")}
                  </span>
                </button>
              ))}
              {ENCYCLOPEDIA.filter(e => {
                if (!searchQuery.trim()) return true;
                const q = searchQuery.toLowerCase();
                return e.name.includes(q) || e.nameEn.toLowerCase().includes(q) || e.keywords.some(k => k.toLowerCase().includes(q));
              }).length === 0 && searchQuery.trim() && (
                <p className="text-xs text-stone-400 text-center py-4">{t("encyclopedia.notFound")}</p>
              )}
            </div>
          </div>

          {/* Interactive Symmetry Mode Configurator */}
          <div id="symmetry-card" className="backdrop-blur-xl bg-white/70 border border-white/80 p-5 rounded-3xl shadow-lg shadow-stone-200/40 flex flex-col gap-4">
            <p className="text-[11px] font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5" /> {t("symmetry.title")}
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-2">
              {[
                { id: "vertical", label: t("symmetry.vertical"), desc: t("symmetry.verticalDesc") },
                { id: "horizontal", label: t("symmetry.horizontal"), desc: t("symmetry.horizontalDesc") },
                { id: "quad", label: t("symmetry.quad"), desc: t("symmetry.quadDesc") },
                { id: "radial6", label: t("symmetry.radial6"), desc: t("symmetry.radial6Desc") },
                { id: "radial8", label: t("symmetry.radial8"), desc: t("symmetry.radial8Desc") },
              ].map((sym) => (
                <button
                  key={sym.id}
                  id={`sym-btn-${sym.id}`}
                  onClick={() => setSymmetry(sym.id as SymmetryType)}
                  className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1 transition-all ${
                    symmetry === sym.id
                      ? "bg-orange-50/50 border-orange-300/80 text-orange-700 shadow-sm"
                      : "bg-white/40 border-stone-200/60 hover:bg-white hover:border-stone-300 text-stone-600"
                  }`}
                >
                  <div className="flex items-center justify-center gap-1">
                    {sym.id === "vertical" && <div className="w-1.5 h-6 bg-red-600 rounded"></div>}
                    {sym.id === "horizontal" && <div className="w-6 h-1.5 bg-red-600 rounded"></div>}
                    {sym.id === "quad" && (
                      <div className="grid grid-cols-2 gap-0.5">
                        <div className="w-2.5 h-2.5 bg-red-600 rounded-sm"></div>
                        <div className="w-2.5 h-2.5 bg-red-600 rounded-sm"></div>
                        <div className="w-2.5 h-2.5 bg-red-600 rounded-sm"></div>
                        <div className="w-2.5 h-2.5 bg-red-600 rounded-sm"></div>
                      </div>
                    )}
                    {sym.id.startsWith("radial") && (
                      <div className="w-5 h-5 rounded-full border-2 border-dashed border-red-600 flex items-center justify-center text-[9px] font-bold text-red-600">
                        {sym.id === "radial6" ? "6" : "8"}
                      </div>
                    )}
                  </div>
                  <span className="text-[11px] font-bold mt-1">{sym.label}</span>
                  <span className="text-[8px] text-stone-400 font-mono italic">{sym.desc}</span>
                </button>
              ))}
            </div>

            {/* Display status or info of Symmetry lines */}
            <div id="symmetry-info" className="p-3 bg-stone-100/60 rounded-2xl border border-stone-200/40 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-stone-500 shrink-0 mt-0.5" />
              <p className="text-[11px] text-stone-500 leading-relaxed font-sans">
                {symmetry === "vertical" && t("symmetry.hintVertical")}
                {symmetry === "horizontal" && t("symmetry.hintHorizontal")}
                {symmetry === "quad" && t("symmetry.hintQuad")}
                {symmetry === "radial6" && t("symmetry.hintRadial6")}
                {symmetry === "radial8" && t("symmetry.hintRadial8")}
              </p>
            </div>
          </div>

          {/* Paper Material Color Selector */}
          <div id="material-card" className="backdrop-blur-xl bg-white/70 border border-white/80 p-5 rounded-3xl shadow-lg shadow-stone-200/40">
            <p className="text-[11px] font-bold text-stone-400 uppercase tracking-widest mb-3">{t("paper.title")}</p>
            <div className="flex flex-wrap gap-2.5">
              {PAPER_COLORS.map((col) => (
                <button
                  key={col.id}
                  id={`color-btn-${col.id}`}
                  onClick={() => setPaperColor(col)}
                  className={`w-9 h-9 rounded-full ${col.bg} relative transition-all duration-300 ring-offset-2 hover:scale-110 cursor-pointer ${
                    paperColor.id === col.id ? "ring-2 ring-stone-900 shadow-md scale-105" : "hover:shadow-sm"
                  }`}
                  title={col.name}
                >
                  {paperColor.id === col.id && (
                    <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-xs">
                      ✓
                    </span>
                  )}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-stone-400 mt-2 font-serif italic">{t("paper.currentChoice")}{lang === "en" ? getColorName(paperColor.id) : paperColor.name}</p>
          </div>

          {/* Toggle options & view variables */}
          <div id="rendering-settings-card" className="backdrop-blur-xl bg-white/70 border border-white/80 p-5 rounded-3xl shadow-lg shadow-stone-200/40 flex flex-col gap-3.5">
            <p className="text-[11px] font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1">
              <Settings className="w-3.5 h-3.5" /> {t("view.title")}
            </p>

            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-stone-600 flex items-center gap-1.5">
                <Grid className="w-4 h-4 text-stone-400" /> {t("view.showGrid")}
              </span>
              <button
                id="toggle-grid-btn"
                onClick={() => setShowGrid(!showGrid)}
                className={`w-10 h-5 rounded-full relative transition-colors ${showGrid ? "bg-red-500" : "bg-stone-200"}`}
              >
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${showGrid ? "right-0.5" : "left-0.5"}`} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-stone-600 flex items-center gap-1.5">
                <Scissors className="w-4 h-4 text-stone-400" /> {t("view.showFoldLines")}
              </span>
              <button
                id="toggle-foldlines-btn"
                onClick={() => setShowFoldLines(!showFoldLines)}
                className={`w-10 h-5 rounded-full relative transition-colors ${showFoldLines ? "bg-red-500" : "bg-stone-200"}`}
              >
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${showFoldLines ? "right-0.5" : "left-0.5"}`} />
              </button>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-medium text-stone-600">{t("view.shadowLabel")}</label>
                <span className="text-xs font-mono text-stone-400 font-bold">{paperShadow}px</span>
              </div>
              <input
                id="shadow-range-slider"
                type="range"
                min="0"
                max="24"
                step="1"
                value={paperShadow}
                onChange={(e) => setPaperShadow(parseInt(e.target.value))}
                className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-red-600"
              />
            </div>
          </div>

        </div>

        {/* CENTER INTERACTIVE WORKSPACE (lg:col-span-8) */}
        <div id="workspace-center-col" className="lg:col-span-8 flex flex-col gap-6">

          {/* App Instruction Banner */}
          <div id="intro-banner" className="backdrop-blur-xl bg-white/40 border border-white/60 p-4 rounded-3xl flex items-start gap-4">
            <div className="p-3 bg-red-100/50 rounded-2xl shrink-0">
              <Sparkles className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-stone-800">
                {t("banner.theme")} {artTitle}
              </h2>
              <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                {artDesc}
              </p>
            </div>
          </div>
          
          {/* Main Side-by-Side Drawing & Mirroring Panels */}
          <div id="dual-stage-split" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* WORKPAYNE LEFT: The Original Draft Editor (X ∈ 0-200) */}
            <div id="draft-stage-frame" className="backdrop-blur-xl bg-white/65 border border-white/80 rounded-[2rem] shadow-xl p-5 flex flex-col items-center">
              <div className="w-full flex items-center justify-between mb-3 border-b border-stone-200/20 pb-2">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1 text-red-600">
                  {t("draft.title")}
                </span>
                <span className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded font-mono">X: 0〜200</span>
              </div>

              {/* Drawing Interactive Canvas */}
              <div 
                id="drawing-surface-wrap" 
                className="relative bg-white rounded-2xl border border-stone-200/50 flex items-center justify-center overflow-hidden cursor-crosshair shadow-inner"
                style={{ width: "240px", height: "360px" }}
              >
                {/* SVG helper layout for grid lines */}
                {showGrid && (
                  <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ backgroundImage: "radial-gradient(#d4d4d4 1px, transparent 1px)", backgroundSize: "16px 16px" }}></div>
                )}

                {/* Main active symmetry axis guide */}
                {showFoldLines && (
                  <div className="absolute right-0 h-full w-[1.5px] bg-red-500/50 border-r border-dashed border-red-700/40 z-20" title={t("draft.foldAxis")}></div>
                )}

                <svg
                  ref={drawingCanvasRef}
                  id="drawing-svg-canvas"
                  viewBox="0 0 200 400"
                  className="w-full h-full relative z-10"
                  onMouseDown={handlePointerDown}
                  onMouseMove={handlePointerMove}
                  onMouseUp={handlePointerUp}
                  onMouseLeave={handlePointerUp}
                  onTouchStart={handlePointerDown}
                  onTouchMove={handlePointerMove}
                  onTouchEnd={handlePointerUp}
                >
                  {/* Preset background helper */}

                  {/* Render Preset vector paths */}
                  {presetPaths.map((path, index) => (
                    <path
                      key={`preset-p-${index}`}
                      d={path.d}
                      fill={paperColor.hex}
                      fillRule={path.fillRule || "evenodd"}
                      className="transition-colors duration-200"
                    />
                  ))}

                  {/* Render all past strokes */}
                  {strokes.map((stroke) => renderStrokeElement(stroke))}

                  {/* Visual preview of placement stamp if stamp tool is active */}
                  {selectedStamp && (
                    <g 
                      id="stamp-transform-preview"
                      transform={`translate(${stampX}, ${stampY}) scale(${stampScale}) rotate(${stampRotation})`}
                      className="opacity-60 pointer-events-none"
                    >
                      <path 
                        d={selectedStamp.d} 
                        fill={currentTool === "cutter" ? "#dddddd" : paperColor.hex} 
                        stroke="#dc2626" 
                        strokeWidth={1} 
                        strokeDasharray="2 2"
                      />
                      <circle cx="0" cy="0" r="4" fill="red"/>
                      <line x1="-15" y1="0" x2="15" y2="0" stroke="red" strokeWidth="0.5"/>
                      <line x1="0" y1="-15" x2="0" y2="15" stroke="red" strokeWidth="0.5"/>
                    </g>
                  )}
                </svg>

                {/* Empty state nudge */}
                {strokes.length === 0 && presetPaths.length === 0 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none text-stone-400 select-none">
                    <Paintbrush className="w-8 h-8 text-stone-300 mb-2 animate-bounce" />
                    <p className="text-xs font-semibold">{t("draft.drawHere")}</p>
                    <p className="text-[10px] text-stone-400 mt-1">{t("draft.dragHint")}</p>
                  </div>
                )}
              </div>

              {/* Drawing Toolbar Overlay */}
              <div id="drawing-tab-tools" className="w-full mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
                <div className="flex gap-1.5 bg-stone-100 p-1 rounded-full border border-stone-200/40">
                  <button
                    id="tool-brush-btn"
                    onClick={() => {
                      setCurrentTool("brush");
                      setSelectedStamp(null);
                    }}
                    title={t("tool.brush")}
                    className={`p-2 rounded-full transition-all cursor-pointer ${
                      currentTool === "brush" ? "bg-red-600 text-white shadow-sm" : "text-stone-500 hover:text-stone-800"
                    }`}
                  >
                    <Paintbrush className="w-4 h-4" />
                  </button>
                  <button
                    id="tool-cutter-btn"
                    onClick={() => {
                      setCurrentTool("cutter");
                      setSelectedStamp(null);
                    }}
                    title={t("tool.cutter")}
                    className={`p-2 rounded-full transition-all cursor-pointer ${
                      currentTool === "cutter" ? "bg-stone-800 text-white shadow-sm" : "text-stone-500 hover:text-stone-800"
                    }`}
                  >
                    <Scissors className="w-4 h-4" />
                  </button>
                  <button
                    id="tool-eraser-btn"
                    onClick={() => {
                      setCurrentTool("eraser");
                      setSelectedStamp(null);
                    }}
                    title={t("tool.eraser")}
                    className={`p-2 rounded-full transition-all cursor-pointer ${
                      currentTool === "eraser" ? "bg-yellow-500 text-white shadow-sm" : "text-stone-500 hover:text-stone-800"
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex gap-1.5">
                  <button
                    id="action-undo-btn"
                    onClick={handleUndo}
                    disabled={undoStack.length === 0}
                    className="p-2 bg-white border border-stone-200 rounded-full text-stone-500 hover:text-stone-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    title={t("tool.undo")}
                  >
                    <Undo className="w-4 h-4" />
                  </button>
                  <button
                    id="action-redo-btn"
                    onClick={handleRedo}
                    disabled={redoStack.length === 0}
                    className="p-2 bg-white border border-stone-200 rounded-full text-stone-500 hover:text-stone-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    title={t("tool.redo")}
                  >
                    <Redo className="w-4 h-4" />
                  </button>
                  <button
                    id="action-clear-btn"
                    onClick={handleClear}
                    className="p-2 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 rounded-full transition-colors cursor-pointer"
                    title={t("tool.clear")}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Precise slider for brush/cutter size */}
              <div className="w-full mt-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">{t("tool.strokeSize")}</span>
                  <span className="text-[10px] font-mono font-bold text-stone-600">{brushWidth}px</span>
                </div>
                <input
                  id="brush-width-slider"
                  type="range"
                  min="2"
                  max="35"
                  value={brushWidth}
                  onChange={(e) => setBrushWidth(parseInt(e.target.value))}
                  className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                />
              </div>

            </div>

            {/* WORKPAYNE RIGHT: The Complete Mirrored Symmetric Preview */}
            <div id="artistic-stage-frame" className="backdrop-blur-xl bg-white/45 border border-white/85 rounded-[2.5rem] shadow-2xl p-5 flex flex-col items-center justify-between">
              <div className="w-full flex items-center justify-between mb-3 border-b border-stone-200/20 pb-2">
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1 text-amber-600">
                  {t("preview.title")}
                </span>
                <span className="px-2.5 py-0.5 bg-red-600 text-white rounded-full text-[9px] font-bold uppercase tracking-widest font-mono">
                  {symmetry}
                </span>
              </div>

              {/* Render viewport area for double canvas reflection */}
              <div id="preview-art-display" className="relative flex items-center justify-center p-6" style={{ width: "100%", height: "360px" }}>
                
                {/* Physical Fold Lines overlay (Dashed guide on the finished preview) */}
                {showFoldLines && (
                  <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">
                    {/* Vertical axis line */}
                    {(symmetry === "vertical" || symmetry === "quad" || symmetry.startsWith("radial")) && (
                      <div className="absolute h-full w-[1.2px] bg-red-400/20 border-r border-dashed border-red-600/30"></div>
                    )}
                    {/* Horizontal axis line */}
                    {(symmetry === "horizontal" || symmetry === "quad" || symmetry.startsWith("radial")) && (
                      <div className="absolute w-full h-[1.2px] bg-red-400/20 border-b border-dashed border-red-600/30"></div>
                    )}
                    {/* Diagonal left-to-right */}
                    {symmetry.startsWith("radial") && (
                      <div className="absolute w-[141%] h-[1.2px] bg-red-400/20 border-b border-dashed border-red-600/30 transform rotate-45"></div>
                    )}
                    {/* Diagonal right-to-left */}
                    {symmetry.startsWith("radial") && (
                      <div className="absolute w-[141%] h-[1.2px] bg-red-400/20 border-b border-dashed border-red-600/30 transform -rotate-45 font-sans"></div>
                    )}
                  </div>
                )}

                {/* Rendered Symmetric Workpiece utilizing original half + <use> tags */}
                <div 
                  id="preview-paper"
                  className="flex items-center justify-center transition-all duration-300"
                  style={{
                    filter: `drop-shadow(0px ${paperShadow}px ${paperShadow * 1.5}px rgba(0,0,0,0.18))`
                  }}
                >
                  <svg
                    id="symmetric-svg-preview"
                    viewBox="0 0 400 400"
                    className="w-[280px] h-[280px] md:w-[320px] md:h-[320px]"
                  >
                    <defs>
                      <g id="draft-half-graphics">
                        {/* 1. Base guidelines */}
                        {activeEntry?.category === "fish" && (
                          <circle cx="200" cy="200" r="185" fill={`${paperColor.hex}15`} stroke={paperColor.hex} strokeWidth="1" strokeDasharray="3 3"/>
                        )}

                        {/* 2. Preset vectors */}
                        {presetPaths.map((path, index) => (
                          <path
                            key={`mirr-p-${index}`}
                            d={path.d}
                            fill={paperColor.hex}
                            fillRule={path.fillRule || "evenodd"}
                          />
                        ))}

                        {/* 3. Freehand & stamp vectors */}
                        {strokes.map((stroke) => {
                          if (stroke.isStamp && stroke.stampId) {
                            const stampMeta = STAMPS.find(s => s.id === stroke.stampId);
                            if (stampMeta) {
                              return (
                                <path
                                  key={`mirr-st-${stroke.id}`}
                                  d={stampMeta.d}
                                  transform={`translate(${stroke.stampX}, ${stroke.stampY}) scale(${stroke.size}) rotate(${stroke.angle})`}
                                  fill={stroke.type === "positive" ? paperColor.hex : "#ffffff"}
                                  fillRule="evenodd"
                                />
                              );
                            }
                          }
                          return (
                            <path
                              key={`mirr-sk-${stroke.id}`}
                              d={renderFreehandPath(stroke)}
                              fill="none"
                              stroke={stroke.type === "positive" ? paperColor.hex : "#ffffff"}
                              strokeWidth={stroke.width}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          );
                        })}
                      </g>
                    </defs>

                    {/* Rendering symmetric patterns */}
                    <g id="mirrored-groups-renderer">
                      {/* Original painted left half */}
                      <use href="#draft-half-graphics" />
                      
                      {/* Mirrored replication definitions */}
                      {getSymmetryTransforms().map((trans, idx) => (
                        <use key={`mirror-u-${idx}`} href="#draft-half-graphics" transform={trans.transform} />
                      ))}
                    </g>
                  </svg>
                </div>

              </div>

              {/* Status Nudge & Guide Indicator */}
              <div id="artistic-footer" className="w-full flex items-center justify-between border-t border-stone-100 pt-3 text-stone-400">
                <span className="text-[10px] font-serif italic text-stone-500 font-bold">{t("preview.footerLabel")}</span>
                <span className="flex items-center gap-1 text-[10px] text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded-full border border-green-200/50">
                  <Check className="w-3 h-3 text-green-600" /> {t("preview.vectorAligned")}
                </span>
              </div>

            </div>

          </div>

          {/* STAMP MOTIF SELECTION PALETTE (Active when stamp tool is clicked, or always visible for fun!) */}
          <div id="stamp-catalog-card" className="backdrop-blur-xl bg-white/70 border border-white/80 p-5 rounded-3xl shadow-lg shadow-stone-200/40">
            <div className="flex items-center justify-between mb-3 border-b border-stone-200/10 pb-2">
              <p className="text-[11px] font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" /> {t("stamp.sectionTitle")}
              </p>
              {selectedStamp && (
                <span className="text-[10px] bg-red-50 text-red-600 px-2 py-0.5 rounded font-mono">
                  {t("stamp.selected")} {selectedStamp.name}
                </span>
              )}
            </div>

            {/* List of Motif Stamps */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
              {STAMPS.map((stamp) => (
                <button
                  key={stamp.id}
                  id={`stamp-opt-${stamp.id}`}
                  onClick={() => handleSelectStamp(stamp)}
                  className={`p-2 rounded-2xl flex flex-col items-center justify-between hover:scale-105 transition-all text-center border-2 border-dashed ${
                    selectedStamp?.id === stamp.id
                      ? "bg-red-50/50 border-red-500 shadow-sm"
                      : "bg-white/30 border-stone-200/50 hover:bg-white hover:border-stone-300"
                  }`}
                  title={`${t("stamp.placeHint")} ${stamp.name}`}
                >
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-red-600 filter drop-shadow-sm">
                    <path d={stamp.iconSvg} fill="currentColor" fillRule="evenodd" />
                  </svg>
                  <span className="text-[9px] text-stone-600 truncate w-full mt-1.5 font-sans font-medium">
                    {lang === "en" ? getStampName(stamp.id) : stamp.name.split(" ")[0]}
                  </span>
                </button>
              ))}
            </div>

            {/* Stamp Interactive Sliders (Rendered only when active) */}
            {selectedStamp && (
              <div id="stamp-sliders-overlay" className="mt-4 p-4 bg-orange-50/20 border border-orange-200/60 rounded-2xl flex flex-col gap-3">
                <div className="flex items-center justify-between pb-1.5 border-b border-orange-200/20">
                  <span className="text-xs font-bold text-orange-800 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-orange-600" /> {t("stamp.settingsTitle")}
                  </span>
                  <div className="flex gap-2">
                    <button
                      id="stamp-confirm-btn"
                      onClick={applyStampToCanvas}
                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white font-bold text-[11px] rounded-full shadow transition-all cursor-pointer"
                    >
                      {t("stamp.placeBtn")}
                    </button>
                    <button
                      id="stamp-cancel-btn"
                      onClick={() => setSelectedStamp(null)}
                      className="px-3 py-1 bg-white border border-stone-200 text-stone-500 hover:text-stone-700 font-bold text-[11px] rounded-full transition-all cursor-pointer"
                    >
                      {t("stamp.cancelBtn")}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <div className="flex justify-between items-center mb-1 text-[11px]">
                      <span className="text-stone-600 font-medium font-sans">{t("stamp.rotate")}</span>
                      <span className="font-mono text-stone-500 font-bold">{stampRotation}°</span>
                    </div>
                    <input
                      id="stamp-rotate-slider"
                      type="range"
                      min="-180"
                      max="180"
                      value={stampRotation}
                      onChange={(e) => setStampRotation(parseInt(e.target.value))}
                      className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1 text-[11px]">
                      <span className="text-stone-600 font-medium">{t("stamp.scale")}</span>
                      <span className="font-mono text-stone-500 font-bold">{Math.round(stampScale * 100)}%</span>
                    </div>
                    <input
                      id="stamp-scale-slider"
                      type="range"
                      min="30"
                      max="250"
                      value={Math.round(stampScale * 100)}
                      onChange={(e) => setStampScale(parseInt(e.target.value) / 100)}
                      className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1 text-[11px]">
                      <span className="text-stone-600 font-medium">{t("stamp.xOffset")}</span>
                      <span className="font-mono text-stone-500 font-bold">{stampX}</span>
                    </div>
                    <input
                      id="stamp-x-slider"
                      type="range"
                      min="0"
                      max="200"
                      value={stampX}
                      onChange={(e) => setStampX(parseInt(e.target.value))}
                      className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1 text-[11px]">
                      <span className="text-stone-600 font-medium">{t("stamp.yOffset")}</span>
                      <span className="font-mono text-stone-500 font-bold">{stampY}</span>
                    </div>
                    <input
                      id="stamp-y-slider"
                      type="range"
                      min="0"
                      max="400"
                      value={stampY}
                      onChange={(e) => setStampY(parseInt(e.target.value))}
                      className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                    />
                  </div>
                </div>

                <p className="text-[10px] text-stone-400 italic font-sans">
                  {t("stamp.tip")}
                </p>
              </div>
            )}
          </div>

          {/* AI CO-CREATION MASTER GENERATOR PANEL */}
          <div id="ai-generator-panel-card" className="backdrop-blur-xl bg-stone-900 text-stone-100 p-6 rounded-[2.5rem] shadow-xl relative overflow-hidden">
            {/* Glowing ambient lights */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-600/10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-red-500 animate-spin" />
                <h3 className="text-base font-bold font-serif text-white">
                  {t("ai.title")}
                </h3>
                <span className="text-[10px] bg-red-900/40 text-red-400 border border-red-500/30 px-2 py-0.5 rounded font-mono uppercase">
                  Powered by Gemini 3.5
                </span>
              </div>
              <p className="text-xs text-stone-400 mb-5 leading-relaxed font-sans">
                {t("ai.desc")}
              </p>

              {/* Input grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                
                {/* 1. Prompt Text input */}
                <div className="md:col-span-8 flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    {t("ai.promptLabel")}
                  </label>
                  <textarea
                    id="ai-prompt-input"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={t("ai.promptPlaceholder")}
                    rows={3}
                    className="w-full bg-stone-800/80 border border-stone-700 rounded-2xl p-3 text-xs text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-red-500 transition-all font-sans"
                  />
                  
                  {/* Quick recommendations pills */}
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {[
                      t("ai.pill1"),
                      t("ai.pill2"),
                      t("ai.pill3"),
                      t("ai.pill4"),
                      t("ai.pill5")
                    ].map((pillText) => (
                      <button
                        key={pillText}
                        id={`pill-${pillText}`}
                        onClick={() => setPrompt(pillText)}
                        className="text-[10px] px-2.5 py-1 rounded-full bg-stone-800 hover:bg-stone-700/80 text-stone-300 border border-stone-700 transition-colors cursor-pointer"
                      >
                        {pillText}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Photo upload container */}
                <div className="md:col-span-4 flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                    {t("ai.imageLabel")}
                  </label>
                  
                  {/* Container with drag / click action */}
                  <div 
                    id="image-drop-area"
                    onClick={triggerUploadClick}
                    className={`flex-1 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-3 text-center cursor-pointer transition-all ${
                      uploadedImageBase64 
                        ? "bg-red-950/20 border-red-500/80 text-white" 
                        : "bg-stone-800/50 border-stone-700 hover:bg-stone-800 text-stone-400"
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      id="ai-file-upload-input"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />

                    {uploadedImageBase64 ? (
                      <div className="flex flex-col items-center gap-1.5">
                        <img 
                          src={`data:${uploadedImageMime || "image/png"};base64,${uploadedImageBase64}`} 
                          alt="Uploaded ref" 
                          className="max-h-16 max-w-full rounded border border-stone-700/80 object-contain shadow-sm"
                        />
                        <button 
                          id="clear-uploaded-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            clearUploadedImage();
                          }}
                          className="text-[9px] text-red-400 hover:text-red-300 hover:underline"
                        >
                          {t("ai.removeImage")}
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <Upload className="w-5 h-5 text-stone-400 mb-1" />
                        <span className="text-[10px] font-bold leading-tight">{t("ai.uploadClick")}</span>
                        <span className="text-[8px] text-stone-500 mt-1 leading-none">{t("ai.uploadFormats")}</span>
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Execute generation buttons layer */}
              <div id="ai-actions" className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-t border-stone-800 mt-5 pt-4 gap-4">
                <div className="text-[10px] text-stone-500 leading-tight">
                  {isAiGenerating ? (
                    <span className="text-red-400 font-semibold animate-pulse block">
                      {t("ai.generating")}
                    </span>
                  ) : (
                    <span>
                      {t("ai.tip")}
                    </span>
                  )}
                </div>

                <button
                  id="run-ai-generate-btn"
                  onClick={handleAiGenerate}
                  disabled={isAiGenerating || (!prompt && !uploadedImageBase64)}
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs rounded-full shadow-lg shadow-red-900/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {isAiGenerating ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      {t("ai.generatingShort")}
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-white" />
                      {t("ai.startBtn")}
                    </>
                  )}
                </button>
              </div>

              {/* AI Error Notification Banner */}
              {aiError && (
                <div id="ai-error-banner" className="mt-4 p-3 bg-red-950/40 border border-red-500/20 rounded-xl text-red-200 text-xs">
                  <p className="font-bold">{t("ai.errorTitle")}</p>
                  <p className="mt-1 text-red-300/90 leading-relaxed font-sans">{aiError}</p>
                </div>
              )}

            </div>
          </div>

          {/* PRINTING & FOLDING PHYSICAL TUTORIAL ACCORDION */}
          <div id="tutorial-card" className="backdrop-blur-xl bg-white/70 border border-white/80 p-5 rounded-3xl shadow-lg shadow-stone-200/40">
            <h4 className="text-xs font-bold text-stone-800 flex items-center gap-1.5 mb-2.5 font-serif border-b border-stone-200/20 pb-1.5">
              <HelpCircle className="w-4 h-4 text-red-600" /> {t("tutorial.title")}
            </h4>
            <ol className="text-xs text-stone-500 space-y-2 list-decimal list-inside font-sans leading-relaxed">
              <li>
                <strong>{t("tutorial.step1Title")}</strong>: {t("tutorial.step1Desc")}
              </li>
              <li>
                <strong>{t("tutorial.step2Title")}</strong>:
                {t("tutorial.step2Desc")}
                <ul className="pl-6 list-disc text-[11px] text-stone-400 mt-1">
                  <li>{t("tutorial.fold1")}</li>
                  <li>{t("tutorial.fold2")}</li>
                  <li>{t("tutorial.fold3")}</li>
                </ul>
              </li>
              <li>
                <strong>{t("tutorial.step3Title")}</strong>：
                {t("tutorial.step3Desc")}
              </li>
              <li>
                <strong>{t("tutorial.step4Title")}</strong>: {t("tutorial.step4Desc")}
              </li>
            </ol>
          </div>

        </div>

      </main>
      ) : (
      /* ====== LAZY MODE ====== */
      <main id="lazy-workspace" className="max-w-4xl mx-auto px-4 md:px-6 mt-6 flex flex-col gap-6">

        {/* Lazy Mode Hero Banner */}
        <div className="backdrop-blur-xl bg-gradient-to-r from-amber-50/80 to-red-50/80 border border-amber-200/60 p-6 rounded-3xl shadow-lg flex items-start gap-4">
          <div className="p-3 bg-amber-100/60 rounded-2xl shrink-0">
            <Wand2 className="w-7 h-7 text-amber-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-stone-800 font-serif">{t("lazy.heroTitle")}</h2>
            <p className="text-xs text-stone-500 mt-1 leading-relaxed">
              {t("lazy.heroDesc")}
            </p>
          </div>
        </div>

        {/* Encyclopedia Quick Select */}
        <div className="backdrop-blur-xl bg-white/70 border border-white/80 p-5 rounded-3xl shadow-lg shadow-stone-200/40">
          <div className="flex items-center justify-between mb-3 border-b border-stone-200/10 pb-2">
            <p className="text-[11px] font-bold text-stone-400 uppercase tracking-widest flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> {t("encyclopedia.title")}
            </p>
            <span className="text-[10px] text-stone-500 font-serif">{ENCYCLOPEDIA.length} {t("encyclopedia.count")}</span>
          </div>
          {/* Search Input */}
          <div className="relative mb-3">
            <input
              id="lazy-encyclopedia-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("encyclopedia.searchPlaceholder")}
              className="w-full bg-white/80 border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all"
            />
          </div>
          {/* Encyclopedia Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-[260px] overflow-y-auto pr-1">
            {ENCYCLOPEDIA
              .filter(e => {
                if (!searchQuery.trim()) return true;
                const q = searchQuery.toLowerCase();
                return e.name.includes(q) || e.nameEn.toLowerCase().includes(q) || e.keywords.some(k => k.toLowerCase().includes(q));
              })
              .map((entry) => (
              <button
                key={entry.id}
                onClick={() => {
                  setActiveEntry(entry);
                  setLazySymmetry(entry.symmetry);
                  setLazyResult({
                    title: lang === "en" ? entry.nameEn : entry.name,
                    description: getSymbolism(entry),
                    halfPaths: entry.halfPaths,
                    foldingGuide: getFoldingGuide(entry.symmetry),
                    cuttingGuide: getCuttingGuide(entry.symmetry, entry.halfPaths.length)
                  });
                }}
                className={`p-2 rounded-xl flex flex-col items-center gap-1.5 border transition-all cursor-pointer ${
                  activeEntry?.id === entry.id
                    ? "bg-amber-50 border-amber-300/80 shadow-inner"
                    : "bg-white/40 border-stone-200/60 hover:bg-white hover:border-stone-300"
                }`}
              >
                {/* Mini preview */}
                <div className="w-12 h-12 bg-white rounded-lg border border-stone-100 flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 400 400" className="w-full h-full">
                    <defs>
                      <g id={`lazy-mini-${entry.id}`}>
                        {entry.halfPaths.slice(0, 3).map((p, i) => (
                          <path key={i} d={p.d} fill={lazyPaperColor.hex} fillRule={p.fillRule || "evenodd"} />
                        ))}
                      </g>
                    </defs>
                    <use href={`#lazy-mini-${entry.id}`} />
                    <use href={`#lazy-mini-${entry.id}`} transform="translate(400, 0) scale(-1, 1)" />
                  </svg>
                </div>
                <span className={`text-[10px] font-bold ${activeEntry?.id === entry.id ? "text-amber-700" : "text-stone-600"}`}>
                  {lang === "en" ? entry.nameEn : entry.name}
                </span>
              </button>
            ))}
            {ENCYCLOPEDIA.filter(e => {
              if (!searchQuery.trim()) return true;
              const q = searchQuery.toLowerCase();
              return e.name.includes(q) || e.nameEn.toLowerCase().includes(q) || e.keywords.some(k => k.toLowerCase().includes(q));
            }).length === 0 && searchQuery.trim() && (
              <p className="text-xs text-stone-400 text-center py-4 col-span-full">{t("encyclopedia.notFound")}</p>
            )}
          </div>
        </div>

        {/* AI Custom Generation Panel */}
        <div className="backdrop-blur-xl bg-white/70 border border-white/80 p-6 rounded-3xl shadow-lg shadow-stone-200/40">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-bold text-stone-700 font-serif">{t("lazy.aiTitle")}</h3>
            <span className="text-[10px] text-stone-400">{t("lazy.aiSubtitle")}</span>
          </div>

          {/* Prompt Input */}
          <textarea
            id="lazy-prompt-input"
            value={lazyPrompt}
            onChange={(e) => setLazyPrompt(e.target.value)}
            placeholder={t("lazy.promptPlaceholder")}
            rows={2}
            className="w-full bg-white/80 border border-stone-200 rounded-2xl p-4 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all font-sans"
          />

          {/* Quick Tags from Encyclopedia names */}
          <div className="flex flex-wrap gap-2 mt-3">
            {ENCYCLOPEDIA.slice(0, 8).map((entry) => (
              <button
                key={entry.id}
                onClick={() => setLazyPrompt(entry.name)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                  lazyPrompt === entry.name
                    ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                    : "bg-white/60 border-stone-200 text-stone-600 hover:bg-amber-50 hover:border-amber-300"
                }`}
              >
                {lang === "en" ? entry.nameEn : entry.name}
              </button>
            ))}
          </div>

          {/* Symmetry + Color + Image Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
            {/* Symmetry Selector */}
            <div>
              <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2 block">{t("lazy.foldMethod")}</label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: "vertical" as SymmetryType, label: t("symmetry.verticalShort") },
                  { id: "quad" as SymmetryType, label: t("symmetry.quad") },
                  { id: "radial6" as SymmetryType, label: t("symmetry.radial6") },
                  { id: "radial8" as SymmetryType, label: t("symmetry.radial8") },
                ].map((sym) => (
                  <button
                    key={sym.id}
                    onClick={() => setLazySymmetry(sym.id)}
                    className={`p-2 rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                      lazySymmetry === sym.id
                        ? "bg-amber-50 border-amber-400 text-amber-700 shadow-sm"
                        : "bg-white/40 border-stone-200 text-stone-500 hover:bg-white hover:border-stone-300"
                    }`}
                  >
                    {sym.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Paper Color */}
            <div>
              <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2 block">{t("lazy.paperColorTitle")}</label>
              <div className="flex flex-wrap gap-2">
                {PAPER_COLORS.map((col) => (
                  <button
                    key={col.id}
                    onClick={() => setLazyPaperColor(col)}
                    className={`w-8 h-8 rounded-full ${col.bg} transition-all cursor-pointer ${
                      lazyPaperColor.id === col.id ? "ring-2 ring-stone-900 ring-offset-2 scale-110" : "hover:scale-105"
                    }`}
                    title={col.name}
                  />
                ))}
              </div>
            </div>

            {/* Image Upload */}
            <div>
              <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2 block">{t("lazy.refImage")}</label>
              <div
                onClick={() => lazyFileInputRef.current?.click()}
                className={`h-[88px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all ${
                  lazyUploadedImageBase64
                    ? "bg-amber-50/50 border-amber-400"
                    : "bg-white/40 border-stone-200 hover:bg-white hover:border-stone-300"
                }`}
              >
                <input
                  ref={lazyFileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLazyImageChange}
                  className="hidden"
                />
                {lazyUploadedImageBase64 ? (
                  <div className="flex items-center gap-2">
                    <img
                      src={`data:${lazyUploadedImageMime || "image/png"};base64,${lazyUploadedImageBase64}`}
                      alt="ref"
                      className="max-h-12 max-w-16 rounded object-contain"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setLazyUploadedImageBase64(null);
                        setLazyUploadedImageMime(null);
                      }}
                      className="text-[9px] text-red-500 hover:underline"
                    >
                      {t("lazy.clearImage")}
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-4 h-4 text-stone-400 mb-1" />
                    <span className="text-[10px] text-stone-400">{t("lazy.uploadClick")}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
            <span className="text-[10px] text-stone-400">
              {lazyIsGenerating ? (
                <span className="text-amber-600 font-semibold animate-pulse">{t("lazy.aiStatusGenerating")}</span>
              ) : (
                t("lazy.aiStatusIdle")
              )}
            </span>
            <button
              id="lazy-generate-btn"
              onClick={handleLazyGenerate}
              disabled={lazyIsGenerating || (!lazyPrompt && !lazyUploadedImageBase64)}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-600 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-sm rounded-full shadow-lg shadow-amber-200/50 flex items-center gap-2 transition-all cursor-pointer"
            >
              {lazyIsGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  {t("lazy.generatingBtn")}
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  {t("lazy.generateBtn")}
                </>
              )}
            </button>
          </div>

          {/* Error */}
          {lazyError && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs">
              <p className="font-bold">
            {t("lazy.errorTitle")}</p>
              <p className="mt-1 text-red-500">{lazyError}</p>
            </div>
          )}
        </div>

        {/* Lazy Mode Result Display */}
        {lazyResult && (
          <>
            {/* Result Preview Card */}
            <div className="backdrop-blur-xl bg-white/70 border border-white/80 p-6 rounded-3xl shadow-lg shadow-stone-200/40">
              <div className="flex items-center justify-between mb-4 border-b border-stone-200/20 pb-3">
                <div>
                  <h3 className="text-base font-bold text-stone-800 font-serif">{activeEntry ? (lang === "en" ? activeEntry.nameEn : activeEntry.name) : lazyResult.title}</h3>
                  <p className="text-xs text-stone-500 mt-1">{activeEntry ? getSymbolism(activeEntry) : lazyResult.description}</p>
                </div>
                <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-[10px] font-bold uppercase">
                  {lazySymmetry === "vertical" ? t("symmetry.verticalShort") : lazySymmetry === "quad" ? t("symmetry.quadShort") : lazySymmetry === "radial6" ? t("symmetry.radial6Short") : t("symmetry.radial8Short")}
                </span>
              </div>

              {/* Symmetric Preview SVG */}
              <div className="flex items-center justify-center py-6">
                <div
                  className="rounded-2xl flex items-center justify-center"
                  style={{ filter: "drop-shadow(0px 8px 16px rgba(0,0,0,0.15))" }}
                >
                  <svg
                    viewBox="0 0 400 400"
                    className="w-[300px] h-[300px] md:w-[360px] md:h-[360px]"
                  >
                    <defs>
                      <g id="lazy-draft-half">
                        {lazyResult.halfPaths.map((path, index) => (
                          <path
                            key={`lazy-p-${index}`}
                            d={path.d}
                            fill={lazyPaperColor.hex}
                            fillRule={path.fillRule || "evenodd"}
                          />
                        ))}
                      </g>
                    </defs>
                    <rect width="100%" height="100%" fill="#ffffff" />
                    <g>
                      <use href="#lazy-draft-half" />
                      {getSymmetryTransformsForMode(lazySymmetry).map((trans, idx) => (
                        <use key={`lazy-m-${idx}`} href="#lazy-draft-half" transform={trans.transform} />
                      ))}
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            {/* Folding Guide Card */}
            <div className="backdrop-blur-xl bg-gradient-to-br from-amber-50/80 to-orange-50/80 border border-amber-200/60 p-6 rounded-3xl shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-amber-600" />
                <h3 className="text-sm font-bold text-stone-800 font-serif">{t("lazy.foldingGuide")}</h3>
                <span className="text-[10px] bg-amber-100 text-amber-600 px-2 py-0.5 rounded-full font-bold">
                  {lazySymmetry === "vertical" ? t("lazy.paperLayers2") : lazySymmetry === "quad" ? t("lazy.paperLayers4") : lazySymmetry === "radial6" ? t("lazy.paperLayers6") : t("lazy.paperLayers8")}
                </span>
              </div>
              <ol className="space-y-3">
                {lazyResult.foldingGuide.map((step, idx) => (
                  <li key={`fold-${idx}`} className="flex items-start gap-3">
                    <span className="shrink-0 w-6 h-6 bg-amber-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-sm text-stone-700 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Cutting Guide Card */}
            <div className="backdrop-blur-xl bg-gradient-to-br from-red-50/80 to-rose-50/80 border border-red-200/60 p-6 rounded-3xl shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <Scissors className="w-5 h-5 text-red-600" />
                <h3 className="text-sm font-bold text-stone-800 font-serif">{t("lazy.cuttingGuide")}</h3>
                <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold">
                  {lazyResult.halfPaths.length} {t("lazy.cutoutCount")}
                </span>
              </div>
              <ol className="space-y-3">
                {lazyResult.cuttingGuide.map((step, idx) => (
                  <li key={`cut-${idx}`} className="flex items-start gap-3">
                    <span className="shrink-0 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-sm text-stone-700 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Print Tip Card */}
            <div className="backdrop-blur-xl bg-white/70 border border-white/80 p-5 rounded-3xl shadow-lg shadow-stone-200/40 flex items-start gap-3">
              <Printer className="w-5 h-5 text-stone-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-stone-700">{t("lazy.printTip")}</p>
                <p className="text-[11px] text-stone-500 mt-1 leading-relaxed">
                  {t("lazy.printTipDesc")}
                </p>
              </div>
            </div>
          </>
        )}

        {/* Empty state when no result yet */}
        {!lazyResult && !lazyIsGenerating && (
          <div className="backdrop-blur-xl bg-white/40 border border-white/60 p-10 rounded-3xl flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-amber-100/50 rounded-full flex items-center justify-center mb-4">
              <BookOpen className="w-10 h-10 text-amber-400" />
            </div>
            <p className="text-sm font-bold text-stone-600 font-serif">{t("lazy.emptyTitle")}</p>
            <p className="text-xs text-stone-400 mt-2 max-w-sm">
              {t("lazy.emptyDesc")}
            </p>
          </div>
        )}

      </main>
      )}

    </div>
  );
}
