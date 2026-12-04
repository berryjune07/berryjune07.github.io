---
layout: post
title: "Improper Integrals"
subtitle: "cal5.3"
classification: "Calculus 5.3"
categories: mathematics
tags: calculus
---

<!--more-->
* this unordered seed list will be replaced by the toc
{:toc}

## Infinite Intervals

Let $f$ be Riemann integrable on every bounded subinterval of $[a,\infty)$. Define the **improper integral** by

\\[
\int\_a^\infty f(x)\dd{x}
=\lim\_{R\to\infty}\int\_a^R f(x)\dd{x},
\\]

provided the limit exists and is finite. In this case the integral **converges**. Otherwise it **diverges**. For an interval unbounded to the left, use

\\[
\int\_{-\infty}^b f(x)\dd{x}
=\lim\_{L\to-\infty}\int\_L^b f(x)\dd{x}.
\\]

If $f$ is Riemann integrable on every bounded interval of $\mathbb{R}$, choose any $c\in\mathbb{R}$ and define

\\[
\int\_{-\infty}^\infty f(x)\dd{x}
=\int\_{-\infty}^c f(x)\dd{x}+\int\_c^\infty f(x)\dd{x}
\\]

when both integrals on the right converge separately. Changing $c$ transfers a finite integral from one term to the other by additivity, so the sum is independent of $c$.

## Singularities at Finite Points

Suppose $f$ is Riemann integrable on every closed subinterval that avoids a singular endpoint. For a singularity at $a$ or $b$, respectively, define

\\[
\int\_a^b f(x)\dd{x}
=\lim\_{s\to a^+}\int\_s^b f(x)\dd{x},
\\]

\\[
\int\_a^b f(x)\dd{x}
=\lim\_{t\to b^-}\int\_a^t f(x)\dd{x}.
\\]

Each formula assumes the other endpoint is regular. Convergence again means that the corresponding limit exists as a real number.

If $c\in(a,b)$ is a singular point, split the integral at $c$ and take the limits independently:

\\[
\int\_a^b f(x)\dd{x}
=\lim\_{s\to c^-}\int\_a^s f(x)\dd{x}
+\lim\_{t\to c^+}\int\_t^b f(x)\dd{x}.
\\]

The integral converges when both limits are finite. With finitely many singularities or more than one improper endpoint, divide the interval into pieces with at most one improper endpoint each and require convergence on every piece.

## Convergence Tests

### Power Integrals

For $p\ne1$, the power rule gives

\\[
\int\_1^R x^{-p}\dd{x}=\frac{R^{1-p}-1}{1-p},
\qquad
\int\_\varepsilon^1 x^{-p}\dd{x}=\frac{1-\varepsilon^{1-p}}{1-p}.
\\]

For $p=1$ the corresponding expressions are $\ln R$ and $-\ln\varepsilon$, both of which diverge at their improper endpoints. Thus

\\[
\int\_1^\infty x^{-p}\dd{x}=\frac{1}{p-1}\quad(p>1),
\qquad
\int\_0^1 x^{-p}\dd{x}=\frac{1}{1-p}\quad(p<1).
\\]

The inequalities $p>1$ and $p<1$ are necessary and sufficient for convergence of the respective integrals.

### Direct Comparison Test

Let $f$ and $g$ be Riemann integrable on every bounded subinterval of $[a,\infty)$, and suppose $0\le f(x)\le g(x)$ for all $x\ge A$ with $A\ge a$.

* If $\int\_a^\infty g(x)\dd{x}$ converges, then $\int\_a^\infty f(x)\dd{x}$ converges.
* If $\int\_a^\infty f(x)\dd{x}$ diverges, then $\int\_a^\infty g(x)\dd{x}$ diverges.

_Proof._
The integral over $[a,A]$ is finite. For $R>A$,

\\[
0\le\int\_A^R f(x)\dd{x}\le\int\_A^R g(x)\dd{x}.
\\]

If the integral of $g$ converges, the integrals of $f$ over $[A,R]$ are bounded above and nondecreasing in $R$, so they have a finite limit. The divergence statement is the contrapositive. For a finite improper endpoint, the same argument applies to truncations approaching that endpoint.

### Limit Comparison Test

Suppose $f$ and $g$ are nonnegative near the improper endpoint, with $g>0$ there. At $+\infty$, if

\\[
\lim\_{x\to\infty}\frac{f(x)}{g(x)}=L,\qquad 0<L<\infty,
\\]

then their improper integrals converge or diverge together.

_Proof._
For all sufficiently large $x$,

\\[
\frac{L}{2}g(x)\le f(x)\le\frac{3L}{2}g(x),
\\]

so direct comparison applies in both directions. The same proof works with a one-sided limit at a finite singularity. When $L=0$, convergence of the integral of $g$ implies convergence of that of $f$. When $L=+\infty$, divergence of the integral of $g$ implies divergence of that of $f$. In these two cases use $f\le g$ or $f\ge g$, respectively, sufficiently close to the endpoint.

### Absolute and Conditional Convergence

An improper integral of $f$ **converges absolutely** if the corresponding integral of $\abs{f}$ converges. Both $f\_+=\max(f,0)$ and $f\_-=\max(-f,0)$ are bounded above by $\abs{f}$. By direct comparison their integrals converge, and hence so does the integral of $f=f\_+-f\_-$.

An integral **converges conditionally** if it converges and the integral of $\abs{f}$ diverges. To see how this occurs, take $q(x)=\sin x$ or $q(x)=\cos(2x)$, and let $Q$ be a bounded antiderivative of $q$. By [integration by parts](/mathematics/integration-by-substitution.html#integration-by-parts),

\\[
\int\_1^R\frac{q(x)}{x}\dd{x}
=\left[\frac{Q(x)}{x}\right]\_1^R+\int\_1^R\frac{Q(x)}{x^2}\dd{x}.
\\]

The boundary term has a limit, and the last integral converges absolutely by comparison with a constant multiple of $x^{-2}$. Thus both choices of $q$ give convergent integrals. On the other hand, since $\abs{\sin x}\ge\sin^2 x$,

\\[
\int\_1^R\frac{\abs{\sin x}}{x}\dd{x}
\ge \frac12\ln R-\frac12\int\_1^R\frac{\cos(2x)}{x}\dd{x}.
\\]

The right-hand side tends to $+\infty$. Therefore $\int\_1^\infty(\sin x)/x\dd{x}$ converges conditionally.
