# Remus (Haotian) Tang · mavericreate.top

**Live:** [https://www.mavericreate.top](https://www.mavericreate.top)

---

## English

Personal homepage of **Remus (Haotian) Tang** — situated at the boundary where physical dynamics meet perception, alongside curated fine-art photography. Technical notes, hardware builds, and longer essays live on the [Blog](https://www.mavericreate.top/Blogs).

### Highlights
- **Dark Editorial Architecture**: Pure static HTML / CSS / JavaScript with zero build steps, zero third-party UI frameworks, and an understated `EN / 中文` toggle.
- **Real-Time Chaotic Oscillator Simulation**: Interactive HTML5 Canvas integrator solving the coupled single-transistor chaotic oscillator equations from [*Chaos, Solitons & Fractals* (Dec. 2026)](https://doi.org/10.1016/j.chaos.2026.119347) directly in the browser, comparing *Common Noise*, *Independent Noise*, and *Noiseless* regimes.
- **Curated Photography Gallery**: Three series (*Infrared Intrusion*, *Zooming*, and *Symphony of Light & Shadow*) presented in an uncropped asymmetric grid with series filtering and a fullscreen, keyboard-navigable Lightbox (`←` / `→` / `Esc`).

### Local Preview & Adding Photos
```bash
python3 -m http.server 8000
```
To prepare new photographs for the web (long edge `2000px`, JPEG quality `84`):
```bash
sips -s format jpeg -s formatOptions 84 -Z 2000 input.png --out static/images/gallery/new-photo.jpg
```

---

## 中文简介

**唐浩天（Remus Tang）** 的个人主页——聚焦非线性动力学与神经计算交汇的物理边界，并呈现精选摄影作品。硬核技术随笔与硬件项目记录均置于 [博客](https://www.mavericreate.top/Blogs)。

### 页面构成
- **极简暗黑策展风**：纯静态 HTML / CSS / JS 实现，无构建依赖与冗余第三方 CDN，支持低调的 `EN / 中文` 实时切换。
- **实时混沌振荡器方程演示**：前端 Canvas 实时求解 [*Chaos, Solitons & Fractals*（2026 年 12 月）](https://doi.org/10.1016/j.chaos.2026.119347) 中的双节点耦合单晶体管混沌方程，支持一键切换「共源噪声」「独立噪声」与「无噪基线」对比观察同步与失同步。
- **精选摄影画廊**：收录《红外入侵》《框》《光影交响》三组作品，保持原始画幅比例无裁剪排版，支持系列筛选与全屏黑底 Lightbox 键盘浏览（`←` / `→` / `Esc`）。

### 本地预览与照片压缩
```bash
python3 -m http.server 8000
```
若需新增作品，建议先用 macOS 自带 `sips` 将原图压缩为长边 `2000px` 的网页 JPEG 再放入 `static/images/gallery/`：
```bash
sips -s format jpeg -s formatOptions 84 -Z 2000 原图.png --out static/images/gallery/new-photo.jpg
```

---

## Links
- **Website**: [mavericreate.top](https://www.mavericreate.top)
- **Blog**: [mavericreate.top/Blogs](https://www.mavericreate.top/Blogs)
- **Google Scholar**: [Profile](https://scholar.google.com/citations?hl=en&user=T8sjvC8AAAAJ)
- **ORCID**: [0009-0000-2357-630X](https://orcid.org/0009-0000-2357-630X)
- **GitHub**: [@MaverickTang](https://github.com/MaverickTang)
- **Instagram**: [@tangremus](https://www.instagram.com/tangremus/)
