---
layout: post
title: "Riemann Sums and Definite Integrals"
subtitle: "cal4.1"
classification: "Calculus 4.1"
categories: mathematics
tags: calculus
---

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

<!--more-->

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
In fact:

\\[
L(f,P)=\inf\_\xi S(f;P,\xi),\qquad
U(f,P)=\sup\_\xi S(f;P,\xi)
\\]

where the sample points are chosen independently in their respective subintervals.
If $Q$ refines $P$, then:

\\[
L(f,P)\le L(f,Q)\le U(f,Q)\le U(f,P)
\\]

For arbitrary partitions $P$ and $Q$, their common refinement $P\cup Q$ therefore gives $L(f,P)\le U(f,Q)$.
Thus the lower and upper integrals satisfy:

\\[
\underline I:=\sup\_P L(f,P)
\le
\overline I:=\inf\_P U(f,P)
\\]

The **Riemann integrability criterion** is:

\\[
f\text{ is integrable}
\iff
\forall\varepsilon>0,\ \exists P,\quad U(f,P)-L(f,P)<\varepsilon
\\]

When this holds, $\underline I=\overline I=\int\_a^b f(x)\dd{x}$.

<details markdown="1"> <summary> Proof </summary>

Suppose first that all tagged sums converge to $I$ as the mesh tends to zero.
For any $\varepsilon>0$, choose a partition $P$ whose mesh is sufficiently small that:

\\[
\abs{S(f;P,\xi)-I}<\frac{\varepsilon}{4}
\qquad\text{for every choice of }\xi
\\]

Taking the infimum and supremum over the tags gives:

\\[
I-\frac{\varepsilon}{4}
\le L(f,P)\le U(f,P)
\le I+\frac{\varepsilon}{4}
\\]

Hence $U(f,P)-L(f,P)\le\varepsilon/2<\varepsilon$.

Conversely, suppose that the criterion holds.
Since:

\\[
0\le\overline I-\underline I\le U(f,P)-L(f,P)
\\]

for every $P$, the two integrals coincide at a number $I$.
Fix $\varepsilon>0$ and choose:

\\[
P\_0=(y\_0,\ldots,y\_m),\qquad
U(f,P\_0)-L(f,P\_0)<\frac{\varepsilon}{2}
\\]

Put $M=1+\sup\_{[a,b]}\abs{f}$.
For an arbitrary tagged partition $(P,\xi)$, let $Q=P\cup P\_0$.
Only subintervals of $P$ whose interiors contain one of $y\_1,\ldots,y\_{m-1}$ are split.
There are at most $m-1$ such subintervals, and their total width is at most $m\norm{P}$.
Since every upper or lower value lies between $-M$ and $M$:

\\[
\begin{align\*}
0&\le U(f,P)-U(f,Q)\le2Mm\norm{P}, \nl
0&\le L(f,Q)-L(f,P)\le2Mm\norm{P}.
\end{align\*}
\\]

As $Q$ also refines $P\_0$:

\\[
L(f,P\_0)-2Mm\norm{P}
\le S(f;P,\xi)
\le U(f,P\_0)+2Mm\norm{P}
\\]

Also, $L(f,P\_0)\le I\le U(f,P\_0)$.
Consequently:

\\[
\abs{S(f;P,\xi)-I}
\le U(f,P\_0)-L(f,P\_0)+2Mm\norm{P}
\\]

Choosing $\delta=\varepsilon/(4Mm)$ gives:

\\[
\norm{P}<\delta
\implies
\abs{S(f;P,\xi)-I}<\varepsilon
\\]

for every partition and every choice of sample points.

</details>

### Sufficient Conditions for Integrability

Every continuous function on $[a,b]$ is Riemann integrable.
More precisely, define its **modulus of continuity** by:

\\[
\omega\_f(\delta)=
\sup\left\\{\abs{f(x)-f(y)}
\;\middle|\; x,y\in\[a,b\],\ \abs{x-y}\le\delta\right\\}
\qquad(\delta\ge0)
\\]

Then, for every tagged partition:

\\[
\abs{S(f;P,\xi)-I}
\le U(f,P)-L(f,P)
\le(b-a)\omega\_f(\norm{P})
\longrightarrow0
\\]

where $I=\int\_a^b f(x)\dd{x}$.
In particular, the convergence is uniform over all choices of sample points.

