# Alex Rivera — 摄影作品集

单页作品集网站：Next.js 16 + Tailwind CSS v4 + shadcn/ui（模板 `--preset b5rR41Mtnc --template next`）。

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # 生产构建
pnpm lint && pnpm typecheck
```

## 结构

| 文件 | 内容 |
| --- | --- |
| `lib/site.ts` | **所有内容**：邮箱、文案、作品列表、价格、照片位 |
| `app/page.tsx` | 页面各区块：首屏 / 作品 / 关于 / 收费 / 联系 |
| `components/photo.tsx` | 照片位组件（`src` 为空时显示占位块） |
| `app/layout.tsx` | 字体与页面元信息 |
| `app/globals.css` | 颜色与字体变量 |

字体：标题用 Cormorant Garamond（拉丁字母、数字）+ Noto Serif SC（中文），正文用 Inter + 系统中文黑体，图注用 Geist Mono。

## 待替换的照片

把图片放进 `public/photos/`，在 `lib/site.ts` 里把对应条目的 `src: null` 改成 `src: "/photos/<文件名>"`，并按画面改写 `alt`。比例只是建议，图片会按占位比例裁切（`object-cover`）。如果想换比例，同时修改 `ratio`。

| 编号 | 位置 | `lib/site.ts` 中的条目 | 建议比例 | 建议最小宽度 |
| --- | --- | --- | --- | --- |
| P01 | 首屏大图 | `hero` | 16:9 横 | 2400 px |
| P02 | 作品 01「午后的窗」 | `works[0]` | 4:5 竖 | 1400 px |
| P03 | 作品 02「退潮」 | `works[1]` | 3:2 横 | 1800 px |
| P04 | 作品 03「夜班车」 | `works[2]` | 3:2 横 | 1600 px |
| P05 | 作品 04「母亲」 | `works[3]` | 2:3 竖 | 1200 px |
| P06 | 作品 05「雪线以上」 | `works[4]` | 16:9 横 | 2400 px |
| P07 | 作品 06「排练间隙」 | `works[5]` | 4:5 竖 | 1200 px |
| P08 | 作品 07「菜市场」 | `works[6]` | 4:5 竖 | 1200 px |
| P09 | 作品 08「海边的婚礼」 | `works[7]` | 4:5 竖 | 1200 px |
| P10 | 关于我 · 个人照 | `portrait` | 4:5 竖 | 1400 px |

作品的标题、地点、年份都是示例，替换照片时一起改。

## 其他待确认的内容

在 `lib/site.ts` 里搜索 `TODO`：

- `site.email`：目前是占位的 `hello@example.com`
- `about.paragraphs`、`site.location`：示例简介与所在城市
- `plans`、`pricingNotes`：示例价格与说明
