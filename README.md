# Ninja Làng Mây

Ninja nhỏ rời Làng Mây, chém quái qua ba vùng đất kiểu game Java Nokia (176×208, pixel to), lên cấp, ném phi tiêu và hạ Hổ Vương.

**▶ Chơi ngay trên trình duyệt: https://ninja.tanninh.id.vn** (máy tính và điện thoại, không cần cài)

<p align="center">
<img src="prototypes/ninja-lang-may/evidence/play.png" width="48%" alt="Ninja Làng Mây">
<img src="prototypes/ninja-lang-may/evidence/boss-end.png" width="48%" alt="Ninja Làng Mây">
</p>

- **Thể loại:** Hành động màn hình ngang nhập vai nhẹ, pixel art vẽ bằng code, gợi nhớ game Java Teamobi
- **Điều khiển:** ←/→ (4/6) đi · ↑/Z (2) nhảy · Space/X (5) chém · C (3) phi tiêu · Q (1) bình máu · P dừng · M tiếng. Cảm ứng: bàn phím ảo.
- **Công nghệ:** HTML5 + JavaScript thuần, không cần build; deploy GitHub Pages.

## Chạy local

```bash
git clone https://github.com/leesanhoon/nokia-ninja-game
cd nokia-ninja-game
python3 -m http.server 8000   # mở http://localhost:8000
```

## Cấu trúc

- `prototypes/ninja-lang-may/` — mã nguồn game (`index.html`, `game.js`, ...) và ảnh chụp kiểm thử trong `evidence/`
- `design/game-brief.md` — bản mô tả game một trang: ý tưởng, lối chơi, tính năng
- `.claude/`, `studio-tests/` — bộ công cụ [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) (MIT) dùng để dựng game

Bản README gốc của bộ công cụ: [docs/STUDIO-README.md](docs/STUDIO-README.md).
