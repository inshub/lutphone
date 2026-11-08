"""生成 sRGB(Rec.709 显示参考) -> Apple Log(Rec.2020) 的 3D LUT。
Apple Log 曲线常数取自 Apple《Apple Log Profile》白皮书。"""
import math, sys
N = 65
R0, RT, C = -0.05641088, 0.01, 47.28711236
BETA, GAMMA, DELTA = 0.00964052, 0.08550479, 0.69336945
M = [[0.6274040, 0.3292820, 0.0433136],   # Rec.709 -> Rec.2020 (线性)
     [0.0690970, 0.9195400, 0.0113612],
     [0.0163916, 0.0880132, 0.8955950]]
def srgb_to_lin(v):
    return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
def apple_log(r):
    if r < R0: return 0.0
    if r <= RT: return C * (r - R0) ** 2
    return GAMMA * math.log2(r + BETA) + DELTA
out = [f'TITLE "sRGB to Apple Log (Rec.2020) - synthetic"', f"LUT_3D_SIZE {N}", ""]
for b in range(N):
    for g in range(N):
        for r in range(N):
            lin = [srgb_to_lin(x / (N - 1)) for x in (r, g, b)]
            w = [sum(M[i][j] * lin[j] for j in range(3)) for i in range(3)]
            out.append(" ".join(f"{apple_log(max(v, 0.0)):.6f}" for v in w))
open(sys.argv[1], "w").write("\n".join(out) + "\n")
print("ok", 0.18, apple_log(0.18))