_Proof._
Continuity on the compact interval implies uniform continuity, so $\omega\_f(\delta)\to0$ as $\delta\to0$.
Indeed, otherwise there would be sequences $u\_n,v\_n\in[a,b]$ and $\eta>0$ such that:

\\[
\abs{u\_n-v\_n}\longrightarrow0,\qquad
\abs{f(u\_n)-f(v\_n)}\ge\eta
\\]

A subsequence $u\_{n\_j}$ converges to some $c\in[a,b]$.
Then $v\_{n\_j}\to c$ as well, contradicting continuity at $c$.

On every subinterval of $P$:

\\[
M\_i-m\_i\le\omega\_f(\norm{P})
\\]

Thus:

\\[
U(f,P)-L(f,P)
=\sum\_{i=1}^n(M\_i-m\_i)\Delta x\_i
\le(b-a)\omega\_f(\norm{P})
\\]

The criterion proves integrability.
Since $I$ and every tagged sum lie between $L(f,P)$ and $U(f,P)$, the stated error bound follows.

For a monotone function, the same argument gives the more direct estimate:

\\[
U(f,P)-L(f,P)\le\norm{P}\abs{f(b)-f(a)}
\\]

When $f$ is nondecreasing, $M\_i-m\_i=f(x\_i)-f(x\_{i-1})$, and the sum of these differences telescopes.
Hence monotone functions are also integrable.

If $f$ is bounded with finitely many discontinuities, isolate them in intervals of total width less than $\eta$.
On each of the remaining finitely many closed intervals, $f$ is uniformly continuous.
With $M=1+\sup\_{[a,b]}\abs{f}$, refine these intervals until every oscillation is less than $\varepsilon/(2(b-a))$.
The resulting partition satisfies:

\\[
U(f,P)-L(f,P)<2M\eta+\frac{\varepsilon}{2}
\\]

Choosing $\eta<\varepsilon/(4M)$ proves integrability by the criterion.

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

### Even and Odd Functions

Let $a>0$ and suppose that $f$ is Riemann integrable on $[-a,a]$.
If $f$ is [even](/mathematics/functions-and-their-graphs.html#even-and-odd-functions), then

\\[
\int\_{-a}^a f(x)\dd{x}=2\int\_0^a f(x)\dd{x}.
\\]

If $f$ is odd, then

\\[
\int\_{-a}^a f(x)\dd{x}=0.
\\]

_Proof._
Let $P=(x\_0,\ldots,x\_n)$ be a partition of $[0,a]$ with tags $\xi\_i$.
Pair each subinterval $[x\_{i-1},x\_i]$ and tag $\xi\_i$ with $[-x\_i,-x\_{i-1}]$ and $-\xi\_i$.
The resulting tagged partition of $[-a,a]$ has mesh $\norm{P}$ and Riemann sum

\\[
\sum\_{i=1}^n \bigl(f(\xi\_i)+f(-\xi\_i)\bigr)\Delta x\_i.
\\]

This is $2S(f;P,\xi)$ if $f$ is even and $0$ if $f$ is odd.
The formulas follow by letting $\norm{P}\to0$.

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

## Area Between Curves

Let $f$ and $g$ be continuous on $[a,b]$, with $f(x)\ge g(x)$ throughout the interval.
The vertical distance between their graphs is $f(x)-g(x)$.
Thus the area $A$ between $y=f(x)$ and $y=g(x)$ from $a$ to $b$ is

\\[
A=\lim\_{\norm{P}\to0}\sum\_{i=1}^n
\bigl(f(\xi\_i)-g(\xi\_i)\bigr)\Delta x\_i
=\int\_a^b \bigl(f(x)-g(x)\bigr)\dd{x}.
\\]

Indeed, we may translate both graphs upward by a constant $K$ so that $g+K\ge0$.
The area is then the difference of the areas under $f+K$ and $g+K$, which gives the integral above by linearity.

If the curves exchange order, their upper and lower boundaries are $\max(f,g)$ and $\min(f,g)$, respectively. Hence

\\[
A=\int\_a^b \abs{f(x)-g(x)}\dd{x}.
\\]

When the curves cross at finitely many points, split the integral there and subtract the lower function from the upper function on each subinterval.

For horizontal slices, suppose $x=p(y)$ and $x=q(y)$ are the continuous left and right boundaries on $[c,d]$. The slice width is $q(y)-p(y)$, so

\\[
A=\int\_c^d \bigl(q(y)-p(y)\bigr)\dd{y}.
\\]
