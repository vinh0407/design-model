# Design Model

Giao diện web 3 cột giúp quản lý **Providers**, **API Endpoint URL**, **Combo Fallback (Xịn → Yếu)**, **Thinking Effort 5 nấc**, **Logo SVG thương hiệu**, và xuất cấu hình cho nhiều CLI/IDE (**Antigravity**, **OpenCode**, **Codex**, **Claude Code**).

![Design Model Workspace](docs/demo.png)

---

## Tính năng chính

- **Bố cục 3 cột trực quan:**
  1. **Providers:** Tự động gom nhóm các model theo Gateway / Endpoint (`OmniRoute`, `OFM`, `FreeLLMAPI`, `OpenRouter`, `Hugging Face`, `Ollama`, hoặc custom host).
  2. **Danh sách Model & Combo Xịn → Yếu:** Sắp xếp thứ tự ưu tiên, nối chuỗi `fallbackModels` hoặc gom Top 4 model thành Submenu Thinking Effort.
  3. **Inspector & Thinking Effort:** Chọn **20 logo SVG thương hiệu**, kéo thanh **Thinking Effort 5 nấc** (`Off`, `Low`, `Medium`, `High`, `XHigh`), chỉnh API URL bằng preset hoặc nhập tay, ẩn/hiện API Key.
- **Hộp thoại `+ Thêm Model / Provider`:** Chọn nhanh URL có sẵn hoặc nhập Endpoint URL bất kỳ, nhập API Key, Tên hiển thị, Model ID, Format (`openai`, `anthropic`, `google`, `responses`), Vision.
- **Hỗ trợ đa CLI / IDE:** Chuyển đổi target ở thanh trên cùng để lưu thẳng vào `custom_models.json` của **Antigravity** hoặc xuất cấu hình JSON/TOML cho **OpenCode**, **Codex**, **Claude Code**.

---

## Cài đặt & Khởi chạy

Yêu cầu: **Node.js >= 18** (không cần cài thêm thư viện ngoài — zero dependencies).

```bash
git clone https://github.com/vinh0407/design-model.git
cd design-model
npm start
```

Mở trình duyệt tại: `http://127.0.0.1:8888`

### Biến môi trường (tùy chọn)

| Biến | Mặc định | Mô tả |
| :--- | :--- | :--- |
| `PORT` | `8888` | Cổng chạy HTTP server |
| `HOST` | `127.0.0.1` | Địa chỉ bind server |
| `CUSTOM_MODELS_FILE` | `~/.gemini/antigravity/custom_models.json` | Đường dẫn file cấu hình model |

Ví dụ chạy trên cổng khác:

```bash
PORT=9000 npm start
```

---

## Hướng dẫn sử dụng nhanh

1. **Thêm Model / Provider mới:**
   - Nhấn **`+ Thêm Model / Provider`** ở góc trên (hoặc **`+ Thêm vào Provider này`** ở cột giữa để điền sẵn URL của provider đang chọn).
   - Chọn nhanh một **API Endpoint URL** có sẵn (OmniRoute, OFM, FreeLLMAPI, OpenRouter, Hugging Face, OpenAI, Ollama) hoặc tự nhập URL mới.
   - Nhập **API Key**, **Tên hiển thị**, **Model ID** và nhấn **Thêm Model**.
2. **Chỉnh Logo & Thinking Effort:**
   - Nhấn vào một model ở cột giữa để mở bảng chỉnh bên phải.
   - Chọn **Logo thương hiệu** (SVG) và kéo thanh **Thinking Effort** qua 5 nấc (`Off` → `XHigh`).
3. **Sắp xếp Combo Xịn → Yếu:**
   - Dùng nút `▲` / `▼` để đổi thứ tự hoặc chọn hạng `Tier S / A / B / Fast`.
   - Nhấn **`Nối Fallback`** để tự động gắn chuỗi `fallbackModels` từ mạnh đến nhẹ, hoặc **`Gom Submenu`** để gom 4 mức Thinking vào một nhóm.
4. **Lưu / Xuất sang CLI & IDE:**
   - Chọn `Target: Antigravity` → nhấn **`Lưu lên Antigravity`** để ghi an toàn (atomic write) vào `custom_models.json` (các API key đã mã hóa trước đó được giữ nguyên).
   - Chọn `Target: OpenCode` / `Codex` / `Claude Code` → nhấn **`Xuất Config`** để xem trước, copy hoặc ghi ra file cấu hình mẫu (`opencode.generated.json`, `config.generated.toml`, `settings.generated.json`).

---

## API Endpoints

| Method | Path | Mô tả |
| :--- | :--- | :--- |
| `GET` | `/` hoặc `/agy-models/` | Giao diện web Design Model |
| `GET` | `/__api/agy-models` | Đọc danh sách model (API key được mask an toàn) |
| `POST` | `/__api/agy-models/save` | Lưu danh sách model vào `CUSTOM_MODELS_FILE` |
| `POST` | `/__api/cli-targets/export` | Sinh / ghi cấu hình cho `opencode`, `codex`, `claude` |

## License

[MIT](LICENSE)
