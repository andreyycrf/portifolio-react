import { useEffect, useRef } from "react";

const code = `const App = () => <Portfolio />;
useEffect(() => observer.disconnect, []);
git commit -m "feat: nova seção"
@RestController
public class ProjetoController {
  @GetMapping("/projetos")
  return service.findAll();
}
def main(argv): return 0
SELECT nome FROM projetos;
type Props = { title: string };
npm run build ✓ built
$ git push origin main
export default function useTheme() {
if (!user) throw new Error("401");
.hero { display: grid; gap: 1rem; }`.split("\n");

export default function CodeBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, last = 0, y = 0;

    const draw = () => {
      const { width: w, height: h } = canvas;
      ctx.fillStyle = "#030604";
      ctx.fillRect(0, 0, w, h);
      ctx.font = "11px monospace";
      const cols = Math.max(1, Math.round(w / 300)), cw = w / cols;
      for (let c = 0; c < cols; c++) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(c * cw + 4, 0, cw - 8, h);
        ctx.clip();
        ctx.strokeStyle = "#1d3a27";
        ctx.strokeRect(c * cw + 4.5, -1, cw - 9, h + 2);
        const offset = y * (1 + (c % 3) * 0.4);
        const first = Math.floor(offset / 16);
        for (let i = 0; i * 16 < h + 16; i++) {
          const n = first + i + c * 7;
          if (n % 9 === 0) continue;
          ctx.fillStyle = n % 5 === 0 ? "#5b8cff" : n % 7 === 0 ? "#9aa89e" : "#3fbf66";
          ctx.fillText(code[n % code.length], c * cw + 12, i * 16 - (offset % 16));
        }
        ctx.restore();
      }
    };

    const loop = (t: number) => {
      if (t - last > 50) { last = t; y += 0.8; draw(); }
      frame = requestAnimationFrame(loop);
    };
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; draw(); };

    resize();
    addEventListener("resize", resize);
    if (!still) frame = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} className="code-bg" aria-hidden="true" />;
}
