import { Link } from "react-router-dom";

import { BrandMark } from "@/components/layout/BrandMark";

/**
 * 页脚 (DESIGN footer)
 * 白色表面, 多列链接, 底部法律行。
 */
export function Footer({ onBuy }: { onBuy: () => void }) {
  return (
    <footer id="site-footer" className="bg-canvas border-hairline border-t">
      <div className="container-edit py-12 md:py-16">
        {/* 移动端: 品牌整行, 三组链接并排 3 列 (原先 4 组纵向堆叠过长) */}
        <div className="grid grid-cols-[1.25fr_1fr_1fr] gap-x-4 gap-y-8 md:grid-cols-4 md:gap-10">
          {/* 品牌 */}
          <div className="col-span-3 md:col-span-1">
            <Link
              to="/"
              aria-label="LUTphone 首页"
              className="text-ink flex w-fit items-center gap-2 font-semibold transition-opacity hover:opacity-75"
            >
              <BrandMark />
              LUTphone
            </Link>
            <p className="text-body-md text-muted mt-3 max-w-sm leading-relaxed md:mt-4">
              为 iPhone 影像创作者准备的 LUT 全库，覆盖 Apple Log 还原、富士色彩、经典胶片库存与日系电影色。
            </p>
          </div>

          {/* 产品 */}
          <div>
            <h2 className="text-label-md text-ink mb-2 md:mb-3">产品</h2>
            <ul className="space-y-0.5">
              <li>
                <a href="/#filters" className="text-body-md text-body hover:text-ink inline-flex min-h-9 items-center transition-colors">
                  滤镜清单
                </a>
              </li>
              <li>
                <Link to="/blackmagic-camera-lut-guide/" className="text-body-md text-body hover:text-ink inline-flex min-h-9 items-center transition-colors">
                  Blackmagic 教程
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onBuy}
                  className="text-body-md text-body hover:text-ink inline-flex min-h-9 cursor-pointer items-center transition-colors"
                >
                  购买全库
                </button>
              </li>
            </ul>
          </div>

          {/* 支持 */}
          <div>
            <h2 className="text-label-md text-ink mb-2 md:mb-3">支持</h2>
            <ul className="space-y-0.5">
              <li>
                <a href="/#faq" className="text-body-md text-body hover:text-ink inline-flex min-h-9 items-center transition-colors">
                  常见问题
                </a>
              </li>
              <li>
                <Link to="/download/" className="text-body-md text-body hover:text-ink inline-flex min-h-9 items-center transition-colors">
                  我的下载
                </Link>
              </li>
              <li>
                <a
                  href="mailto:85727637@qq.com"
                  className="text-body-md text-body hover:text-ink inline-flex min-h-9 items-center transition-colors"
                >
                  联系客服
                </a>
              </li>
            </ul>
          </div>

          {/* 法律 */}
          <div>
            <h2 className="text-label-md text-ink mb-2 md:mb-3">条款</h2>
            <ul className="space-y-0.5">
              <li>
                <a href="/#faq" className="text-body-md text-body hover:text-ink inline-flex min-h-9 items-center transition-colors">
                  个人使用许可
                </a>
              </li>
              <li>
                <a href="/#faq" className="text-body-md text-body hover:text-ink inline-flex min-h-9 items-center transition-colors">
                  退款说明
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-hairline text-muted mt-10 flex flex-col gap-2 border-t pt-6 leading-relaxed md:mt-12 text-xs md:flex-row md:items-center md:justify-between">
          <p>
            © 2026
            {" "}
            <a
              href="https://www.lifemap.ren/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink underline underline-offset-2 transition-colors"
            >
              硅基Life工作室
            </a>
            . 版权所有.
          </p>
          <p>免责声明：本产品为独立数字 LUT 素材，部分素材资源来自互联网公开资料，仅用于学习交流与效果展示；如涉及侵权，请联系删除。</p>
        </div>
      </div>
    </footer>
  );
}
