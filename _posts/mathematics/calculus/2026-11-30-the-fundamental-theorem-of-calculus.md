---
layout: post
title: "The Fundamental Theorem of Calculus"
subtitle: "cal4.2"
classification: "Calculus 4.2"
categories: mathematics
tags: calculus
---

* this unordered seed list will be replaced by the toc
{:toc}

## Mean Value Theorem for Definite Integrals

Let $f$ be integrable on $[a,b]$, where $a<b$.
Its **average value** on this interval is:

\\[
\frac1{b-a}\int\_a^b f(x)\dd{x}
\\]

If $f$ is continuous, there exists $c\in[a,b]$ such that:

\\[
f(c)=\frac1{b-a}\int\_a^b f(x)\dd{x}
\\]

<!--more-->

This is the **Mean Value Theorem for Definite Integrals**.

_Proof._
By the Extreme Value Theorem, $m=\min\_{[a,b]}f$ and $M=\max\_{[a,b]}f$ exist.
The [integral comparison properties](/mathematics/riemann-sums-and-definite-integrals.html#properties-of-definite-integrals) give:

\\[
m\le\frac1{b-a}\int\_a^b f(x)\dd{x}\le M
\\]

The Intermediate Value Theorem guarantees that $f$ attains this average value.

## Fundamental Theorem of Calculus

The following two statements are collectively known as the **Fundamental Theorem of Calculus(FTC)**,
which are the basis for the relationship between differentiation and integration.

### Part 1

Suppose that $f$ is continuous on $[a,b]$.
Define:

\\[
F(x)=\int\_a^x f(t)\dd{t}
\qquad(a\le x\le b)
\\]

Then $F$ is continuous on $[a,b]$, differentiable on $(a,b)$, and:

\\[
\odv{F}{x}=\odv{}{x}\int\_a^x f(t)\dd{t}=f(x)
\\]

At $a$ and $b$, derivatives are taken from the right and left, respectively.
In particular, every continuous function has an antiderivative.

_Proof._
Choose $M\ge0$ such that $\abs{f(t)}\le M$ on $[a,b]$.
For $x,y\in[a,b]$:

\\[
\abs{F(y)-F(x)}
=\abs{\int\_x^y f(t)\dd{t}}
\le M\abs{y-x}
\\]

Thus $F$ is continuous.
For an interior point $x$ and sufficiently small $h\ne0$, let $I\_h$ be the closed interval with endpoints $x$ and $x+h$.
Then:

\\[
\begin{align\*}
\abs{\frac{F(x+h)-F(x)}h-f(x)}
&=\abs{\frac1h\int\_x^{x+h}(f(t)-f(x))\dd{t}} \nl
&\le\sup\_{t\in I\_h}\abs{f(t)-f(x)}
\longrightarrow0.
\end{align\*}
\\]

This holds for either sign of $h$ by continuity at $x$.
The same argument gives the one-sided derivatives at the endpoints.

More generally, for a Riemann integrable $f$, the function $F$ is continuous and satisfies $F^\prime(x)=f(x)$ at every interior point where $f$ is continuous.
Boundedness gives the first estimate, and continuity at $x$ gives the second limit.

### Part 2

Suppose that $f$ is continuous on $[a,b]$.
Let $F$ be any antiderivative of $f$ on $(a,b)$, continuous on $[a,b]$.
Then:

\\[
\int\_a^b f(x)\dd{x}
=\left[F(x)\right]\_a^b
=F(b)-F(a)
\\]

Here the square-bracket notation means evaluation at the upper limit minus evaluation at the lower limit.
The arbitrary constant in $F$ cancels.

_Proof._
By Part 1:

\\[
G(x)=\int\_a^x f(t)\dd{t}
\\]

is also an antiderivative of $f$.
The [corollary of the Mean Value Theorem](/mathematics/the-mean-value-theorem.html#corollary) gives $F(x)=G(x)+C$ for some constant $C$.
Since $G(a)=0$:

\\[
\begin{align\*}
F(b)-F(a)
&=(G(b)+C)-(G(a)+C) \nl
&=G(b) \nl
&=\int\_a^b f(t)\dd{t}.
\end{align\*}
\\]

---

The evaluation formula also holds when $f$ is merely Riemann integrable, provided that $F$ is continuous on $[a,b]$ and $F^\prime=f$ on $(a,b)$.
Indeed, the Mean Value Theorem gives, for every partition:

\\[
F(b)-F(a)
=\sum\_{k=1}^n F^\prime(c\_k)\Delta x\_k
=\sum\_{k=1}^n f(c\_k)\Delta x\_k
\longrightarrow\int\_a^b f(x)\dd{x}
\\]

as the mesh tends to zero, where $c\_k\in(x\_{k-1},x\_k)$ and $\Delta x\_k=x\_k-x\_{k-1}$.

## Variable Limits of Integration

Let $f$ be continuous on an interval $I$, and let $u$ and $v$ be differentiable functions with values in $I$.
Fix $a\in I$ and put $F(x)=\int\_a^x f(t)\dd{t}$.
Then:

\\[
\int\_{u(x)}^{v(x)}f(t)\dd{t}=F(v(x))-F(u(x))
\\]

Part 1 and the [chain rule](/mathematics/the-chain-rule-univariate.html) give:

\\[
\odv{}{x}\int\_{u(x)}^{v(x)}f(t)\dd{t}
=f(v(x))\odv{v}{x}-f(u(x))\odv{u}{x}
\\]

The formula also holds when the limits cross, by the convention for reversed limits of integration.