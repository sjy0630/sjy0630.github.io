---
# 复制这个文件，改个英文文件名（如 gpu-matmul.md，文件名就是网址），再把下面改掉。
# draft: true 的文章不会发布；写完把这一行删掉或改成 false。
title: 文章标题
date: 2026-11-05
summary: 一两句话的摘要，会显示在首页列表和文章标题下方。
draft: true
# lang: zh   # 可选：zh 或 en。不写的话，含中文就当作中文文章。
---

正文用 Markdown 写。支持 **加粗**、`行内代码`、列表、表格、引用、LaTeX 公式（如 $I = G \cdot V$）和语法高亮代码块（支持 `python`、`c`、`cpp` / `cuda`、`verilog` 等）：

$$
\text{Arithmetic Intensity} = \frac{\text{FLOPs}}{\text{Bytes Accessed}}
$$

```verilog
module counter (input wire clk, input wire rst_n, output reg [7:0] q);
  always @(posedge clk or negedge rst_n)
    if (!rst_n) q <= 8'd0;
    else        q <= q + 8'd1;
endmodule
```

图片放在 `public/images/` 里，然后这样引用：

![说明文字](/images/example.png)
