# DSA Interactive Visual Lab (Python / WebAssembly)
# DSA 實驗室：繁體中文 Python 資料結構與演算法互動追蹤平台

A zero-backend, browser-based interactive learning platform for Data Structures & Algorithms (DSA) in Python. Powered by **Pyodide (WebAssembly)**, **Web Workers**, and Python's **`sys.settrace`**, it visualizes real line-by-line execution, call stacks, local variables, and object reference graphs across **13 core topics and 40 runnable examples**.

本專案為零後端、純瀏覽器執行的繁體中文 Python 資料結構與演算法互動學習平台。透過 **Pyodide (WebAssembly)**、**Web Worker** 與 Python 內建 **`sys.settrace`**，將 13 個核心主題、40 個獨立撰寫的演算法範例轉化為可逐步追蹤的執行時間軸、呼叫堆疊與物件參照圖。

🚀 **Live Demo**: https://c06u3.github.io/dsa-python-visual-lab/
---

## 🎯 Key Technical Highlights / 核心架構與技術細節

Instead of hardcoding static animations, this platform executes **real Python code** in the browser and captures runtime state deterministically:

本專案並非使用寫死的靜態動畫，而是在瀏覽器中**真實執行 Python 程式碼**並擷取每一步的執行狀態：

1. **In-Browser Python Execution via Pyodide & Web Worker（瀏覽器端 WebAssembly 執行與隔離）**
   * Runs CPython in the browser using **Pyodide 0.27.7** inside a dedicated **Web Worker** (`dist/worker.js`), keeping the main UI thread responsive and enabling user-triggered termination, timeouts, and a 1,200-step execution cap to prevent infinite loops.

2. **Real `sys.settrace` Execution Tracer & Object Graph Serialization（真實執行追蹤與物件參照圖）**
   * `dist/tracer.py` hooks into Python's `sys.settrace` to record `line` (pre-execution) and `return` snapshots, including active line numbers, call stacks, local variables, stdout, and heap object IDs (`$ref`).
   * Serializes nested structures and custom node objects (e.g., Linked Lists, Trees, Graphs) with bounded guards (max 60 elements per container, depth 5, 20 object nodes, 5,000-char stdout buffer) to prevent memory blowup.

3. **AST-Based Static Validation（AST 靜態語法檢查與安全限制）**
   * Before execution, `validate_source()` parses user code with Python's `ast` module and walks the syntax tree to enforce an explicit module whitelist (`ALLOWED_MODULES`), block unsafe builtins (`eval`, `exec`, `open`, `__import__`, etc.), and restrict dunder attribute access.

4. **Active Learning & Free Sandbox（主動學習機制與自由實驗室）**
   * **Interactive Stepper**: Supports custom JSON test cases, forward/backward stepping, playback, timeline scrubbing, and a "Predict Next Variable" mode.
   * **Free Python Lab**: Users can paste arbitrary Python code with test cases and function calls to inspect execution traces immediately.

---

## 🛠️ Tech Stack / 技術棧

* **Runtime & Tracing**: Python (`sys.settrace`, `ast`), Pyodide 0.27.7 (WebAssembly)
* **Frontend**: Vanilla JavaScript (ES Modules, Web Workers), HTML5, CSS3

---

## 🚀 Quick Start / 本機啟動方式

No Python packages or backend server setup required (requires internet access on first load to fetch Pyodide from CDN):

```bash
python3 -m http.server 8765 --directory dist
```

Open your browser and navigate to `http://localhost:8765`.

---

## 📂 Repository Structure / 專案結構

```text
├── dist/
│   ├── index.html      # Main single-page application shell
│   ├── app.js          # UI state management, timeline playback & graph rendering
│   ├── lessons.js      # 13 DSA chapters & 40 traceable Python examples
│   ├── worker.js       # Web Worker loader for Pyodide runtime
│   ├── tracer.py       # AST validator & sys.settrace execution engine
│   ├── style.css       # Application styling
│   └── favicon.svg     # App icon
└── README.md
```

---

## ⚠️ Scope & Limitations / 範圍與限制

* Built for browser-side Python via Pyodide; not a full replacement for Python Tutor (C-implemented built-in functions are not stepped into internally).
* Does not support interactive `input()`, arbitrary native C extensions, or desktop GUIs.
* Web Worker + AST validation provide execution isolation and loop termination, not a security sandbox for untrusted malicious code.

---

## 📚 References / 教材參考來源

* [Lecture-DSA-2.0](https://github.com/mingfujacky/Lecture-DSA-2.0) (Apache-2.0) — Curriculum structure reference; all 40 executable examples were independently written.
* [labuladong.online/algo/](https://labuladong.online/algo/) — Learning organization reference.
