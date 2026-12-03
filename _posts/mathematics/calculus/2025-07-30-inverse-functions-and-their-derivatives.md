---
layout: post
title: "Inverse Functions and Their Derivatives"
subtitle: "cal3.4"
classification: "Calculus 3.4"
categories: mathematics
tags: calculus
---

* this unordered seed list will be replaced by the toc
{:toc}

## Inverse Functions

A function $f:D\to\mathbb{R}$ is **one-to-one** if

\\[
f(x\_1)=f(x\_2)\implies x\_1=x\_2
\qquad(x\_1,x\_2\in D).
\\]

In this case, for each $y\in f(D)$, there is a unique $x\in D$ satisfying $f(x)=y$. The **inverse function** $f^{-1}:f(D)\to D$ sends $y$ to that $x$. Thus

\\[
f^{-1}(f(x))=x\quad(x\in D),\qquad
f(f^{-1}(y))=y\quad(y\in f(D)).
\\]

The graphs of $f$ and $f^{-1}$ are reflections of each other across $y=x$.
The horizontal line test for $f$ follows from the vertical line test for its reflected graph.

<!--more-->

### Monotonicity and Continuity

A strictly monotone function is one-to-one. Conversely, a continuous one-to-one function on an interval is strictly monotone.
Indeed, for $a<b<c$ in the interval, $f(b)$ must lie strictly between $f(a)$ and $f(c)$. Otherwise, by the [Intermediate Value Theorem](/mathematics/continuity-of-a-function.html#intermediate-value-theorem), some value would be attained in both $(a,b)$ and $(b,c)$.
In any finite increasing list of points, successive triples force the same direction of inequality for all consecutive pairs. Applying this to a list containing any two pairs proves strict monotonicity.

Suppose that $I$ is an open interval and $f$ is continuous and one-to-one on $I$. Write $J=f(I)$. Then $J$ is an open interval and $f^{-1}:J\to I$ is continuous.

_Proof._
The Intermediate Value Theorem implies that $J$ is an interval. Fix $x\_0\in I$ and set $y\_0=f(x\_0)$. For $\varepsilon>0$, choose $0<\eta<\varepsilon$ such that $x\_0\pm\eta\in I$.
The two values $f(x\_0-\eta)$ and $f(x\_0+\eta)$ lie on opposite sides of $y\_0$. By the Intermediate Value Theorem, the interval between these values lies in $J$. Put

\\[
\delta=\min\bigl(\abs{f(x\_0-\eta)-y\_0},
\abs{f(x\_0+\eta)-y\_0}\bigr)>0.
\\]

Then $(y\_0-\delta,y\_0+\delta)\subset J$. For $y$ in this interval, strict monotonicity gives $x\_0-\eta<f^{-1}(y)<x\_0+\eta$. Thus $\abs{f^{-1}(y)-x\_0}<\varepsilon$.

## Derivatives of Inverse Functions

Let $f$ be continuous and one-to-one on an open interval $I$, and differentiable at $x\_0\in I$. Suppose that $f^\prime(x\_0)\ne0$. If $g=f^{-1}$ and $y\_0=f(x\_0)$, then $g$ is differentiable at $y\_0$ and

\\[
g^\prime(y\_0)=\frac{1}{f^\prime(x\_0)}
=\frac{1}{f^\prime(g(y\_0))}.
\\]

_Proof._
For $y\in f(I)$ with $y\ne y\_0$, put $x=g(y)$. Then $x\ne x\_0$ and

\\[
\frac{g(y)-g(y\_0)}{y-y\_0}
=\frac{x-x\_0}{f(x)-f(x\_0)}
=\left(\frac{f(x)-f(x\_0)}{x-x\_0}\right)^{-1}.
\\]

As $y\to y\_0$, continuity of $g$ gives $x\to x\_0$. The last expression tends to $1/f^\prime(x\_0)$ by differentiability of $f$ and continuity of the reciprocal at $f^\prime(x\_0)\ne0$.

If $f^\prime(x\_0)=0$, the magnitude of the inverse difference quotient tends to infinity. In that case $g$ has no finite derivative at $y\_0$.
