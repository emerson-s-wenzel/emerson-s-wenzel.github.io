---
title: "Notes on On-Policy SFT, Self-Distillation, and Why Vanilla SFT Forgets"
date: "2026-12-17"
summary: "A starter technical post verifying Markdown, KaTeX math rendering, syntax-highlighted Python code blocks, tables, and automatic table of contents."
tags:
  - post-training
  - sft
  - rl
art: "bars"
---

Welcome to my blog! To verify that everything works cleanly for ML technical writing, this starter post tests **LaTeX math**, **syntax-highlighted code**, **tables**, and **automatic section anchors**.

> Edit or replace `content/posts/hello-world.md` — or drop a new `.md` file into `content/posts/` and run `git push` to publish automatically.

## The Off-Policy Gap in Standard SFT

Standard supervised fine-tuning (SFT) maximizes the log-likelihood of static expert trajectories $y \sim \pi_{\text{expert}}(\cdot \mid x)$ under the current policy $\pi_\theta$:

$$
\mathcal{L}_{\text{SFT}}(\theta) = -\mathbb{E}_{(x, y) \sim \mathcal{D}} \left[ \sum_{t=1}^{|y|} \log \pi_\theta(y_t \mid x, y_{<t}) \right]
$$

Because $y$ is sampled **off-policy**, minimizing forward KL $D_{\text{KL}}(\pi_{\text{expert}} \,\|\, \pi_\theta)$ can force probability mass onto tokens far outside the base model's support, often leading to **catastrophic forgetting** compared to on-policy RL methods.

## Bridging SFT and RL

Recent 2026 post-training methods close this gap without full verifier-based RL rollouts:

| Approach | Signal Source | On-Policy? | Catastrophic Forgetting Risk |
| :--- | :--- | :---: | :---: |
| Vanilla SFT | Static demonstrations | No | Higher |
| Self-Distillation (SDFT) | Demo-conditioned self-teacher | Yes | Lower |
| Finetuning with Sampling | MCMC-projected demonstrations | Yes | Lower |
| RLVR / GRPO | Verifiable outcome rewards | Yes | Low |

## Code Block Check

```python
import torch
import torch.nn.functional as F

def kl_regularized_sft_loss(
    logits: torch.Tensor,
    ref_logits: torch.Tensor,
    targets: torch.Tensor,
    beta: float = 0.05,
) -> torch.Tensor:
    """Compute cross-entropy loss with a reverse-KL anchor to a reference policy."""
    ce = F.cross_entropy(logits.view(-1, logits.size(-1)), targets.view(-1))
    log_p = F.log_softmax(logits, dim=-1)
    log_q = F.log_softmax(ref_logits, dim=-1)
    kl = (log_p.exp() * (log_p - log_q)).sum(dim=-1).mean()
    return ce + beta * kl
```

## Publishing New Posts

To publish a new essay:

1. Create `content/posts/my-new-post.md` with YAML frontmatter (`title`, `date`, `summary`, `tags`).
2. Preview locally with `npm run dev` at `http://localhost:3000`.
3. Commit and push to `main` — GitHub Actions builds and deploys to `emerson-s-wenzel.github.io` automatically.
