---
layout: post
title: "Volumes, Arc Length, and Centroids"
subtitle: "cal4.4"
classification: "Calculus 4.4"
categories: mathematics
tags: calculus
---

* this unordered seed list will be replaced by the toc
{:toc}

## Volumes

### Cross Sections

Let a solid lie between the planes $x=a$ and $x=b$, and let $A(x)$ be the area of its cross section perpendicular to the $x$-axis. If $A$ is Riemann integrable, the volume by slicing is

\\[
V=\lim\_{\norm{P}\to0}\sum\_{i=1}^n A(\xi\_i)\Delta x\_i
=\int\_a^b A(x)\dd{x}.
\\]

Each summand is the volume of a prism with the sampled cross section as its base and thickness $\Delta x\_i$.

<!--more-->

### Disks and Washers

Let $D$ be the region between continuous graphs $y=g(x)$ and $y=f(x)$ on $[a,b]$, where $g\le f$. Revolve $D$ about $y=c$. For each $x$, the distances from $c$ to the points of $[g(x),f(x)]$ fill the interval $[r(x),R(x)]$, where

\\[
R(x)=\max\bigl(\abs{f(x)-c},\abs{g(x)-c}\bigr),
\qquad
r(x)=\max\bigl(g(x)-c,c-f(x),0\bigr).
\\]

The cross section is an annulus, with a disk when $r(x)=0$. Hence

\\[
V=\pi\int\_a^b \bigl(R(x)^2-r(x)^2\bigr)\dd{x}.
\\]

For rotation about a vertical line, the same formula uses horizontal cross sections and integration with respect to $y$.

### Cylindrical Shells

Now revolve $D$ about $x=c$, with $c\le a$ or $c\ge b$. The shell at $x$ has radius $r(x)=\abs{x-c}$ and height $h(x)=f(x)-g(x)$. Its contribution per unit radial thickness is $2\pi r(x)h(x)$, so

\\[
V=2\pi\int\_a^b \abs{x-c}\bigl(f(x)-g(x)\bigr)\dd{x}.
\\]

Indeed, a shell of constant height $h$ with inner and outer radii $r\_-$ and $r\_+$ has volume

\\[
\pi(r\_+^2-r\_-^2)h
=2\pi\frac{r\_++r\_-}{2}\,h(r\_+-r\_-).
\\]

On each subinterval $I\_i$, the shell heights $\max(0,\inf\_{I\_i} f-\sup\_{I\_i} g)$ and $\sup\_{I\_i} f-\inf\_{I\_i} g$ give lower and upper volume bounds for the rotated strip. Their difference tends to zero uniformly by uniform continuity. With $r\_+-r\_-=\Delta x\_i$, both shell sums converge to the stated integral.

## Arc Length

### Length of a Plane Curve

Let $\gamma:[a,b]\to\mathbb{R}^2$ be continuously differentiable. For a partition $P=(t\_0,\ldots,t\_n)$, the length of its inscribed polygonal path is $L(P)$. The **arc length** $L$ is

\\[
L=\sup\_P L(P),
\qquad
L(P)=\sum\_{i=1}^n \norm{\gamma(t\_i)-\gamma(t\_{i-1})}.
\\]

Then

\\[
L=\int\_a^b \norm{\gamma^\prime(t)}\dd{t}.
\\]

<details markdown="1"> <summary> Proof </summary>

For any $\varepsilon>0$, uniform continuity gives $\norm{\gamma^\prime(t)-\gamma^\prime(\xi\_i)}\le\varepsilon$ on each subinterval with tag $\xi\_i$, provided the mesh is sufficiently small. Applying the Fundamental Theorem of Calculus to each coordinate and using the triangle inequality gives

\\[
\abs{\norm{\gamma(t\_i)-\gamma(t\_{i-1})}
-\norm{\gamma^\prime(\xi\_i)}\Delta t\_i}
\le\varepsilon\Delta t\_i.
\\]

Thus $L(P)$ differs from the Riemann sum for $\norm{\gamma^\prime}$ by at most $\varepsilon(b-a)$. Refining a partition increases $L(P)$ or leaves it unchanged. Since every partition has refinements of arbitrarily small mesh, the limit of $L(P)$ as $\norm{P}\to0$ equals its supremum.

</details>

The **arc length function** $s(t)$ measures length from $\gamma(a)$ to the point with parameter $t$. The corresponding differential is

\\[
s(t)=\int\_a^t \norm{\gamma^\prime(u)}\dd{u},
\qquad
\d s=\norm{\gamma^\prime(t)}\,\d t.
\\]

For the graph $y=f(x)$, we take $\gamma(x)=(x,f(x))$ and obtain

\\[
\d s=\sqrt{1+[f^\prime(x)]^2}\,\d x,
\qquad
L=\int\_a^b \sqrt{1+[f^\prime(x)]^2}\dd{x}.
\\]

