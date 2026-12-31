# Design Model

Giao diện web 3 cột giúp quản lý **Providers**, **API Endpoint URL**, **Combo Fallback (Xịn → Yếu)**, tự động tạo đủ **4 nấc Thinking Effort** (`Low / Medium / High / XHigh`), và xuất cấu hình cho nhiều CLI/IDE (**Antigravity**, **OpenCode**, **Codex**, **Claude Code**).

![Design Model Workspace](docs/preview.png)

---

## Setup nhanh bằng PowerShell (Windows)

Chạy một lệnh duy nhất trong PowerShell (tự kiểm tra Node.js >= 18, tải repo và mở trình duyệt tại `http://127.0.0.1:8888`):

```powershell
irm https://raw.githubusercontent.com/vinh0407/design-model/main/setup.ps1 | iex
```

Hoặc tải về và chạy thủ công:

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

---

## Hướng dẫn sử dụng nhanh

1. **Thêm Model / Provider mới:**
   - Nhấn **`+ Thêm Model / Provider`** (hoặc **`+ Thêm vào Provider này`** ở cột giữa để điền sẵn URL của provider đang chọn).
   - Chọn nhanh một **API Endpoint URL** có sẵn (OmniRoute, OFM, FreeLLMAPI, OpenRouter, Hugging Face, OpenAI, Ollama) hoặc nhập URL tùy ý.
   - Nhập **API Key** và **Tên Model (Model ID & Hiển thị)** — hệ thống tự động tạo đủ **4 nấc Thinking Effort (`Low / Medium / High / XHigh`)** và tự nhận diện logo SVG phù hợp.
2. **Chỉnh thông số & Nối Combo Fallback:**
   - Nhấn vào một model ở cột giữa để chỉnh Tên Model (đồng bộ cả Model ID ngoài và Tên hiển thị), API URL, API Key hoặc bật Vision.
   - Dùng nút `▲` / `▼` để sắp xếp thứ tự, nhấn **`Nối Fallback`** để nối chuỗi fallback từ mạnh đến nhẹ.
3. **Lưu / Xuất sang CLI & IDE:**
   - Chọn `Target: Antigravity` → nhấn **`Lưu lên Antigravity`** để ghi an toàn vào `custom_models.json`.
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
