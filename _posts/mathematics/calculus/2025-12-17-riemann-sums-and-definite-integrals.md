---
layout: post
title: "Riemann Sums and Definite Integrals"
subtitle: "cal4.1"
classification: "Calculus 4.1"
categories: mathematics
tags: calculus
---

<!--more-->
* this unordered seed list will be replaced by the toc
{:toc}

## Riemann Sums

Let $f:[a,b]\to\mathbb{R}$ be bounded, where $a<b$.
A **partition** of $[a,b]$ is a finite increasing sequence:

\\[
P=(x\_0,\ldots,x\_n),\qquad
a=x\_0<x\_1<\cdots<x\_n=b
\\]

Put $\Delta x\_i=x\_i-x\_{i-1}$.
The **norm**, or **mesh**, of the partition is:

\\[
\norm{P}=\max\_{1\le i\le n}\Delta x\_i
\\]

Choose a sample point $\xi\_i\in[x\_{i-1},x\_i]$ in each subinterval.
The corresponding **Riemann sum** is:

\\[
S(f;P,\xi)=\sum\_{i=1}^n f(\xi\_i)\Delta x\_i
\\]

Geometrically, each term is the signed area of a rectangle.
Rectangles below the $x$-axis contribute negatively.

### Uniform Partitions

For a uniform partition, $\Delta x=(b-a)/n$ and $x\_i=a+i\Delta x$.
Common choices of sample points give the left-endpoint, right-endpoint, and midpoint sums:

\\[
\begin{align\*}
S\_n^{\mathrm{left}}&=\Delta x\sum\_{i=1}^n f(a+(i-1)\Delta x), \nl
S\_n^{\mathrm{right}}&=\Delta x\sum\_{i=1}^n f(a+i\Delta x), \nl
S\_n^{\mathrm{mid}}&=\Delta x\sum\_{i=1}^n
f\left(a+\left(i-\frac12\right)\Delta x\right).
\end{align\*}
\\]

## Definite Integrals

The function $f$ is **Riemann integrable** on $[a,b]$ if all tagged Riemann sums approach one number as the mesh approaches zero.
This number is the **definite integral**:

\\[
\int\_a^b f(x)\dd{x}
=\lim\_{\norm{P}\to0}S(f;P,\xi)
\\]

Precisely, $I=\int\_a^b f(x)\dd{x}$ means:

\\[
\forall\varepsilon>0,\ \exists\delta>0,\quad
\norm{P}<\delta
\implies
\abs{S(f;P,\xi)-I}<\varepsilon
\\]

for every partition $P$ and every allowed choice of sample points $\xi$.
The limit must be independent of both choices.
Merely increasing the number of subintervals is insufficient unless their maximum width tends to zero.

The variable of integration is a dummy variable:

\\[
\int\_a^b f(x)\dd{x}=\int\_a^b f(t)\dd{t}
\\]

Here $a$ and $b$ are the lower and upper limits of integration.
The definite integral is a number, whereas an [indefinite integral](/mathematics/antiderivatives-and-indefinite-integrals.html#indefinite-integrals) is a family of antiderivatives.

### Integrability

For a bounded function, define:

\\[
\begin{align\*}
m\_i&=\inf\_{x\in[x\_{i-1},x\_i]}f(x),&
M\_i&=\sup\_{x\in[x\_{i-1},x\_i]}f(x), \nl
L(f,P)&=\sum\_{i=1}^n m\_i\Delta x\_i,&
U(f,P)&=\sum\_{i=1}^n M\_i\Delta x\_i.
\end{align\*}
\\]

Then every tagged sum satisfies $L(f,P)\le S(f;P,\xi)\le U(f,P)$.
The **Riemann integrability criterion** is:

\\[
f\text{ is integrable}
\iff
\forall\varepsilon>0,\ \exists P,\quad U(f,P)-L(f,P)<\varepsilon
\\]

In particular, each of the following is sufficient for integrability on $[a,b]$:

* $f$ is continuous.
* $f$ is bounded and has only finitely many discontinuities.
* $f$ is monotone.

Boundedness alone is insufficient.
For example, consider the function equal to $1$ at rational points and $0$ at irrational points on $[0,1]$.
Every subinterval contains both kinds of points, so:

\\[
L(f,P)=0,\qquad U(f,P)=1
\\]

for every partition, so it is not Riemann integrable.

## Properties of Definite Integrals

Suppose that $f$ and $g$ are integrable on $[a,b]$, and let $\alpha,\beta\in\mathbb{R}$.
Taking limits of the corresponding identities for finite sums gives **linearity**:

\\[
\int\_a^b(\alpha f(x)+\beta g(x))\dd{x}
=\alpha\int\_a^b f(x)\dd{x}
+\beta\int\_a^b g(x)\dd{x}
\\]

For $c\in[a,b]$, splitting partitions at $c$ gives **additivity**:

\\[
\int\_a^b f(x)\dd{x}
=\int\_a^c f(x)\dd{x}+\int\_c^b f(x)\dd{x}
\\]

We extend the notation to equal and reversed endpoints by:

\\[
\int\_a^a f(x)\dd{x}=0,\qquad
\int\_b^a f(x)\dd{x}=-\int\_a^b f(x)\dd{x}
\\]

With these conventions, interval additivity also holds for any ordering of $a,b,c$, provided $f$ is integrable on an interval containing them.

The order properties of Riemann sums give:

\\[
f(x)\le g(x)\text{ on }[a,b]
\implies
\int\_a^b f(x)\dd{x}\le\int\_a^b g(x)\dd{x}
\\]

Consequently:

\\[
m\le f(x)\le M
\implies
m(b-a)\le\int\_a^b f(x)\dd{x}\le M(b-a)
\\]

Also, $\abs{f}$ is integrable, and:

\\[
\abs{\int\_a^b f(x)\dd{x}}
\le\int\_a^b\abs{f(x)}\dd{x}
\\]

This follows by integrating $-\abs{f(x)}\le f(x)\le\abs{f(x)}$.

## Signed Area

Define the positive and negative parts of $f$ by:

\\[
f\_+(x)=\max(f(x),0),\qquad
f\_-(x)=\max(-f(x),0)
\\]

Then $f=f\_+-f\_-$ and $\abs{f}=f\_++f\_-$.
If $A\_+=\int\_a^b f\_+(x)\dd{x}$ and $A\_-=\int\_a^b f\_-(x)\dd{x}$, then:

\\[
\int\_a^b f(x)\dd{x}=A\_+-A\_-,
\qquad
\int\_a^b\abs{f(x)}\dd{x}=A\_++A\_-
\\]

Thus the definite integral gives signed area.
The total area between the graph and the $x$-axis is the integral of the absolute value.
For example, the two triangles bounded by $y=x$ and the $x$-axis on $[-1,1]$ each have area $1/2$, so:

\\[
\int\_{-1}^1x\dd{x}=0,\qquad
\int\_{-1}^1\abs{x}\dd{x}=1
\\]

## Example

Since $f(x)=x^2$ is continuous on $[0,1]$, it is integrable.
Using uniform partitions and right endpoints:

\\[
\begin{align\*}
\int\_0^1x^2\dd{x}
&=\lim\_{n\to\infty}\frac1n\sum\_{i=1}^n\left(\frac in\right)^2 \nl
&=\lim\_{n\to\infty}\frac{n(n+1)(2n+1)}{6n^3} \nl
&=\frac13.
\end{align\*}
\\]

Once integrability is known, any sequence of tagged partitions whose mesh tends to zero gives the same value.