### Surfaces of Revolution

Let a simple smooth arc $\gamma$ lie on one side of a line in its plane. If $r(t)$ is the distance from $\gamma(t)$ to that line, rotating the arc about the line gives a surface of area

\\[
S=2\pi\int\_\gamma r\dd{s}
=2\pi\int\_a^b r(t)\norm{\gamma^\prime(t)}\dd{t}.
\\]

Rotating an inscribed chord of length $\ell\_i=\norm{\gamma(t\_i)-\gamma(t\_{i-1})}$ gives a frustum, with lateral area $\pi\bigl(r(t\_{i-1})+r(t\_i)\bigr)\ell\_i$. The same expression holds in the limiting cases of a cylinder or a planar annulus. The chord estimate above and continuity of $r$ give the integral as the mesh tends to zero.

For a graph $y=f(x)$, the radius is $\abs{f(x)-c}$ about $y=c$ and $\abs{x-c}$ about $x=c$.

## Centroids and Centers of Mass

### Mass and First Moments

Suppose that positive masses $m\_i$ are placed at points $(x\_i,y\_i)$ in the plane. Their total mass and **first moments** about the coordinate axes are

\\[
M=\sum\_i m\_i,\qquad
M\_x=\sum\_i y\_i m\_i,\qquad
M\_y=\sum\_i x\_i m\_i.
\\]

The **center of mass** is $(\bar x,\bar y)$, where

\\[
\bar x=\frac{M\_y}{M},\qquad
\bar y=\frac{M\_x}{M}.
\\]

Indeed, the first moment about $x=c$ is $M\_y-cM$, which vanishes exactly when $c=\bar x$. The moment about $y=c$ is treated similarly.

For a continuous distribution of positive mass, replace the sums by integrals with respect to mass.

\\[
M=\int\dd{m},\qquad M\_x=\int y\dd{m},\qquad M\_y=\int x\dd{m}.
\\]

Here $\int h\dd{m}$ is the limit of sums $\sum\_i h(p\_i)\Delta m\_i$ as the largest piece diameter tends to zero, where $\Delta m\_i$ is the mass of the piece sampled at $p\_i$. On an interval $[a,b]$ of the $x$-axis with linear density $\delta(x)$ and positive total mass,

\\[
\bar x=
\frac{\int\_a^b x\delta(x)\dd{x}}{\int\_a^b \delta(x)\dd{x}}.
\\]

### Plane Regions and Arcs

For a plane region $D$ of area $A>0$ with area density $\delta$, we write $\d m=\delta\,\d A$. With positive constant density, the common factor cancels from the ratios for $\bar x$ and $\bar y$. The resulting point is the **centroid** of $D$.

\\[
(\bar x,\bar y)=\frac{1}{A}\int\_D (x,y)\dd{A}.
\\]

For a region between $g(x)$ and $f(x)$ as above, suppose the density $\delta(x)$ is continuous and depends only on $x$. A vertical strip has mass per unit width $\delta(x)(f(x)-g(x))$ and mean height $(f(x)+g(x))/2$. Hence

\\[
M=\int\_a^b \delta(x)(f(x)-g(x))\dd{x}.
\\]

\\[
M\_y=\int\_a^b x\delta(x)(f(x)-g(x))\dd{x},
\qquad
M\_x=\frac12\int\_a^b \delta(x)\bigl(f(x)^2-g(x)^2\bigr)\dd{x}.
\\]

For an arc with linear density $\delta$, use $\d m=\delta\,\d s$. In particular, its centroid is

\\[
(\bar x,\bar y)=\frac{1}{L}\int\_\gamma (x,y)\dd{s}.
\\]

If a distribution is invariant under reflection across a line, the signed distances of reflected points cancel in its first moment about that line. Its center of mass therefore lies on the line.

### Pappus's Theorems

Let $D$ be a plane region of area $A$ and $\gamma$ a simple smooth arc of length $L$. Suppose each lies on one side of its axis of revolution in the same plane. Let $d\_D$ and $d\_\gamma$ be the distances from the respective centroids to the axes. A full revolution gives

\\[
V=2\pi d\_D A,\qquad S=2\pi d\_\gamma L.
\\]

_Proof._
In each case choose coordinates with the axis of revolution as the $y$-axis and the generating set in $x\ge0$. If $h(x)$ is the total length of the vertical section of $D$, then integrating by strips gives $\int xh(x)\dd{x}=\int\_D x\dd{A}$, with the integral in $x$ taken over the range of $D$. The shell and surface area formulas now give

\\[
V=2\pi\int\_D x\dd{A}=2\pi A d\_D,\qquad
S=2\pi\int\_\gamma x\dd{s}=2\pi L d\_\gamma.
\\]
