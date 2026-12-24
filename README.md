# Durandal — bản tiếng Việt

Bản sao tĩnh của visual novel 幽兰黛尔 (Honkai Impact 3rd), truyện và giao diện dịch sang tiếng Việt, đủ 31 chương.
Đọc tại: https://meigane95.github.io/durandal/

Mọi hình ảnh, âm thanh và nội dung truyện thuộc về miHoYo. Dự án phi thương mại của fan.

- `ban-dich.xlsx` — toàn bộ lời dịch để sửa tay (chỉ sửa cột **Tiếng Việt**).
- `site/` — trang web tĩnh, tự đăng lên GitHub Pages mỗi khi đẩy lên nhánh `main`.
- `_source/` — dữ liệu gốc (`raw/`), bản dịch (`story/vi.json`, `vi-*`), ảnh giao diện gốc (`orig-ui/`) và script (`tools/`).

## Sửa bản dịch

    cd _source/tools && npm install && cd ../..    # chỉ lần đầu
    node _source/tools/excel.mjs import            # đọc ban-dich.xlsx rồi dựng lại site/
    node _source/tools/serve.mjs site              # xem thử ở http://localhost:8787

`node _source/tools/excel.mjs export` tạo lại file Excel từ bản dịch hiện có (ghi đè file cũ).
`node _source/tools/gen.mjs` vẽ lại các ảnh nút, tiêu đề (cần Google Chrome).
Không chạy `merge.mjs` sau khi đã sửa bằng Excel: script này lấy lại bản dịch thô ban đầu.

Tiến độ và thành tựu được lưu trong trình duyệt của người đọc.
