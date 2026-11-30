---
layout: post
title: "Convexity of a Function and the Second Derivative Test"
subtitle: "cal3.7"
classification: "Calculus 3.7"
categories: mathematics
tags: calculus
---

<!--more-->
* this unordered seed list will be replaced by the toc
{:toc}

## Convex and Concave Functions

Let $I\subseteq\mathbb{R}$ be an interval.
A function $f:I\to\mathbb{R}$ is **convex**, or **concave up**, if:

\\[
f((1-t)x+ty)\le(1-t)f(x)+tf(y)
\qquad(x,y\in I,\ 0\le t\le1)
\\]

Thus the graph lies on or below every chord joining two of its points.
The function is **concave**, or **concave down**, if the inequality is reversed.
Equivalently, $f$ is concave if and only if $-f$ is convex.
If the convexity inequality is strict whenever $x\ne y$ and $0<t<1$, then $f$ is **strictly convex**.
Strict concavity is defined similarly.

For $x<z<y$, the convexity inequality can also be written as:

\\[
\frac{f(z)-f(x)}{z-x}
\le\frac{f(y)-f(x)}{y-x}
\le\frac{f(y)-f(z)}{y-z}
\\]

These inequalities compare the slopes of the chords.
Affine functions $f(x)=mx+b$ are both convex and concave.

### Convexity and the First Derivative

Suppose that $I$ is open and $f$ is differentiable on $I$.
Then:

\\[
f\text{ is convex on }I
\iff
f^\prime\text{ is nondecreasing on }I
\\]

Similarly, $f$ is concave if and only if $f^\prime$ is nonincreasing.

_Proof._
If $f$ is convex, taking limits of the chord slopes gives, for $x<y$:

\\[
f^\prime(x)\le
\frac{f(y)-f(x)}{y-x}
\le f^\prime(y)
\\]

Thus $f^\prime$ is nondecreasing.
Conversely, suppose that $f^\prime$ is nondecreasing.
For $x<z<y$, the [Mean Value Theorem](/mathematics/the-mean-value-theorem.html#mean-value-theorem) gives $u\in(x,z)$ and $v\in(z,y)$ such that:

\\[
\frac{f(z)-f(x)}{z-x}
=f^\prime(u)\le f^\prime(v)
=\frac{f(y)-f(z)}{y-z}
\\]

Rearranging gives:

\\[
f(z)\le
\frac{y-z}{y-x}f(x)+\frac{z-x}{y-x}f(y)
\\]

which is the convexity inequality.
Applying the result to $-f$ gives the concave case.

---

For a differentiable convex function, the chord inequalities also give:

\\[
f(y)\ge f(x)+f^\prime(x)(y-x)
\qquad(x,y\in I)
\\]

Thus the graph lies on or above every tangent line.
For concave functions, the graph lies on or below every tangent line.

## Concavity and the Second Derivative

Suppose that $f$ is twice differentiable on an open interval $I$.
Applying the derivative test for monotonicity to $f^\prime$ gives:

\\[
\begin{align\*}
f^{\prime\prime}(x)\ge0\text{ for all }x\in I
&\iff f\text{ is convex on }I, \nl
f^{\prime\prime}(x)\le0\text{ for all }x\in I
&\iff f\text{ is concave on }I.
\end{align\*}
\\]

In particular, $f^{\prime\prime}>0$ implies strict convexity, and $f^{\prime\prime}<0$ implies strict concavity.
These strict sign conditions are sufficient, but not necessary.
For example, $x^4$ is strictly convex on $\mathbb{R}$ although its second derivative is zero at $0$.

## Inflection Points

A point $(c,f(c))$ is an **inflection point** if the graph has a tangent line there and its concavity changes across $c$.
The tangent may be vertical.
We require $f$ to be continuous at $c$.

If $f^{\prime\prime}$ exists on either side of $c$, a change from positive to negative, or from negative to positive, establishes a change of concavity.
If $f^{\prime\prime}(c)$ also exists, then:

\\[
f^{\prime\prime}(c)=0
\\]

Indeed, $f^\prime$ has a local extremum at $c$ in this case.
However, $f^{\prime\prime}(c)=0$ alone does not imply an inflection point.
The concavity must actually change.

For example:

* $f(x)=x^3$ has $f^{\prime\prime}(x)=6x$, so $(0,0)$ is an inflection point.
* $f(x)=x^4$ has $f^{\prime\prime}(x)=12x^2$, so its concavity does not change at $0$.
* $f(x)=\sqrt[3]{x}$ has:

\\[
f^{\prime\prime}(x)=-\frac{2}{9x^{5/3}}
\qquad(x\ne0)
\\]

In the last example, $f^{\prime\prime}>0$ for $x<0$ and $f^{\prime\prime}<0$ for $x>0$.
The graph has a vertical tangent at $0$, so $(0,0)$ is an inflection point even though neither derivative exists there.

## Second Derivative Test for Local Extrema

Suppose that $f$ is differentiable on a neighborhood of $c$, $f^\prime(c)=0$, and $f^{\prime\prime}(c)$ exists.

1. If $f^{\prime\prime}(c)>0$, then $f$ has a strict local minimum at $c$.
2. If $f^{\prime\prime}(c)<0$, then $f$ has a strict local maximum at $c$.
3. If $f^{\prime\prime}(c)=0$, the test is inconclusive.

_Proof._
Suppose that $f^{\prime\prime}(c)>0$.
By the definition of the second derivative:

\\[
\lim\_{h\to0}\frac{f^\prime(c+h)}h
=\lim\_{h\to0}\frac{f^\prime(c+h)-f^\prime(c)}h
=f^{\prime\prime}(c)>0
\\]

Thus $f^\prime(c+h)$ is negative for sufficiently small $h<0$ and positive for sufficiently small $h>0$.
The [first derivative test](/mathematics/monotonic-functions-and-the-first-derivative-test.html#first-derivative-test-for-local-extrema) gives a strict local minimum.
Applying this argument to $-f$ proves the second case.

For the inconclusive case, $x^4$, $-x^4$, and $x^3$ all have first and second derivatives equal to zero at $0$.
They have a local minimum, a local maximum, and no local extremum there, respectively.

### Example

For $f(x)=x^3-3x$:

\\[
f^\prime(x)=3(x^2-1),\qquad f^{\prime\prime}(x)=6x
\\]

The critical points are $-1$ and $1$.
Since $f^{\prime\prime}(-1)<0$ and $f^{\prime\prime}(1)>0$, the function has a local maximum $f(-1)=2$ and a local minimum $f(1)=-2$.
It is concave down on $(-\infty,0)$ and concave up on $(0,\infty)$, with an inflection point at $(0,0)$.
