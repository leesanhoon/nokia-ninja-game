# Game Brief: Ninja Làng Mây

## In your words
tạo một repo và giúp tôi thử tạo một game nào đó đi. Tôi muốn tạo game giống teamobi hồi kia chơi trên điện thoại nokia

**Pitch:** Một ninja nhỏ rời Làng Mây, chém quái qua ba vùng đất màn hình dọc kiểu game Java Nokia, lên cấp, ném phi tiêu và hạ Hổ Vương trên đỉnh núi. *(provisional)*

**Genre:** hành động màn hình ngang nhập vai nhẹ (side-scrolling action RPG-lite) *(provisional)*

**Controls:** Mũi tên trái/phải (hoặc phím 4/6) đi; Mũi tên lên / Z (hoặc phím 2) nhảy; Space / X (hoặc phím 5) chém; C (hoặc phím 3) ném phi tiêu tốn MP; Q (hoặc phím 1) uống bình máu; P tạm dừng; M tắt tiếng. Trên điện thoại cảm ứng: bàn phím ảo bên dưới. *(provisional)*

**Question:** Một game hành động ninja kiểu game Java Nokia (Teamobi) có vui để chơi 10 phút không?

**Hooks:** Cảm giác game Java thời Nokia: màn hình dọc nhỏ 176×208, pixel to, số sát thương bay lên, "LÊN CẤP!" nháy sáng, thanh phím mềm dưới đáy, bàn phím số 2/4/5/6. *(provisional)*

**Intent:** payoff builds — từ "you pick": lên cấp mạnh dần và trận trùm cuối. *(provisional)*

## Look and references
- Look: pixel art màu thời điện thoại Java (S40/S60): màn hình 176×208 phóng nguyên lần, viền đen đậm quanh mọi nhân vật, bảng màu bão hòa (trời xanh, cỏ xanh lá, tre, núi tím xa), bóng chữ đen dưới chữ trắng, thanh phím mềm đen ở đáy ("Tạm dừng" / "Tiếng"). Chi tiết đặc trưng: số sát thương vàng bật lên và chữ "LÊN CẤP!" nhấp nháy. Mọi nhân vật vẽ bằng pixel trong code, không emoji. *(provisional)*
- References: Game Java Teamobi thời Nokia (Ninja School, Avatar...) — chỉ lấy cảm giác: màn hình nhỏ, pixel, chữ tiếng Việt, lên cấp. *(you said)*
- View: 2D · Camera: ngang, bám theo ninja, có lớp nền cuộn chậm (parallax). *(provisional)*

## First minute
Ninja đứng ở Làng Mây cạnh Sư Phụ; hộp thoại dặn: "Đi về phía đông, hạ Hổ Vương!". Người chơi đi sang phải, gặp con Nấm Độc đầu tiên, chém 2–3 nhát thì nó nổ ra xu và kinh nghiệm; số sát thương bay lên. Sau khoảng 4 con thì "LÊN CẤP!" lần đầu, máu đầy lại, cổng tre mở sang vùng tiếp.

## Challenge
Vùng 1 (Rừng Trúc): Nấm Độc nhảy chồm. Vùng 2 (Đồi Gió, từ khoảng phút 2): thêm Quạ Đen bay lượn rồi bổ nhào. Vùng 3 (Hẻm Đá, khoảng phút 4): Sói Xám lao nhanh. Cuối cùng Hổ Vương: vồ, gầm ném đá; máu nhiều. Chết là hết lượt (game over), chơi lại từ đầu.

## Core loop
- Chém/ném phi tiêu quái → rơi xu, kinh nghiệm, đôi khi bình máu
- Đủ kinh nghiệm → lên cấp: máu, MP, sức đánh tăng
- Dọn sạch quái một vùng → cổng mở, sang vùng khó hơn

## Goal & fail state
- Thắng: hạ Hổ Vương. Thua: máu về 0 → màn Game Over, R để chơi lại.

## Features
- [ ] Ninja đi, nhảy, chém, ném phi tiêu (MP)
- [ ] 3 loại quái + trùm Hổ Vương, mỗi loại dáng riêng
- [ ] Kinh nghiệm, lên cấp, chỉ số tăng; xu; bình máu
- [ ] 3 vùng có cổng khóa đến khi dọn sạch quái
- [ ] HUD kiểu game Java: máu, MP, cấp, thanh kinh nghiệm, xu, thanh phím mềm
- [ ] Số sát thương bay lên, "LÊN CẤP!", âm thanh bíp kiểu điện thoại
- [ ] Bàn phím ảo cho điện thoại cảm ứng

## Your systems
- lên cấp · in the slice *(guessed)*

## Keep
-

## Avoid
- Không chép nhân vật, tên, bản đồ của Ninja School hay game Teamobi nào *(guessed: luật repo)*

## Out of scope
- Chơi online, nhiều người, server
- Lưu game, cửa hàng, trang bị, nhiệm vụ

## Build order
1. Ninja chém quái qua 3 vùng tới Hổ Vương, lên cấp; thua khi hết máu, thắng khi hạ Hổ Vương.

---
**Kill condition:** nếu chém quái vẫn thấy nhạt sau hai lần chỉnh. *(guessed)*

**Who it's for / what they feel:** người từng chơi game Java trên Nokia, muốn hoài niệm 10 phút. *(guessed)*

**Games you love / don't:** game Teamobi trên Nokia *(you said)*
