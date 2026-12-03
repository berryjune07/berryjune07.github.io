---
layout: post
title: "Integration by Substitution & Integration by Parts"
subtitle: "cal4.3"
classification: "Calculus 4.3"
categories: mathematics
tags: calculus
---

* this unordered seed list will be replaced by the toc
{:toc}

## The Substitution Rule

Let $g:I\to J$ be differentiable on an open interval $I$, and let $f$ be continuous on an open interval $J$.
If $F^\prime=f$ on $J$, the [chain rule](/mathematics/the-chain-rule-univariate.html) gives

\\[
\odv{}{x}F(g(x))=f(g(x))g^\prime(x).
\\]

<!--more-->

Thus the **substitution rule** for indefinite integrals is

\\[
\int f(g(x))g^\prime(x)\dd{x}=F(g(x))+C.
\\]

Writing $u=g(x)$ and $\d u=g^\prime(x)\,\d x$ turns the integral into $\int f(u)\dd{u}$.
After finding $F(u)$, we substitute $u=g(x)$ to express the antiderivative in terms of $x$.

## Substitution in Definite Integrals

Let $g$ have a continuous derivative on $[a,b]$ and let $f$ be continuous on an open interval containing $g([a,b])$.
Then

\\[
\int\_a^b f(g(x))g^\prime(x)\dd{x}
=\int\_{g(a)}^{g(b)} f(u)\dd{u}.
\\]

_Proof._
Take an antiderivative $F$ of $f$. By the chain rule and [Part 2 of the Fundamental Theorem of Calculus](/mathematics/the-fundamental-theorem-of-calculus.html#part-2),

\\[
\int\_a^b f(g(x))g^\prime(x)\dd{x}
=\left[F(g(x))\right]\_a^b=F(g(b))-F(g(a)).
\\]

The last difference is $\int\_{g(a)}^{g(b)} f(u)\dd{u}$ by the same theorem and the convention for reversed limits.

## Integration by Parts

Let $u$ and $v$ have continuous derivatives on $[a,b]$. The product rule gives

\\[
(uv)^\prime=u^\prime v+uv^\prime.
\\]

Integrating both sides and applying the Fundamental Theorem of Calculus gives the **integration by parts** formula

\\[
\int\_a^b u(x)v^\prime(x)\dd{x}
=\left[u(x)v(x)\right]\_a^b-\int\_a^b v(x)u^\prime(x)\dd{x}.
\\]

For indefinite integrals, the same identity gives

\\[
\int u\,\d v=uv-\int v\,\d u.
\\]

Here we choose $u$ to differentiate and $\d v$ to integrate. The method is useful when the integral of $v\,\d u$ is simpler than the original integral.
In particular, taking $u=F(x)$ and $\d v=\d x$ gives

\\[
\int F(x)\dd{x}=xF(x)-\int xF^\prime(x)\dd{x}.
\\]
